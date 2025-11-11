# 셀룰스킨 (CELLULSKIN)

Next.js 14와 TypeScript, Tailwind CSS로 구성된 웹 애플리케이션입니다.

## 시작하기

먼저 의존성을 설치합니다:

```bash
npm install
```

개발 서버를 실행합니다:

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 기술 스택

- **Next.js 14** - React 프레임워크 (App Router)
- **TypeScript** - 타입 안정성
- **Tailwind CSS** - 유틸리티 우선 CSS 프레임워크
- **Supabase** - 백엔드 (예정)

## 브랜드 소개

**셀룰스킨 (CELLULSKIN)** - 온오프라인 창업의 새로운 패러다임

## 프로젝트 구조

```
.
├── src/
│   └── app/
│       ├── layout.tsx       # 루트 레이아웃
│       ├── page.tsx         # 홈 페이지
│       ├── globals.css      # 전역 스타일
│       └── page.module.css  # 페이지 모듈 CSS
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 다음 단계

- Supabase 프로젝트 생성 및 연동
- 인증 시스템 구현
- 데이터베이스 스키마 설계

