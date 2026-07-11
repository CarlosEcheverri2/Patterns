// @ts-nocheck
import { EMatch } from "../enum/match";
import type { TMatchStrategy } from "../interfaces/strategy.interface";

export const BUTTONS: {
  label: string;
  value: TMatchStrategy;
  symbol: string;
}[] = [
  { label: "Suma", value: EMatch.ADDITION, symbol: "+" },
  { label: "Resta", value: EMatch.SUBTRACTION, symbol: "−" },
  { label: "Multiplicación", value: EMatch.MULTIPLICATION, symbol: "×" },
  { label: "División", value: EMatch.DIVISION, symbol: "÷" },
];
