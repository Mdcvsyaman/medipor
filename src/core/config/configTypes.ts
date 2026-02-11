// core/config/configTypes.ts

export type ConfigValue = string | number | boolean | null;

export type ConfigEntry = {
  key: string;
  value: ConfigValue;
  source: string;
};
