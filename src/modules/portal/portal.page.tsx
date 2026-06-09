import PatternPlayground from "../../common/components/patternPlayground/patternPlayground.component";
import PortalResume from "./components/portalResume/portalResume.component";
import PortalDemo from "./components/portalDemo/portalDemo.component";

const Portal = () => {
  return (
    <PatternPlayground
      showcase={() => <PortalResume />}
      demo={() => <PortalDemo />}
    />
  );
};

export default Portal;
