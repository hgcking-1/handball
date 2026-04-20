# 🏐 서울여중 핸드볼 수업 홈페이지

서울대학교사범대학부설여자중학교 3학년 학생들을 위한 핸드볼 수업 평가 및 경기 결과 공유 시스템입니다.

## 🚀 주요 기능
- **가입 없는 간편 로그인**: 학번과 이름만으로 즉시 접속
- **개인 실기 평가**: 슛, 드리블, 패스, 통합 동작 5단계 평가 (별점 방식)
- **팀 경기 결과**: 반별 3개 팀의 경기 결과를 입력하고 실시간으로 공유
- **자동 반 배정**: 학번 기반 자동 반 분류 시스템 (예: 301xx -> 1반)

## 🛠 기술 스택
- **Frontend**: React, TypeScript, Vite, Vanilla CSS
- **Backend**: Node.js, Express
- **Database**: SQLite3 (로컬 저장소)

## 📦 설치 및 실행 방법

### 1. 프로젝트 복사
```bash
git clone https://github.com/[사용자ID]/handball-class.git
cd handball-class
```

### 2. 백엔드 실행
```bash
cd backend
npm install
node index.js
```

### 3. 프런트엔드 실행
```bash
cd frontend
npm install
npm run dev
```

---
© 2026 서울대학교사범대학부설여자중학교 핸드볼 수업
