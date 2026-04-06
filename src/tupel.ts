import type { Equals } from "./basic";

export type SameLength<A extends any[], B extends any[]> = Equals<
  A["length"],
  B["length"]
>;

type _ReverseTuple<T extends any[], Counter extends number[] = []> =
  SameLength<T, Counter> extends true ? []
  : [..._ReverseTuple<T, [0, ...Counter]>, T[Counter["length"]]];

export type ReverseTuple<T extends any[]> = _ReverseTuple<T>;
