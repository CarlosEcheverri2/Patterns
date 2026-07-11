import classNames from "classnames/bind";
import styles from "./strategyDemos.module.scss";
import { useState } from "react";
import { EMatch } from "../../enum/match";
import { matchStrategy } from "../../strategy/Match.strategy";
import type { TMatchStrategy } from "../../interfaces/strategy.interface";
import { BUTTONS } from "../../constant/buttons.constant";

const cx = classNames.bind(styles);

const StrategyDemo = () => {
  const [firstValue, setFirstValue] = useState(8);
  const [secondValue, setSecondValue] = useState(4);
  const [operation, setOperation] = useState<TMatchStrategy>(EMatch.ADDITION);

  const result = matchStrategy(operation, firstValue, secondValue);
  const activeBtn = BUTTONS.find((b) => b.value === operation);

  const displayResult = isNaN(result)
    ? "NaN"
    : !isFinite(result)
      ? "∞"
      : Number.isInteger(result)
        ? result
        : parseFloat(result.toFixed(4));

  return (
    <div className={cx("strategy-demo")}>
      <div className={cx("strategy-demo__buttons")}>
        {BUTTONS.map(({ label, value, symbol }) => (
          <button
            key={value}
            className={cx("strategy-demo__btn", {
              "strategy-demo__btn--active": operation === value,
            })}
            onClick={() => setOperation(value)}
          >
            <span className={cx("strategy-demo__btn-symbol")}>{symbol}</span>
            {label}
          </button>
        ))}
      </div>

      <div className={cx("strategy-demo__stage")}>
        <div className={cx("strategy-demo__equation")}>
          <input
            type="number"
            className={cx("strategy-demo__input")}
            value={firstValue}
            onChange={(e) => setFirstValue(Number(e.target.value))}
            onFocus={(e) => e.target.select()}
          />
          <span key={operation} className={cx("strategy-demo__operator")}>
            {activeBtn?.symbol}
          </span>
          <input
            type="number"
            className={cx("strategy-demo__input")}
            value={secondValue}
            onChange={(e) => setSecondValue(Number(e.target.value))}
            onFocus={(e) => e.target.select()}
          />
          <span className={cx("strategy-demo__equals")}>=</span>
          <span className={cx("strategy-demo__result")}>{displayResult}</span>
        </div>

        <p className={cx("strategy-demo__label")}>
          matchStrategy(<span>"{operation}"</span>, {firstValue}, {secondValue})
        </p>
      </div>
    </div>
  );
};

export default StrategyDemo;
