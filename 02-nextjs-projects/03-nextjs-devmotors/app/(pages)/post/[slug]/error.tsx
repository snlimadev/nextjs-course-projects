"use client";

import Link from "next/link";
import styles from "./error.module.scss";

export default function Error() {
  return (
    <div className={styles.error}>
      <h1>Ops, página não encontrada!</h1>

      <Link href="/">
        Ir para a página inicial
      </Link>
    </div>
  );
}