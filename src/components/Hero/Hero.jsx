import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Bijoya</h1>
        <p className={styles.description}>
         Hi! I’m a full-stack developer who loves working with React and Node.js. I enjoy creating smooth user experiences and powerful back-end logic. Always happy to connect — feel free to reach out!
        </p>
        <a href="mailto:bijoya.sarkar@g.bracu.ac.bd" className={styles.contactBtn}>
  Contact Me
</a>
      </div>
      <img
        src={getImageUrl("hero/heroImage1.jpg")}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
