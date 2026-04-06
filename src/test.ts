import { Equals } from "./basic";

export type Assert<T extends true> = T;
export type AssertV<T extends true[]> = T;

export type Expect<A, B extends A> = Equals<A, B>;