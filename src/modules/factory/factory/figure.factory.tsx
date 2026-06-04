import Circle from "../components/circle/circle.component";
import Square from "../components/square/square.component";
import Triangle from "../components/triangle/triangle.component";
import { EFigure } from "../enum/figure";
import type { TFigure, TFigureFactory } from "../interfaces/figure.interface";

const figure: TFigure = {
  [EFigure.CIRCLE]: Circle,
  [EFigure.SQUARE]: Square,
  [EFigure.TRIANGLE]: Triangle,
};

export const FigureFactory = (value: TFigureFactory) => figure[value];
