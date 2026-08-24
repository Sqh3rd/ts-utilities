export type SimpleTypes =
  number | bigint | string | null | undefined | object | symbol | boolean;
export type SimpleTypeNames =
  | "bigint"
  | "boolean"
  | "null"
  | "number"
  | "object"
  | "string"
  | "symbol"
  | "undefined"
  | "unknown";
type NameToType = {
  bigint: bigint;
  boolean: boolean;
  null: null;
  number: number;
  object: object;
  string: string;
  symbol: symbol;
  undefined: undefined;
  unknown: unknown;
};
export type ConvertSimpleTypeToName<Type extends SimpleTypes> =
  keyof NameToType extends infer Name ?
    Name extends keyof NameToType ?
      NameToType[Name] extends Type ?
        Name
      : never
    : never
  : never;
export type ConvertSimpleNameToType<Name extends SimpleTypeNames> =
  NameToType[Name];
