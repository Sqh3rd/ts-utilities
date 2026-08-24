import type { Equals } from "./basic";

export type SameLength<A extends any[], B extends any[]> = Equals<
  A["length"],
  B["length"]
>;

type _ReverseTuple<T extends any[]> =
  T extends [infer Cur, ...infer Rest] ? [..._ReverseTuple<Rest>, Cur] : T;

export type ReverseTuple<T extends any[]> = _ReverseTuple<T>;
export type Pop<T extends any[]> =
  T extends [infer First, ...infer Rest extends any[]] ? Rest : [];
export type Filter<T extends any[], F extends any> =
  T extends [] ? []
  : T[0] extends F ? Filter<Pop<T>, F>
  : [T[0], ...Filter<Pop<T>, F>];
type T = _ReverseTuple<[1, 2, 3]>;

