import classNames from "classnames/bind";
import styles from "./portalResume.module.scss";

const cx = classNames.bind(styles);

const kw  = (t: string) => <span className={cx("kw")}>{t}</span>;
const str = (t: string) => <span className={cx("str")}>{t}</span>;
const typ = (t: string) => <span className={cx("typ")}>{t}</span>;
const fn  = (t: string) => <span className={cx("fn")}>{t}</span>;
const cm  = (t: string) => <span className={cx("cm")}>{t}</span>;

const PortalResume = () => (
  <div className={cx("portal-resume")}>

    <p className={cx("portal-resume__description")}>
      El patrón <strong>Portal</strong> permite renderizar un nodo hijo en un nodo
      DOM distinto al del componente padre. Rompe el flujo normal del árbol React
      para montar contenido —modales, tooltips, drawers— directamente en{" "}
      <code className={cx("portal-resume__inline-code")}>document.body</code>,
      evitando conflictos de <em>overflow</em> y <em>z-index</em> heredados.
    </p>

    <div className={cx("portal-resume__blocks")}>

      <div className={cx("portal-resume__block")}>
        <header className={cx("portal-resume__block-header")}>
          <span className={cx("portal-resume__block-tag")}>interface</span>
          <span className={cx("portal-resume__block-file")}>modal.interface.ts</span>
        </header>
        <pre className={cx("portal-resume__code")}><code>
{kw("export type ")} {typ("TModal")} {" = {"}{"\n"}
{"  "}{"className"}{kw("?: ")}{typ("string")}{";"}{"  "}{cm("// clase extra al contenedor")}{"\n"}
{"  "}{"children"}{kw(": ")}{typ("React.ReactNode")}{";"}{"  "}{"\n"}
{"  "}{"isOpen"}{kw(": ")}{typ("boolean")}{";"}{"  "}{"\n"}
{"  "}{"onClose"}{kw("?: ")}{"() => "}{typ("void")}{";"}{"  "}{"\n"}
{"}"}
        </code></pre>
      </div>

      <div className={cx("portal-resume__block")}>
        <header className={cx("portal-resume__block-header")}>
          <span className={cx("portal-resume__block-tag")}>portal</span>
          <span className={cx("portal-resume__block-file")}>modal.component.tsx</span>
        </header>
        <pre className={cx("portal-resume__code")}><code>
{kw("const ")} {fn("Modal")} {"= ({ isOpen, onClose, children }: "}{typ("TModal")}{") => {"}{"\n"}
{"  "}{kw("if ")}{"(!isOpen) "}{kw("return ")}{"null;"}{"\n\n"}
{"  "}{kw("return ")} {fn("ReactDOM")}{".createPortal("}{"\n"}
{"    "}{cm("// markup del modal")}{"\n"}
{"    "}{"<"}{fn("div")}{">{children}</"}{fn("div")}{">,"}{"\n"}
{"    "}{fn("document")}{".body"}{"\n"}
{"  "}{");"}{"\n"}
{"}"}{";"}
        </code></pre>
      </div>

      <div className={cx("portal-resume__block")}>
        <header className={cx("portal-resume__block-header")}>
          <span className={cx("portal-resume__block-tag")}>uso</span>
          <span className={cx("portal-resume__block-file")}>portalDemo.component.tsx</span>
        </header>
        <pre className={cx("portal-resume__code")}><code>
{kw("const ")}{"[isOpen, setIsOpen] = "}{fn("useState")}{("(")}{kw("false")}{(");")}{"\n\n"}
{cm("// el modal escapa del árbol y se monta en document.body")}{"\n"}
{kw("return ")}{"("}{"\n"}
{"  "}{"<"}{fn("div")}{">"}{cm("  {/* App */}")}{"\n"}
{"    "}{"<"}{fn("button")} {kw("onClick")}{"={() => "}{fn("setIsOpen")}{str("(true)")}{">"}{" Abrir "}{" </"}{fn("button")}{">"}{"\n"}
{"  </"}{fn("div")}{">"}{"\n"}
{"  "}{"<"}{fn("Modal")} {kw("isOpen")}{" ={isOpen} "}{kw("onClose")}{" ={() => "}{fn("setIsOpen")}{str("(false)")}{"}"}{">"}{"\n"}
{"    "}{cm("{/* contenido del modal */}")}{"\n"}
{"  </"}{fn("Modal")}{">"}{"\n"}
{")"}
        </code></pre>
      </div>

    </div>
  </div>
);

export default PortalResume;
