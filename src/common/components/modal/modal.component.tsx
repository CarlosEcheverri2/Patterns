import ReactDom from "react-dom";
import CloseIcon from "../../../assets/icons/CloseIcon";
import type { TModal } from "./interfaces/modal.interface";
import styles from "./modal.module.scss";

const Modal = ({ className, children, isOpen, onClose }: TModal) => {
  if (!isOpen) return null;

  return ReactDom.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.container} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose} aria-label="Cerrar">
          <CloseIcon />
        </button>
        <div className={`${styles.modal}${className ? ` ${className}` : ""}`}>
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
