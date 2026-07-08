import { lazy } from "react";

export const Home = lazy(() => import("../modules/home/home.page"));
export const Factory = lazy(() => import("../modules/factory/factory.page"));
export const Portal = lazy(() => import("../modules/portal/portal.page"));
export const Strategy = lazy(() => import("../modules/strategy/strategy.page"));
