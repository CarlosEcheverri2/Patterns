import { EMatch } from "../enum/match";
import type { TMatch, TMatchStrategy } from "../interfaces/strategy.interface";
import { addition } from "../util/addition.util";
import { division } from "../util/division.util";
import { multiplication } from "../util/multiplication.util";
import { subtraction } from "../util/subtraction.util";

const matchOperations: TMatch = {
  [EMatch.ADDITION]: addition,
  [EMatch.SUBTRACTION]: subtraction,
  [EMatch.MULTIPLICATION]: multiplication,
  [EMatch.DIVISION]: division,
};

export const matchStrategy = (value: TMatchStrategy, a: number, b: number) =>
  matchOperations[value](a, b);
