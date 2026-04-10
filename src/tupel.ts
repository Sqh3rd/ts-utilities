import type { Equals } from "./basic";

export type SameLength<A extends any[], B extends any[]> = Equals<
  A["length"],
  B["length"]
>;

type _ReverseTuple<T extends any[]> =
T extends [infer Cur, ...infer Rest] ?
  [..._ReverseTuple<Rest>, Cur] : T;

export type ReverseTuple<T extends any[]> = _ReverseTuple<T>;

type T = _ReverseTuple<[1, 2, 3]>