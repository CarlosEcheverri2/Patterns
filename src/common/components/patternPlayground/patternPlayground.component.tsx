import BackNav from "../backNav/backNav.component";
import type { TPatternsPlayground } from "../../interfaces/patternPlayground";
import styles from "./patternPlayground.module.scss";

const PatternPlayground = ({ showcase, demo }: TPatternsPlayground) => {
  return (
    <div className={styles["pattern-playground"]}>
      <BackNav />
      <section className={styles["pattern-playground__body"]}>
        <article className={styles["patter-sheet"]}>{showcase?.()}</article>
        <article className={styles["patter-sheet"]}>{demo?.()}</article>
      </section>
    </div>
  );
};

export default PatternPlayground;
