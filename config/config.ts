import { Dword, getMiscParams } from "./_misc.ts";
import { Effect } from "./_effects.ts";
import { getWindowsPeParams } from "./_windows-pe.ts";
import { getDesktopIcons } from "./_desktop-icons.ts";
import { getGenericKeys } from "./_generic-keys.ts";
import { getInputLocale, LocaleName } from "./_locales.ts";
import { getLocationId, LocationName } from "./_locations.ts";
import { getLockoutParams } from "./_lockout.ts";
import { getRemoveBloatwareParams } from "./_bloatware.ts";
import { getStartFoldersParams } from "./_start-folders.ts";

type MiscParams = Parameters<typeof getMiscParams>[0];
type WindowsPeParams = Parameters<typeof getWindowsPeParams>[0];
type GenericKeysParams = Parameters<typeof getGenericKeys>[0];
type LockoutParams = Parameters<typeof getLockoutParams>[0];
type RemoveBloatwareParams = Parameters<typeof getRemoveBloatwareParams>[0];
type StartFoldersParams = Parameters<typeof getStartFoldersParams>[0];
type DesktopIconParams = Parameters<typeof getDesktopIcons>[0];

const getDefaultParams = () => ({
  // Language and Locale settings
  UILanguage: "" as string,
  SystemLocale: "" as string,
  InputLocale: [] as LocaleName[],
  UserLocale: "" as string,
  SetupUILanguage: "" as string,
  WindowsPeOptions: "" as string,
  GeoId: "" as LocationName,
  TimeZone: "" as string,

  // System settings
  ProcessorArchitecture: "amd64" as "amd64" | "arm64",

  // Windows features
  ProtectYourPC: 'Recommended' as MiscParams["ProtectYourPC"],

  // OOBE settings
  HideEULAPage: true,
  HideWirelessSetupInOOBE: true,
  HideOnlineAccountScreens: true,
  FirstLogonCommands: [] as string[],

  // Product key and licensing
  ProductKey: "" as GenericKeysParams["GenericKey"],
  AcceptEula: true,
  UseConfigurationSet: false,
  WillShowUI: "Always" as "Always" | "OnError",

  // User account settings
  Username: "user",
  DisplayName: "user",
  Password: "user",
  AutoLogonEnabled: true,
  PasswordExpiration:
    "DefaultPasswordExpirationSettings" as MiscParams["PasswordExpiration"],
  Lockout: "DefaultLockoutSettings" as LockoutParams["Lockout"],

  // UI and appearance settings
  HideFiles: "None" as 'None' | 'HiddenSystem' | 'Hidden',
  ClassicContextMenu: false,
  LaunchToThisPC: false,
  ShowEndTask: false,
  DisableWidgets: false,
  LeftTaskbar: false,
  HideTaskViewButton: false,
  ShowAllTrayIcons: false,
  DisableBingResults: false,

  // System features and security
  AllowPowerShellScripts: false,
  DeleteWindowsOld: false,
  DisableAppSuggestions: false,
  DisableEdgeStartupBoost: false,
  DisableLastAccess: false,
  DisableSmartScreen: false,
  DisableWindowsUpdate: false,
  EnableLongPaths: false,
  EnableRemoteDesktop: false,
  HardenSystemDriveAcl: false,
  HideEdgeFre: false,
  MakeEdgeUninstallable: false,
  PreventAutomaticReboot: false,
  PreventDeviceEncryption: false,
  TurnOffSystemSounds: false,

  // Visual effects and icons
  Effects: [] as Dword<Effect>[],         
  FoldersOnStart: [] as string[], // START_FOLDER[]
  DesktopIcons: [] as DesktopIconParams["DesktopIcons"],

  // Legacy/unsorted options
  DisableFastStartup: false,
  DisableSystemRestore: false,
  DisableUac: false,
  ShowFileExtensions: false,

  // -- My custom -- --
  NoDriveAutoRun: false,
  StartHideRecommended: false,
});

// -- collect all params -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -

export type UnattendParams = Partial<
  ReturnType<typeof getDefaultParams>
  & MiscParams 
  & WindowsPeParams
  & GenericKeysParams
  & LockoutParams
  & RemoveBloatwareParams
  & StartFoldersParams
  & DesktopIconParams
  & { ['@GeneratorLink@']?: string }
>;

const BloatwareListIndent = 2;

export const getParams = (params: UnattendParams = {}) => ({
  ...getDefaultParams(),
  ...params,
  ...getWindowsPeParams(params),
  ...getGenericKeys(params),
  ...getLockoutParams(params),
  ...getRemoveBloatwareParams(params, BloatwareListIndent),
  ...getStartFoldersParams(params),
  ...getDesktopIcons(params),
  ...getMiscParams(params),
  InputLocale: getInputLocale(params.InputLocale),
  GeoId: getLocationId(params.GeoId),
});

export type TemplateParams = ReturnType<typeof getParams>;
