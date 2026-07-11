import PatternPlayground from "../../common/components/patternPlayground/patternPlayground.component";
import StrategyDemo from "./components/strategyDemo/strategyDemo.componen";
import StrategyResume from "./components/strategyResume/strategyResume.component";

const Strategy = () => {
  return (
    <PatternPlayground
      showcase={() => <StrategyResume />}
      demo={() => <StrategyDemo />}
    />
  );
};

export default Strategy;
