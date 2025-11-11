import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        <Image 
          src="/logo.svg" 
          alt="셀룰스킨" 
          width={50} 
          height={60}
          className={styles.logoImage}
        />
      </Link>
      <nav className={styles.nav}>
        <Link href="/brand">BRAND</Link>
        <Link href="/store">STORE</Link>
        <Link href="/class">CLASS</Link>
        <Link href="/review">REVIEW</Link>
        <Link href="/cosmetics">COSMETICS</Link>
        <Link href="/news">NEWS</Link>
      </nav>
    </header>
  );
}

