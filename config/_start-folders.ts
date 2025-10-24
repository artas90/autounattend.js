// 
// Based on:
// https://github.com/cschneegans/unattend-generator/blob/master/resource/StartFolder.json
//

// -- private -- -- --

const START_FOLDER = {
  Settings: "hghzUqpRQ0Kfeyd2WEZZ1A==",
  FileExplorer: "vCSKFAzWiUKggG7Zu6JIgg==",
  Documents: "ztU0LVr6Q0WC8iLm6vd3PA==",
  Downloads: "L7Nn496JVUO/zmHzexipNw==",
  Music: "IAYLsFF/MkyqHjTMVH9zFQ==",
  Pictures: "oAc/OArogEywWobbhF28TQ==",
  Videos: "xaWzQoZ99EKApJP6ynqItQ==",
  Network: "RIF1/g0IrkKL2jTtl7ZjlA==",
  PersonalFolder: "SrC9dEr5aE+L1kOYBx2ovA==",
} as const;

type StartFolder = keyof typeof START_FOLDER;

const _getStartFolders = (keys?: StartFolder[]) =>
  (keys || []).map(key => {
    const name = START_FOLDER[key];
    if (!name) throw new Error(`Start folder '${key}' not found`);
    return name;
  });

// -- -- --

function _b64_encode(ab: Uint8Array) {
  return Buffer.from(ab).toString('base64');
};

function _b64_decode(str: string) {
  var b = Buffer.from(str, 'base64');
  return new Uint8Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};

function _u8_merge(arrays: Uint8Array[]): Uint8Array {
  const totalSize = arrays.reduce((acc, e) => acc + e.length, 0);
  const merged = new Uint8Array(totalSize);
  arrays.reduce((offset, array) => (merged.set(array, offset), offset + array.length), 0);
  return merged;
}

function _joinBase64(strs: string[]) {
  if (strs.length === 0) return '';
  return _b64_encode(_u8_merge(strs.map(_b64_decode)));
};

// -- public -- -- --

export const getStartFoldersParams = (params: { FoldersOnStart?: StartFolder[] }) => {
  return {
    FoldersOnStart: _joinBase64(_getStartFolders(params.FoldersOnStart)),
  };
};
