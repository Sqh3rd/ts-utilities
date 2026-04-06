type Operator<T = unknown, R = unknown> = (arg: T) => R;

type _PipedOperators<Operators extends Operator[], Counter extends number[] = []> = ;
type PipedOperators<T, R, Operators extends Operator[]> = ;

type Pipeline<T, R, Operators extends Operator[]> = PipedOperators<T, R, Operators>;