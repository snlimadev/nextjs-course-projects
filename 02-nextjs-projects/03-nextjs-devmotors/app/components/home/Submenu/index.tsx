"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { X, Menu } from "lucide-react";
import { SubmenuProps } from "@/app/utils/types/submenu.type";
import styles from "./styles.module.scss";

export function Submenu({ submenu }: { submenu: SubmenuProps }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleResize = () => {
    if (window.innerWidth > 768) {
      setIsOpen(false);
    }
  };

  const handleMenuToggle = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className={styles.submenu}>
      <div onClick={handleMenuToggle} className={styles.submenuIcon}>
        <Menu size={34} color="#121212" />

        <span>Serviços</span>
      </div>

      <ul className={`${styles.ul} ${isOpen ? styles.open : ""}`}>
        {isOpen && (
          <button onClick={handleMenuToggle} className={styles.closeButton}>
            <X size={54} color="#121212" />
          </button>
        )}

        {submenu.objects.map((item) => (
          <li key={item.slug}>
            <Link href={`/post/${item.slug}`}>
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}