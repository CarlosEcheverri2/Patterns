import { EFigure } from "../enum/figure";
import type { TFigureFactory } from "../interfaces/figure.interface";

export const BUTTONS: { label: string; value: TFigureFactory }[] = [
  { label: "Círculo", value: EFigure.CIRCLE },
  { label: "Cuadrado", value: EFigure.SQUARE },
  { label: "Triángulo", value: EFigure.TRIANGLE },
];
