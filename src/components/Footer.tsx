import styles from "./Footer.module.css";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.brandSection}>
          <Image 
            src="/logo.svg" 
            alt="셀룰스킨" 
            width={50} 
            height={60}
            className={styles.footerLogo}
          />
          <h3>CELLULSKIN</h3>
          <p>내일의 변화를 확인하세요</p>
        </div>
        <div className={styles.contactSection}>
          <h4>Contact</h4>
          <p>사업자 문의: info@cellulskin.com</p>
          <p>대표번호: 1588-0000</p>
        </div>
        <div className={styles.linkSection}>
          <h4>Quick Links</h4>
          <a href="/brand">브랜드 소개</a>
          <a href="/store">매장 안내</a>
          <a href="/class">교육 프로그램</a>
        </div>
      </div>
      <div className={styles.copyright}>
        <p>© 2024 CELL FOR LAB. All rights reserved.</p>
      </div>
    </footer>
  );
}

