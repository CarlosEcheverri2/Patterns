import { useState } from "react";
import classNames from "classnames/bind";
import { FigureFactory } from "../../factory/figure.factory";
import { type TFigureFactory } from "../../interfaces/figure.interface";
import { EFigure } from "../../enum/figure";
import styles from "./factoryDemos.module.scss";

import { BUTTONS } from "../../constant/buttons.constant";

const cx = classNames.bind(styles);

const FactoryDemo = () => {
  const [figure, setFigure] = useState<TFigureFactory>(EFigure.CIRCLE);
  const FigureSelected = FigureFactory(figure);

  return (
    <div className={cx("factory-demo")}>
      <div className={cx("factory-demo__buttons")}>
        {BUTTONS.map(({ label, value }) => (
          <button
            key={value}
            className={cx("factory-demo__btn", { "factory-demo__btn--active": figure === value })}
            onClick={() => setFigure(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={cx("factory-demo__stage")}>
        <div key={figure} className={cx("factory-demo__shape")}>
          <FigureSelected />
        </div>
        <p className={cx("factory-demo__label")}>
          FigureFactory(<span>"{figure}"</span>)
        </p>
      </div>
    </div>
  );
};

export default FactoryDemo;
