"use client";

import { useParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import styles from "./news-detail.module.css";

interface NewsDetail {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  content: string;
  author?: string;
  tags?: string[];
}

const newsData: { [key: string]: NewsDetail } = {
  "1": {
    id: "1",
    category: "공지사항",
    date: "2024.10.20",
    title: "셀룰스킨 100호점 돌파 기념 이벤트",
    summary: "전국 100호점 오픈을 기념하여 특별 이벤트를 진행합니다. 창업 상담 시 특별 혜택을 드립니다.",
    content: `
      <p>안녕하세요, 셀룰스킨입니다.</p>
      
      <p>2024년 4월 론칭 이후 불과 6개월 만에 전국 100호점을 돌파하는 놀라운 성과를 달성했습니다. 이는 모두 셀룰스킨을 믿고 함께해주신 고객님들과 파트너님들 덕분입니다.</p>

      <h3>100호점 돌파 기념 특별 혜택</h3>
      <ul>
        <li><strong>창업 상담비 100% 면제</strong> - 11월 말까지 상담 신청 시</li>
        <li><strong>초기 인테리어 지원금 최대 500만원</strong> - 선착순 10명</li>
        <li><strong>첫 달 로열티 50% 할인</strong> - 신규 가맹점 대상</li>
        <li><strong>전문 교육 프로그램 무료 제공</strong> - 2주 집중 과정</li>
      </ul>

      <h3>신청 방법</h3>
      <p>홈페이지 상담 신청 페이지를 통해 문의주시거나, 고객센터(02-3456-7890)로 연락주시면 자세한 안내를 받으실 수 있습니다.</p>

      <h3>이벤트 기간</h3>
      <p>2024년 10월 20일 ~ 2024년 11월 30일까지</p>

      <p>셀룰스킨과 함께 성공 창업의 꿈을 이루세요!</p>
    `,
    author: "셀룰스킨 본사",
    tags: ["이벤트", "창업", "가맹점"]
  },
  "2": {
    id: "2",
    category: "보도자료",
    date: "2024.10.15",
    title: "셀룰스킨, 다이어트 산업 혁신 리더로 주목",
    summary: "6개월 만에 80여 개 매장 오픈, 다이어트 업계의 새로운 패러다임을 제시하며 빠르게 성장하고 있습니다.",
    content: `
      <p>셀룰스킨이 다이어트 업계의 새로운 혁신 리더로 주목받고 있다.</p>

      <h3>빠른 성장의 비결</h3>
      <p>2024년 4월 론칭 이후 불과 6개월 만에 전국 80여 개 매장을 오픈하며 다이어트 업계에서 가장 빠르게 성장하는 브랜드로 자리매김했다.</p>

      <h3>차별화된 시스템</h3>
      <p>셀룰스킨의 성공 비결은 '체온 관리 기반의 체질 개선 다이어트' 시스템에 있다. 기존의 다이어트 방식과 달리, 체온을 1도 올려 면역력을 5배 이상 증진시키는 동시에 건강한 다이어트를 가능하게 한다.</p>

      <h3>업계 전문가 평가</h3>
      <blockquote>
        "셀룰스킨은 단순히 체중 감량이 아닌 건강한 체질 개선에 초점을 맞춘 혁신적인 시스템입니다. 의료기기와 건강기능식품을 결합한 체계적인 프로그램은 업계에 새로운 패러다임을 제시하고 있습니다."
        <cite>- 김○○ 다이어트 산업 연구원 전문위원</cite>
      </blockquote>

      <h3>향후 계획</h3>
      <p>셀룰스킨은 연말까지 150호점 오픈을 목표로 하고 있으며, 2025년에는 해외 진출도 계획하고 있다고 밝혔다.</p>
    `,
    author: "셀룰스킨 홍보팀",
    tags: ["보도자료", "성장", "혁신"]
  },
  "3": {
    id: "3",
    category: "이벤트",
    date: "2024.10.10",
    title: "신규 회원 체험 프로그램 진행",
    summary: "처음 방문하시는 고객님들을 위한 특별 체험 프로그램! 1회 무료 체험의 기회를 놓치지 마세요.",
    content: `
      <p>셀룰스킨을 처음 방문하시는 고객님들을 위한 특별한 기회!</p>

      <h3>체험 프로그램 내용</h3>
      <ul>
        <li><strong>1단계: 체성분 분석</strong> - 최신 장비로 정밀한 체성분 측정</li>
        <li><strong>2단계: 전문 상담</strong> - 개인별 맞춤 프로그램 설계</li>
        <li><strong>3단계: 프로그램 체험</strong> - 셀룰스킨 시스템 1회 무료 체험</li>
        <li><strong>4단계: 결과 확인</strong> - 체험 후 변화 측정 및 상담</li>
      </ul>

      <h3>체험 혜택</h3>
      <div class="benefit-box">
        <p><strong>총 가치 15만원 상당의 프로그램을 무료로!</strong></p>
        <ul>
          <li>체성분 분석: 3만원</li>
          <li>전문 상담: 2만원</li>
          <li>1회 프로그램: 10만원</li>
        </ul>
      </div>

      <h3>신청 방법</h3>
      <ol>
        <li>홈페이지에서 가까운 매장 찾기</li>
        <li>매장에 전화 또는 온라인 예약</li>
        <li>방문하여 체험 프로그램 참여</li>
      </ol>

      <h3>유의사항</h3>
      <p>※ 본 이벤트는 신규 고객에 한해 1회 제공됩니다.<br/>
      ※ 각 매장별 예약 상황에 따라 대기가 있을 수 있습니다.<br/>
      ※ 이벤트는 2024년 12월 31일까지 진행됩니다.</p>

      <p class="cta-text">지금 바로 가까운 셀룰스킨 매장을 찾아 예약하세요!</p>
    `,
    author: "셀룰스킨 마케팅팀",
    tags: ["이벤트", "체험", "무료"]
  },
  "4": {
    id: "4",
    category: "공지",
    date: "2024.10.25",
    title: "2024년 11월 정기 교육 일정 안내",
    summary: "11월 정기 교육 일정을 안내드립니다. 신규 가맹점주님들의 많은 참여 부탁드립니다.",
    content: `
      <p>안녕하세요, 셀룰스킨 교육팀입니다.</p>
      
      <p>2024년 11월 정기 교육 일정을 안내드립니다. 모든 교육은 본사 교육장에서 진행되며, 체계적인 커리큘럼으로 진행됩니다.</p>

      <h3>교육 일정</h3>
      <ul>
        <li><strong>기초 교육 과정</strong> - 11월 5일(화) ~ 11월 9일(토) / 오전 10시 ~ 오후 6시</li>
        <li><strong>실무 교육 과정</strong> - 11월 12일(화) ~ 11월 23일(토) / 오전 10시 ~ 오후 6시</li>
        <li><strong>심화 교육 과정</strong> - 11월 26일(화) ~ 11월 30일(토) / 오전 10시 ~ 오후 6시</li>
      </ul>

      <h3>교육 장소</h3>
      <p>셀룰스킨 본사 교육센터<br/>
      서울시 강남구 테헤란로 123, 4층</p>

      <h3>신청 방법</h3>
      <p>홈페이지 교육 신청 페이지를 통해 신청하시거나, 교육 담당자(02-3456-7891)에게 연락주시기 바랍니다.</p>

      <h3>준비물</h3>
      <ul>
        <li>필기도구</li>
        <li>노트북 (실습용)</li>
        <li>명함 (네트워킹용)</li>
      </ul>

      <p>많은 참여 부탁드립니다!</p>
    `,
    author: "셀룰스킨 교육팀",
    tags: ["교육", "일정", "공지"]
  },
  "5": {
    id: "5",
    category: "안내",
    date: "2024.09.20",
    title: "추석 연휴 본사 휴무 안내",
    summary: "추석 연휴 기간 본사 운영 일정을 안내드립니다.",
    content: `
      <p>즐거운 추석 명절을 맞이하여 본사 휴무 일정을 안내드립니다.</p>

      <h3>휴무 기간</h3>
      <p><strong>2024년 9월 16일(월) ~ 9월 18일(수)</strong></p>
      <p>9월 19일(목)부터 정상 운영합니다.</p>

      <h3>긴급 연락처</h3>
      <p>휴무 기간 중 긴급한 문의사항은 아래 연락처로 연락 주시기 바랍니다.</p>
      <ul>
        <li>긴급 고객지원: 010-1234-5678</li>
        <li>장비 고장 문의: 010-2345-6789</li>
      </ul>

      <h3>매장 운영</h3>
      <p>각 매장의 운영 시간은 매장별로 상이할 수 있으니, 방문 전 해당 매장에 확인하시기 바랍니다.</p>

      <p>풍성하고 행복한 한가위 되시기 바랍니다.</p>
    `,
    author: "셀룰스킨 본사",
    tags: ["안내", "휴무", "추석"]
  },
  "6": {
    id: "6",
    category: "공지",
    date: "2024.09.15",
    title: "신규 장비 도입 안내",
    summary: "더욱 향상된 서비스를 위해 신규 장비를 도입합니다.",
    content: `
      <p>고객님들께 더 나은 서비스를 제공하기 위해 신규 장비를 도입합니다.</p>

      <h3>신규 장비 소개</h3>
      <p><strong>프리미엄 체온 관리 시스템 V3.0</strong></p>
      <ul>
        <li>기존 장비 대비 효율성 40% 향상</li>
        <li>더욱 정밀한 체온 조절 기능</li>
        <li>편안함을 극대화한 디자인</li>
        <li>실시간 모니터링 시스템 탑재</li>
      </ul>

      <h3>도입 일정</h3>
      <p>2024년 10월부터 순차적으로 전국 매장에 도입 예정입니다.</p>
      <ul>
        <li>1차: 서울/경기 지역 (10월)</li>
        <li>2차: 광역시 지역 (11월)</li>
        <li>3차: 기타 지역 (12월)</li>
      </ul>

      <h3>기존 회원 혜택</h3>
      <p>신규 장비 도입 기념으로 기존 회원님들께는 특별 할인 혜택을 제공합니다.</p>

      <p>더욱 발전하는 셀룰스킨이 되겠습니다.</p>
    `,
    author: "셀룰스킨 본사",
    tags: ["장비", "도입", "업그레이드"]
  },
  "7": {
    id: "7",
    category: "이벤트",
    date: "2024.09.10",
    title: "창업 설명회 개최 안내",
    summary: "셀룰스킨 창업에 관심있는 분들을 위한 설명회를 개최합니다.",
    content: `
      <p>셀룰스킨 창업에 관심있는 예비 창업자분들을 위한 설명회를 개최합니다.</p>

      <h3>설명회 일정</h3>
      <ul>
        <li><strong>서울</strong> - 9월 25일(수) 오후 2시 / 셀룰스킨 본사</li>
        <li><strong>부산</strong> - 9월 27일(금) 오후 2시 / 부산 센텀시티점</li>
        <li><strong>대전</strong> - 9월 29일(일) 오후 2시 / 대전 유성점</li>
      </ul>

      <h3>설명회 내용</h3>
      <ul>
        <li>셀룰스킨 브랜드 소개</li>
        <li>창업 프로세스 안내</li>
        <li>수익 구조 설명</li>
        <li>성공 사례 공유</li>
        <li>1:1 상담 진행</li>
      </ul>

      <h3>참가 신청</h3>
      <p>홈페이지 또는 전화(02-3456-7890)로 사전 신청 필수입니다.</p>

      <h3>참가 혜택</h3>
      <ul>
        <li>창업 가이드북 제공</li>
        <li>현장 상담 시 특별 할인</li>
        <li>무료 시음 및 체험</li>
      </ul>

      <p>성공 창업의 첫걸음, 셀룰스킨과 함께하세요!</p>
    `,
    author: "셀룰스킨 창업지원팀",
    tags: ["창업", "설명회", "이벤트"]
  },
  "8": {
    id: "8",
    category: "안내",
    date: "2024.08.05",
    title: "여름 휴가 시즌 운영 안내",
    summary: "여름 휴가 시즌 본사 및 매장 운영 일정을 안내드립니다.",
    content: `
      <p>무더운 여름 날씨에 건강 관리 잘하시기 바랍니다.</p>

      <h3>본사 운영 일정</h3>
      <p>본사는 정상 운영하며, 다음과 같이 일부 부서는 순환 휴무제를 운영합니다.</p>
      <ul>
        <li>기간: 2024년 8월 5일 ~ 8월 25일</li>
        <li>고객센터: 정상 운영 (평일 09:00 ~ 18:00)</li>
        <li>교육센터: 8월 12일 ~ 8월 16일 휴무</li>
      </ul>

      <h3>매장 운영 안내</h3>
      <p>각 매장은 자율적으로 휴무 일정을 결정합니다. 방문 전 반드시 해당 매장에 확인해주시기 바랍니다.</p>

      <h3>여름 특별 프로그램</h3>
      <p>여름 시즌 특별 프로그램도 함께 진행됩니다.</p>
      <ul>
        <li>여름 대비 집중 관리 프로그램</li>
        <li>휴가 전후 긴급 케어 프로그램</li>
        <li>친구 추천 이벤트</li>
      </ul>

      <h3>건강 관리 팁</h3>
      <p>무더운 여름, 실내외 온도 차이로 인한 체온 변화에 주의하시고, 충분한 수분 섭취와 규칙적인 생활로 건강을 지키세요.</p>

      <p>시원한 여름 보내시기 바랍니다!</p>
    `,
    author: "셀룰스킨 본사",
    tags: ["여름", "휴가", "운영안내"]
  }
};

export default function NewsDetailPage() {
  const params = useParams();
  const newsId = params.id as string;
  const news = newsData[newsId];

  if (!news) {
    return (
      <div className={styles.container}>
        <Header />
        <section className={styles.errorSection}>
          <h1>뉴스를 찾을 수 없습니다</h1>
          <p>요청하신 뉴스가 존재하지 않거나 삭제되었습니다.</p>
          <Link href="/news" className={styles.backButton}>뉴스 목록으로 돌아가기</Link>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Header />

      <article className={styles.newsArticle}>
        <div className={styles.breadcrumb}>
          <Link href="/">홈</Link>
          <span> &gt; </span>
          <Link href="/news">뉴스</Link>
          <span> &gt; </span>
          <span>{news.title}</span>
        </div>

        <div className={styles.articleHeader}>
          <span className={styles.category}>{news.category}</span>
          <h1 className={styles.title}>{news.title}</h1>
          <div className={styles.meta}>
            <span className={styles.date}>{news.date}</span>
            {news.author && (
              <>
                <span className={styles.divider}>|</span>
                <span className={styles.author}>{news.author}</span>
              </>
            )}
          </div>
        </div>

        <div className={styles.articleBody}>
          <div className={styles.summary}>{news.summary}</div>
          <div 
            className={styles.content}
            dangerouslySetInnerHTML={{ __html: news.content }}
          />
        </div>

        {news.tags && news.tags.length > 0 && (
          <div className={styles.tags}>
            {news.tags.map((tag, index) => (
              <span key={index} className={styles.tag}>#{tag}</span>
            ))}
          </div>
        )}

        <div className={styles.articleFooter}>
          <Link href="/news" className={styles.listButton}>목록으로</Link>
          <Link href="/contact" className={styles.consultButton}>상담 신청하기</Link>
        </div>
      </article>

      {/* Related News */}
      <section className={styles.relatedNews}>
        <h2>관련 소식</h2>
        <div className={styles.relatedGrid}>
          {Object.values(newsData)
            .filter(item => item.id !== newsId)
            .slice(0, 2)
            .map((item) => (
              <Link 
                href={`/news/${item.id}`} 
                key={item.id} 
                className={styles.relatedCard}
              >
                <span className={styles.relatedCategory}>{item.category}</span>
                <h3>{item.title}</h3>
                <p className={styles.relatedDate}>{item.date}</p>
              </Link>
            ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

