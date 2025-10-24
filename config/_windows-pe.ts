import { escapeXml } from "../lib/utils.ts";
import { getDiskpartCommands, DiskParams, getDefaultDiskParams } from "./_disk-parts.ts";

type WindowsPeParams = DiskParams & {
  BypassRequirementsCheck?: boolean,
  BypassNetworkCheck?: boolean,
  CompactOsMode?: "Default" | "Always" | "Never";
  FirstLogonCommands?: string[]
};

// -- Windows PE Commands -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- - -

const BYPASS_REQUIREMENTS = [
  'reg.exe add "HKLM\\SYSTEM\\Setup\\LabConfig" /v BypassTPMCheck /t REG_DWORD /d 1 /f',
  'reg.exe add "HKLM\\SYSTEM\\Setup\\LabConfig" /v BypassSecureBootCheck /t REG_DWORD /d 1 /f',
  'reg.exe add "HKLM\\SYSTEM\\Setup\\LabConfig" /v BypassRAMCheck /t REG_DWORD /d 1 /f',
] as const;

const getWindowsPeCmds = (params: WindowsPeParams = {}) => {
  const commands = [] as string[];
  if (params.BypassRequirementsCheck) {
    commands.push(...BYPASS_REQUIREMENTS);
  }
  if (params.PartitionMode === 'Unattended') {
    commands.push(...getDiskpartCommands(params));
  }
  return { WindowsPeCmds: commands.map(escapeXml) };
};

// -- First Logon Commands -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- --

const FIRST_LOGON_COMMANDS = [
  "powershell.exe -WindowStyle Normal -NoProfile -Command \"Get-Content -LiteralPath 'C:\\Windows\\Setup\\Scripts\\FirstLogon.ps1' -Raw | Invoke-Expression;\"",
] as const;

const getFirstLogonCommands = (params: WindowsPeParams = {}) => ({
  FirstLogonCommands: [
    ...FIRST_LOGON_COMMANDS,
    ...(params.FirstLogonCommands || []),
  ],
});

// -- Compact Os Mode -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -

const COMPACT_OS = {
  Always: 'true',
  Never: 'false',
  Default: '',
} as const;

const getCompactOsMode = (params: WindowsPeParams = {}) => ({
  CompactOsMode: COMPACT_OS[params.CompactOsMode || 'Default'] || '',
});

// -- public -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- - -

export const getWindowsPeParams = (params: WindowsPeParams) => ({
  ...getDefaultDiskParams(),
  ...params,
  ...getWindowsPeCmds(params),
  ...getFirstLogonCommands(params),
  ...getCompactOsMode(params),
});
