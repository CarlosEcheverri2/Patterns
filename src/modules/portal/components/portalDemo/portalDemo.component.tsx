import { useState } from "react";
import classNames from "classnames/bind";
import Modal from "../../../../common/components/modal/modal.component";
import styles from "./portalDemo.module.scss";

const cx = classNames.bind(styles);

const PortalDemo = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={cx("portal-demo")}>
      <div className={cx("portal-demo__scene")}>
        <div className={cx("portal-demo__parent")}>
          <span className={cx("portal-demo__tag")}>{"<App>"}</span>
          <button
            className={cx("portal-demo__trigger")}
            onClick={() => setIsOpen(true)}
          >
            Abrir Modal
          </button>
          <span className={cx("portal-demo__tag")}>{"</App>"}</span>
          <div className={cx("portal-demo__child")}>
            <span className={cx("portal-demo__tag")}>{"<PortalDemo />"}</span>
          </div>
        </div>

        <div className={cx("portal-demo__flow")}>
          <span className={cx("portal-demo__flow-label")}>
            createPortal escapa del árbol DOM
          </span>
          <div className={cx("portal-demo__arrow")} />
        </div>

        <div
          className={cx("portal-demo__body", {
            "portal-demo__body--active": isOpen,
          })}
        >
          <span className={cx("portal-demo__tag")}>document.body</span>
          <span className={cx("portal-demo__body-status")}>
            {isOpen ? "Modal montado aquí ✓" : "Portal target"}
          </span>
        </div>
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <div className={cx("portal-demo__modal")}>
          <h3 className={cx("portal-demo__modal-title")}>React Portal</h3>
          <p className={cx("portal-demo__modal-text")}>
            Este modal fue renderizado directamente en{" "}
            <code className={cx("portal-demo__code")}>document.body</code>,
            escapando del árbol de componentes que lo invocó.
          </p>
          <div className={cx("portal-demo__snippet")}>
            <span className={cx("portal-demo__snippet-line")}>
              <span className={cx("portal-demo__kw")}>ReactDOM</span>
              <span className={cx("portal-demo__punct")}>.createPortal(</span>
            </span>
            <span
              className={cx(
                "portal-demo__snippet-line",
                "portal-demo__snippet-line--indent",
              )}
            >
              <span className={cx("portal-demo__var")}>children</span>
              <span className={cx("portal-demo__punct")}>,</span>
            </span>
            <span
              className={cx(
                "portal-demo__snippet-line",
                "portal-demo__snippet-line--indent",
              )}
            >
              <span className={cx("portal-demo__kw")}>document</span>
              <span className={cx("portal-demo__punct")}>.body</span>
            </span>
            <span className={cx("portal-demo__snippet-line")}>
              <span className={cx("portal-demo__punct")}>{")"}</span>
            </span>
          </div>
          <button
            className={cx("portal-demo__modal-close")}
            onClick={() => setIsOpen(false)}
          >
            Cerrar
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default PortalDemo;
