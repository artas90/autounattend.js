// 
// Based on:
// https://learn.microsoft.com/en-us/windows-server/get-started/kms-client-activation-keys
//

// -- private -- -- --

const GENERIC_KEYS = {
  // -- General Availability Channel -- -- --
  'Windows 10,11 Pro': 'VK7JG-NPHTM-C97JM-9MPGT-3V66T',
  'Windows 10,11 Pro N': 'MH37W-N47XK-V7XM9-C7227-GCQG9',
  'Windows 10,11 Pro for Workstations': 'NRG8B-VKK3Q-CXVCJ-9G2XF-6Q84J',
  'Windows 10,11 Pro for Workstations N': '9FNHH-K3HBT-3W4TD-6383H-6XYWF',
  'Windows 10,11 Pro Education': '6TP4R-GNPTD-KYYHQ-7B7DP-J447Y',
  'Windows 10,11 Pro Education N': 'YVWGF-BXNMC-HTQYQ-CPQ99-66QFC',
  'Windows 10,11 Education': 'NW6C2-QMPVW-D7KKK-3GKT6-VCFB2',
  'Windows 10,11 Education N': '2WH4N-8QGBV-H22JP-CT43Q-MDWWJ',
  'Windows 10,11 Enterprise': 'NPPR9-FWDCX-D2C8J-H872K-2YT43',
  'Windows 10,11 Enterprise N': 'DPH2V-TTNVB-4X9Q3-TJR4H-KHJW4',
  'Windows 10,11 Enterprise G': 'YYVX9-NTFWV-6MDM3-9PT4T-4M68B',
  'Windows 10,11 Enterprise G N': '44RPN-FTY23-9VTTB-MP9BX-T84FV',

  // -- Long-Term Servicing Channel -- -- --
  'Windows 10,11 Enterprise LTSC 2019,2021,2024': 'M7XTQ-FN8P6-TTKYV-9D4CC-J462D',
  'Windows 10,11 Enterprise N LTSC 2019,2021,2024': '92NFX-8DJQP-P6BBQ-THF9C-7CG2H',
  'Windows IoT Enterprise LTSC 2021,2024': 'KBN8V-HFGQ4-MGXVD-347P6-PDQGT',

  // -- Long-Term Servicing Branch -- -- --
  'Windows 10 Enterprise LTSB 2016': 'DCPHK-NFMTC-H88MJ-PFHPY-QJ4BJ',
  'Windows 10 Enterprise N LTSB 2016': 'QFFDN-GRT3P-VKWWX-X7T3R-8B639',
  'Windows 10 Enterprise LTSB 2015': 'WNMTR-4C88C-JK8YV-HQ7T2-76DF9',
  'Windows 10 Enterprise N LTSB 2015': '2F77B-TNFGY-69QQF-B8YKP-D69TJ',

  // -- Windows Server LTSC -- -- --
  'Windows Server 2025 Standard': 'TVRH6-WHNXV-R9WG3-9XRFY-MY832',
  'Windows Server 2025 Datacenter': 'D764K-2NDRG-47T6Q-P8T8W-YP6DF',
  'Windows Server 2025 Datacenter: Azure Edition': 'XGN3F-F394H-FD2MY-PP6FD-8MCRC',
  'Windows Server 2022 Standard': 'VDYBN-27WPP-V4HQT-9VMD4-VMK7H',
  'Windows Server 2022 Datacenter': 'WX4NM-KYWYW-QJJR4-XV3QB-6VM33',
  'Windows Server 2022 Datacenter: Azure Edition': 'NTBV8-9K7Q8-V27C6-M2BTV-KHMXV',
  'Windows Server 2019 Standard': 'N69G4-B89J2-4G8F4-WWYCC-J464C',
  'Windows Server 2019 Datacenter': 'WMDGN-G9PQG-XVVXX-R3X43-63DFG',
  'Windows Server 2019 Essentials': 'WVDHN-86M7X-466P6-VHXV7-YY726',
  'Windows Server 2016 Standard': 'WC2BQ-8NRM3-FDDYY-2BFGV-KHKQY',
  'Windows Server 2016 Datacenter': 'CB7KF-BWN84-R7R2Y-793K2-8XDDG',
  'Windows Server 2016 Essentials': 'JCKRF-N37P4-C2D82-9YXRT-4M63B',

  // -- Windows Server Semi-Annual Channel -- -- --
  'Windows Server Standard': 'N2KJX-J94YW-TQVFB-DG9YT-724CC',
  'Windows Server Datacenter': '6NMRW-2C8FM-D24W7-TQWMY-CWH2D',
} as const;

type GenericKey = keyof typeof GENERIC_KEYS;

const _getGenericKey = (key?: GenericKey) => {
  if (!key) return undefined;

  const name = GENERIC_KEYS[key];
  if (!name) throw new Error(`Generic activation key ${key} wasn't found`);

  return name;
};

// -- public -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- - -

export const getGenericKeys = (params: { ProductKey?: string, GenericKey?: GenericKey }) => {
  if (params.ProductKey) return { ProductKey: params.ProductKey };
  if (params.GenericKey) return { ProductKey: _getGenericKey(params.GenericKey) };
  return {};
};
