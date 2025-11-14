import styles from "./store.module.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function StorePage() {
  return (
    <div className={styles.container}>
      <Header />

      {/* Store Intro */}
      <section className={styles.storeIntro}>
        <h2>전국 셀룰스킨 매장 안내</h2>
        <p className={styles.introDesc}>
          가까운 셀룰스킨 매장을 찾아 직접 체험해보세요.<br />
          전문 상담과 맞춤형 프로그램을 제공합니다.
        </p>
      </section>

      {/* Store Features */}
      <section className={styles.storeFeatures}>
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <h3>전국 80여곳</h3>
            <p>빠르게 확장 중인<br />셀룰스킨 네트워크</p>
          </div>
          <div className={styles.featureCard}>
            <h3>쾌적한 시설</h3>
            <p>깨끗하고 편안한<br />프리미엄 공간</p>
          </div>
          <div className={styles.featureCard}>
            <h3>전문 관리</h3>
            <p>체계적인 교육을 받은<br />전문 관리사</p>
          </div>
          <div className={styles.featureCard}>
            <h3>맞춤 프로그램</h3>
            <p>개인별 최적화된<br />관리 시스템</p>
          </div>
        </div>
      </section>

      {/* Store Search */}
      <section id="search" className={styles.storeSearch}>
        <h2>매장 찾기</h2>
        <div className={styles.searchBox}>
          <input 
            type="text" 
            placeholder="지역명을 입력하세요 (예: 강남구, 마포구)"
            className={styles.searchInput}
          />
          <button className={styles.searchButton}>검색</button>
        </div>
        <div className={styles.regionButtons}>
          <button className={styles.regionBtn}>서울</button>
          <button className={styles.regionBtn}>경기</button>
          <button className={styles.regionBtn}>인천</button>
          <button className={styles.regionBtn}>부산</button>
          <button className={styles.regionBtn}>대구</button>
          <button className={styles.regionBtn}>광주</button>
          <button className={styles.regionBtn}>대전</button>
          <button className={styles.regionBtn}>전체보기</button>
        </div>
      </section>

      {/* Store List */}
      <section className={styles.storeList}>
        <div className={styles.storeCards}>
          {[
            { name: "강남점", address: "서울시 강남구 테헤란로 123", phone: "02-3456-7890" },
            { name: "홍대점", address: "서울시 마포구 홍익로 456", phone: "02-3457-8901" },
            { name: "분당점", address: "경기도 성남시 분당구 정자동 789", phone: "031-8901-2345" },
            { name: "부산점", address: "부산시 해운대구 센텀로 321", phone: "051-7890-1234" },
            { name: "대전점", address: "대전시 유성구 대학로 654", phone: "042-4567-8901" },
            { name: "광주점", address: "광주시 동구 중앙로 987", phone: "062-5678-9012" },
          ].map((store, index) => (
            <div key={index} className={styles.storeCard}>
              <div className={styles.storeNumber}>{String(index + 1).padStart(2, '0')}</div>
              <h3>{store.name}</h3>
              <p className={styles.address}>{store.address}</p>
              <p className={styles.phone}>📞 {store.phone}</p>
              <button className={styles.detailBtn}>상세보기</button>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className={styles.contactCTA}>
        <h2>매장 개설 문의</h2>
        <p>셀룰스킨 파트너가 되어 함께 성장하세요</p>
        <button className={styles.ctaButton}>창업 문의하기</button>
      </section>

      <Footer />
    </div>
  );
}

