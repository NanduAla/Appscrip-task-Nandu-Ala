import React, { useState, useEffect } from "react";
import styles from "../styles/Filters.module.css"; 

const CATEGORIES = [
  { label: "Men's Clothing", value: "men's clothing" },
  { label: "Women's Clothing", value: "women's clothing" },
  { label: "Jewelery", value: "jewelery" },
  { label: "Electronics", value: "electronics" },
];

const PRICE_RANGES = [
  { label: "All", value: null },
  { label: "Under $50", value: "0-50" },
  { label: "$50 - $100", value: "50-100" },
  { label: "$100 - $200", value: "100-200" },
  { label: "Above $200", value: "200-100000" },
];

export default function Filters({
  filters = { category: [], price: null },
  onChange = () => {},
  onClear = () => {},
  showClose = false,
  onClose = () => {},
}) {
  const [local, setLocal] = useState({
    category: Array.isArray(filters.category) ? [...filters.category] : [],
    price: filters.price ?? null,
  });

  useEffect(() => {
    setLocal({
      category: Array.isArray(filters.category) ? [...filters.category] : [],
      price: filters.price ?? null,
    });
  }, [filters]);

  const toggleCategory = (value) => {
    const exists = local.category.includes(value);
    const nextCats = exists ? local.category.filter((c) => c !== value) : [...local.category, value];
    const next = { ...local, category: nextCats };
    setLocal(next);
    onChange(next);
  };

  const setPrice = (value) => {
    const next = { ...local, price: local.price === value ? null : value };
    setLocal(next);
    onChange(next);
  };

  const handleClear = () => {
    const cleared = { category: [], price: null };
    setLocal(cleared);
    onClear();
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.headerRow}>
        <h3 className={styles.header}>Filters</h3>
        {showClose && (
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close filters">✕</button>
        )}
      </div>

      <div className={styles.actions}>
        <button className={styles.clearBtn} onClick={handleClear}>Clear All</button>
      </div>

      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>Category</h4>
        {CATEGORIES.map((c) => (
          <label key={c.value} className={styles.option}>
            <input
              type="checkbox"
              checked={local.category.includes(c.value)}
              onChange={() => toggleCategory(c.value)}
            />
            <span>{c.label}</span>
          </label>
        ))}
      </div>

      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>Price</h4>
        {PRICE_RANGES.map((p) => (
          <label key={String(p.value)} className={styles.option}>
            <input
              type="radio"
              name="price"
              checked={local.price === p.value}
              onChange={() => setPrice(p.value)}
            />
            <span>{p.label}</span>
          </label>
        ))}
      </div>
    </aside>
  );
}
