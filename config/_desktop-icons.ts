// 
// Based on:
// https://github.com/cschneegans/unattend-generator/blob/master/resource/DesktopIcon.json
//

import { toDword } from "../lib/utils.ts";

// -- private -- -- --

const DESKTOP_ICONS = {
  Music: "{1cf1260c-4dd0-4ebb-811f-33c572699fde}",
  ThisPC: "{20d04fe0-3aea-1069-a2d8-08002b30309d}",
  Downloads: "{374de290-123f-4565-9164-39c4925e467b}",
  Pictures: "{3add1653-eb32-4cb0-bbd7-dfa0abb5acca}",
  ControlPanel: "{5399e694-6ce5-4d6c-8fce-1d8870fdcba0}",
  UserFiles: "{59031a47-3f72-44a7-89c5-5595fe6b30ee}",
  RecycleBin: "{645ff040-5081-101b-9f08-00aa002f954e}",
  Videos: "{a0953c92-50dc-43bf-be83-3742fed03c9c}",
  Documents: "{a8cdff1c-4878-43be-b5fd-f8091c1c60d0}",
  Desktop: "{b4bfcc3a-db2c-424c-b029-7fe99a87c641}",
  Gallery: "{e88865ea-0e1c-4e20-9aa6-edcd0212c87c}",
  Network: "{f02c1a0d-be21-4350-88b0-7367fc96ef3c}",
  Home: "{f874310e-b6b7-47dc-bc84-b9e6b38f5903}",
} as const;

type DesktopIcon = keyof typeof DESKTOP_ICONS;

const _getDesktopIcon = ([key, value]: [DesktopIcon, number]) => {
  const name = DESKTOP_ICONS[key];
  if (!name) throw new Error(`Desktop icon '${key}' not found`);
  return toDword([name, value]);
};

// -- public -- -- --

export const getDesktopIcons = (params: {
  DesktopIcons?: [DesktopIcon, number][]
}) => ({
  DesktopIcons: (params.DesktopIcons || []).map(_getDesktopIcon).filter(Boolean),
});
