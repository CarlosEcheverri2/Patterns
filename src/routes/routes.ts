import type { FC } from "react";
import { mapRoutes } from "./mapRoutes";
import { Home, Factory, Portal, Strategy } from "./lazyComponents";

type TRoutes = {
  path: string;
  component: FC<{}>;
};

export const routes: TRoutes[] = [
  {
    path: mapRoutes.home,
    component: Home,
  },
  {
    path: mapRoutes.factory,
    component: Factory,
  },
  {
    path: mapRoutes.portal,
    component: Portal,
  },
  {
    path: mapRoutes.strategy,
    component: Strategy,
  },
];
