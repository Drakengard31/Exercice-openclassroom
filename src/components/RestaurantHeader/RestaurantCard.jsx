"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./RestaurantCard.module.css";

export default function RestaurantCard({ restaurant }) {
  const { name, location, image, isNew, slug } = restaurant;
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked((previousState) => !previousState);
  };

  return (
    <article className={styles.card}>
      <Link
        href={`/restaurant/${slug}`}
        style={{ display: "block", color: "inherit", textDecoration: "none" }}
        aria-label={`Voir le restaurant ${name}`}
      >
        <div className={styles.imageContainer}>
          <Image
            src={image}
            alt={`Restaurant ${name}`}
            fill
            className={styles.image}
          />
          {isNew && <span className={styles.badge}>Nouveau</span>}
        </div>
      </Link>

      <div className={styles.cardContent}>
        <div>
          <Link
            href={`/restaurant/${slug}`}
            style={{ color: "inherit", textDecoration: "none" }}
          >
            <h3>{name}</h3>
          </Link>
          <p>{location}</p>
        </div>

        <button
          type="button"
          onClick={handleLike}
          className={isLiked ? styles.liked : styles.likeButton}
          aria-label={isLiked ? "Retirer des favoris" : "Ajouter aux favoris"}
          aria-pressed={isLiked}
        >
          {isLiked ? "♥" : "♡"}
        </button>
      </div>
    </article>
  );
}
