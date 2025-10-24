import { TemplateParams, UnattendParams, getParams } from "../config/config.ts";
import { indentLines, makeTag } from "./utils.ts";

import x01_WindowsPeXml from "../features/compiled/01_WindowsPE.xml.js";
import x02_SpecializeXml from "../features/compiled/02_Specialize.xml.js";
import x03_oobeSystemXml from "../features/compiled/03_oobeSystem.xml.js";
import x04_WriteFilesPs1 from "../features/compiled/04_WriteFiles.ps1.js";

import x05_RemovePackagesPs1 from "../features/compiled/05_RemovePackages.ps1.js";
import x06_RemoveCapabilitiesPs1 from "../features/compiled/06_RemoveCapabilities.ps1.js";
import x07_RemoveFeaturesPs1 from "../features/compiled/07_RemoveFeatures.ps1.js";
import x08_TaskbarLayoutModificationXml from "../features/compiled/08_TaskbarLayoutModification.xml.js";
import x09_UnlockStartLayoutVbs from "../features/compiled/09_UnlockStartLayout.vbs.js";
import x10_UnlockStartLayoutXml from "../features/compiled/10_UnlockStartLayout.xml.js";
import x11_PauseWindowsUpdatePs1 from "../features/compiled/11_PauseWindowsUpdate.ps1.js";
import x12_PauseWindowsUpdateXml from "../features/compiled/12_PauseWindowsUpdate.xml.js";
import x13_ShowAllTrayIconsPs1 from "../features/compiled/13_ShowAllTrayIcons.ps1.js";
import x14_ShowAllTrayIconsXml from "../features/compiled/14_ShowAllTrayIcons.xml.js";
import x15_ShowAllTrayIconsVbs from "../features/compiled/15_ShowAllTrayIcons.vbs.js";
import x16_MoveActiveHoursVbs from "../features/compiled/16_MoveActiveHours.vbs.js";
import x17_MoveActiveHoursXml from "../features/compiled/17_MoveActiveHours.xml.js";
import x18_TurnOffSystemSoundsPs1 from "../features/compiled/18_TurnOffSystemSounds.ps1.js";
import x19_MakeEdgeUninstallablePs1 from "../features/compiled/19_MakeEdgeUninstallable.ps1.js";
import x20_SetStartPinsPs1 from "../features/compiled/20_SetStartPins.ps1.js";
import x21_LayoutModificationXml from "../features/compiled/21_LayoutModification.xml.js";
import x22_SpecializePs1 from "../features/compiled/22_Specialize.ps1.js";
import x23_UserOncePs1 from "../features/compiled/23_UserOnce.ps1.js";
import x24_DefaultUserPs1 from "../features/compiled/24_DefaultUser.ps1.js";
import x25_FirstLogonPs1  from "../features/compiled/25_FirstLogon.ps1.js";

import x50_NoDriveAutoRunPs1 from "../features/compiled/50_NoDriveAutoRun.ps1.js";
import x51_StartHideRecommendedReg from "../features/compiled/51_StartHideRecommended.reg.js";

const ExtractScript = makeTag("ExtractScript", 0, 4);
const FileTag = makeTag("File", 0, 4);

const when = (condition: boolean, ...lines: string[]) =>
  condition ? lines.join("\n    ") : "";

const replaceLink = (content: string, options: UnattendParams) => {
  const value = options['@GeneratorLink@'];
  const link = (!value || value === '@GeneratorLinkEmpty@') ? '' : String(value);
  return content.replace('@GeneratorLink@', link);
}

const toWindowsNewlines = (content: string) =>
  content.replace(/\r\n/g, '\n').replace(/\n/g, '\r\n');

const generate = (options: TemplateParams) =>
  `<?xml version="1.0" encoding="utf-8"?>
<unattend xmlns="urn:schemas-microsoft-com:unattend" xmlns:wcm="http://schemas.microsoft.com/WMIConfig/2002/State">
  @GeneratorLink@
  <settings pass="offlineServicing"></settings>
  ${indentLines(x01_WindowsPeXml(options), 2)}
  <settings pass="generalize"></settings>
  ${indentLines(x02_SpecializeXml(options), 2)}
  <settings pass="auditSystem"></settings>
  <settings pass="auditUser"></settings>
  ${indentLines(x03_oobeSystemXml(options), 2)}
  <Extensions xmlns="https://schneegans.de/windows/unattend-generator/">
    ${[
    ExtractScript(x04_WriteFilesPs1(options)),
    FileTag(x05_RemovePackagesPs1(options), "C:\\Windows\\Setup\\Scripts\\RemovePackages.ps1"),
    FileTag(x06_RemoveCapabilitiesPs1(options), "C:\\Windows\\Setup\\Scripts\\RemoveCapabilities.ps1"),
    FileTag(x07_RemoveFeaturesPs1(options), "C:\\Windows\\Setup\\Scripts\\RemoveFeatures.ps1"),
    FileTag(x08_TaskbarLayoutModificationXml(options), "C:\\Windows\\Setup\\Scripts\\TaskbarLayoutModification.xml"),
    FileTag(x09_UnlockStartLayoutVbs(options), "C:\\Windows\\Setup\\Scripts\\UnlockStartLayout.vbs"),
    FileTag(x10_UnlockStartLayoutXml(options), "C:\\Windows\\Setup\\Scripts\\UnlockStartLayout.xml"),
    when(
      options.DisableWindowsUpdate,
      FileTag(x11_PauseWindowsUpdatePs1(options), "C:\\Windows\\Setup\\Scripts\\PauseWindowsUpdate.ps1"),
      FileTag(x12_PauseWindowsUpdateXml(options), "C:\\Windows\\Setup\\Scripts\\PauseWindowsUpdate.xml"),
    ),
    when(
      options.ShowAllTrayIcons,
      FileTag(x13_ShowAllTrayIconsPs1(options), "C:\\Windows\\Setup\\Scripts\\ShowAllTrayIcons.ps1"),
      FileTag(x14_ShowAllTrayIconsXml(options), "C:\\Windows\\Setup\\Scripts\\ShowAllTrayIcons.xml"),
      FileTag(x15_ShowAllTrayIconsVbs(options), "C:\\Windows\\Setup\\Scripts\\ShowAllTrayIcons.vbs"),
    ),
    when(
      options.PreventAutomaticReboot,
      FileTag(x16_MoveActiveHoursVbs(options), "C:\\Windows\\Setup\\Scripts\\MoveActiveHours.vbs"),
      FileTag(x17_MoveActiveHoursXml(options), "C:\\Windows\\Setup\\Scripts\\MoveActiveHours.xml"),
    ),
    when(
      options.TurnOffSystemSounds,
      FileTag(x18_TurnOffSystemSoundsPs1(options), "C:\\Windows\\Setup\\Scripts\\TurnOffSystemSounds.ps1"),
    ),
    when(
      options.MakeEdgeUninstallable,
      FileTag(x19_MakeEdgeUninstallablePs1(options), "C:\\Windows\\Setup\\Scripts\\MakeEdgeUninstallable.ps1"),
    ),
    FileTag(x20_SetStartPinsPs1(options), "C:\\Windows\\Setup\\Scripts\\SetStartPins.ps1"),
    FileTag(
      x21_LayoutModificationXml(options),
      "C:\\Users\\Default\\AppData\\Local\\Microsoft\\Windows\\Shell\\LayoutModification.xml"
    ),
    when(
      options.NoDriveAutoRun,
      FileTag(x50_NoDriveAutoRunPs1(options), "C:\\Windows\\Setup\\Scripts\\NoDriveAutoRun.ps1"),
    ),
    when(
      options.StartHideRecommended,
      FileTag(x51_StartHideRecommendedReg(options), "C:\\Windows\\Setup\\Scripts\\StartHideRecommended.reg"),
    ),
    FileTag(x22_SpecializePs1(options), "C:\\Windows\\Setup\\Scripts\\Specialize.ps1"),
    FileTag(x23_UserOncePs1(options), "C:\\Windows\\Setup\\Scripts\\UserOnce.ps1"),
    FileTag(x24_DefaultUserPs1(options), "C:\\Windows\\Setup\\Scripts\\DefaultUser.ps1"),
    FileTag(x25_FirstLogonPs1(options), "C:\\Windows\\Setup\\Scripts\\FirstLogon.ps1"),
  ].filter(Boolean).join("\n    ")}
  </Extensions>
</unattend>`;

// -- public exports -- -- --

const generateXml = (options: UnattendParams) => {
  let content = generate(getParams(options));
  content = replaceLink(content, options);
  content = toWindowsNewlines(content);
  return content;
};

export default generateXml;
