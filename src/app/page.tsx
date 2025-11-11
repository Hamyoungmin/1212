import styles from "./page.module.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className={styles.container}>
      <Header />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <p className={styles.heroSubtitle}>내일의 변화를 확인하세요</p>
          <h1 className={styles.heroTitle}>CELLULSKIN</h1>
          <p className={styles.heroProducts}>
            CELIGIN <span className={styles.separator}>|</span> <span className={styles.vibeBold}>VIBE3</span>FFECT
          </p>
          <div className={styles.heroProgress}>
            {[...Array(5)].map((_, i) => (
              <div key={i} className={styles.progressBar}></div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Intro */}
      <section className={styles.quickIntro}>
        <div className={styles.logoSection}>
          <div className={styles.brandLogo}>
            <Image 
              src="/logo.svg" 
              alt="셀룰스킨" 
              width={80} 
              height={96}
              className={styles.brandLogoImage}
            />
            <p className={styles.brandName}>CELLULSKIN</p>
          </div>
        </div>
        <h2 className={styles.sectionTitle}>
          <span className={styles.goldBracket}>[</span>
          <span className={styles.highlight}>온오프라인 창업의 새로운 패러다임</span>
          <span className={styles.goldBracket}>]</span>
        </h2>
      </section>

      {/* Main Features */}
      <section className={styles.mainFeatures}>
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <h3>최고 매출의 주인공,<br />내가 될 수 있습니다</h3>
            <div className={styles.tags}>
              <span className={styles.tag}>최소인원운영</span>
              <span className={styles.tag}>초보창업가능</span>
              <span className={styles.tag}>검증 매출 데이터 보유가능</span>
            </div>
          </div>
          <div className={styles.featureImage}>
            <p className={styles.imageText}>
              10년간우리 베테랑으로 여겨진, 전문화를, 후발주자를 등<br />
              사례를 검증하여 힘과 현실의 거짓 없습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2>체온 저하가 질병의 발생은 일으켜 시스템!</h2>
          <p className={styles.ctaSubtext}>고객이 원한 목적에서 즐거운 시스템!</p>
          <h3 className={styles.ctaHighlight}>
            6개월에만 80건곳의 최급의 성장이 직전!<br />
            <span className={styles.underline}>바로 셀포랩입니다.</span>
          </h3>
          <div className={styles.ctaButtons}>
            <Link href="/brand" className={styles.ctaButton}>브랜드 알아보기</Link>
            <Link href="/store" className={styles.ctaButtonSecondary}>매장 찾기</Link>
          </div>
        </div>
      </section>

      {/* Temperature System Preview */}
      <section className={styles.tempPreview}>
        <h2 className={styles.tempTitle}>
          1도의 기적
        </h2>
        <div className={styles.tempGrid}>
          <div className={styles.tempCard}>
            <h4>체온 1도</h4>
            <p>체온이 1℃ 떨어지면 면역력이 30% 이상 떨어집니다</p>
          </div>
          <div className={styles.tempArrow}>=</div>
          <div className={`${styles.tempCard} ${styles.tempCardHighlight}`}>
            <h4>면역력 5배</h4>
            <p>체온이 1℃ 올라가면 면역력이 5배 이상 증진됩니다</p>
          </div>
        </div>
        <Link href="/brand" className={styles.learnMoreBtn}>자세히 알아보기 →</Link>
      </section>

      {/* Benefits Preview */}
      <section className={styles.benefitsPreview}>
        <h2>CELLULSKIN</h2>
        <p className={styles.benefitsSubtitle}>나를 위해, 가족을 위해, 사랑하는 사람을 위해 제대로 된 선택</p>
        <div className={styles.benefitsList}>
          <div className={styles.benefitItem}>
            <span className={styles.checkIcon}>✓</span>
            <span>소자본 창업</span>
          </div>
          <div className={styles.benefitItem}>
            <span className={styles.checkIcon}>✓</span>
            <span>자격증 없이 운영가능</span>
          </div>
          <div className={styles.benefitItem}>
            <span className={styles.checkIcon}>✓</span>
            <span>기존 샵에 셀룰스킨 프로그램 도입가능</span>
          </div>
          <div className={styles.benefitItem}>
            <span className={styles.checkIcon}>✓</span>
            <span>높은 순수익 50% 이상</span>
          </div>
          <div className={styles.benefitItem}>
            <span className={styles.checkIcon}>✓</span>
            <span>자유로운 시간 운영가능</span>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
