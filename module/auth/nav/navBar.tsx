import Image from "next/image";
import styles from "./navbar.module.css";

import image from "../pictures/logo.png";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Image
          src={image}
          alt="R-craft Logo"
          priority
        />
      </div>
    </nav>
  );
}