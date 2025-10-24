// 
// Based on:
// https://github.com/cschneegans/unattend-generator/blob/master/modifier/Disk.cs
//

// -- private -- -- --

const echo = (cmd: string) => "echo:" + cmd;
const cmdsGroup = (cmds: string[]) =>
  'cmd.exe /c ">>"X:\\diskpart.txt" (' + cmds.map(echo).join("&") + ')"';

const getDefaultDiskParams = () => ({
  // Disk settings
  PartitionMode: undefined as "Unattended" | "Manual" | undefined,
  PartitionLayout: undefined as "GPT" | "MBR" | undefined,

  EspSize: undefined as number | undefined,
  BootDrive: "S" as string | undefined,
  RecoverySize: undefined as number | undefined,
  WindowsDrive: "W" as string | undefined,
  RecoveryDrive: "R" as string | undefined,
});

type DiskParams = Partial<ReturnType<typeof getDefaultDiskParams>>;

const MBR = (settings: DiskParams) => [
  [
  `SELECT DISK=0`,
  "CLEAN",
  `CREATE PARTITION PRIMARY SIZE=100`,
  `FORMAT QUICK FS=NTFS LABEL="System Reserved"`,
  `ASSIGN LETTER=${settings.BootDrive}`,
  "ACTIVE",
  "CREATE PARTITION PRIMARY",
  `SHRINK MINIMUM=${settings.RecoverySize}`,
  ],
  [
  `FORMAT QUICK FS=NTFS LABEL="Windows"`,
  `ASSIGN LETTER=${settings.WindowsDrive}`,
  `CREATE PARTITION PRIMARY`,
  `FORMAT QUICK FS=NTFS LABEL="Recovery"`,
  `ASSIGN LETTER=${settings.RecoveryDrive}`,
  `SET ID=27`
  ],
].map(cmdsGroup);

const GPT = (settings: DiskParams) => [
  [
    `SELECT DISK=0`,
    `CLEAN`,
    `CONVERT GPT`,
    `CREATE PARTITION EFI SIZE=${settings.EspSize}`,
    `FORMAT QUICK FS=FAT32 LABEL=^"System^"`,
    `ASSIGN LETTER=${settings.BootDrive}`,
    `CREATE PARTITION MSR SIZE=16`,
    `CREATE PARTITION PRIMARY`,
  ],
  [
    `SHRINK MINIMUM=1007`,
    `FORMAT QUICK FS=NTFS LABEL=^"Windows^"`,
    `ASSIGN LETTER=${settings.WindowsDrive}`,
    `CREATE PARTITION PRIMARY`,
    `FORMAT QUICK FS=NTFS LABEL=^"Recovery^"`,
    `ASSIGN LETTER=${settings.RecoveryDrive}`,
  ],
  [
    `SET ID=^"de94bba4-06d1-4d40-a16a-bfd50179d6ac^"`,
    `GPT ATTRIBUTES=0x8000000000000001`,
  ],
].map(cmdsGroup);

const getCmds = (cmds: DiskParams) => [
  ...(cmds.PartitionLayout === 'GPT' ? GPT(cmds) : MBR(cmds)),
  (
    'cmd.exe /c "diskpart.exe /s "X:\\diskpart.txt" >>"X:\\diskpart.log"' +
    ' || ( type "X:\\diskpart.log" & echo diskpart encountered an error. & pause & exit /b 1 )"'
  ),
];

// -- public -- -- --

export { DiskParams, getDefaultDiskParams };

export const getDiskpartCommands = (cmds: DiskParams) =>
  Boolean(cmds.PartitionLayout) ? getCmds(cmds) : [];
