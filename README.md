# Auth Web (Vue 3)

Spring Boot `auth-api` 백엔드와 연동하는 회원가입·로그인 프론트엔드입니다.

## 요구 사항

- Node.js 18+
- 실행 중인 `auth-api` (기본 `http://localhost:8080`)

## 실행

```bash
# 1. 백엔드 (별도 터미널)
cd ../auth-api
mvn spring-boot:run

# 2. 프론트엔드
cd auth-web
npm install
npm run dev
```

브라우저: http://localhost:5173

개발 서버는 Vite 프록시로 `/api` 요청을 백엔드(8080)로 전달합니다.

## 다국어 (i18n)

- 지원 언어: 한국어(`ko`), 영어(`en`)
- 화면 우측 상단 **언어** 콤보박스에서 전환
- 선택 언어는 `localStorage`에 저장되며, API 요청 시 `Accept-Language` 헤더로 백엔드에 전달됩니다.

## 페이지

| 경로 | 설명 |
|------|------|
| `/login` | 로그인 |
| `/register` | 회원가입 |
| `/home` | 로그인 후 내 정보 (JWT 필요) |

## 환경 변수

`.env.local` 예시 (프록시 없이 직접 API 호출 시):

```
VITE_API_BASE_URL=http://localhost:8080
```

## 빌드

```bash
npm run build
npm run preview
```
