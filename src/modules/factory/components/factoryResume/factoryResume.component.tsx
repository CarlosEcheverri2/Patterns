import classNames from "classnames/bind";
import styles from "./factoryResume.module.scss";

const cx = classNames.bind(styles);

const kw  = (t: string) => <span className={cx("kw")}>{t}</span>;
const str = (t: string) => <span className={cx("str")}>{t}</span>;
const typ = (t: string) => <span className={cx("typ")}>{t}</span>;
const fn  = (t: string) => <span className={cx("fn")}>{t}</span>;
const cm  = (t: string) => <span className={cx("cm")}>{t}</span>;

const FactoryResume = () => (
  <div className={cx("factory-resume")}>

    <p className={cx("factory-resume__description")}>
      El patrón <strong>Factory</strong> define una interfaz para crear objetos sin
      especificar su clase concreta. Delega la decisión de qué instanciar a una función
      centralizada, desacoplando la creación del uso y facilitando agregar nuevas
      variantes sin modificar el código existente.
    </p>

    <div className={cx("factory-resume__blocks")}>

      <div className={cx("factory-resume__block")}>
        <header className={cx("factory-resume__block-header")}>
          <span className={cx("factory-resume__block-tag")}>enum</span>
          <span className={cx("factory-resume__block-file")}>figure.ts</span>
        </header>
        <pre className={cx("factory-resume__code")}><code>
{kw("export const enum ")} {typ("EFigure")} {"{"}{"\n"}
{"  "}{typ("CIRCLE")}   {"= "}{str('"CIRCLE"')},{"\n"}
{"  "}{typ("SQUARE")}   {"= "}{str('"SQUARE"')},{"\n"}
{"  "}{typ("TRIANGLE")} {"= "}{str('"TRIANGLE"')},{"\n"}
{"}"}
        </code></pre>
      </div>

      <div className={cx("factory-resume__block")}>
        <header className={cx("factory-resume__block-header")}>
          <span className={cx("factory-resume__block-tag")}>interface</span>
          <span className={cx("factory-resume__block-file")}>figure.interface.ts</span>
        </header>
        <pre className={cx("factory-resume__code")}><code>
{kw("import type ")}{"{ "}{typ("EFigure")} {"}"}{kw(" from ")} {str('"../enum/figure"')}{";"}
{"\n\n"}
{kw("export type ")} {typ("TFigureFactory")} {"= "} {typ("EFigure")}{";"}
{"\n"}
{kw("export type ")} {typ("TFigure")} {"= {"}{"\n"}
{"  "}{"[key "}{kw("in ")} {typ("EFigure")}{"]: "} {typ("React.ComponentType")}{";"}
{"\n}"}
        </code></pre>
      </div>

      <div className={cx("factory-resume__block")}>
        <header className={cx("factory-resume__block-header")}>
          <span className={cx("factory-resume__block-tag")}>factory</span>
          <span className={cx("factory-resume__block-file")}>figure.factory.tsx</span>
        </header>
        <pre className={cx("factory-resume__code")}><code>
{cm("// mapa de tipo → componente")}{"\n"}
{kw("const ")} {"figure: "}{typ("TFigure")} {"= {"}{"\n"}
{"  "}{"[EFigure."}{typ("CIRCLE")}{"]:   "}{fn("Circle")},{"\n"}
{"  "}{"[EFigure."}{typ("SQUARE")}{"]:   "}{fn("Square")},{"\n"}
{"  "}{"[EFigure."}{typ("TRIANGLE")}{"]: "}{fn("Triangle")},{"\n"}
{"}"}{";"}
{"\n\n"}
{kw("export const ")} {fn("FigureFactory")} {"= (value: "}{typ("TFigureFactory")}{") =>"}{"\n"}
{"  "}{"figure[value]"}{";"}
        </code></pre>
      </div>

      <div className={cx("factory-resume__block")}>
        <header className={cx("factory-resume__block-header")}>
          <span className={cx("factory-resume__block-tag")}>uso</span>
          <span className={cx("factory-resume__block-file")}>factoryDemo.componen.tsx</span>
        </header>
        <pre className={cx("factory-resume__code")}><code>
{kw("const ")}{"[figure, setFigure] = "}{fn("useState")}{("<")}{typ("TFigureFactory")}{(">")}{"\n"}
{"  "}{"(EFigure."}{typ("CIRCLE")}{");"}
{"\n\n"}
{cm("// la factory devuelve el componente según el estado")}{"\n"}
{kw("const ")} {fn("FigureSelected")} {"= "}{fn("FigureFactory")}{("(figure);")}
{"\n\n"}
{kw("return ")} {"<"}{fn("FigureSelected")} {" />"}
        </code></pre>
      </div>

    </div>
  </div>
);

export default FactoryResume;
