import type { TPatterns } from "../modules/interface/patterButton";
import { Factory, Portal } from "./image.constant";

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
];
