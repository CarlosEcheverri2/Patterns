import { useLocation, useNavigate } from "react-router";
import HomeIcon from "../../../assets/icons/HomeIcon";
import styles from "./backNav.module.scss";

const BackNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const patternName = location.pathname
    .split("/")
    .slice(-1)[0]
    .replace(/-/g, " ")
    .toUpperCase();

  return (
    <nav className={styles["back-nav"]}>
      <button
        className={styles["back-nav__button"]}
        onClick={() => navigate(-1)}
      >
        <HomeIcon />
        Home
      </button>
      <span className={styles["back-nav__pattern-name"]}>
        Patron {patternName}
      </span>
    </nav>
  );
};

export default BackNav;
