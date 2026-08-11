# 이어봄 (BridgeCare) — AI Family Conversation Care Demo

부모님의 상태를 단순 모니터링하는 데서 끝나지 않고, AI 통화 내용을 바탕으로 **자녀가 부모님과 더 자연스럽게 대화할 수 있도록 가이드하는 서비스**의 정적 웹 데모입니다.

## 핵심 아이디어

1. 자동화된 AI가 부모님에게 정기적으로 전화
2. 부모님과의 대화에서 감정, 관심사, 생활 변화, 대화 장벽 분석
3. 자녀에게 “부모님 상태 보고서”가 아닌 **대화 가이드라인** 제공
4. 부모 통제가 아니라 부모-자녀 간 **양방향 소통 활성화**가 최종 목표

## 데모에서 구현된 기능

- 음성 파일 업로드 및 브라우저 내 재생
- 발표용 샘플 통화 불러오기
- AI 분석 진행 애니메이션
- 대화 전사 UI
- 정서 신호 / 핵심 관심사 / 대화 장벽 분석 카드
- 자녀용 추천 대화 문장
- 피해야 할 표현 안내
- 대화 가이드 복사
- 반응형 모바일 UI

> 현재 버전은 **GitHub Pages에서도 바로 동작하는 프론트엔드 데모**입니다. 음성 파일은 서버로 전송하지 않으며, 분석 결과는 시연용 샘플입니다.

## 실행 방법

파일을 내려받은 뒤 `index.html`을 브라우저에서 열면 바로 실행됩니다.

```bash
# 로컬 서버를 쓰고 싶다면
python -m http.server 8000
```

브라우저에서 `http://localhost:8000` 접속.

## GitHub Pages 배포

1. 새 GitHub Repository 생성
2. `index.html`, `styles.css`, `app.js` 업로드
3. Repository → `Settings` → `Pages`
4. `Deploy from a branch` 선택
5. `main` / `/root` 선택 후 저장

## 실제 GPT/OpenAI 연동 시 권장 구조

GitHub Pages 같은 정적 프론트엔드에 OpenAI API Key를 직접 넣으면 키가 노출됩니다. 실제 데모에서는 별도 백엔드/API Route를 두는 것을 권장합니다.

```text
[Browser]
   │ audio upload / call transcript
   ▼
[Backend API]
   ├─ Speech-to-text
   ├─ LLM conversation analysis
   └─ child conversation guide generation
   │
   ▼
[Browser UI]
```

예시 백엔드 선택지:

- Vercel Functions / Next.js API Route
- Cloudflare Workers
- Firebase Functions
- 작은 FastAPI / Flask 서버

## 실제 API 연결을 위한 데이터 포맷 예시

```json
{
  "summary": "최근 외출이 줄었고 가족에게 먼저 연락하기를 망설임",
  "emotion": {
    "label": "가벼운 외로움",
    "confidence": 0.81
  },
  "topics": ["산책", "손녀 사진", "친구와의 만남"],
  "barriers": ["자녀가 바쁠까봐 먼저 연락하기 어려움"],
  "conversation_guide": {
    "recommended_openers": [
      "엄마, 전에 말한 산책로 요즘도 걷기 좋아?"
    ],
    "recommended_actions": [
      "이번 주말 함께 산책하기",
      "최근 가족 사진 공유하기"
    ],
    "avoid": [
      "상태 점검식 질문을 연속해서 하기",
      "먼저 연락하지 않은 것을 탓하기"
    ]
  }
}
```

## 서비스 메시지

> AI가 부모님과 대화하고, 자녀가 더 잘 대화하도록 돕습니다.

