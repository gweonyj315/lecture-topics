# 인류문명과 에너지원의 변천사 — 강의 토픽 대시보드

이차전지혁신융합대학사업단 강의 요약 인터랙티브 웹앱입니다.

## 🚀 Vercel 배포 방법 (가장 쉬운 방법)

### 방법 1: Vercel 웹에서 드래그앤드롭
1. [vercel.com](https://vercel.com) 접속 후 회원가입 (GitHub 계정 권장)
2. "Add New Project" 클릭
3. 이 폴더 전체를 드래그앤드롭
4. Framework Preset: **Vite** 선택 확인
5. "Deploy" 클릭 → 1~2분 후 URL 발급 완료!

### 방법 2: GitHub 연동 (업데이트 자동 반영)
```bash
# 1. GitHub에 저장소 생성 후 업로드
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/lecture-topics.git
git push -u origin main

# 2. vercel.com → "Import Git Repository" → 해당 저장소 선택
```

### 방법 3: Vercel CLI
```bash
npm install -g vercel
vercel --prod
```

---

## 💻 로컬 개발 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (http://localhost:5173)
npm run dev

# 빌드
npm run build
```

## 📁 프로젝트 구조

```
lecture-vercel/
├── index.html          # HTML 진입점
├── vite.config.js      # Vite 설정
├── package.json        # 의존성 정의
└── src/
    ├── main.jsx        # React 마운트
    └── App.jsx         # 메인 컴포넌트 (전체 강의 내용)
```
