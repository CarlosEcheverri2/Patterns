import classNames from "classnames/bind";
import styles from "./strategyResume.module.scss";

const cx = classNames.bind(styles);

const kw = (t: string) => <span className={cx("kw")}>{t}</span>;
const str = (t: string) => <span className={cx("str")}>{t}</span>;
const typ = (t: string) => <span className={cx("typ")}>{t}</span>;
const fn = (t: string) => <span className={cx("fn")}>{t}</span>;
const cm = (t: string) => <span className={cx("cm")}>{t}</span>;

const StrategyResume = () => (
  <div className={cx("strategy-resume")}>
    <p className={cx("strategy-resume__description")}>
      El patrón <strong>Strategy</strong> define una familia de algoritmos, los
      encapsula y los hace intercambiables. El cliente selecciona en tiempo de
      ejecución qué estrategia aplicar sin cambiar el código que la usa,
      desacoplando el comportamiento de quien lo invoca.
    </p>

    <div className={cx("strategy-resume__blocks")}>
      <div className={cx("strategy-resume__block")}>
        <header className={cx("strategy-resume__block-header")}>
          <span className={cx("strategy-resume__block-tag")}>enum</span>
          <span className={cx("strategy-resume__block-file")}>match.ts</span>
        </header>
        <pre className={cx("strategy-resume__code")}>
          <code>
            {kw("export const enum ")} {typ("EMatch")} {"{"}
            {"\n"}
            {"  "}
            {typ("ADDITION")} {"= "}
            {str('"ADDITION"')},{"\n"}
            {"  "}
            {typ("SUBTRACTION")} {"= "}
            {str('"SUBTRACTION"')},{"\n"}
            {"  "}
            {typ("MULTIPLICATION")} {"= "}
            {str('"MULTIPLICATION"')},{"\n"}
            {"  "}
            {typ("DIVISION")} {"= "}
            {str('"DIVISION"')},{"\n"}
            {"}"}
          </code>
        </pre>
      </div>

      <div className={cx("strategy-resume__block")}>
        <header className={cx("strategy-resume__block-header")}>
          <span className={cx("strategy-resume__block-tag")}>types</span>
          <span className={cx("strategy-resume__block-file")}>
            figure.interface.ts
          </span>
        </header>
        <pre className={cx("strategy-resume__code")}>
          <code>
            {kw("import type ")}
            {"{ "}
            {typ("EMatch")} {"}"}
            {kw(" from ")} {str('"../enum/match"')}
            {";"}
            {"\n\n"}
            {kw("export type ")} {typ("TMatchStrategy")} {"= "} {typ("EMatch")}
            {";"}
            {"\n"}
            {kw("export type ")} {typ("TMatch")} {"= {"}
            {"\n"}
            {"  "}
            {"[key "}
            {kw("in ")} {typ("EMatch")}
            {"]: (a: "}
            {typ("number")}
            {", b: "}
            {typ("number")}
            {") => "}
            {typ("number")}
            {";"}
            {"\n}"}
          </code>
        </pre>
      </div>

      <div className={cx("strategy-resume__block")}>
        <header className={cx("strategy-resume__block-header")}>
          <span className={cx("strategy-resume__block-tag")}>strategy</span>
          <span className={cx("strategy-resume__block-file")}>
            Match.strategy.tsx
          </span>
        </header>
        <pre className={cx("strategy-resume__code")}>
          <code>
            {cm("// mapa de operación → función concreta")}
            {"\n"}
            {kw("const ")} {"matchOperations: "}
            {typ("TMatch")} {"= {"}
            {"\n"}
            {"  "}
            {"[EMatch."}
            {typ("ADDITION")}
            {"]:        "}
            {fn("addition")},{"\n"}
            {"  "}
            {"[EMatch."}
            {typ("SUBTRACTION")}
            {"]:     "}
            {fn("subtraction")},{"\n"}
            {"  "}
            {"[EMatch."}
            {typ("MULTIPLICATION")}
            {"]:  "}
            {fn("multiplication")},{"\n"}
            {"  "}
            {"[EMatch."}
            {typ("DIVISION")}
            {"]:       "}
            {fn("division")},{"\n"}
            {"}"}
            {";"}
            {"\n\n"}
            {kw("export const ")} {fn("matchStrategy")} {"\n"}
            {"  = (value: "}
            {typ("TMatchStrategy")}
            {", a: "}
            {typ("number")}
            {", b: "}
            {typ("number")}
            {") =>"}
            {"\n"}
            {"    matchOperations[value](a, b);"}
          </code>
        </pre>
      </div>

      <div className={cx("strategy-resume__block")}>
        <header className={cx("strategy-resume__block-header")}>
          <span className={cx("strategy-resume__block-tag")}>uso</span>
          <span className={cx("strategy-resume__block-file")}>
            strategyDemo.componen.tsx
          </span>
        </header>
        <pre className={cx("strategy-resume__code")}>
          <code>
            {kw("const ")}
            {"[operation, setOperation] = "}
            {fn("useState")}
            {"<"}
            {typ("TMatchStrategy")}
            {">"}
            {"\n"}
            {"  "}
            {"(EMatch."}
            {typ("ADDITION")}
            {");"}
            {"\n\n"}
            {cm("// la estrategia se selecciona en tiempo de ejecución")}
            {"\n"}
            {kw("const ")} {fn("result")} {"= "}
            {fn("matchStrategy")}
            {"(operation, a, b);"}
          </code>
        </pre>
      </div>
    </div>
  </div>
);

export default StrategyResume;
