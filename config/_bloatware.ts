import { makePs1List } from "../lib/utils.ts";

// -- private -- -- --

type BloatwareItems = [string, string[]];

type Bloatware = {
  Packages?: BloatwareItems[];
  Features?: BloatwareItems[];
  Capabilities?: BloatwareItems[];
};

//
// deno -A .misc/bloatware.ts | pbcopy
//

const BLOATWARE = [
  ["RemoveInternetExplorer", {
    Capabilities: [["Browser.InternetExplorer",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveWindowsMediaPlayer", {
    Capabilities: [["Media.WindowsMediaPlayer",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveZuneMusic", {
    Packages: [["Microsoft.ZuneMusic",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveMediaFeatures", {
    Features: [["MediaPlayback",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveWordPad", {
    Capabilities: [["Microsoft.Windows.WordPad",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveNotepadClassic", {
    Capabilities: [["Microsoft.Windows.Notepad",["Windows 10"]],["Microsoft.Windows.Notepad.System",["Windows 11"]]], 
  }],
  ["RemoveNotepad", {
    Packages: [["Microsoft.WindowsNotepad",["Windows 11"]]], 
  }],
  ["RemoveStepsRecorder", {
    Capabilities: [["App.StepsRecorder",["Windows 10","Windows 11"]]], 
  }],
  ["RemovePaint", {
    Packages: [["Microsoft.Paint",["Windows 11"]]], 
    Capabilities: [["Microsoft.Windows.MSPaint",["Windows 10"]]], 
  }],
  ["RemovePaint3D", {
    Packages: [["Microsoft.MSPaint",["Windows 10"]]], 
  }],
  ["RemoveSkype", {
    Packages: [["Microsoft.SkypeApp",["Windows 10"]]], 
  }],
  ["RemoveSnippingTool", {
    Packages: [["Microsoft.ScreenSketch",["Windows 10","Windows 11"]]], 
    Features: [["Microsoft-SnippingTool",["Windows 10"]]], 
    Capabilities: [["Microsoft.Windows.SnippingTool",["Windows 11"]]], 
  }],
  ["RemoveZuneVideo", {
    Packages: [["Microsoft.ZuneVideo",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveXboxApps", {
    Packages: [["Microsoft.Xbox.TCUI",["Windows 10","Windows 11"]],["Microsoft.XboxApp",["Windows 10"]],["Microsoft.XboxGameOverlay",["Windows 10","Windows 11"]],["Microsoft.XboxGamingOverlay",["Windows 10","Windows 11"]],["Microsoft.XboxIdentityProvider",["Windows 10","Windows 11"]],["Microsoft.XboxSpeechToTextOverlay",["Windows 10","Windows 11"]],["Microsoft.GamingApp",["Windows 11"]]], 
  }],
  ["RemovePhotos", {
    Packages: [["Microsoft.Windows.Photos",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveNews", {
    Packages: [["Microsoft.BingNews",["Windows 11"]]], 
  }],
  ["RemoveWeather", {
    Packages: [["Microsoft.BingWeather",["Windows 10","Windows 11"]]], 
  }],
  ["RemovePeople", {
    Packages: [["Microsoft.People",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveToDo", {
    Packages: [["Microsoft.Todos",["Windows 11"]]], 
  }],
  ["RemoveSolitaire", {
    Packages: [["Microsoft.MicrosoftSolitaireCollection",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveStickyNotes", {
    Packages: [["Microsoft.MicrosoftStickyNotes",["Windows 10","Windows 11"]]], 
  }],
  ["Remove3DViewer", {
    Packages: [["Microsoft.Microsoft3DViewer",["Windows 10"]]], 
  }],
  ["RemoveMaps", {
    Packages: [["Microsoft.WindowsMaps",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveVoiceRecorder", {
    Packages: [["Microsoft.WindowsSoundRecorder",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveClipchamp", {
    Packages: [["Clipchamp.Clipchamp",["Windows 11"]]], 
  }],
  ["RemovePowerAutomate", {
    Packages: [["Microsoft.PowerAutomateDesktop",["Windows 11"]]], 
  }],
  ["RemoveWindowsTerminal", {
    Packages: [["Microsoft.WindowsTerminal",["Windows 11"]]], 
  }],
  ["RemoveOneNote", {
    Packages: [["Microsoft.Office.OneNote",["Windows 10"]]], 
  }],
  ["RemoveClock", {
    Packages: [["Microsoft.WindowsAlarms",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveCalculator", {
    Packages: [["Microsoft.WindowsCalculator",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveCamera", {
    Packages: [["Microsoft.WindowsCamera",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveYourPhone", {
    Packages: [["Microsoft.YourPhone",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveGetHelp", {
    Packages: [["Microsoft.GetHelp",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveFeedbackHub", {
    Packages: [["Microsoft.WindowsFeedbackHub",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveOffice365", {
    Packages: [["Microsoft.MicrosoftOfficeHub",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveGetStarted", {
    Packages: [["Microsoft.Getstarted",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveCortana", {
    Packages: [["Microsoft.549981C3F5F10",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveMathInputPanel", {
    Capabilities: [["MathRecognizer",["Windows 10","Windows 11"]]], 
  }],
  ["RemovePowerShellISE", {
    Capabilities: [["Microsoft.Windows.PowerShell.ISE",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveOpenSSHClient", {
    Capabilities: [["OpenSSH.Client",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveOneDrive", {
  }],
  ["RemoveTeams", {
    Packages: [["MicrosoftTeams",["Windows 11 23H2"]],["MSTeams",["Windows 11 24H2"]]], 
  }],
  ["RemoveQuickAssist", {
    Packages: [["MicrosoftCorporationII.QuickAssist",["Windows 11"]]], 
    Capabilities: [["App.Support.QuickAssist",["Windows 10"]]], 
  }],
  ["RemoveFamily", {
    Packages: [["MicrosoftCorporationII.MicrosoftFamily",["Windows 11"]]], 
  }],
  ["RemoveMailCalendar", {
    Packages: [["microsoft.windowscommunicationsapps",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveOutlook", {
    Packages: [["Microsoft.OutlookForWindows",["Windows 11 24H2"]]], 
  }],
  ["RemoveDevHome", {
    Packages: [["Microsoft.Windows.DevHome",["Windows 11 24H2"]]], 
  }],
  ["RemoveCopilot", {
    Packages: [["Microsoft.Copilot",["Windows 11 25H2"]]], 
  }],
  ["RemoveBingSearch", {
    Packages: [["Microsoft.BingSearch",["Windows 11 24H2"]]], 
  }],
  ["RemoveMixedReality", {
    Packages: [["Microsoft.MixedReality.Portal",["Windows 10"]]], 
  }],
  ["RemoveRecall", {
    Features: [["Recall",["Windows 11 24H2"]]], 
  }],
  ["RemoveRdpClient", {
    Features: [["Microsoft-RemoteDesktopConnection",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveWallet", {
    Packages: [["Microsoft.Wallet",["Windows 10"]]], 
  }],
  ["RemoveWindowsHello", {
    Capabilities: [["Hello.Face.18967",["Windows 10"]],["Hello.Face.Migration.18967",["Windows 10"]],["Hello.Face.20134",["Windows 11"]]], 
  }],
  ["RemovePowerShell2", {
    Features: [["MicrosoftWindowsPowerShellV2Root",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveHandwriting", {
    Capabilities: [["Language.Handwriting",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveSpeech", {
    Capabilities: [["Language.Speech",["Windows 10","Windows 11"]],["Language.TextToSpeech",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveFaxAndScan", {
    Capabilities: [["Print.Fax.Scan",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveOneSync", {
    Capabilities: [["OneCoreUAP.OneSync",["Windows 10","Windows 11"]]], 
  }],
  ["RemoveGameAssist", {
    Packages: [["Microsoft.Edge.GameAssist",["Windows 11 27902.1000"]]], 
  }],
] as const;

type BloatwareKeys = typeof BLOATWARE[number][0];
type RemoveBloatwareParams = Partial<Record<BloatwareKeys, boolean>>;

const BLOATWARE_MAP = new Map(BLOATWARE);
const _collect = (acc: string[], list: BloatwareItems[] = []) => acc.push(...list.map(p => p[0]));

// -- public -- -- --

export const getRemoveBloatwareParams = (params: RemoveBloatwareParams = {}, indent = 0) => {
  const Ps1List = makePs1List(indent);
  const remove = [[], [], []] as string[][];

  for (const key of Array.from(BLOATWARE_MAP.keys()).sort()) {
    if (!params[key]) continue;

    const bloatware = BLOATWARE_MAP.get(key) as Bloatware;
    _collect(remove[0], bloatware.Packages || []);
    _collect(remove[1], bloatware.Features || []);
    _collect(remove[2], bloatware.Capabilities || []);
  }

  return {
    removePackages: Ps1List(remove[0]),
    removeFeatures: Ps1List(remove[1]),
    removeCapabilities: Ps1List(remove[2]),
  };
};
