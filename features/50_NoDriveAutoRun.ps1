$params = @{
    Path = 'Registry::HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer';
};
New-Item @params -ErrorAction 'SilentlyContinue';
Set-ItemProperty @params -Name 'NoDriveAutoRun' -Type 'DWord' -Value $(
    ( 1 -shl 26 ) - 1; # 0x3FFFFFF
);
Set-ItemProperty @params -Name 'NoDriveTypeAutoRun' -Type 'DWord' -Value $(
    ( 1 -shl 8 ) - 1; # 0xFF
);
