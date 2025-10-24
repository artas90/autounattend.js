// -- ProtectYourPC -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -

const PROTECT_YOUR_PC = {
  Recommended: 1,
  OnlyUpdates: 2,
  AutomaticProtectionDisabled: 3,
} as const;

type ProtectYourPC = keyof typeof PROTECT_YOUR_PC;

// -- password expiration settings -- -- -- -- -- -- -- -- -- -- -- -- -- -- - - 

type PasswordExpirationCustom = {
  MaxAge: number;
}

type PasswordExpirationSettings =
  PasswordExpirationCustom | 
  'DefaultPasswordExpirationSettings' | 
  'UnlimitedPasswordExpirationSettings';

// -- misc settings -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- - - 

export type Dword<T extends string> = [T, number];

type MiscParams = {
  ProtectYourPC?: ProtectYourPC;
  PasswordExpiration?: PasswordExpirationSettings;
};

export const getMiscParams = (params: MiscParams) => ({
  ProtectYourPC: params.ProtectYourPC && PROTECT_YOUR_PC[params.ProtectYourPC],
  PasswordExpiration: params.PasswordExpiration,
});
