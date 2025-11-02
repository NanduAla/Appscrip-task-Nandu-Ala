import React from "react";
import styles from "../styles/ProductGrid.module.css";

export default function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  return (
    <div className={styles.pagination}>
      {pages.map((p) => (
        <button
          key={p}
          className={`${styles.pageBtn} ${
            current === p ? styles.activePage : ""
          }`}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
