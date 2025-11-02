// src/components/ProductGrid.js
import React, { useEffect, useState } from "react";
import Filters from "./Filters";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import styles from "../styles/ProductGrid.module.css";

/*
 Props:
  - initialProducts: array from SSR
*/
export default function ProductGrid({ initialProducts = [] }) {
  const [all, setAll] = useState([]); // expanded unique product list
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({ category: [], price: null });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const [page, setPage] = useState(1);
  const perPage = 12;

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // expand items client-side to create many unique entries for a fuller grid
  useEffect(() => {
    setLoading(true);
    const data = Array.isArray(initialProducts) ? initialProducts : [];
    // create 6 batches to expand quantity, but give unique ids and slightly jitter price
    const batches = 6;
    const expanded = [];
    for (let b = 0; b < batches; b++) {
      data.forEach((it, idx) => {
        const jitter = Number((Math.random() * 8).toFixed(2));
        expanded.push({
          ...it,
          id: it.id + b * 1000 + idx,
          title: `${it.title} ${b + 1}`,
          price: Number((Number(it.price) + jitter).toFixed(2)),
        });
      });
    }
    setAll(expanded);
    setFiltered(expanded);
    setLoading(false);
  }, [initialProducts]);

  // Apply filters/search/sort
  useEffect(() => {
    let res = [...all];

    // Category
    if (filters.category && filters.category.length > 0) {
      res = res.filter((p) => filters.category.includes(p.category));
    }

    // Price
    if (filters.price) {
      const [min, max] = filters.price.split("-").map(Number);
      res = res.filter((p) => p.price >= min && p.price <= max);
    }

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      res = res.filter((p) => p.title.toLowerCase().includes(q));
    }

    // Sort
    if (sort === "priceLowHigh") res.sort((a, b) => a.price - b.price);
    else if (sort === "priceHighLow") res.sort((a, b) => b.price - a.price);
    else if (sort === "az") res.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === "za") res.sort((a, b) => b.title.localeCompare(a.title));

    setFiltered(res);
    setPage(1);
  }, [all, filters, search, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const start = (page - 1) * perPage;
  const pageItems = filtered.slice(start, start + perPage);

  const clearFilters = () => setFilters({ category: [], price: null });

  if (loading) {
    return <div className={styles.loading}>Loading products...</div>;
  }

  return (
    <div className={styles.container}>
      {/* left sidebar (desktop) & sliding mobile */}
      <aside
        className={`${styles.sidebar} ${mobileFiltersOpen ? styles.open : ""}`}
        aria-hidden={!mobileFiltersOpen}
      >
        <Filters
          filters={filters}
          onChange={(f) => setFilters(f)}
          onClear={clearFilters}
          showClose={true}
          onClose={() => setMobileFiltersOpen(false)}
        />
      </aside>

      {/* main content */}
      <section className={styles.content}>
        <div className={styles.topbar}>
          <div className={styles.left}>
            <button
              className={styles.mobileFilterBtn}
              onClick={() => setMobileFiltersOpen(true)}
            >
              Filters
            </button>
            <div className={styles.count}>
              Showing {filtered.length ? Math.min(filtered.length, perPage) : 0} of {filtered.length} items
            </div>
          </div>

          <div className={styles.right}>
            <input
              type="text"
              placeholder="Search products..."
              className={styles.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={sort} onChange={(e) => setSort(e.target.value)} className={styles.sort}>
              <option value="default">Sort By</option>
              <option value="priceLowHigh">Price: Low → High</option>
              <option value="priceHighLow">Price: High → Low</option>
              <option value="az">A → Z</option>
              <option value="za">Z → A</option>
            </select>
          </div>
        </div>

        <div className={styles.grid}>
          {pageItems.length ? (
            pageItems.map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <div className={styles.noResults}>No products found.</div>
          )}
        </div>

        <div className={styles.paginationWrap}>
          <Pagination current={page} total={totalPages} onChange={(p) => setPage(p)} />
        </div>
      </section>
    </div>
  );
}
