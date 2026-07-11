import type { EMatch } from "../enum/match";

export type TMatchStrategy = EMatch;
export type TMatch = {
  [key in EMatch]: (a: number, b: number) => number;
};
