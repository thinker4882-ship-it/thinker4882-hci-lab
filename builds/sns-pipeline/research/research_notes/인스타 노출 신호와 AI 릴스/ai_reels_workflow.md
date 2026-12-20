# AI로 인스타 릴스·숏폼 만드는 실제 워크플로우 (2025~2026)와 'AI 티' 피하기

> 조사일 2026-12-20. 출처 대부분이 도구 회사 블로그·튜토리얼이라 가격·시간 수치는 "자기 보고"로 본다. 확인 못 한 것은 각 절 Gaps에 따로 적었다.

## 1. 크리에이터가 실제로 쓰는 얼굴 없는(faceless) 교육 릴스 파이프라인은? 어느 단계가 LLM 에이전트로 자동화되나?

### Takeaway
흐름은 대체로 같다. 대본(LLM) → 음성(TTS) → 화면(AI 영상, 스톡, 코드 애니메이션) → 자막·편집(CapCut 등). 2026년에 새로 생긴 갈래는 "Claude Code가 코드로 영상을 짜는" 방식(Remotion Agent Skills, HeyGen HyperFrames)이다. 한 번에 다 해 주는 생성기(InVideo 같은)는 빠르지만 영상이 비슷비슷해진다는 경고가 반복된다.

### Cited Findings
**올인원 생성기 쪽 (가격·시간)**
- 얼굴 없는 릴스 도구의 가격 범위는 대략 월 $4~150이다. Faceless Reels AI는 월 $16.00, InVideo AI는 워터마크 있는 무료부터 시작하고 유료는 월 약 $25(월간 결제)다 — [clipnova](https://www.clipnova.io/en/blog/best-faceless-reels-generators), [launchit.fast](https://launchit.fast/blog/best-ai-tools-faceless-reels) (업체 비교글)
- 다른 정리에서는 ClipNova $49.99, Pictory·HeyGen $29, Revid·StoryShort·Zebracat $39부터 — [clipnova](https://www.clipnova.io/en/blog/best-faceless-reels-generators)
- 혼자 쓰는 최소 묶음은 월 $17~55(통합 생성기 + 썸네일 + 분석) — [reelforgeai](https://reelforgeai.io/blog/faceless-channel-automation-stack-2026)
- **손으로 만드는 얼굴 없는 릴스 한 편은 대본부터 내보내기까지 보통 45~90분**이고, 무료 CapCut만으로도 가능하다(CapCut Pro는 약 €10~25). 유료 생성기는 이를 몇 분으로 줄인다 — [getprolifik](https://getprolifik.com/blog/how-to-make-faceless-reels) (업체 글)
- 편당 실제 비용은 "월 요금 ÷ 다시 생성까지 감안해 실제로 올린 편수"로 계산하라는 조언 — [getprolifik 비교](https://getprolifik.com/compare/best-faceless-reels-generators)
- 프롬프트 설계 없는 범용 래퍼 도구는 뻔한 "Did you know..." 첫 문장을 만들어 영상이 다 비슷해진다는 경고 — [overchat](https://overchat.ai/ai-hub/best-faceless-reels-generators)

**Claude Code + 코드 영상 (에이전트 자동화)**
- Remotion은 공식 Agent Skills를 제공한다. 설치는 `npx remotion skills add`(프로젝트 안), `npx skills add remotion-dev/skills`, `npx create-video@latest --skills`(새 프로젝트). 세부 스킬은 `/remotion-create`, `/remotion-markup`(애니메이션·레이아웃·타이포·오디오·타이밍), `/remotion-captions`, `/remotion-render` 등이다. 실험 단계의 MCP(`remotion.dev/mcp`)도 있지만 스킬을 직접 설치하길 권한다 — [Remotion 공식 문서](https://www.remotion.dev/docs/ai/skills)
- Remotion이 스킬을 모듈형 하위 스킬로 다시 짰다("Skills 2.0")는 보도 — [AlphaSignal](https://alphasignal.ai/news/remotion-ships-skills-2-0-so-ai-agents-write-video-code-smarter)
- 사례 시간(자기 보고): Polymarket 홍보 영상을 프롬프트 4~5개로 30분, 제품 영상을 1시간 안에 — [startuphub.ai](https://www.startuphub.ai/ai-news/general/2026/remotion-ai-video-makes-production-code-from-plain-prompts). 45초 설명 영상을 "몇 분 만에" — [lipowczan.pl](https://lipowczan.pl/en/blog/remotion-explainer-videos-ai)
- 사례에서 나온 교훈:
  - 만들기 전에 장면을 10분 이야기하면 수정 횟수가 줄었다. 13장면 각각에 애니메이션·폰트·색·타이밍을 적은 프롬프트가 나중 수정을 줄였다 — [Medium (favourkelvin17)](https://favourkelvin17.medium.com/creating-product-videos-with-remotion-and-claude-code-ea48ed0cb5d3)
  - Remotion best-practices 스킬을 **명시적으로 불러야** 프로젝트를 제대로 만들었다 — [lipowczan.pl](https://lipowczan.pl/en/blog/remotion-explainer-videos-ai)
  - 피드백 한 번이 코드 수정 한 번이 되고 Remotion Studio에서 확인한다. 연출은 여전히 사람 몫이다 — [Prasoon Soni](https://learn.prasoonsoni.in/edit-videos-with-claude-code-remotion)
  - 코드 기반이라 결과가 예측 가능하고 통제된다 — [The Agent Architect (Substack)](https://theagentarchitect.substack.com/p/claude-code-remotion-video-rendering)
- 총비용(Claude 사용료, 렌더 비용)을 숫자로 밝힌 사례는 없었다. 배경음악은 Pixabay 무료 트랙을 썼다는 언급만 있다 — [Medium](https://favourkelvin17.medium.com/creating-product-videos-with-remotion-and-claude-code-ea48ed0cb5d3)

### Inferences
- 정웅의 기존 캐러셀 방식(HTML 한 파일 + Edge 헤드리스 렌더)은 코드 영상 갈래와 거의 같다. 슬라이드를 "시간축이 있는 HTML"로 바꾸면 릴스로 이어진다(3절 HyperFrames).
- 사례들의 교훈("장면 표를 먼저", "스킬을 명시적으로")은 이 레포 원칙(기획서 먼저, 층별 선택)과 겹친다. 릴스에서도 장면 표(장면·자막·음성 문장·길이)를 먼저 짜는 단계를 두는 게 맞아 보인다.
- 손작업 45~90분이 기준점이다. 첫 몇 편은 그보다 오래 걸릴 걸로 잡는 게 현실적이다.

### Gaps
- 한국 크리에이터가 쓴 "Claude Code로 릴스 만들기" 사례는 찾지 못했다.
- YouTube 튜토리얼 원문(자막)은 직접 보지 못했다. 위 사례는 모두 글로 된 후기다.
- 편당 총비용(LLM 토큰 + TTS + 영상 생성)을 실측한 독립 자료는 없다.

## 2. AI 영상 생성기(Veo 3.1, Sora 2, Kling, Runway, Hailuo, 힉스필드 모델)는 설명 영상에 무엇이 좋고 나쁜가? 길이 제한, 일관성, 비용은?

### Takeaway
**Sora는 2026년 3월에 앱·API 종료가 발표됐다**. 그 뒤 비교에서 Sora 2를 빼야 한다. 생성 영상은 장면 하나가 4~15초(일부 모델 30초)라 짧은 B-roll(분위기 컷)용이다. 화면 속 글자, 도표, 정밀한 동작에는 여전히 약하다는 평이 있어, 논문 설명의 핵심 화면은 코드 도표로 만드는 편이 안전하다. 정웅의 힉스필드에는 Veo 3.1, Kling 3.0/4.0, Seedance, Hailuo, Wan 등이 다 들어 있다.

### Cited Findings
- **Sora 종료**: OpenAI가 2026-03-24 X에 "saying goodbye to the Sora app"이라고 올렸다. 앱·API·Sora.com 모두 종료하고, 이유는 연산 비용이 큰 제품의 우선순위 조정이다 — [NPR](https://npr.org/2026/03/25/g-s1-115055/openai-pulls-the-plug-on-sora-the-viral-ai-video-app-that-sparked-deepfake-concerns), [Engadget](https://engadget.com/ai/openai-is-shutting-down-its-sora-video-generation-app-211023358.html), [Axios](https://www.axios.com/2026/03/24/openai-discontinue-sora-video-app?stream=top). 앱은 4/26, API는 9/24에 끝났다는 2차 출처도 있다(미검증) — [cloudspress](https://www.cloudspress.com/ai-video-generator/)
- **초당 가격은 출처마다 크게 다르다**:
  - Veo 3.1은 $0.03/초, $0.40/초(4K $0.60), $0.10~0.15/초로 서로 다르다
  - Kling 3.0은 약 $0.084~0.168/초
  - 길이: Veo 3.1 기본 8초, Kling 3.0은 10초 또는 15초
  - 출처: [futuretweets](https://futuretweets.com/sora-2-vs-veo-3-1-vs-kling-3-0-pricing-2026/), [convly](https://convly.ai/ai-video-generation-pricing/), [aimagicx](https://www.aimagicx.com/blog/veo-3-vs-kling-3-vs-sora-2-april-2026-comparison) (모두 2차)
- Google 공식 가격 페이지(aistudio.google.com/docs/pricing)는 리다이렉트됐고, 가져온 범위에서 Veo 항목을 찾지 못했다. 대신 **Gemini Omni 1.2 Flash** 영상 생성(최대 15초)이 있다: 720p 약 $0.07/초, 1080p 약 $0.104/초, 10초 클립 약 $0.70 — [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- **정웅의 힉스필드에서 지금 쓸 수 있는 영상 모델** (2026-12-20, `models_explore` 직접 조회):

  | 모델 | 길이 |
  |---|---|
  | 기본값 Seedance 2.6 | 4~30초, 720p~4K, 참조 이미지 30장, 영상 편집·연장 |
  | Veo 3.1 (preview/fast, 품질 basic/high/ultra) | 4/6/8초, 16:9·9:16 |
  | Veo 3.1 Lite | 4/6/8초, 첫·끝 프레임 지정 |
  | Kling 3.0 (multi-shot) | 3~15초 |
  | Kling 3.0 Omni | 3~15초, 참조 7장, 여러 컷 연속 |
  | Kling 4.0 | 3~30초, 키프레임 순서 지정·영상 편집 |
  | Kling 4.5 Preview | 3~45초 |
  | Minimax Hailuo | 6/10초 |
  | MiniMax H3 | 4~15초 |
  | Wan 2.6 | 5/10/15초 |
  | Grok Video 1.5 | 2~15초 |
  | MAGI-2 | 4~30초, 저가 |

  같은 목록에 립싱크(Sync Lipsync 3), 음성 변환, 더빙, 영상 배경 제거도 있다. Runway 모델은 이 목록에서 보지 못했다 — 힉스필드 MCP `models_explore`(list/search, type=video)
- 생성기가 아직 약한 곳: 정밀한 동작, **읽을 수 있는 글자**, 약 10초가 넘는 클립 — [clipcreator.ai](https://clipcreator.ai/blog/ai-explainer-videos). 반대로 손이 뭉개지고 얼굴이 흐르는 문제는 최신 모델에서 대부분 해결됐다는 주장도 있다 — [vidpal](https://www.vidpal.ai/blog/how-to-make-ai-videos-not-look-ai-generated-2026) (둘 다 업체 글)
- 설명 영상에는 AI 클립에 실제 영상·스크린샷·오버레이를 섞는 방식이 더 낫다는 권고 — [zyvop](https://zyvop.com/ai-video-generation-in-2026-the-honest-guide-to-making-videos-that-don-t-look-ai-generated-cpjuu)

### Inferences
- 논문 설명 릴스에서 생성 영상은 "분위기·은유 컷 1~3개"로 한정하는 게 맞아 보인다. 숫자, 그래프, 논문 인용 화면은 코드로 그려야 글자가 정확하다. 이는 정웅 디자인 규칙의 그림 우선순위(실물 → AI 이미지 + 코드 글자 → 코드 도표)와 같은 방향이다.
- 힉스필드는 영상 생성 1회마다 크레딧을 쓴다. 구독이 2027-01-14까지라, 생성 영상이 꼭 필요한 컷을 그 전에 시험해 볼 가치가 있다. 실제 크레딧 단가는 `estimate_video_cost`로 확인해야 한다(이번에 조회하지 않음).
- 캐릭터나 장면이 컷마다 바뀌는 일관성 문제는 참조 이미지를 받는 모델(Seedance 2.6, Kling Omni/4.0)과 첫 프레임 지정(image-to-video)으로 줄이는 것이 표준 방법으로 보인다. 다만 이를 직접 비교 검증한 자료는 못 찾았다.

### Gaps
- Veo 3.1의 공식 초당 가격은 확인하지 못했다(Google 가격 페이지에서 해당 부분을 읽지 못함).
- Runway(Gen-4 등)의 2026년 현황과 가격은 조사하지 못했다.
- 힉스필드 모델별 크레딧 소모량은 조회하지 않았다.
- "설명 영상" 용도로 모델을 나란히 비교한 독립 테스트는 없었다. 비교글은 대부분 시네마틱 장면 기준이다.

## 3. 코드로 만드는 영상(Remotion, Motion Canvas, Manim, HTML→영상, HyperFrames, Lottie) 중 AI 코딩 도우미와 함께 쓰기 쉬운 것은?

### Takeaway
**HeyGen HyperFrames는 실제로 있다**(2026-04 공개, 오픈소스). "HTML/CSS/JS로 장면을 쓰고 헤드리스 브라우저로 렌더"하는 구조라, 정웅의 기존 HTML 캐러셀 작업과 가장 가깝다. Remotion은 React 기반이고 공식 에이전트 스킬이 가장 잘 갖춰졌지만 회사 라이선스 조건이 있다. Manim은 수학·과학 도해에 강하다(Python). Motion Canvas는 진입이 가장 어렵고 유지보수 상태가 불분명하다.

### Cited Findings
- **HyperFrames의 구조**: "write HTML, render video — built for agents". 장면은 HTML/CSS/JS 한 페이지로 쓰고, 동작은 GSAP·WebGL 셰이더 등으로 만들며, 타이밍은 data 속성으로 정한다. 헤드리스 브라우저가 타임라인을 재생하고 영상으로 인코딩한다. 출력은 MP4/MOV/WebM/GIF/PNG 연속 이미지 — [HeyGen 개발자 문서](https://developers.heygen.com/docs/hyperframes-overview)
- **HyperFrames의 기능**:
  - `data-composition-variables`로 값만 바꿔 같은 틀에서 여러 편을 만든다
  - 같은 입력이면 같은 출력이 나온다(결정적)
  - 미리 만든 블록 150개 이상(코드 애니메이션, 데이터 시각화, 하단 자막, 셰이더 전환)
  - 출처: [HeyGen 개발자 문서](https://developers.heygen.com/docs/hyperframes-overview)
- **HyperFrames의 설치·렌더**:
  - 설치는 `npx skills add heygen-com/hyperframes`
  - Claude Code·Cursor·Gemini CLI·Codex를 지원한다
  - 로컬 렌더, 자기 클라우드(AWS Lambda, Cloud Run) 렌더, HeyGen 클라우드 렌더 모두 가능하다
  - 레포에는 웹사이트→영상 파이프라인과 Remotion→HyperFrames 변환기가 들어 있다
  - 출처: [GitHub heygen-com/hyperframes](https://github.com/heygen-com/hyperframes), [Claude 플러그인](https://claude.com/plugins/hyperframes), [DEV Community](https://dev.to/apilover/how-to-edit-video-with-an-ai-agent-using-hyperframes-4081)
  - 공개일 2026-04-17은 2차 출처 기준이다
- HyperFrames 라이선스와 시스템 요구사항은 개요 페이지에 없었다 — [HeyGen 문서](https://developers.heygen.com/docs/hyperframes-overview)
- **Remotion 스킬**: 공식 스킬이 캡션(`/remotion-captions`)과 렌더(`/remotion-render`, OpenTimelineIO 내보내기)까지 다룬다. 라이선스는 `/remotion-license` 스킬에서 안내하며, MCP로 Stripe 결제를 통한 라이선스 구매도 된다(v4.0.540부터) — [Remotion 문서](https://www.remotion.dev/docs/ai/skills)
- **Remotion 라이선스 조건은 출처마다 다르다**: "매출 $1M 넘는 회사는 유료"와 "개인·4명 미만 팀은 무료, 그 이상은 회사 라이선스"가 엇갈린다 — [beginnersinai](https://beginnersinai.org/remotion-vs-motion-canvas-vs-manim/) 인용. 공식 확인은 하지 못했다.
- **Manim**: 수학·과학 시각화의 사실상 표준이고 Python 기반이다. 커뮤니티판(ManimCE)이 활발히 유지된다 — [beginnersinai](https://beginnersinai.org/remotion-vs-motion-canvas-vs-manim/). UI 애니메이션에도 쓴 사례가 있다 — [Smashing Magazine](https://smashingmagazine.com/2025/04/using-manim-making-ui-animations/)
- **Motion Canvas**: MIT 라이선스, TypeScript, 학습 곡선이 셋 중 가장 가파르다. 공식 사이트가 내려갔다는 언급과 레포가 정체됐다는 평이 있다. Remotion 같은 공식 에이전트 스킬은 없다 — [beginnersinai](https://beginnersinai.org/remotion-vs-motion-canvas-vs-manim/), [slama.dev](https://slama.dev/motion-canvas/1/), [libhunt](https://www.libhunt.com/r/motion-canvas)
- 셋 다 쉽지는 않다. Claude Code로 몰고 가기엔 Remotion이 가장 실용적이고, 내용이 수학이면 Manim이 자연스럽다는 평 — [beginnersinai](https://beginnersinai.org/remotion-vs-motion-canvas-vs-manim/)

### Inferences
- 정웅 기준으로 진입 장벽이 가장 낮은 건 **HyperFrames 또는 "지금 쓰는 HTML + 헤드리스 Edge로 프레임 캡처 → ffmpeg로 이어 붙이기"**다. 둘 다 React를 몰라도 된다. 기존 `carousel/*.html`의 디자인 규칙(흰 바탕, 빨강 하나, curio.dig 표식)을 그대로 쓸 수 있다는 점도 크다.
- Remotion은 자막(단어 단위 강조) 스킬과 사례가 가장 많다. 대신 React 프로젝트 구조를 읽어야 하므로 "판별할 수 있을 만큼 읽기" 부담이 HTML보다 크다.
- Lottie: 이번 조사에서 근거를 모으지 못했다. AE에서 만든 아이콘 애니메이션을 HTML에 넣는 용도로만 짐작한다.

### Gaps
- HyperFrames의 라이선스 종류(오픈소스라고만 확인했고 MIT/Apache 여부는 미확인)와 내부적으로 Chrome/ffmpeg를 쓰는지 확인하지 못했다. Edge로 대신할 수 있는지도 모른다.
- Remotion 공식 라이선스 페이지는 직접 확인하지 못했다.
- Lottie를 쓴 숏폼 사례는 찾지 않았다.

## 4. 한국어 TTS(ElevenLabs, Typecast, Clova, Supertone)는 얼마나 자연스럽고 크리에이터는 무엇을 쓰나? 한국어 릴스 자막 관행은?

### Takeaway
한국어 내레이션에는 Typecast(국산, 쇼츠 템플릿·자막 통합)와 ElevenLabs가 주로 언급된다. 어색하게 들리는 원인은 목소리보다 원고(끊어 읽기, 숫자·외래어 표기)라는 지적이 많다. **ElevenLabs 기본(default) 목소리가 2026-12-31에 종료된다**. 지금 쓰는 목소리가 기본 목소리라면 교체해야 한다. 자막은 화면당 1~3단어, 강조색 하나가 관행이다.

### Cited Findings
- **Typecast 기능**:
  - 쇼츠 템플릿, AI 음성, 자막을 한곳에서 제공한다 — [Typecast 학습 글](https://typecast.ai/kr/learn/?p=1864)
  - 텍스트만 넣으면 음성과 자막을 자동 생성하는 비디오 에디터가 있다 — [Typecast](https://typecast.ai/kr/create/ai-video-making/)
  - 사투리 TTS가 쇼츠에서 인기라고 홍보한다 — [Typecast 사투리](https://typecast.ai/kr/learn/introducing-typecast-korean-dialect-tts/)
- Typecast 공식 문서는 **발음용 대본을 원본과 따로** 만들라고 권한다. 숫자·약어·URL·외래어처럼 잘못 읽히는 부분만 고친 버전을 음성에 쓰고, 자막에는 원문을 쓰는 방식이다 — [Typecast 문서](https://typecast.ai/docs/ko/bestpractice/create-typecast-shorts.md)
- **Typecast 후기**: 한국어 억양·발음 평가가 좋다. 무료 요금제는 다운로드가 최대 5분까지라는 후기가 있다(최신 정책 미확인) — [브런치 @sukistory](https://brunch.co.kr/@sukistory/140)
- **ElevenLabs 요금**: 감정 표현 기능(스마트·커스텀 이모션)은 프로 플랜(월 39,000원부터)에서만 되고, 플러스는 속도 조절까지라는 블로그 정리 — [다나와 DPG](https://dpg.danawa.com/board/ai/6085116). 가장 싼 유료가 월 $5에 90분이라는 다른 글도 있다(출처마다 다름) — [브런치](https://brunch.co.kr/@sukistory/140)
- 한국어 AI 내레이션이 어색한 이유는 음성보다 원고와 설정이다. 쉼표나 줄바꿈이 없으면 쉬지 않고 읽는다 — [tilnote](https://tilnote.io/pages/69fb2a5e61d4abc7e5bf841b) (개인 글)
- **ElevenLabs 기본 목소리 종료**: 기본 목소리는 2026-12-31에 끝나고 "계속 쓸 수 있는" 새 목소리로 바뀐다. 1:1 대응이 아니라 톤이 다를 수 있다. 기본 목소리는 2026년 3월 이전에 만든 계정에서만 보인다 — [ElevenLabs 공식 도움말(한국어)](https://elevenlabs.io/docs/ko/help-center/product/voices/my-voices/what-are-default-voices), [영문](https://elevenlabs.io/docs/help-center/product/voices/my-voices/what-are-default-voices)
- ElevenLabs 문서는 현재 권장 모델을 Eleven v4로 안내하고, v3는 감정 폭이 넓은 목소리 디자인에 쓴다. 한국어는 지원 언어에 들어 있고, 목표 지역에 맞춰 목소리를 고르라고 권한다 — [ElevenLabs voices](https://elevenlabs.io/docs/capabilities/voices)
- **Vrew(브루, 보이저엑스)**:
  - 국내 AI 영상 편집기로, 자동 자막과 AI 목소리를 지원한다
  - 모바일 서비스는 2026-07-01 종료 — [App Store](https://apps.apple.com/kr/app/vrew-%EB%B8%8C%EB%A3%A8/id1477811799)
  - Vrew 안의 ElevenLabs 목소리 18개는 2026-12-18 이후 제공 종료(이미 만든 음성은 내보내기 가능) — [Vrew 도움말](https://docs.channel.io/vrew-us/en/articles/Discontinuation-of-Select-AI-Voices-on-December-19-2026-becab172)
- **릴스 자막 관행**: 화면당 1~3단어, 지금 읽는 단어에 강조색 하나. 모든 단어를 강조하면 아무것도 안 보인다 — [blitzcut 릴스 자막 스타일](https://blitzcutai.com/ko/blog/인스타그램-릴스에-어울리는-자막-스타일)
- CapCut 자동 자막은 언어 설정이 먼저이고, 이름·숫자·영어 고유명사는 직접 교정해야 한다. 웹판에는 Glow·Trending·Word 같은 프리셋이 있다 — [blitzcut 캡컷](https://blitzcutai.com/ko/blog/캡컷-자동-자막-만드는-법), [CapCut](https://www.capcut.com/ko-kr/resource/caption-style)
- 들쭉날쭉하거나 과하게 움직이는 자막은 자동 생성처럼 보이게 하는 가장 빠른 원인 중 하나 — [vexub](https://vexub.com/blog/how-to-make-ai-videos-not-look-like-ai)
- 인스타 자체 자막 스티커는 디자인을 정할 수 있고, 자동 자막 트랙은 시청자가 켜고 끈다 — [blitzcut](https://blitzcutai.com/ko/blog/인스타그램-릴스-자동-자막-넣기)

### Inferences
- 정웅이 이미 가진 ElevenLabs로 시작하되, 지금 고른 목소리가 "default"인지 먼저 확인해야 한다. 12/31 이후 같은 목소리를 다시 만들 수 없으면 시리즈의 목소리 통일이 깨진다. Voice Library 목소리나 직접 디자인한 목소리(v3 voice design)가 안전하다.
- Typecast의 "발음용 대본/자막용 원문 분리"는 도구와 상관없이 쓸 수 있는 원칙이다. 장면 표에 `자막` 칸과 `읽기` 칸을 따로 두면 된다.
- 자막 스타일 관행(강조색 하나)은 curio.dig 디자인 규칙(빨강 `#d62f28` 하나, 핵심만 강조)과 그대로 맞는다.

### Gaps
- **Clova Dubbing/Voice와 Supertone**의 2026년 현황, 품질 후기는 이번 검색에서 얻지 못했다.
- 한국어 TTS의 자연스러움을 나란히 들어 비교한 독립 블라인드 테스트는 찾지 못했다.
- 한국어 단어 단위 타임스탬프(단어 강조 자막에 필요) 정확도: ElevenLabs·Typecast 모두 확인하지 못했다.

## 5. 'AI 티'를 피하는 구체적 방법과 Meta의 AI 라벨 정책이 노출에 미치는 영향은?

### Takeaway
AI 티 피하기 조언은 대부분 업체 블로그에서 나왔지만 공통점이 분명하다. 대본(첫 문장부터 주장), 목소리 완급, 화면 스타일 하나로 통일, 실제 자료(스크린샷·논문 화면) 섞기, 절제된 자막이다. **Instagram은 2026-12-02부터 "실사로 착각할 만한" AI 콘텐츠를 라벨 없이 올리면 새 시청자 추천에서 뺀다. 만화·애니메이션·가벼운 AI 편집은 라벨이 필요 없고, 라벨 자체는 노출에 영향이 없다고 밝혔다.**

### Cited Findings
**AI 티 피하기**
- 단조로운 로봇 목소리가 첫째 단서다. 좋은 AI 목소리도 완급 변화가 필요하다 — [vidpal](https://www.vidpal.ai/blog/how-to-make-ai-videos-not-look-ai-generated-2026). 핵심 문장에서는 음악을 키우지 말고 살짝 느리게 읽힌다 — [zyvop](https://zyvop.com/ai-video-generation-in-2026-the-honest-guide-to-making-videos-that-don-t-look-ai-generated-cpjuu)
- 첫 문장은 주장이나 약속이어야 하고, 영상이 그 약속을 지켜야 한다 — [clipcreator](https://clipcreator.ai/blog/ai-explainer-videos). 화면이 완벽해도 로봇 같은 대본이면 망한다 — [vexub](https://vexub.com/blog/how-to-make-ai-videos-not-look-like-ai)
- 화면 스타일이 들쭉날쭉한 것이 AI 티의 80%라는 주장(수치 근거 없음) — [vidpal](https://www.vidpal.ai/blog/how-to-make-ai-videos-not-look-ai-generated-2026)
- 불완전함 더하기: 필름 그레인, 약간의 카메라 흔들림, 완벽한 조명 대신 흐린 날 조명 — [vidpal](https://www.vidpal.ai/blog/how-to-make-ai-videos-not-look-ai-generated-2026)
- AI 클립에 실제 영상·스크린샷·오버레이를 섞는 편이 설명 영상에 더 강하다 — [zyvop](https://zyvop.com/ai-video-generation-in-2026-the-honest-guide-to-making-videos-that-don-t-look-ai-generated-cpjuu)
- "Did you know..." 같은 뻔한 첫 문장이 영상을 획일화한다 — [overchat](https://overchat.ai/ai-hub/best-faceless-reels-generators)
- 시청자가 실제로 무엇을 보고 AI라고 알아채는지에 대한 독립 연구는 찾지 못했다(조언은 대부분 업체 발).

**Meta/Instagram 정책**
- **Instagram 발표 (TechCrunch, 2026-12-02)**:
  - "AI-generated content that could be mistaken for an authentic photo needs to have an AI disclosure."
  - 만화, 디지털 아트, 가벼운 AI 편집은 대상이 아니다
  - 라벨 없는 실사형 AI 콘텐츠는 새 시청자 추천에서 빠진다
  - 반복해서 올린 계정은 계정 전체가 추천 자격을 잃는다
  - 대상 게시물이 생기면 알림이 오고, 라벨을 붙이거나 검토를 요청할 수 있다
  - 업로드 전 파일에 업계 표준 AI 신호(메타데이터)가 있으면 미리 경고한다
  - "AI content labels are informational and don't affect distribution."
  - 출처: [TechCrunch](https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/)
- 같은 발표에서 Instagram은 카메라로 찍고 가볍게만 편집한 사진·영상에 "Captured with a camera" 라벨을 새로 붙인다고 했다 — [TechCrunch](https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/)
- 이 기사는 Reels를 따로 다루지 않았고, **AI 음성·오디오** 적용 여부도 명시하지 않았다 — [TechCrunch](https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/). 다른 2차 출처는 대상을 "real photo, video, or audio recording으로 착각할 만한 것"으로 적어 오디오를 포함한다 — [techmymoney](https://techmymoney.com/2026/12/03/meta-ai-content-labels-unlabeled-reach/) (공식 문구와 대조 안 됨)
- 배경: Meta는 2024년에 "Made with AI"를 "AI info"로 바꿨다. AI로 편집만 한 콘텐츠는 라벨을 게시물 메뉴 안으로 옮겼다 — [TechCrunch](https://techcrunch.com/?p=2803646), [Meta 투명성 센터](https://transparency.meta.com/governance/tracking-impact/labeling-ai-content)
- 2026년 5월 Instagram은 프로필에 자발적인 "AI creator" 라벨을 시험했다 — [Hypebeast](https://hypebeast.com/2026/5/instagram-tests-voluntary-ai-creator-label-on-profiles), [eMarketer](https://www.emarketer.com/content/instagram-optional-ai-creator-tags-offer-voluntary-disclosure-amid-detection-gaps)

### Inferences
- 정웅의 흰 바탕 만평형·코드 도표 릴스는 "만화·디지털 아트"에 가까워 라벨 대상이 아닐 가능성이 높다. 다만 **실사풍 AI 영상 컷(Veo·Kling으로 만든 사람·장소)이 들어가면 라벨을 붙이는 게 안전하다**. 라벨은 노출에 손해가 없고, 안 붙였다 걸리면 계정 단위로 추천에서 빠질 수 있다.
- AI 음성 내레이션이 "실제 녹음으로 착각할 만한 오디오"에 들어가는지는 불명확하다. 실존 인물 목소리를 복제하지 않는 한 위험은 낮아 보이지만, 공식 문구 확인이 필요하다.
- AI 티를 덜어 내는 데 가장 싸고 효과 큰 수단은 정웅이 이미 가진 것들이다: 고유 디자인 규칙, 손그림·짤 같은 재치 편집, 논문 원문 화면 캡처(실물), 정웅 본인 목소리나 손글씨. 생성 영상의 질보다 "누가 만든 관점인지"가 드러나는 쪽이 차별점이라는 업체 글들의 공통 결론과도 맞는다.
- 단계별 체크리스트로 옮기면:
  - 대본은 첫 문장을 주장으로 쓰고, 뻔한 첫 문장을 금지한다
  - 음성은 쉼표·줄바꿈으로 끊어 읽기를 넣고 핵심 문장을 느리게 한다
  - 화면은 스타일 하나로 가고, 글자·도표는 코드로 그린다
  - 자막은 1~3단어씩, 빨강 하나로 강조한다
  - 실사형 AI 컷이 있으면 AI 라벨을 붙인다

### Gaps
- Meta/Instagram의 공식 블로그 원문(about.fb.com 또는 Instagram 블로그)은 직접 확인하지 못했다. 2026-12 발표의 시행일과 Reels·오디오 적용 범위가 미확인이다.
- "AI 라벨이 붙은 릴스의 실제 도달 변화"를 측정한 독립 데이터는 없다(Meta의 "영향 없음" 주장만 있음).
- 한국 시청자가 AI 내레이션에 보이는 반응(이탈률 등)에 대한 자료는 찾지 못했다.
