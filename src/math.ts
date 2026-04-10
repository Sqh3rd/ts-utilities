import type {
  And,
  Equals,
  EqualsV,
  Extends,
  GuardV,
  IfThenElse,
  Keys,
  Not,
  Or,
} from "./basic";
import type { ReverseTuple, SameLength } from "./tupel";

type Digits = {
  "0": 0;
  "1": 1;
  "2": 2;
  "3": 3;
  "4": 4;
  "5": 5;
  "6": 6;
  "7": 7;
  "8": 8;
  "9": 9;
};
type DigitUnions = {
  0: 0;
  1: DigitUnions[0] | 1;
  2: DigitUnions[1] | 2;
  3: DigitUnions[2] | 3;
  4: DigitUnions[3] | 4;
  5: DigitUnions[4] | 5;
  6: DigitUnions[5] | 6;
  7: DigitUnions[6] | 7;
  8: DigitUnions[7] | 8;
  9: DigitUnions[8] | 9;
};
type AdditionTable = {
  1: {
    1: 2;
    2: 3;
    3: 4;
    4: 5;
    5: 6;
    6: 7;
    7: 8;
    8: 9;
    9: 10;
  };
  2: {
    1: 3;
    2: 4;
    3: 5;
    4: 6;
    5: 7;
    6: 8;
    7: 9;
    8: 10;
    9: 11;
  };
  3: {
    1: 4;
    2: 5;
    3: 6;
    4: 7;
    5: 8;
    6: 9;
    7: 10;
    8: 11;
    9: 12;
  };
  4: {
    1: 5;
    2: 6;
    3: 7;
    4: 8;
    5: 9;
    6: 10;
    7: 11;
    8: 12;
    9: 13;
  };
  5: {
    1: 6;
    2: 7;
    3: 8;
    4: 9;
    5: 10;
    6: 11;
    7: 12;
    8: 13;
    9: 14;
  };
  6: {
    1: 7;
    2: 8;
    3: 9;
    4: 10;
    5: 11;
    6: 12;
    7: 13;
    8: 14;
    9: 15;
  };
  7: {
    1: 8;
    2: 9;
    3: 10;
    4: 11;
    5: 12;
    6: 13;
    7: 14;
    8: 15;
    9: 16;
  };
  8: {
    1: 9;
    2: 10;
    3: 11;
    4: 12;
    5: 13;
    6: 14;
    7: 15;
    8: 16;
    9: 17;
  };
  9: {
    1: 10;
    2: 11;
    3: 12;
    4: 13;
    5: 14;
    6: 15;
    7: 16;
    8: 17;
    9: 18;
  };
};
type SplitByDigits<T extends string> =
  T extends `${infer Cur}${infer Rest}` ?
    IfThenElse<
      Extends<Cur, Keys<Digits>>,
      [Cur extends Keys<Digits> ? Digits[Cur] : Cur, ...SplitByDigits<Rest>],
      SplitByDigits<Rest>
    >
  : [];

type StringifiedNumber<T extends string> = {
  isNegative: T extends `${infer Sign}${infer _}` ? Equals<Sign, "-"> : never;
  beforeComma: T extends `${infer Digits}.${infer _}` ? SplitByDigits<Digits>
  : SplitByDigits<T>;
  afterComma: T extends `${infer _}.${infer Digits}` ? SplitByDigits<Digits>
  : [];
};

export type ParseNumber<N extends number = number> = StringifiedNumber<`${N}`>;
type _ParseNumbers<T extends number[], Counter extends number[] = []> = Counter["length"] extends T["length"] ? [] : [ParseNumber<T[Counter["length"]]>, ..._ParseNumbers<T, [0, ...Counter]>];
export type ParseNumbers<T extends number[]> = _ParseNumbers<T>;

type CompareDigit<A extends number, B extends number> =
  DigitUnions[A & keyof DigitUnions] extends infer UnionA ?
    DigitUnions[B & keyof DigitUnions] extends infer UnionB ?
      UnionA & UnionB extends infer Min ?
        UnionA | UnionB extends infer Max ?
          Equals<Min, Max> extends true ? 0
          : Equals<Max, UnionA> extends true ? 1
          : -1
        : never
      : never
    : never
  : never;

/**
 * Assumes that both tuples are of the same length and ordered descending by significance
 */
type CompareDigitsRecursively<
  A extends number[],
  B extends number[],
  Counter extends number[] = [],
> =
  SameLength<A, Counter> extends true ? 0
  : CompareDigit<A[Counter["length"]], B[Counter["length"]]> extends (
    infer Result
  ) ?
    Result extends 0 ?
      CompareDigitsRecursively<A, B, [0, ...Counter]>
    : Result
  : never;

type CompareDigits<A extends number[], B extends number[]> = IfThenElse<
  Equals<A["length"], B["length"]>,
  CompareDigitsRecursively<A, B>,
  IfThenElse<Equals<A[B["length"]], undefined>, -1, 1>
>;
type CompareParsedNumbers<A extends ParseNumber, B extends ParseNumber> =
  CompareDigits<A["beforeComma"], B["beforeComma"]> extends infer Result ?
    IfThenElse<
      Equals<Result, 0>,
      CompareDigits<A["afterComma"], B["afterComma"]>,
      Result
    >
  : never;

type _Compare<A extends ParseNumber, B extends ParseNumber> = IfThenElse<
  Equals<A, B>,
  0,
  IfThenElse<
    A["isNegative"],
    IfThenElse<B["isNegative"], CompareParsedNumbers<B, A>, -1>,
    IfThenElse<B["isNegative"], 1, CompareParsedNumbers<A, B>>
  >
>;

export type Compare<A extends number, B extends number> = _Compare<
  ParseNumber<A>,
  ParseNumber<B>
>;
export type LessThan<A extends number, B extends number> = Equals<Compare<A, B>, -1>;
export type LessThanOrEqual<A extends number, B extends number> = Not<Equals<Compare<A, B>, 1>>;
export type GreaterThan<A extends number, B extends number> = Equals<Compare<A, B>, 1>;
export type GreaterThanOrEqual<A extends number, B extends number> = Not<Equals<Compare<A, B>, -1>>;
export type SameSign<A extends number, B extends number> = Equals<ParseNumber<A>["isNegative"], ParseNumber<B>["isNegative"]>;
export type Absolute<A extends number> = ;

type SortDirection = "asc" | "desc";
type IsInOrder<A extends number, B extends number, Direction extends SortDirection> = IfThenElse<Equals<Direction, "asc">, LessThanOrEqual<A, B>, GreaterThanOrEqual<A, B>>;
type BubbleSort<T extends number[], Direction extends SortDirection> = T extends [infer A extends number, infer B extends number, ...infer R extends number[]] ? IfThenElse<IsInOrder<A, B, Direction>, [A, ...BubbleSort<[B, ...R], Direction>], [B, ...BubbleSort<[A, ...R], Direction>]> : T extends [infer A extends number, infer B extends number] ? IfThenElse<IsInOrder<A, B, Direction>, [A, B], [B, A]> : T;
type IsSorted<T extends number[], Direction extends SortDirection> = T extends [infer A extends number, infer B extends number, ...infer R extends number[]] ? IfThenElse<IsInOrder<A, B, Direction>, IsSorted<[B, ...R], Direction>, false> : T extends [infer A extends number, infer B extends number] ? IsInOrder<A, B, Direction> : true;
type _Sort<T extends number[], Direction extends SortDirection, Counter extends number[] = []> = Counter["length"] extends 30 ? "Maximum Recursion Depth reached" & T : BubbleSort<T, Direction> extends infer Result extends number[]? IsSorted<Result, Direction> extends true ? Result : _Sort<Result, Direction, [0, ...Counter]> : never
export type Sort<T extends number[], Direction extends SortDirection = "desc"> = _Sort<T, Direction>;
type SortTest = Sort<[1, 5, 3, 2, 4], "asc">

export type Max<A extends number, B extends number> = IfThenElse<GreaterThan<A, B>, A, B>;
type _MaxV<M extends number, T extends number[]> = T extends [infer Contender extends number, ...infer Rest extends number[]] ? _MaxV<Max<Contender, M>, Rest> : Max<T[0], M>;
export type MaxV<T extends number[]> = IfThenElse<Equals<T["length"], 0>, never, _MaxV<T[0], T>>;
type MaxVTest = MaxV<[1, 2, 3, 5, 4]>;

type SplitDirection = "f" | "b";
type SplitStart<T extends any[], Start extends number, Direction extends SplitDirection, Count extends number[]> = IfThenElse<Equals<Count["length"], Start>, IfThenElse<Equals<Direction, "f">, T, []>, Direction extends "f" ? T extends [infer _, ...infer Rest extends any[]] ? SplitStart<Rest, Start, Direction, [0, ...Count]> : T : T extends [...infer Rest extends any[], infer _] ? [...SplitStart<Rest, Start, Direction, [0, ...Count]>, _] : T>;
type SplitEnd<T extends any[], End extends number, Direction extends SplitDirection, Count extends number[]> = IfThenElse<Equals<Count["length"], End>, T, IfThenElse<Equals<Direction, "f">, T extends [infer Cur, ...infer Rest extends any[]] ? [Cur, ...SplitEnd<Rest, End, Direction, [0, ...Count]>] : T, T extends [...infer Rest extends any[], infer _] ? SplitEnd<Rest, End, Direction, [0, ...Count]> : T>>;
export type Split<T extends any[], Start extends number, End extends number> = 
GuardV<[[GreaterThanOrEqual<Start, T["length"]>, "Start has to be less than length of T"], [GreaterThanOrEqual<End, T["length"]>, "End has to be less than length of T"], [
  Not<SameSign<Start, End>>, "Start and End have to have the same sign"
]]> &
`${Start}` extends `-${infer N extends number}` ? SplitStart<T, N, "b", []> : SplitStart<T, Start, "f", []>;

type SplitTest = Split<[1, 2, 3, 4], -1, 4>

type AddDigits<A extends number, B extends number> =
  A extends 0 ? B
  : B extends 0 ? A
  : AdditionTable[A & keyof AdditionTable][B & keyof AdditionTable];
type ConvertResultToMajorMinor<Result extends number> =
  `${Result}` extends (
    `${infer Major extends number}${infer Minor extends number}`
  ) ?
    { Major: Major; Minor: Minor }
  : { Major: 0; Minor: Result };
type AddDigitArrays<
  A extends number[],
  B extends number[],
  Remainder extends number = 0,
  Counter extends number[] = [],
> = IfThenElse<
  And<LessThanOrEqual<A["length"], Counter["length"]>, LessThanOrEqual<B["length"], Counter["length"]>>,
  IfThenElse<Equals<Remainder, 0>, [], [Remainder]>,
  IfThenElse<
    Equals<A[Counter["length"]], undefined>,
    ConvertResultToMajorMinor<
      AddDigits<Remainder, B[Counter["length"]]>
    > extends (
      { Major: infer Major extends number; Minor: infer Minor extends number }
    ) ?
      [Minor, ...AddDigitArrays<A, B, Major, [0, ...Counter]>]
    : never,
    ConvertResultToMajorMinor<AddDigits<Remainder, A[Counter["length"]]>> extends (
      { Major: infer Major extends number; Minor: infer Minor extends number }
    ) ?
      IfThenElse<
        Equals<B[Counter["length"]], undefined>,
          [Minor, ...AddDigitArrays<A, B, Major, [0, ...Counter]>],
          ConvertResultToMajorMinor<AddDigits<Minor, B[Counter["length"]]>> extends (
      { Major: infer SecondMajor extends number; Minor: infer SecondMinor extends number }) ?
              [
                SecondMinor,
                ...AddDigitArrays<
                  A,
                  B,
                  AddDigits<Major, SecondMajor>,
                  [0, ...Counter]
                >,
              ]
          : never
      >
    : never
  >
>;

type _RecursivelyAddDigitsFromMultipleNumbers<
  T extends number[][],
  Counter extends number[] = [],
> =
  Or<
    Equals<T["length"], Counter["length"]>,
    Equals<T["length"], [0, ...Counter]["length"]>
  > extends true ?
    T[Counter["length"]] extends infer Result extends number[] ?
      [Result]
    : []
  : [
      AddDigitArrays<T[Counter["length"]], T[[0, ...Counter]["length"]]>,
      ..._RecursivelyAddDigitsFromMultipleNumbers<T, [0, 0, ...Counter]>,
    ];
type RecursivelyAddDigitsFromMultipleNumbers<T extends number[][]> =
  _RecursivelyAddDigitsFromMultipleNumbers<T> extends (
    infer Result extends number[][]
  ) ?
    IfThenElse<
      Equals<Result["length"], 1>,
      Result[0],
      _RecursivelyAddDigitsFromMultipleNumbers<Result>
    >
  : never;
//type AddBeforeCommaDigits<T extends ParseNumber[]> = ;
//type _AddV<T extends number[], Counter extends number[] = []> = ;
//type AddV<T extends number[]> = ;
//type Add<A extends number, B extends number> = IfThenElse<Equals<A, 0>, B, IfThenElse<Equals<B, 0>, A, _Add<>>;


type GetAfterCommaDigits<T extends ParseNumber[]> = T extends [infer Cur extends ParseNumber, ...infer Rest extends ParseNumber[]] ? 
[ReverseTuple<Cur["afterComma"]>, ...GetAfterCommaDigits<Rest>] : [ReverseTuple<T[0]["afterComma"]>];
type AddAfterCommaDigits<T extends ParseNumber[]> = RecursivelyAddDigitsFromMultipleNumbers<GetAfterCommaDigits<T>> extends infer Result extends number[] ? IfThenElse<LessThanOrEqual<Result["length"], MaxV<GetAfterCommaDigits<T>>>, { afterComma: Result, beforeComma: []}, > : never;
type _AddV<T extends ParseNumber[]> = ;
export type AddV<T extends number[]> = _AddV<ParseNumbers<T>>;
export type Add<A extends number, B extends number> = AddV<[ParseNumber<A>, ParseNumber<B>]>;

type T = AddAfterCommaDigits<[ParseNumber<5>, ParseNumber<10>]>