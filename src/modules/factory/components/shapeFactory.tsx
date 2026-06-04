import type { ReactNode } from "react";
import Circle from "./circle/circle.component";
import Square from "./square/square.component";
import Triangle from "./triangle/triangle.component";

export type ShapeType = "circle" | "square" | "triangle";

const shapeFactory = (type: ShapeType): ReactNode => {
  const shapes: Record<ShapeType, ReactNode> = {
    circle: <Circle />,
    square: <Square />,
    triangle: <Triangle />,
  };
  return shapes[type];
};

export default shapeFactory;
