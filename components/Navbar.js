import React, { useState } from "react";
import Link from "next/link";
import {
  FiMenu,
  FiX,
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiUser,
} from "react-icons/fi";
import styles from "../styles/Navbar.module.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/" className={styles.logoLink}>
            <img
              src="/logo.png"
              alt="Logo"
              className={styles.logoImage}
            />
          </Link>
        </div>

        <div className={styles.searchWrapper}>
          <FiSearch className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search products, categories..."
            className={styles.searchInput}
          />
        </div>

        <div className={styles.icons}>
          <div
            className={styles.iconWrapper}
            onClick={() => setWishlistCount(wishlistCount + 1)}
          >
            <FiHeart />
            {wishlistCount > 0 && (
              <span className={styles.badge}>{wishlistCount}</span>
            )}
          </div>

          <div
            className={styles.iconWrapper}
            onClick={() => setCartCount(cartCount + 1)}
          >
            <FiShoppingCart />
            {cartCount > 0 && (
              <span className={styles.badge}>{cartCount}</span>
            )}
          </div>

          <FiUser />
        </div>

        <button
          className={styles.menuBtn}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <nav className={`${styles.nav} ${menuOpen ? styles.open : ""}`}>
        <ul>
          <li><Link href="/">Shop</Link></li>
          <li><Link href="/">Skills</Link></li>
          <li><Link href="/">Stories</Link></li>
          <li><Link href="/">About</Link></li>
          <li><Link href="/">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}
