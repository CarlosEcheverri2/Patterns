import { BrowserRouter, Routes } from "react-router";
import { routes } from "../../routes";
import { Route } from "react-router";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map(({ path, component: Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
