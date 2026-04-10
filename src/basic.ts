// Basic Conditional
export type IfThenElse<I extends boolean, T, E> = I extends true ? T : E;

// Helper types
export type Extends<A, B> = A extends B ? true : false;
export type Equals<A, B> = IfThenElse<Extends<A, B>, Extends<B, A>, false>;
export type IsNever<A> = Extends<[A], [never]>;

export type Keys<T extends object> = keyof T;
export type Values<T extends object> = T[keyof T];

// Boolean Operators
export type Not<A extends boolean> = A extends true ? false : true;

export type And<A extends boolean, B extends boolean> =
  A extends true ? B : false;
export type Or<A extends boolean, B extends boolean> =
  A extends true ? true : B;
export type Xor<A extends boolean, B extends boolean> =
  A extends true ?
    B extends true ?
      false
    : true
  : B extends true ? true
  : false;

// Helper Types Variadic
type _ExtendsV<T extends any[], Counter extends number[] = []> = IfThenElse<
  Or<
    Equals<T["length"], Counter["length"]>,
    Equals<T["length"], [0, ...Counter]["length"]>
  >,
  true,
  T[Counter["length"]] extends T[[0, ...Counter]["length"]] ?
    _ExtendsV<T, [0, ...Counter]>
  : false
>;
type _EqualsV<T extends any[], Counter extends number[] = []> = IfThenElse<
  Or<
    Equals<T["length"], Counter["length"]>,
    Equals<T["length"], [0, ...Counter]["length"]>
  >,
  true,
  Equals<T[Counter["length"]], T[[0, ...Counter]["length"]]> extends true ?
    _ExtendsV<T, [0, ...Counter]>
  : false
>;
export type ExtendsV<T extends any[]> = _ExtendsV<T>;
export type EqualsV<T extends any[]> = _EqualsV<T>;

// Boolean Operators Variadic
type _AndV<T extends boolean[], Counter extends number[] = []> = IfThenElse<
  Equals<T["length"], Counter["length"]>,
  true,
  T[Counter["length"]] extends true ? _AndV<T, [0, ...Counter]> : false
>;
type _OrV<T extends boolean[], Counter extends number[] = []> = IfThenElse<
  Equals<T["length"], Counter["length"]>,
  false,
  T[Counter["length"]] extends true ? true : _OrV<T, [0, ...Counter]>
>;
export type AndV<T extends boolean[]> = _AndV<T>;
export type OrV<T extends boolean[]> = _OrV<T>;

type GuardT = [boolean, string];
export type Guard<G extends GuardT> = IfThenElse<G[0], G[1], {}>;
export type GuardV<Gs extends GuardT[]> = Gs extends [infer Cur extends GuardT, ...infer Rest extends GuardT[]] ? Guard<Cur> & GuardV<Rest> : Guard<Gs[0]>;