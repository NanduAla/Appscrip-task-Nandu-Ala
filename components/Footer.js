import React from "react";
import Image from "next/image";
import styles from "../styles/Footer.module.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topSection}>
        <div className={styles.logoSection}>
          <div className={styles.logo}>
            <Image src="/logo.png" alt="Logo" width={50} height={50} />
          </div>
        </div>

        <div className={styles.linksGrid}>
          <ul>
            <li>Join/Login as a Seller</li>
            <li>Pre-sale FAQs</li>
            <li>Submit a Ticket</li>
            <li>Terms & Conditions</li>
          </ul>
          <ul>
            
          </ul>
          <ul>
            <li>Showcase</li>
            <li>Orders & Shipping</li>
            <li>Payment & Pricing</li>
            <li>Support</li>
            <li>Services</li>
          </ul>
          <ul>

          </ul>

          <ul>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Affiliates</li>
            <li>Resources</li>
            <li>Boutiques</li>
          </ul>
        </div>
      </div>

      <hr className={styles.separator} />

      <div className={styles.bottomSection}>
        <div className={styles.socialIcons}>
          <FaFacebookF />
          <FaTwitter />
          <FaLinkedinIn />
          <FaGithub />
          <FaInstagram />
        </div>
        <p className={styles.copy}>© 2025. All rights reserved ~ NanduAla.</p>
      </div>
    </footer>
  );
}
