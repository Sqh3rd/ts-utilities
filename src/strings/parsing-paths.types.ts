import { Equals } from "../basic";
import {
  ConvertSimpleNameToType,
  SimpleTypeNames,
  SimpleTypes,
} from "../simple.types";
import { Filter } from "../tupel";

type Route = {
  path: string[];
  queryParams: Record<string, SimpleTypes>;
  pathParams: Record<string, SimpleTypes>;
};

type MergeParams<A extends object, B extends object> =
  Equals<A, {}> extends true ? B
  : Equals<B, {}> extends true ? A
  : {
      [Key in keyof A | keyof B]: Key extends keyof A ?
        Key extends keyof B ?
          A[Key] extends any[] ?
            B[Key] extends any[] ?
              [...A[Key], ...B[Key]]
            : [...A[Key], B[Key]]
          : B[Key] extends any[] ? [A[Key], ...B[Key]]
          : [A[Key], B[Key]]
        : A[Key]
      : B[Key & keyof B];
    };
type ParseParam<S extends string> =
  S extends `${infer Param}=${infer Type extends SimpleTypeNames}` ?
    { [Key in Param]: ConvertSimpleNameToType<Type> }
  : S extends `${infer Param}=${infer _}` ? { [Key in Param]: string }
  : { [Key in S]: string };
type ParseQueryParams<S extends string, QueryParams extends object = {}> =
  S extends `${infer Param}&${infer Rest}` ?
    ParseQueryParams<Rest, MergeParams<QueryParams, ParseParam<Param>>>
  : MergeParams<QueryParams, ParseParam<S>>;
type ParsePath<
  S extends string,
  Path extends string[] = [],
  PathParams extends object = {},
> =
  S extends `${infer First}/${infer Rest}` ?
    First extends `[${infer Param}]` ?
      ParseParam<Param> extends infer ParsedParam extends object ?
        ParsePath<
          Rest,
          [...Path, `[${keyof ParsedParam & string}]`],
          MergeParams<PathParams, ParsedParam>
        >
      : never
    : ParsePath<Rest, [...Path, First], PathParams>
  : S extends `[${infer Param}]` ?
    ParseParam<Param> extends infer ParsedParam extends object ?
      {
        path: Filter<[...Path, `[${keyof ParsedParam & string}]`], "">;
        pathParams: MergeParams<PathParams, ParsedParam>;
      }
    : never
  : {
      path: Filter<[...Path, S], "">;
      pathParams: PathParams;
    };
type RouteFromString<S extends string> =
  S extends `${infer Path extends string}?${infer Query extends string}` ?
    ParsePath<Path> & {
      queryParams: ParseQueryParams<Query>;
    }
  : ParsePath<S>;

const parseRouteFromString = <S extends string>(route: S): RouteFromString<S> =>
  ({
    path: [],
    pathParams: {},
    queryParams: {},
  }) as unknown as RouteFromString<S>;

const t = parseRouteFromString(
  "/api/v2/user/[id=number]/[id=string]/[id=string]?disabled=boolean&disabled=string",
);
