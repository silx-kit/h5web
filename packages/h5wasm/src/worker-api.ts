import { isTypedArray } from '@h5web/shared/guards';
import {
  type ArrayShape,
  type Dataset,
  DTypeClass,
  type ProvidedEntity,
  type ScalarShape,
} from '@h5web/shared/hdf5-models';
import { transfer } from 'comlink';
import {
  Attribute,
  Dataset as H5wasmDataset,
  File as H5WasmFile,
} from 'h5wasm';

import {
  getAvailableFileName,
  initH5Wasm,
  mountWorkerFS,
  parseEntity,
  PLUGINS_FOLDER,
  readSelectedValue,
  WORKERFS_FOLDER,
} from './worker-utils';

// Internal constant in Emscripten
// https://github.com/emscripten-core/emscripten/blob/d7524bf62e09ac8f53f2bb2f1cf0936823323edd/src/lib/libworkerfs.js#L15
const WORKERFS_FILE_MODE = 0o10_0777; // S_IFREG | S_IRWXUGO — https://github.com/emscripten-core/emscripten/blob/d7524bf62e09ac8f53f2bb2f1cf0936823323edd/src/struct_info_generated.json

const h5wasmReady = initH5Wasm();

async function openFileBuffer(buffer: ArrayBuffer): Promise<bigint> {
  const h5wasm = await h5wasmReady;

  const { FS } = h5wasm;
  const fileName = getAvailableFileName(FS);

  FS.writeFile(fileName, new Uint8Array(buffer), { flags: 'w+' });

  const { file_id } = new H5WasmFile(fileName);
  return file_id;
}

async function openLocalFile(file: File): Promise<bigint> {
  const h5wasm = await h5wasmReady;
  const rootNode = await mountWorkerFS(h5wasm);

  const { FS, WORKERFS } = h5wasm;
  const fileName = getAvailableFileName(FS, WORKERFS_FOLDER);

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access
  (WORKERFS as any).createNode(rootNode, fileName, WORKERFS_FILE_MODE, 0, file);

  const { file_id } = new H5WasmFile(`${WORKERFS_FOLDER}/${fileName}`, 'Sr'); // SWMR in case file is opened for writing in a concurrent process
  return file_id;
}

async function closeFile(fileId: bigint): Promise<number> {
  const h5wasm = await h5wasmReady;
  return h5wasm.close_file(fileId);
}

async function getEntity(
  fileId: bigint,
  path: string,
): Promise<ProvidedEntity> {
  const h5wasm = await h5wasmReady;
  return parseEntity(h5wasm, fileId, path);
}

async function getValue(
  fileId: bigint,
  dataset: Dataset<ScalarShape | ArrayShape>,
  selection?: string,
): Promise<unknown> {
  const { path, type } = dataset;

  if (
    type.class === DTypeClass.Float &&
    type.size === 16 &&
    !('Float16Array' in globalThis)
  ) {
    throw new Error('Float16 datatype not supported');
  }
  if (type.class === DTypeClass.Float && type.size === 128) {
    throw new Error('Float128 datatype not supported');
  }
  if (type.class === DTypeClass.Complex && type.realType.size === 128) {
    throw new Error('Complex256 datatype not supported');
  }
  if (type.class === DTypeClass.Reference) {
    throw new Error('Reference datatype not supported');
  }

  const value = readSelectedValue(new H5wasmDataset(fileId, path), selection);
  return isTypedArray(value) ? transfer(value, [value.buffer]) : value;
}

async function getAttrValue(
  fileId: bigint,
  path: string,
  attrName: string,
): Promise<unknown> {
  return new Attribute(fileId, path, attrName).json_value;
}

async function getDescendantPaths(
  fileId: bigint,
  rootPath: string,
): Promise<string[]> {
  const h5wasm = await h5wasmReady;
  return h5wasm
    .get_names(fileId, rootPath, true)
    .map((path) => `${rootPath}${path}`);
}

async function isPluginLoaded(plugin: string): Promise<boolean> {
  const pluginPath = `/${PLUGINS_FOLDER}/libH5Z${plugin}.so`;

  const { FS } = await h5wasmReady;
  return FS.analyzePath(pluginPath).exists;
}

async function loadPlugin(plugin: string, buffer: ArrayBuffer): Promise<void> {
  const pluginPath = `/${PLUGINS_FOLDER}/libH5Z${plugin}.so`;

  const { FS } = await h5wasmReady;
  FS.writeFile(pluginPath, new Uint8Array(buffer));
}

const api = {
  openFileBuffer,
  openLocalFile,
  closeFile,
  getEntity,
  getValue,
  getAttrValue,
  getDescendantPaths,
  isPluginLoaded,
  loadPlugin,
};

export default api;
export type H5WasmWorkerAPI = typeof api;
