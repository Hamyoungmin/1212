import styles from "./news.module.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function NewsPage() {
  return (
    <div className={styles.container}>
      <Header />

      {/* Latest News */}
      <section className={styles.latestNews}>
        <h2>최신 소식</h2>
        <div className={styles.newsGrid}>
          <div className={styles.newsCard}>
            <div className={styles.newsLabel}>공지사항</div>
            <div className={styles.newsDate}>2024.10.20</div>
            <h3>셀룰스킨 100호점 돌파 기념 이벤트</h3>
            <p>
              전국 100호점 오픈을 기념하여 특별 이벤트를 진행합니다. 
              창업 상담 시 특별 혜택을 드립니다.
            </p>
            <Link href="/news/1" className={styles.readMore}>자세히 보기 →</Link>
          </div>
          <div className={styles.newsCard}>
            <div className={styles.newsLabel}>보도자료</div>
            <div className={styles.newsDate}>2024.10.15</div>
            <h3>셀룰스킨, 다이어트 산업 혁신 리더로 주목</h3>
            <p>
              6개월 만에 80여 개 매장 오픈, 
              다이어트 업계의 새로운 패러다임을 제시하며 빠르게 성장하고 있습니다.
            </p>
            <Link href="/news/2" className={styles.readMore}>자세히 보기 →</Link>
          </div>
          <div className={styles.newsCard}>
            <div className={styles.newsLabel}>이벤트</div>
            <div className={styles.newsDate}>2024.10.10</div>
            <h3>신규 회원 체험 프로그램 진행</h3>
            <p>
              처음 방문하시는 고객님들을 위한 특별 체험 프로그램! 
              1회 무료 체험의 기회를 놓치지 마세요.
            </p>
            <Link href="/news/3" className={styles.readMore}>자세히 보기 →</Link>
          </div>
        </div>
      </section>

      {/* Growth Stats */}
      <section className={styles.growthStats}>
        <h2>셀룰스킨의 성장</h2>
        <p className={styles.statsSubtitle}>빠르게 성장하는 셀룰스킨과 함께하세요</p>
        <div className={styles.statsTimeline}>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>
            <div className={styles.timelineContent}>
              <h3>2024.04</h3>
              <p className={styles.timelineTitle}>셀룰스킨 론칭</p>
              <p>혁신적인 다이어트 시스템 도입</p>
            </div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>
            <div className={styles.timelineContent}>
              <h3>2024.06</h3>
              <p className={styles.timelineTitle}>30호점 돌파</p>
              <p>빠른 성장세로 전국 확대</p>
            </div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>
            <div className={styles.timelineContent}>
              <h3>2024.09</h3>
              <p className={styles.timelineTitle}>80호점 돌파</p>
              <p>6개월 만에 놀라운 성과</p>
            </div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>
            <div className={styles.timelineContent}>
              <h3>2024.10</h3>
              <p className={styles.timelineTitle}>100호점 달성</p>
              <p>대한민국 대표 다이어트 브랜드로</p>
            </div>
          </div>
        </div>
      </section>

      {/* Press */}
      <section className={styles.press}>
        <h2>언론 보도</h2>
        <div className={styles.pressGrid}>
          <div className={styles.pressCard}>
            <h3>매일경제</h3>
            <p className={styles.pressDate}>2024.10.18</p>
            <p className={styles.pressTitle}>
              &quot;누워서 다이어트&quot; 셀룰스킨의 혁신
            </p>
          </div>
          <div className={styles.pressCard}>
            <h3>한국경제</h3>
            <p className={styles.pressDate}>2024.10.12</p>
            <p className={styles.pressTitle}>
              소자본 창업의 새로운 기회, 셀룰스킨
            </p>
          </div>
          <div className={styles.pressCard}>
            <h3>서울경제</h3>
            <p className={styles.pressDate}>2024.10.05</p>
            <p className={styles.pressTitle}>
              6개월 80곳 오픈, 셀룰스킨의 성공 비결은?
            </p>
          </div>
          <div className={styles.pressCard}>
            <h3>헤럴드경제</h3>
            <p className={styles.pressDate}>2024.09.28</p>
            <p className={styles.pressTitle}>
              체온 관리로 건강과 다이어트 동시에
            </p>
          </div>
        </div>
      </section>

      {/* Notices */}
      <section className={styles.notices}>
        <h2>공지사항</h2>
        <div className={styles.noticesList}>
          {[
            {
              id: "4",
              category: "공지",
              title: "2024년 11월 정기 교육 일정 안내",
              date: "2024.10.25",
            },
            {
              id: "5",
              category: "안내",
              title: "추석 연휴 본사 휴무 안내",
              date: "2024.09.20",
            },
            {
              id: "6",
              category: "공지",
              title: "신규 장비 도입 안내",
              date: "2024.09.15",
            },
            {
              id: "7",
              category: "이벤트",
              title: "창업 설명회 개최 안내",
              date: "2024.09.10",
            },
            {
              id: "8",
              category: "안내",
              title: "여름 휴가 시즌 운영 안내",
              date: "2024.08.05",
            },
          ].map((notice) => (
            <Link key={notice.id} href={`/news/${notice.id}`} className={styles.noticeItem}>
              <span className={styles.noticeCategory}>{notice.category}</span>
              <h3 className={styles.noticeTitle}>{notice.title}</h3>
              <span className={styles.noticeDate}>{notice.date}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className={styles.newsletter}>
        <h2>뉴스레터 구독</h2>
        <p>셀룰스킨의 최신 소식을 이메일로 받아보세요</p>
        <div className={styles.newsletterForm}>
          <input 
            type="email" 
            placeholder="이메일 주소를 입력하세요"
            className={styles.emailInput}
          />
          <button className={styles.subscribeBtn}>구독하기</button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

