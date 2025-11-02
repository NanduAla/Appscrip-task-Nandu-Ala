// src/components/ProductCard.js
import React, { useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa"; // import heart icons
import styles from "../styles/ProductCard.module.css";

export default function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);

  const handleLikeToggle = () => {
    setLiked(!liked);
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={product.image} alt={product.title} />
        <button className={styles.heartBtn} onClick={handleLikeToggle}>
          {liked ? (
            <FaHeart className={styles.heartFilled} />
          ) : (
            <FaRegHeart className={styles.heartOutline} />
          )}
        </button>
      </div>

      <div className={styles.cardContent}>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}
