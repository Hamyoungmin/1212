import styles from "./review.module.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ReviewPage() {
  return (
    <div className={styles.container}>
      <Header />

      {/* Naver Review */}
      <section className={styles.naverReview}>
        <h2>지금 네이버에 <span className={styles.highlight}>셀룰스킨</span>을 검색해보세요!</h2>
        <div className={styles.reviewCard}>
          <div className={styles.naverLogo}>NAVER</div>
          <div className={styles.reviewStars}>★★★★★</div>
          <p className={styles.reviewCount}>평균 4.8점 / 후기 1,234개</p>
        </div>
      </section>

      {/* Success Stories */}
      <section className={styles.successStories}>
        <h2>6개월에만 80곳 이상의 매장이 오픈!</h2>
        <p className={styles.storiesSubtitle}>성공적인 창업 사례를 확인해보세요</p>
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>80+</div>
            <p>전국 매장</p>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>1000+</div>
            <p>누적 고객</p>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>95%</div>
            <p>고객 만족도</p>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>50%+</div>
            <p>평균 순수익률</p>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className={styles.customerReviews}>
        <h2>고객님들의 생생한 후기</h2>
        <div className={styles.reviewGrid}>
          {[
            {
              name: "김민지",
              location: "강남점",
              rating: 5,
              date: "2024.10.15",
              content: "3개월만에 8kg 감량! 누워만 있었는데 정말 놀라워요. 직원분들도 친절하시고 시설도 깨끗해서 만족스러워요.",
            },
            {
              name: "이수현",
              location: "홍대점",
              rating: 5,
              date: "2024.10.10",
              content: "다른 다이어트는 요요가 심했는데 셀룰스킨은 체질 개선이 되는 느낌이에요. 면역력도 좋아진 것 같아요!",
            },
            {
              name: "박지훈",
              location: "분당점",
              rating: 5,
              date: "2024.10.05",
              content: "바쁜 일상 속에서도 누워서 관리받을 수 있어서 너무 좋아요. 시간 대비 효과가 정말 좋습니다.",
            },
            {
              name: "최유진",
              location: "부산점",
              rating: 5,
              date: "2024.09.28",
              content: "출산 후 체형 관리가 고민이었는데, 셀룰스킨 덕분에 임신 전 몸매를 되찾았어요. 추천합니다!",
            },
            {
              name: "정현우",
              location: "대전점",
              rating: 5,
              date: "2024.09.20",
              content: "운동하기 싫어하는 제게 딱 맞는 프로그램이에요. 근육량도 늘고 체지방도 줄었습니다.",
            },
            {
              name: "강서연",
              location: "광주점",
              rating: 5,
              date: "2024.09.15",
              content: "직원분들의 전문적인 상담과 관리에 감동받았어요. 꾸준히 다니고 있습니다!",
            },
          ].map((review, index) => (
            <div key={index} className={styles.reviewItem}>
              <div className={styles.reviewHeader}>
                <div className={styles.reviewerInfo}>
                  <h3>{review.name}</h3>
                  <p>{review.location}</p>
                </div>
                <p className={styles.reviewDate}>{review.date}</p>
              </div>
              <div className={styles.reviewRating}>
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className={styles.reviewContent}>{review.content}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Owner Reviews */}
      <section className={styles.ownerReviews}>
        <h2>창업주님들의 이야기</h2>
        <div className={styles.ownerGrid}>
          <div className={styles.ownerCard}>
            <div className={styles.ownerQuote}>&quot;</div>
            <p className={styles.ownerContent}>
              &quot;처음 창업이라 걱정이 많았는데, 체계적인 교육과 본사 지원으로 안정적으로 운영하고 있습니다. 
              3개월 만에 손익분기점을 달성했어요!&quot;
            </p>
            <div className={styles.ownerInfo}>
              <p className={styles.ownerName}>홍길동 대표</p>
              <p className={styles.ownerStore}>강남점</p>
            </div>
          </div>
          <div className={styles.ownerCard}>
            <div className={styles.ownerQuote}>&quot;</div>
            <p className={styles.ownerContent}>
              &quot;기존 피부샵에 셀룰스킨 시스템을 도입했는데 매출이 2배 증가했습니다. 
              고객 만족도도 높아서 재방문율이 90%가 넘어요.&quot;
            </p>
            <div className={styles.ownerInfo}>
              <p className={styles.ownerName}>김영희 대표</p>
              <p className={styles.ownerStore}>홍대점</p>
            </div>
          </div>
          <div className={styles.ownerCard}>
            <div className={styles.ownerQuote}>&quot;</div>
            <p className={styles.ownerContent}>
              &quot;자격증 없이도 시작할 수 있고, 시스템이 잘 갖춰져 있어서 운영이 수월합니다. 
              워라밸을 지키면서 좋은 수익을 내고 있어요.&quot;
            </p>
            <div className={styles.ownerInfo}>
              <p className={styles.ownerName}>이철수 대표</p>
              <p className={styles.ownerStore}>분당점</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <h2>당신도 성공의 주인공이 될 수 있습니다</h2>
        <p>지금 바로 셀룰스킨과 함께하세요</p>
        <Link href="/contact" className={styles.ctaButton}>상담 신청하기</Link>
      </section>

      <Footer />
    </div>
  );
}

