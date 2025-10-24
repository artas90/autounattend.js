import { isObject } from "../lib/utils.ts";

// -- private -- -- --

const LockouParams = ['LockoutThreshold', 'LockoutDuration', 'LockoutWindow'] as const;

type LockoutOptionsCustom = Partial<Record<typeof LockouParams[number], number>>;

type LockoutOptions = LockoutOptionsCustom | 'DefaultLockoutSettings' | 'DisableLockoutSettings';

const _getParams = (opts: LockoutOptions | undefined) => {
  if (opts === 'DisableLockoutSettings') return ["/lockoutthreshold:0"];

  if (!isObject(opts)) return [];
  
  return LockouParams.map(name => {
    const val = opts[name];
    return val === undefined ? null : `/${name.toLowerCase()}:${val}`;
  }).filter(Boolean);
};

// -- public -- -- --

export const getLockoutParams = (params: { Lockout?: LockoutOptions }) => ({
  LockoutStr: _getParams(params.Lockout).join(' ').trim(),
});