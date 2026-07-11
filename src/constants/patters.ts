import type { TPatterns } from "../modules/interface/patterButton";
import { Factory, Portal, Strategy } from "./image.constant";

export const PATTERNS: TPatterns[] = [
  {
    name: "Factory",
    route: "/factory",
    image: Factory,
  },
  {
    name: "Portal",
    route: "/portal",
    image: Portal,
  },
  {
    name: "Strategy",
    route: "/strategy",
    image: Strategy,
  },
];
