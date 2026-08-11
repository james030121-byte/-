# MEMORY.md

이 문서는 프로젝트의 핵심 기능 추가, 핵심 수정 및 제거 이력을 최신 기록이 아래에 이어지도록 누적한다.

## 2026-08-04 15:45 KST

- 유형: 작업 규칙 추가
- 내용: 앞으로 핵심 기능의 추가·수정·제거 작업이 끝날 때마다 날짜와 시간을 포함한 변경 이력을 `memory.md`에 기록한다.
- 기록 기준: 사소한 문구 수정이나 단순 점검은 제외하고, 제품 동작·데이터 범위·구조에 영향을 주는 변경만 기록한다.
- 영향 파일: `agent.md`, `memory.md`

## 2026-08-04 16:05 KST

- 유형: 프로젝트 파일 구조 재분류
- 내용: 문서는 `docs`, 스타일은 `assets/css`, 동작 코드는 `assets/js`, 학교 데이터는 `assets/data`로 이동하고 `index.html`의 연결 경로를 갱신했다.
- 유지 파일: 직접 실행 진입점인 `index.html`, 작업 지침인 `agent.md`, 변경 기록인 `memory.md`는 루트에 유지했다.
- 영향 파일: `index.html`, `agent.md`, `memory.md`, `docs/prd.md`, `docs/design.md`, `assets/css/styles.css`, `assets/js/app.js`, `assets/data/schools-data.js`

## 2026-08-04 16:30 KST

- 유형: 핵심 기능 1·2 사용성 및 상태 흐름 개선
- 내용: 학교명 입력에 키보드 자동완성, 선택 상태, 빈 검색 결과, 오류 안내와 접근성 상태를 추가했다. 분석 실행 시 선택 학교 정보, 단계별 진행 상태, 진행률, 취소 기능을 제공하고 실제 동작에 맞는 안내 문구로 정리했다.
- 검증: JavaScript 문법, 22개 학교 검색 별칭, 입력 검증·키보드 자동완성, 분석 단계·취소 연결, CSS 구조를 정적으로 확인했다. 로컬 `file://` 화면의 브라우저 자동 점검은 앱 보안 정책으로 차단되어 수행하지 못했다.
- 영향 파일: `index.html`, `assets/css/styles.css`, `assets/js/app.js`, `memory.md`

## 2026-08-04 16:41 KST

- 유형: 내 수강과목 예상 대조 기능 추가
- 내용: 학교 분석 결과에서 과목명, 이수 기관, 학점, 성적, 주요 학습내용을 여러 개 입력하고 현재 학교의 선수과목과 대조할 수 있게 했다. 결과는 `인정 가능성 있음`, `추가 확인 필요`, `보완 필요`로 구분하며 최종 인정은 대학 공식 심사로 확정된다는 안내를 함께 표시한다.
- 동작: 입력 과목 개별·전체 삭제, 학교를 바꾼 뒤 같은 과목으로 재대조, 과목명·학습내용 기반 분야 분류를 지원한다.
- 검증: JavaScript 문법, 대표 대조 사례 5개, 22개 학교의 선수과목 데이터, HTML ID·이벤트 연결, CSS 구조를 확인했다.
- 영향 파일: `index.html`, `assets/css/styles.css`, `assets/js/app.js`, `docs/prd.md`, `docs/design.md`, `memory.md`

## 2026-08-11 10:37 KST

- 유형: 첫 화면 TrueFocus 제목 애니메이션 추가
- 내용: React Bits 공식 `TrueFocus-JS-CSS` Registry의 단어별 흐림 전환과 이동 코너 프레임을 순수 HTML·CSS·JavaScript 구조로 변환해 첫 화면의 `첫 번째 편입 리서치` 문구에 적용했다.
- 구현 기준: `manualMode=false`, `blurAmount=5`, `borderColor=red`, `animationDuration=2`, `pauseBetweenAnimations=1` 구성을 유지했다. Registry 의존성 `motion`은 React 전용이므로 설치하지 않고 CSS 전환과 브라우저 API로 대체했다.
- 접근성: 제목의 원문 라벨을 유지하고, 동작 줄이기 설정에서는 흐림과 프레임이 나타나지 않게 했다.
- 검증: 새 JavaScript 구문, CSS 구조, 설정값·파일 연결, 중복 HTML ID, 22개 학교 데이터 유지를 확인했다.
- 영향 파일: `index.html`, `assets/css/true-focus.css`, `assets/js/true-focus.js`, `docs/design.md`, `memory.md`

## 2026-08-11 10:39 KST

- 유형: TrueFocus 전환 속도 조정
- 내용: 단어당 전환 시간을 `2초`에서 `1초`, 다음 단어까지의 대기 시간을 `1초`에서 `0.5초`로 줄여 전체 초점 이동 주기를 약 `3초`에서 `1.5초`로 단축했다.
- 영향 파일: `index.html`, `memory.md`

## 2026-08-11 10:54 KST

- 유형: 대화 기반 편입 학교 범위 확대
- 내용: 이전 편입 상담 대화에서 실제 후보로 다룬 Purdue, UT Austin, Iowa, UC Berkeley, Cornell, Stony Brook, UIC, UNC Chapel Hill, Indiana Kelley, UC Irvine, UC Davis, Oregon State, Colorado Boulder, UVic, UW Foster, UCLA, Calgary, Western Ivey 18곳을 추가해 검색·분석·비교 대상을 22곳에서 40곳으로 확대했다.
- 데이터 기준: 학교별 공식 입학·경영대 페이지에서 편입 경로, 주요 학점·GPA·선수과목, 제한 조건을 확인하고 검색용 영문·한글 별칭과 공식 링크를 함께 등록했다.
- 검증: JavaScript 구문, 전체 40개 학교의 필수 필드·고유 ID·장점 2개·선수과목·공식 HTTPS 링크, 화면 학교 수 표기를 정적으로 확인했다.
- 영향 파일: `index.html`, `agent.md`, `assets/data/schools-data.js`, `memory.md`

## 2026-08-11 11:34 KST

- 유형: 프로젝트 전용 AI 개발팀 구성
- 내용: HTML 담당 `짱구`, CSS 담당 `철수`, JS 담당 `훈이`, QA 엔지니어 `맹구`를 프로젝트 범위의 Codex 커스텀 서브에이전트로 등록하고, 정확한 자기소개 문장·담당 영역·보고 형식·메인 에이전트 위임 규칙을 정의했다.
- 운영 방식: 메인 에이전트가 요청을 영역별로 위임하고 동일 파일의 동시 편집을 막으며, 구현 후 맹구가 회귀·접근성·오류 상태를 독립 검증한다. 사용자 호출 예시는 `.codex/README.md`에 기록했다.
- 검증: 공식 Codex Subagents 스키마에 맞춰 `[agents]` 전역 설정과 4개 에이전트 파일의 `name`, `description`, `developer_instructions` 필수 필드, TOML 문법, 신원 문구, 권한 범위를 확인했다.
- 영향 파일: `AGENTS.md`, `.codex/config.toml`, `.codex/agents/jjanggu.toml`, `.codex/agents/chulsoo.toml`, `.codex/agents/hooni.toml`, `.codex/agents/maenggu.toml`, `.codex/README.md`, `memory.md`

## 2026-08-11 11:56 KST

- 유형: PDF 강의계획서 선수과목 예상 대조 기능 추가
- 내용: 결과 화면에서 최대 20MB·50페이지의 텍스트 PDF를 선택하거나 드롭하면 로컬 PDF.js로 과목명·학점·강의 내용을 추출하고, 사용자가 내용을 검토·수정한 뒤 현재 학교의 선수과목별 `인정 가능성 있음`, `추가 확인 필요`, `정보 부족` 상태와 PDF 근거 문구를 확인할 수 있게 했다.
- 예외·개인정보: 이미지로 스캔된 PDF는 OCR 대신 직접 붙여넣기 경로를 제공하고, 암호·빈 파일·형식·용량·페이지 제한 오류와 입력 필드 접근성 상태를 안내한다. 파일과 추출 내용은 서버로 전송하거나 저장하지 않으며 결과는 공식 인정이 아닌 준비용 예상치로 표시한다.
- 검증: JavaScript 구문, 실제 1페이지 텍스트 PDF의 로컬 추출·과목명·학점·진행률·통계학 근거, HTML ID·라벨·ARIA 연결, 40개 학교 데이터 회귀, CSS 반응형·고대비 구조를 확인했다. 짱구·철수·훈이 구현 후 맹구의 오류 경로·접근성 QA와 수정 재검증을 통과했다. 실제 브라우저의 로컬 Worker·실물 PDF·모바일 시각 배치는 `[확인 필요]`이다.
- 문서: PRD와 디자인 가이드에 PDF 처리 흐름, 제한, 직접 붙여넣기, 개인정보, 공식 심사 고지, 완료 기준을 반영했다.
- 영향 파일: `index.html`, `assets/css/styles.css`, `assets/js/app.js`, `assets/js/syllabus-pdf.js`, `assets/vendor/pdfjs/pdf.min.js`, `assets/vendor/pdfjs/pdf.worker.min.js`, `assets/vendor/pdfjs/LICENSE`, `docs/prd.md`, `docs/design.md`, `agent.md`, `memory.md`

## 2026-08-11 14:30 KST

- 유형: Sites 배포 구조 및 보안 응답 설정 추가
- 내용: 기존 순수 HTML·CSS·JavaScript 화면을 변경하지 않고 Sites 정적 자산과 Cloudflare Worker 호환 진입점을 구성했다. 배포 응답에 콘텐츠 보안 정책, 프레임 차단, MIME 스니핑 방지, 권한 정책과 캐시 기준을 적용했다.
- 개인정보: PDF와 입력 데이터는 기존과 동일하게 브라우저에서만 처리하며, 배포 Worker에는 API 키·환경 변수·사용자 데이터 저장·외부 전송 기능을 추가하지 않았다.
- 검증: Sites 프로젝트 연결 정보, 정적 자산 경로, Worker 구문·GET/HEAD 응답·보안 헤더·메서드 제한, 기존 JavaScript 구문과 40개 학교 데이터를 확인한다.
- 영향 파일: `.openai/hosting.json`, `dist/server/index.js`, `dist/server/package.json`, `dist/client/`, `memory.md`
