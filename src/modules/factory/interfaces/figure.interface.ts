import type { EFigure } from "../enum/figure";

export type TFigureFactory = EFigure;
export type TFigure = {
  [key in EFigure]: React.ComponentType;
};
