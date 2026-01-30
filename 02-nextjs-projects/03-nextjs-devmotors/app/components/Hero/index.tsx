import Image from "next/image";
import { ReactNode } from "react";
import styles from "./styles.module.scss";

interface HeroProps {
  heading: string;
  buttonUrl: string;
  buttonTitle: string;
  bannerUrl: string;
  icon: ReactNode;
}

export function Hero({
  heading,
  bannerUrl,
  buttonTitle,
  buttonUrl,
  icon
}: HeroProps) {
  return (
    <main className={styles.main}>
      <div className={styles.containerHero}>
        <h1 className={styles.title}>
          {heading}
        </h1>

        <a href={buttonUrl} target="_blank" className={styles.link}>
          {icon}

          {buttonTitle}
        </a>
      </div>

      <div className={styles.contentBanner}>
        <Image
          src={bannerUrl}
          alt={heading}
          preload
          quality={100}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.banner}
        />
      </div>
    </main>
  );
}