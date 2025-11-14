"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./contact.module.css";

interface Store {
  id: number;
  name: string;
  manager: string;
  address: string;
  phone: string;
  description: string;
}

const stores: Store[] = [
  {
    id: 1,
    name: "강남점",
    manager: "김민지 매니저",
    address: "서울시 강남구 테헤란로 123",
    phone: "02-3456-7890",
    description: "8년 경력의 전문 상담사입니다. 체형 분석과 맞춤 프로그램 설계가 전문입니다."
  },
  {
    id: 2,
    name: "홍대점",
    manager: "이수현 매니저",
    address: "서울시 마포구 홍익로 456",
    phone: "02-3457-8901",
    description: "고객 만족도 1위! 친절한 상담과 세심한 케어로 유명합니다."
  },
  {
    id: 3,
    name: "분당점",
    manager: "박지훈 매니저",
    address: "경기도 성남시 분당구 정자동 789",
    phone: "031-8901-2345",
    description: "다이어트 프로그램 전문가입니다. 체계적인 관리를 제공합니다."
  },
  {
    id: 4,
    name: "부산점",
    manager: "최유진 매니저",
    address: "부산시 해운대구 센텀로 321",
    phone: "051-7890-1234",
    description: "산후 체형 관리 전문입니다. 부드럽고 세심한 상담을 제공합니다."
  },
  {
    id: 5,
    name: "대전점",
    manager: "정현우 매니저",
    address: "대전시 유성구 대학로 654",
    phone: "042-4567-8901",
    description: "체질 개선 프로그램 전문가입니다. 맞춤형 솔루션을 제안합니다."
  },
  {
    id: 6,
    name: "광주점",
    manager: "강서연 매니저",
    address: "광주시 동구 중앙로 987",
    phone: "062-5678-9012",
    description: "고객과의 소통을 중시합니다. 친근하고 전문적인 상담을 받으실 수 있습니다."
  }
];

export default function ContactPage() {
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [messages, setMessages] = useState<Array<{ sender: string; text: string; time: string }>>([]);
  const [inputMessage, setInputMessage] = useState("");

  const handleStoreClick = (store: Store) => {
    setSelectedStore(store);
    setMessages([
      {
        sender: "manager",
        text: `안녕하세요! ${store.name} ${store.manager}입니다. 무엇을 도와드릴까요?`,
        time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleSendMessage = () => {
    if (inputMessage.trim() === "") return;

    const newMessage = {
      sender: "user",
      text: inputMessage,
      time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMessage]);
    setInputMessage("");

    // 자동 응답 시뮬레이션
    setTimeout(() => {
      const autoReply = {
        sender: "manager",
        text: "메시지 감사합니다. 곧 답변 드리겠습니다. 😊",
        time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, autoReply]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        <div className={styles.hero}>
          <h1>상담 신청</h1>
          <p>전문 상담사가 고객님의 고민을 해결해드립니다</p>
        </div>

        <div className={styles.content}>
          {!selectedStore ? (
            <div className={styles.storeSelection}>
              <h2>상담을 원하시는 매장을 선택해주세요</h2>
              <div className={styles.storeGrid}>
                {stores.map((store) => (
                  <div
                    key={store.id}
                    className={styles.storeCard}
                    onClick={() => handleStoreClick(store)}
                  >
                    <h3>{store.name}</h3>
                    <p className={styles.managerName}>{store.manager}</p>
                    <p className={styles.storeAddress}>{store.address}</p>
                    <p className={styles.storePhone}>📞 {store.phone}</p>
                    <p className={styles.storeDescription}>{store.description}</p>
                    <button className={styles.chatButton}>상담 시작하기</button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className={styles.chatContainer}>
              <div className={styles.chatHeader}>
                <button
                  className={styles.backButton}
                  onClick={() => {
                    setSelectedStore(null);
                    setMessages([]);
                  }}
                >
                  ← 뒤로가기
                </button>
                <div className={styles.chatHeaderInfo}>
                  <h3>{selectedStore.name}</h3>
                  <p>{selectedStore.manager}</p>
                </div>
                <div className={styles.chatHeaderPhone}>
                  <a href={`tel:${selectedStore.phone}`}>📞 전화하기</a>
                </div>
              </div>

              <div className={styles.chatMessages}>
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`${styles.message} ${
                      message.sender === "user" ? styles.userMessage : styles.managerMessage
                    }`}
                  >
                    <div className={styles.messageContent}>
                      <p>{message.text}</p>
                      <span className={styles.messageTime}>{message.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.chatInput}>
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="메시지를 입력하세요..."
                  rows={1}
                />
                <button onClick={handleSendMessage} className={styles.sendButton}>
                  전송
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

