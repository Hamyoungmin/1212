"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./education.module.css";

export default function EducationPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    preferredDate: "",
    preferredTime: "",
    location: "",
    experience: "",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 여기에 실제 제출 로직 추가 가능 (예: API 호출)
    console.log("신청 정보:", formData);
    setIsSubmitted(true);
    
    // 3초 후 폼 초기화
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        phone: "",
        email: "",
        course: "",
        preferredDate: "",
        preferredTime: "",
        location: "",
        experience: "",
        message: ""
      });
    }, 3000);
  };

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        <div className={styles.hero}>
          <h1>교육 프로그램 신청</h1>
          <p>전문적인 교육으로 성공 창업을 시작하세요</p>
        </div>

        <div className={styles.content}>
          <div className={styles.infoSection}>
            <h2>교육 과정 안내</h2>
            <div className={styles.courseList}>
              <div className={styles.courseItem}>
                <div className={styles.courseIcon}>01</div>
                <div className={styles.courseInfo}>
                  <h3>기초 교육 과정</h3>
                  <p>셀룰스킨 시스템 이해, 브랜드 철학, 기본 운영 매뉴얼</p>
                  <span className={styles.duration}>1주 과정 | 온라인/오프라인</span>
                </div>
              </div>
              <div className={styles.courseItem}>
                <div className={styles.courseIcon}>02</div>
                <div className={styles.courseInfo}>
                  <h3>실무 교육 과정</h3>
                  <p>장비 사용법, 고객 상담 스킬, 프로그램 진행 실습</p>
                  <span className={styles.duration}>2주 과정 | 오프라인</span>
                </div>
              </div>
              <div className={styles.courseItem}>
                <div className={styles.courseIcon}>03</div>
                <div className={styles.courseInfo}>
                  <h3>심화 교육 과정</h3>
                  <p>마케팅 전략, 매장 운영 노하우, 수익 극대화</p>
                  <span className={styles.duration}>1주 과정 | 온라인/오프라인</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <h2>신청서 작성</h2>
            {isSubmitted ? (
              <div className={styles.successMessage}>
                <div className={styles.successIcon}>✓</div>
                <h3>신청이 완료되었습니다!</h3>
                <p>담당자가 확인 후 2-3일 이내에 연락드리겠습니다.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">이름 *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="홍길동"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="phone">연락처 *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="010-1234-5678"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="email">이메일 *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="example@email.com"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="course">희망 교육 과정 *</label>
                    <select
                      id="course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      required
                    >
                      <option value="">선택해주세요</option>
                      <option value="basic">기초 교육 과정 (1주)</option>
                      <option value="practical">실무 교육 과정 (2주)</option>
                      <option value="advanced">심화 교육 과정 (1주)</option>
                      <option value="all">전체 과정 (4주)</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="preferredDate">희망 시작일 *</label>
                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="preferredTime">희망 시간대 *</label>
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      required
                    >
                      <option value="">선택해주세요</option>
                      <option value="morning">오전 (09:00-12:00)</option>
                      <option value="afternoon">오후 (13:00-17:00)</option>
                      <option value="evening">저녁 (18:00-21:00)</option>
                      <option value="flexible">시간 협의 가능</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="location">희망 교육 지역 *</label>
                    <select
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                    >
                      <option value="">선택해주세요</option>
                      <option value="seoul">서울</option>
                      <option value="gyeonggi">경기</option>
                      <option value="busan">부산</option>
                      <option value="daegu">대구</option>
                      <option value="daejeon">대전</option>
                      <option value="gwangju">광주</option>
                      <option value="online">온라인</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="experience">관련 경험</label>
                    <select
                      id="experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                    >
                      <option value="">선택해주세요</option>
                      <option value="none">경험 없음</option>
                      <option value="1year">1년 미만</option>
                      <option value="1-3years">1-3년</option>
                      <option value="3years">3년 이상</option>
                    </select>
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">문의사항</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="교육에 대해 궁금하신 점이나 특별히 요청하실 사항을 작성해주세요."
                  />
                </div>

                <div className={styles.agreementSection}>
                  <label className={styles.checkbox}>
                    <input type="checkbox" required />
                    <span>개인정보 수집 및 이용에 동의합니다. (필수)</span>
                  </label>
                  <p className={styles.privacyNote}>
                    수집된 개인정보는 교육 신청 처리 및 상담을 위해서만 사용되며, 
                    관련 법령에 따라 안전하게 보관됩니다.
                  </p>
                </div>

                <button type="submit" className={styles.submitButton}>
                  신청하기
                </button>
              </form>
            )}
          </div>

          <div className={styles.contactInfo}>
            <h3>문의하기</h3>
            <p>교육에 대해 더 자세히 알고 싶으신가요?</p>
            <div className={styles.contactDetails}>
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>전화 문의</span>
                <a href="tel:02-3456-7890">02-3456-7890</a>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>이메일 문의</span>
                <a href="mailto:info@cellul4kin.com">info@cellul4kin.com</a>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>운영 시간</span>
                <span>평일 09:00 - 18:00 (주말·공휴일 휴무)</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

