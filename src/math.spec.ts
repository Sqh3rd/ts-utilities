import { Equals, EqualsV } from "./basic";
import { Compare, ParseNumber } from "./math";
import { Assert, AssertV, Expect } from "./test";
import { SameLength } from "./tupel";

// #region Parse Numbers
{
  type data = [
    ParseNumber<10>,
    ParseNumber<1_0>,
    ParseNumber<1e1>,
    ParseNumber<0b1010>,
    ParseNumber<0o12>,
    ParseNumber<0xa>,
  ];

  type verify = AssertV<
    [
      EqualsV<data>,
      Equals<data[0]["isNegative"], false>,
      Equals<data[0]["beforeComma"], [1, 0]>,
      Equals<data[0]["afterComma"], []>,
      Equals<ParseNumber<-10.05>["isNegative"], true>,
      Equals<ParseNumber<-10.05>["beforeComma"], [1, 0]>,
      Equals<ParseNumber<-10.05>["afterComma"], [0, 5]>,
    ]
  >;
}
// #endregion

// #region Compare
type InnerCompareAll<
  Cur extends number,
  T extends number[],
  Counter extends number[] = [],
> =
  SameLength<T, Counter> extends true ? []
  : [
      Compare<Cur, T[Counter["length"]]>,
      ...InnerCompareAll<Cur, T, [0, ...Counter]>,
    ];
type CompareAll<T extends number[], Counter extends number[] = []> =
  SameLength<T, Counter> extends true ? []
  : [
      InnerCompareAll<T[Counter["length"]], T>,
      ...CompareAll<T, [0, ...Counter]>,
    ];

// Naturals
{
  type data = [
    0,
    1,
    10,
    15,
  ];

  type verify = Assert<
    Expect<
      [[0, -1, -1, -1], [1, 0, -1, -1], [1, 1, 0, -1], [1, 1, 1, 0]],
      CompareAll<data>
    >
  >;
}

// Integers
{
  type data = [
    0,
    -5,
    -10,
    -15,
  ];

  type verify = Assert<
    Expect<
      [[0, 1, 1, 1], [-1, 0, 1, 1], [-1, -1, 0, 1], [-1, -1, -1, 0]],
      CompareAll<data>
    >
  >;
}

// Rationals
{
  type data = [
    0.5,
    -0.5,
    0.51,
    -0.51,
    -0.52,
    1,
    -1,
    1.5,
    -1.5,
  ];

  type verify = Assert<
    Expect<
      [
        [0, 1, -1, 1, 1, -1, 1, -1, 1],
        [-1, 0, -1, 1, 1, -1, 1, -1, 1],
        [1, 1, 0, 1, 1, -1, 1, -1, 1],
        [-1, -1, -1, 0, 1, -1, 1, -1, 1],
        [-1, -1, -1, -1, 0, -1, 1, -1, 1],
        [1, 1, 1, 1, 1, 0, 1, -1, 1],
        [-1, -1, -1, -1, -1, -1, 0, -1, 1],
        [1, 1, 1, 1, 1, 1, 1, 0, 1],
        [-1, -1, -1, -1, -1, -1, -1, -1, 0],
      ],
      CompareAll<data>
    >
  >;
}
// #endregion
