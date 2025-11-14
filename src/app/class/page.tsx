import styles from "./class.module.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export default function ClassPage() {
  return (
    <div className={styles.container}>
      <Header />

      {/* System Introduction */}
      <section className={styles.systemIntro}>
        <h2>CELLULSKIN System</h2>
        <p className={styles.subtitle}>셀룰스킨 시스템</p>
        <div className={styles.systemContent}>
          <h3>쉽고편한 체질개선 다이어트</h3>
          <div className={styles.systemDesc}>
            <p>병원 및 의료기기는 사용도는 전문화된 기계의</p>
            <p>체계적으로 몸의 균형과 재활치료검증,</p>
            <p>근육량을 증가해주는 건강기능식품으로</p>
            <h4>누워만 있어도 되는 셀룰스킨!</h4>
          </div>
        </div>
      </section>

      {/* 1 Degree System */}
      <section className={styles.degreeSystem}>
        <h2>&quot;1도의 기적&quot;</h2>
        <div className={styles.degreeContent}>
          <div className={styles.degreeBoxes}>
            <div className={styles.degreeBox}>
              <p className={styles.degreeLabel}>체온</p>
              <p className={styles.degreeValue}>1도</p>
            </div>
            <div className={styles.degreeArrow}>=</div>
            <div className={`${styles.degreeBox} ${styles.degreeBoxMint}`}>
              <p className={styles.degreeLabel}>면역력</p>
              <p className={styles.degreeValue}>5배</p>
            </div>
          </div>
          <div className={styles.degreeInfo}>
            <div className={styles.infoCard}>
              <p>체온이 1℃ 떨어지면</p>
              <p className={styles.infoHighlight}>면역력이 30%이상 떨어지고</p>
            </div>
            <div className={styles.infoCard}>
              <p>체온이 1℃ 올라가면</p>
              <p className={styles.infoHighlight}>면역력이 5배 이상 증진됩니다</p>
            </div>
          </div>
        </div>
      </section>

      {/* Diet System */}
      <section className={styles.dietSystem}>
        <div className={styles.dietBg}>
          <h3>독소배출 | 체지방분해 | 면역강화</h3>
          <h2>체온·건강관리 다이어트</h2>
          <h1>CELLULSKIN</h1>
          <div className={styles.systemBadges}>
            <span>근육 강화</span>
            <span>통증 케어</span>
            <span>체형 교정</span>
            <span>골밀도 강화</span>
            <span>사용 골반교정</span>
          </div>
        </div>
      </section>

      {/* Education Program */}
      <section className={styles.educationProgram}>
        <h2>CELLULSKIN</h2>
        <p className={styles.programSubtitle}>
          나를 위해, 가족을 위해, 사랑하는 사람을 위해 제대로 된 선택
        </p>
        <div className={styles.programList}>
          <div className={styles.programCard}>
            <div className={styles.programIcon}>✓</div>
            <h3>소자본 창업</h3>
            <p>최소한의 투자로 시작 가능한 창업 모델</p>
          </div>
          <div className={styles.programCard}>
            <div className={styles.programIcon}>✓</div>
            <h3>자격증 없이 운영가능</h3>
            <p>누구나 시작할 수 있는 시스템</p>
          </div>
          <div className={styles.programCard}>
            <div className={styles.programIcon}>✓</div>
            <h3>기존 샵에 셀룰스킨 프로그램 도입가능</h3>
            <p>기존 비즈니스와의 완벽한 시너지</p>
          </div>
          <div className={styles.programCard}>
            <div className={styles.programIcon}>✓</div>
            <h3>높은 순수익 50% 이상</h3>
            <p>검증된 수익 모델</p>
          </div>
          <div className={styles.programCard}>
            <div className={styles.programIcon}>✓</div>
            <h3>자유로운 시간 운영가능</h3>
            <p>라이프스타일에 맞는 운영</p>
          </div>
        </div>
      </section>

      {/* Training Courses */}
      <section className={styles.trainingCourses}>
        <h2>교육 과정</h2>
        <div className={styles.courseGrid}>
          <div className={styles.courseCard}>
            <div className={styles.courseNumber}>01</div>
            <h3>기초 교육</h3>
            <ul>
              <li>셀룰스킨 시스템 이해</li>
              <li>브랜드 철학 및 비전</li>
              <li>기본 운영 매뉴얼</li>
            </ul>
            <p className={styles.courseDuration}>1주 과정</p>
          </div>
          <div className={styles.courseCard}>
            <div className={styles.courseNumber}>02</div>
            <h3>실무 교육</h3>
            <ul>
              <li>장비 사용법</li>
              <li>고객 상담 스킬</li>
              <li>프로그램 진행 실습</li>
            </ul>
            <p className={styles.courseDuration}>2주 과정</p>
          </div>
          <div className={styles.courseCard}>
            <div className={styles.courseNumber}>03</div>
            <h3>운영 교육</h3>
            <ul>
              <li>매장 운영 노하우</li>
              <li>마케팅 전략</li>
              <li>고객 관리 시스템</li>
            </ul>
            <p className={styles.courseDuration}>1주 과정</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <h2>교육 프로그램 신청</h2>
        <p>전문적인 교육으로 성공 창업을 시작하세요</p>
        <Link href="/education" className={styles.ctaButton}>교육 신청하기</Link>
      </section>

      <Footer />
    </div>
  );
}

