import { writeFile } from '../../../lib/utils.ts';

//
// deno -A .misc/tests/arm-iot/get-original.ts .misc/tests/arm-iot/original.xml
//

const params = [
  ['LanguageMode', 'Unattended'],
  ['UILanguage', 'en-US'],
  ['Locale', 'en-US'],
  ['Keyboard', '00000409'],
  ['UseKeyboard2', 'true'],
  ['Locale2', 'uk-UA'],
  ['Keyboard2', '00000422'],
  ['GeoLocation', '241'],
  ['ProcessorArchitecture', 'arm64'],
  ['BypassRequirementsCheck', 'true'],
  ['BypassNetworkCheck', 'true'],
  ['ComputerNameMode', 'Random'],
  ['CompactOsMode', 'Default'],
  ['TimeZoneMode', 'Explicit'],
  ['TimeZone', 'FLE Standard Time'],

  ['PartitionMode', 'Unattended'],
  ['PartitionLayout', 'GPT'],
  ['EspSize', '307'],
  ['RecoveryMode', 'Partition'],
  ['RecoverySize', '1007'],

  ['DiskAssertionMode', 'Skip'],
  ['WindowsEditionMode', 'Custom'],
  ['ProductKey', 'KBN8V-HFGQ4-MGXVD-347P6-PDQGT'],
  ['InstallFromMode', 'Automatic'],
  ['PEMode', 'Default'],
  ['UserAccountMode', 'Unattended'],
  ['AccountName0', 'user'],
  ['AccountDisplayName0', 'user'],
  ['AccountPassword0', 'user'],
  ['AccountGroup0', 'Administrators'],
  ['AutoLogonMode', 'Own'],
  ['PasswordExpirationMode', 'Unlimited'],
  ['LockoutMode', 'Default'],
  ['HideFiles', 'Hidden'],
  ['ClassicContextMenu', 'true'],
  ['LaunchToThisPC', 'true'],
  ['ShowEndTask', 'true'],
  ['TaskbarSearch', 'Hide'],
  ['TaskbarIconsMode', 'Empty'],
  ['DisableWidgets', 'true'],
  ['LeftTaskbar', 'true'],
  ['HideTaskViewButton', 'true'],
  ['ShowAllTrayIcons', 'true'],
  ['DisableBingResults', 'true'],
  ['StartTilesMode', 'Empty'],
  ['StartPinsMode', 'Empty'],
  ['DisableWindowsUpdate', 'true'],
  ['DisableSmartScreen', 'true'],
  ['EnableLongPaths', 'true'],
  ['EnableRemoteDesktop', 'true'],
  ['HardenSystemDriveAcl', 'true'],
  ['AllowPowerShellScripts', 'true'],
  ['DisableLastAccess', 'true'],
  ['PreventAutomaticReboot', 'true'],
  ['TurnOffSystemSounds', 'true'],
  ['DisableAppSuggestions', 'true'],
  ['PreventDeviceEncryption', 'true'],
  ['HideEdgeFre', 'true'],
  ['DisableEdgeStartupBoost', 'true'],
  ['MakeEdgeUninstallable', 'true'],
  ['DeleteWindowsOld', 'true'],
  ['EffectsMode', 'Performance'],
  ['DesktopIconsMode', 'Custom'],
  ['IconDownloads', 'true'],
  ['IconHome', 'true'],
  ['IconUserFiles', 'true'],
  ['StartFoldersMode', 'Custom'],
  ['StartFolderDownloads', 'true'],
  ['StartFolderPersonalFolder', 'true'],
  ['WifiMode', 'Skip'],
  ['ExpressSettings', 'DisableAll'],
  ['LockKeysMode', 'Configure'],
  ['CapsLockInitial', 'Off'],
  ['CapsLockBehavior', 'Toggle'],
  ['NumLockInitial', 'Off'],
  ['NumLockBehavior', 'Toggle'],
  ['ScrollLockInitial', 'Off'],
  ['ScrollLockBehavior', 'Toggle'],
  ['StickyKeysMode', 'Disabled'],
  ['ColorMode', 'Default'],
  ['WallpaperMode', 'Default'],
  ['LockScreenMode', 'Default'],
  ['Remove3DViewer', 'true'],
  ['RemoveBingSearch', 'true'],
  ['RemoveCalculator', 'false'],
  ['RemoveCamera', 'true'],
  ['RemoveClipchamp', 'true'],
  ['RemoveClock', 'true'],
  ['RemoveCopilot', 'true'],
  ['RemoveCortana', 'true'],
  ['RemoveDevHome', 'true'],
  ['RemoveWindowsHello', 'true'],
  ['RemoveFamily', 'true'],
  ['RemoveFeedbackHub', 'true'],
  ['RemoveGameAssist', 'true'],
  ['RemoveGetHelp', 'true'],
  ['RemoveHandwriting', 'true'],
  ['RemoveInternetExplorer', 'true'],
  ['RemoveMailCalendar', 'true'],
  ['RemoveMaps', 'true'],
  ['RemoveMathInputPanel', 'true'],
  ['RemoveMediaFeatures', 'true'],
  ['RemoveMixedReality', 'true'],
  ['RemoveZuneVideo', 'true'],
  ['RemoveNews', 'true'],
  ['RemoveNotepad', 'true'],
  ['RemoveOffice365', 'true'],
  ['RemoveOneDrive', 'true'],
  ['RemoveOneNote', 'true'],
  ['RemoveOneSync', 'true'],
  ['RemoveOpenSSHClient', 'false'],
  ['RemoveOutlook', 'true'],
  ['RemovePaint', 'false'],
  ['RemovePaint3D', 'true'],
  ['RemovePeople', 'true'],
  ['RemovePhotos', 'false'],
  ['RemovePowerAutomate', 'true'],
  ['RemovePowerShell2', 'true'],
  ['RemovePowerShellISE', 'true'],
  ['RemoveQuickAssist', 'true'],
  ['RemoveRecall', 'true'],
  ['RemoveRdpClient', 'true'],
  ['RemoveSkype', 'true'],
  ['RemoveSnippingTool', 'true'],
  ['RemoveSolitaire', 'true'],
  ['RemoveSpeech', 'true'],
  ['RemoveStepsRecorder', 'true'],
  ['RemoveStickyNotes', 'true'],
  ['RemoveTeams', 'true'],
  ['RemoveGetStarted', 'true'],
  ['RemoveToDo', 'true'],
  ['RemoveVoiceRecorder', 'true'],
  ['RemoveWallet', 'true'],
  ['RemoveWeather', 'true'],
  ['RemoveFaxAndScan', 'true'],
  ['RemoveWindowsMediaPlayer', 'true'],
  ['RemoveZuneMusic', 'true'],
  ['RemoveWindowsTerminal', 'false'],
  ['RemoveWordPad', 'true'],
  ['RemoveXboxApps', 'true'],
  ['RemoveYourPhone', 'true'],
  ['WdacMode', 'Skip'],
];

// const NoDriveAutoRun = fs.readFileSync('features/50_NoDriveAutoRun.ps1', 'utf8');
// params.push(['SystemScript0', NoDriveAutoRun]);
// params.push(['SystemScriptType0', 'Ps1']);

// const StartHideRecommended = fs.readFileSync('features/51_StartHideRecommended.reg', 'utf8');
// params.push(['SystemScript1', StartHideRecommended]);
// params.push(['SystemScriptType1', 'Reg']);

const linkParams = new URLSearchParams(params);

export const pageUrl = 'https://schneegans.de/windows/unattend-generator/?' + linkParams.toString();

function main() {
  const viewUrl = 'https://schneegans.de/windows/unattend-generator/view/?' + linkParams.toString();

  const outputFile = process.argv[2];
  if (!outputFile) {
    process.stdout.write(viewUrl);
    return;
  }

  fetch(viewUrl)
    .then(response =>  response.text())
    .then(data => {
      writeFile(outputFile, data.replace(/\t/g, '  '));
    });
}

if (import.meta.main) {
  main();
}
