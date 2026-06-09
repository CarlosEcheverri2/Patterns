import { PATTERNS } from "../../constants/patters";
import PattersButton from "./pattersButton/pattersButton.component";
import styles from "./home.module.scss";

const Home = () => {
  return (
    <div className={styles.home}>
      <h1>Patrones de diseño</h1>
      <section className={styles["patterns-section"]}>
        {PATTERNS.map((pattern) => (
          <PattersButton key={pattern.name} pattern={pattern} />
        ))}
      </section>
    </div>
  );
};

export default Home;
