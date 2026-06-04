import { Link } from "react-router";
import type { TPatterns } from "../../interface/patterButton";
import styles from "./pattersButton.module.scss";

const PattersButton = ({ pattern }: { pattern: TPatterns }) => {
  return (
    <Link to={pattern.route} className={styles["button-patterns"]}>
      <p>{pattern.name}</p>
      <img src={pattern.image} alt={pattern.name} />
    </Link>
  );
};

export default PattersButton;
