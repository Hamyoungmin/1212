import styles from "./cosmetics.module.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function CosmeticsPage() {
  return (
    <div className={styles.container}>
      <Header />

      {/* Products Intro */}
      <section className={styles.productsIntro}>
        <h2>CELIGIN <span className={styles.separator}>|</span> <span className={styles.vibeBold}>VIBE3</span>FFECT</h2>
        <p className={styles.introDesc}>
          셀룰스킨의 혁신적인 제품으로<br />
          건강과 아름다움을 동시에 경험하세요
        </p>
      </section>

      {/* Product Categories */}
      <section className={styles.productCategories}>
        <div className={styles.categoryGrid}>
          <div className={styles.categoryCard}>
            <h3>CELIGIN</h3>
            <p>이제 당신의 피부는 안전합니다</p>
            <p className={styles.categoryDesc}>
              CELIGIN과 함께<br />
              CELLULSKIN과 함께<br />
              내일의 변화를 확인하세요
            </p>
          </div>
          <div className={styles.categoryCard}>
            <h3>VIBE3FFECT</h3>
            <p>3가지 효과를 한번에</p>
            <p className={styles.categoryDesc}>
              체지방 감소<br />
              근육량 증가<br />
              면역력 강화
            </p>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className={styles.productDetails}>
        <h2>제품 특징</h2>
        <div className={styles.detailsGrid}>
          <div className={styles.detailCard}>
            <div className={styles.detailNumber}>01</div>
            <h3>과학적 검증</h3>
            <p>
              임상 시험을 통해 검증된 효과<br />
              안전하고 확실한 결과를 보장합니다
            </p>
          </div>
          <div className={styles.detailCard}>
            <div className={styles.detailNumber}>02</div>
            <h3>프리미엄 원료</h3>
            <p>
              엄선된 천연 원료 사용<br />
              품질과 안전성을 최우선으로 합니다
            </p>
          </div>
          <div className={styles.detailCard}>
            <div className={styles.detailNumber}>03</div>
            <h3>최적의 배합</h3>
            <p>
              체계적인 연구 개발<br />
              효과를 극대화하는 황금 비율
            </p>
          </div>
          <div className={styles.detailCard}>
            <div className={styles.detailNumber}>04</div>
            <h3>간편한 섭취</h3>
            <p>
              일상에서 쉽게 관리<br />
              부담없는 건강 관리
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className={styles.benefits}>
        <h2>이런 분들께 추천합니다</h2>
        <div className={styles.benefitsList}>
          <div className={styles.benefitItem}>
            <div className={styles.benefitText}>
              <h4>다이어트가 필요하신 분</h4>
              <p>건강하게 체중을 감량하고 싶으신 분</p>
            </div>
          </div>
          <div className={styles.benefitItem}>
            <div className={styles.benefitText}>
              <h4>근육량을 늘리고 싶으신 분</h4>
              <p>탄탄한 몸매를 원하시는 분</p>
            </div>
          </div>
          <div className={styles.benefitItem}>
            <div className={styles.benefitText}>
              <h4>면역력 강화가 필요하신 분</h4>
              <p>건강한 일상을 유지하고 싶으신 분</p>
            </div>
          </div>
          <div className={styles.benefitItem}>
            <div className={styles.benefitText}>
              <h4>체질 개선을 원하시는 분</h4>
              <p>근본적인 변화를 원하시는 분</p>
            </div>
          </div>
          <div className={styles.benefitItem}>
            <div className={styles.benefitText}>
              <h4>바쁜 일상을 사시는 분</h4>
              <p>간편하게 건강을 관리하고 싶으신 분</p>
            </div>
          </div>
          <div className={styles.benefitItem}>
            <div className={styles.benefitText}>
              <h4>피부 개선을 원하시는 분</h4>
              <p>안에서부터 빛나는 피부를 원하시는 분</p>
            </div>
          </div>
        </div>
      </section>

      {/* Usage Guide */}
      <section className={styles.usageGuide}>
        <h2>섭취 방법</h2>
        <div className={styles.guideSteps}>
          <div className={styles.guideStep}>
            <div className={styles.stepNumber}>STEP 1</div>
            <h3>하루 2회</h3>
            <p>아침, 저녁 식후 섭취</p>
          </div>
          <div className={styles.guideArrow}>→</div>
          <div className={styles.guideStep}>
            <div className={styles.stepNumber}>STEP 2</div>
            <h3>적정량 섭취</h3>
            <p>1회 2캡슐씩 섭취</p>
          </div>
          <div className={styles.guideArrow}>→</div>
          <div className={styles.guideStep}>
            <div className={styles.stepNumber}>STEP 3</div>
            <h3>충분한 물과 함께</h3>
            <p>물 한 컵과 함께 섭취</p>
          </div>
        </div>
        <p className={styles.guideNote}>
          * 개인의 건강 상태에 따라 섭취량을 조절할 수 있습니다<br />
          * 지속적인 섭취가 중요합니다
        </p>
      </section>

      {/* Purchase CTA */}
      <section className={styles.purchaseCTA}>
        <h2>지금 바로 시작하세요</h2>
        <p>가까운 셀룰스킨 매장에서 만나보실 수 있습니다</p>
        <div className={styles.ctaButtons}>
          <Link href="/store#search" className={styles.ctaButton}>매장 찾기</Link>
          <Link href="/contact" className={styles.ctaButtonSecondary}>상담 신청</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

