import PatternPlayground from "../../common/components/patternPlayground/patternPlayground.component";
import FactoryDemo from "./components/factoryDemo/factoryDemo.componen";
import FactoryResume from "./components/factoryResume/factoryResume.component";

const Factory = () => {
  return (
    <PatternPlayground
      showcase={() => <FactoryResume />}
      demo={() => <FactoryDemo />}
    />
  );
};

export default Factory;
