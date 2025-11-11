import styles from "./brand.module.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function BrandPage() {
  return (
    <div className={styles.container}>
      <Header />

      {/* Brand Introduction */}
      <section className={styles.brandIntro}>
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

      {/* Business Plan */}
      <section className={styles.businessPlan}>
        <div className={styles.planContainer}>
          <div className={styles.planCard}>
            <h3>초현실적인<br />비즈니스 플랜</h3>
            <p>자격증 없이 기술없이<br />누구나 최고 매출이 가능한<br />셀룰스킨 시스템</p>
          </div>
          <div className={styles.plusSign}>+</div>
          <div className={styles.planCard}>
            <h3>메가트렌드 비만,<br />성장할 수 밖에 없는 시장!</h3>
            <h2 className={styles.dietTitle}>다이어트!</h2>
          </div>
        </div>
      </section>

      {/* Diet Solution */}
      <section className={styles.dietSection}>
        <div className={styles.dietContent}>
          <div className={styles.dietText}>
            <h2>셀룰스킨의<br />다이어트 슬리밍 관리 솔루션을<br />기반으로</h2>
            <div className={styles.healthBeauty}>
              <h3>Health & Beauty</h3>
              <p>고객님들의 건강과 아름다움을 동시에 추구하는<br />전국 다이어트 슬리밍 관리 전문센터</p>
            </div>
          </div>
          <div className={styles.dietImage}>
            <Image 
              src="/브랜드 소개.png" 
              alt="셀포랩 다이어트 솔루션" 
              width={600} 
              height={800}
              className={styles.storeImage}
            />
          </div>
        </div>
      </section>

      {/* What is Cell For Lab */}
      <section className={styles.whatSection}>
        <h2 className={styles.whatTitle}>
          <span className={styles.highlight}>온오프라인 창업의 새로운 패러다임</span>
        </h2>
        <h3>셀룰스킨이란?</h3>
<p className={styles.whatDesc}>
          온오프라인 비즈니스 플랫폼으로<br />
          누구에게나 가능한 누구나 최고가 가능한<br />
          플랫폼 시스템
        </p>
        <div className={styles.whatContent}>
          <div className={styles.whatText}>
            <h4>쾌적하면서 빠른<br />효율적 결과 시스템<br />아이디어</h4>
            <p>
              셀룰스킨에서는 수면 개선 또는 세포의 개혁과<br />
              다이어트! 아이들은 클리닉도<br />
              건강함을 증거하는 건강기능식품으로<br />
              누워만 있어도 되는 셀룰스킨
            </p>
          </div>
        </div>
      </section>

      {/* Temperature System */}
      <section className={styles.temperatureSection}>
        <h2 className={styles.tempMainTitle}>쉽고편한<br />체질개선<br />다이어트</h2>
        <div className={styles.tempContent}>
          <p className={styles.tempDesc}>
            병원 및 의료기기는 사용도는 전문화된 기계의<br />
            체계적으로 몸의 균형과 재활치료검증,<br />
            근육량을 증가해주는 건강기능식품으로
          </p>
          <h3 className={styles.tempBold}>누워만 있어도 되는 셀룰스킨!</h3>
        </div>
        <div className={styles.tempDegree}>
          <h2 className={styles.degreeTitle}>&quot;1도의 기적&quot;</h2>
          <div className={styles.degreeCircles}>
            <div className={styles.degreeCircle}>
              <p className={styles.degreeLabel}>체온</p>
              <p className={styles.degreeValue}>1도</p>
            </div>
            <div className={styles.degreeArrow}>=</div>
            <div className={`${styles.degreeCircle} ${styles.degreeCircleMint}`}>
              <p className={styles.degreeLabel}>면역력</p>
              <p className={styles.degreeValue}>5배</p>
            </div>
          </div>
          <div className={styles.degreeInfo}>
            <p>체온이 1℃ 떨어지면<br />면역력이 <span className={styles.highlight}>30%이상</span> 떨어지고</p>
            <p>체온이 1℃ 올라가면<br />면역력이 <span className={styles.highlight}>5배 이상 증진됩니다</span></p>
          </div>
        </div>
      </section>

      {/* System Benefits */}
      <section className={styles.systemBenefits}>
        <div className={styles.benefitsBg}>
          <h3>독소배출 | 체지방분해 | 면역강화</h3>
          <h2>체온·건강관리 다이어트</h2>
          <h1 className={styles.benefitsTitle}>CELLULSKIN</h1>
          <div className={styles.benefitsList}>
            <div className={styles.benefitBadge}>근육 강화</div>
            <div className={styles.benefitBadge}>통증 케어</div>
            <div className={styles.benefitBadge}>체형 교정</div>
            <div className={styles.benefitBadge}>골밀도 강화</div>
            <div className={styles.benefitBadge}>사용 골반교정</div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

