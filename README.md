# MO Figma 디자인 하네스

## 화면 ID·화면명 지정

기획서와 디자인 경로로 기존 화면의 ID·화면명만 지정·재검수할 때는 [screen-naming.md](screen-naming.md)를 적용합니다. 페이지/섹션 범위를 전수 대조하고, 원본 파생과 상태 이름 및 `공통_공유 방법 선택`·`공통_추가 본인 인증(택1)` 예외를 따릅니다. 기존 디자인의 ID를 정답으로 가정하거나 업무 흐름으로 ID를 추정하지 않습니다.

```text
기획서: <기획서 Figma URL>
디자인: <수정 대상 Figma URL>
화면 ID·화면명 규칙을 적용해줘.
```


기획서 Figma URL과 산출물 Figma URL을 받아, 기존 디자인 시스템과 템플릿의 배치·폰트·간격을 근거로 디자인하는 **Codex + Figma MCP 작업 시스템**입니다.

이 폴더를 열고 다음처럼 요청하면 됩니다.

```text
기획서: https://www.figma.com/design/…?node-id=…
산출물: https://www.figma.com/design/…?node-id=…
최신 라이브러리와 MD 규칙으로 디자인하고 필수 검수까지 진행해줘.
```

`AGENTS.md`가 작업 규칙을 전달하고 `docs/workflow.md`가 분석 → 계획 → 제작 → 필수 검증 순서를 정합니다. 정형 보고서는 별도 요청이 있을 때 작성합니다. 공유 MD를 사용하는 모든 작업자·AI는 [공통 속도·검수 절차](docs/sources/designer-ui-rules.md#figma-작업-속도와-필수-검수-2026-10-29-공통-실행-기준)를 기본 적용합니다. 단순 Dialog 1분 안팎·일반 화면3분을 목표로, 최신 자산 확인을 작업 묶음 안에서 재사용하고 같은 유형을 일괄 제작하며 통과 후 중복 검사를 생략합니다. 필수 구조·서체·화면 검수는 유지하므로 추가 속도 지시를 매번 붙일 필요가 없습니다. CLI는 Figma를 직접 호출하지 않으며, Codex가 연결된 Figma MCP로 스크립트를 실행합니다. 별도 API 토큰이나 npm 패키지 설치는 필요 없습니다.

디자이너 제공 문서와 사용자가 승인한 후속 개정은 `docs/sources/designer-ui-rules.md`에 반영합니다. 작업 묶음 시작에 최신 원문과 적용 실행 규칙을 읽도록 연결했습니다. 상황별 규칙 D01~D32의 적용과 검수 근거는 제작 과정에서 확인하며, 정형 보고서를 요청한 경우 작업 폴더의 `designer-review.md`에 정리합니다. 새 문서의 모든 규칙이 기존 CLI에 자동 구현된 것은 아니며, 지원 차이와 추가 검수 항목은 실행 규칙에 명시했습니다.

박스 UI는 **동작·선택이 있으면 `Card / Surface`**, **사실 데이터 표시면 `Data Block`**, **기존 Infobox로 정의되지 않은 설명·안내·주의·상태 전달이면 `Text Box`**로 구분합니다. Data Block과 Text Box는 DS 토큰과 하위 컴포넌트를 사용해 Auto Layout으로 직접 구성합니다. 아웃라인형과 `surface/neutral/tertiary-muted` 회색 배경·무테형은 주변 정보 위계·밀도와 테두리 중첩에 따라 선택합니다. 역할은 스타일과 별개이며, 박스 바깥 버튼만으로 Data Block을 Card로 바꾸지 않습니다. 상세 기준은 [디자이너 규칙](docs/sources/designer-ui-rules.md)의 Box UI Rules와 [실행 규칙 D28~D32](docs/designer-rules.md)를 따릅니다.

## 공통 자동 검사 (2026-11-02)

- 일반 `build`는 제작 후 실제 결과의 공통 검사까지 같은 Figma 호출에 포함합니다. 전용 제작 스크립트도 `node src/cli.mjs guard-build build.js FILE_KEY PAGE_ID checked.js [contract.json]`으로 감싸 실행합니다.
- BG 토큰·Fill 노출, CTA Hug, 숫자/문자 서체, 실제 반복/혼합 그룹·부모명, 주요 간격과 오버레이 규칙을 검사합니다. 실패하면 `BLOCKED_REQUIRES_FIX`, 통과해도 시각 검수 전에는 `BUILT_REQUIRES_REVIEW`입니다.
- [실행법·명세·자동 검사 범위](docs/screen-guard.md)를 따릅니다. 팀원은 최신 저장소를 받고 해당 폴더에서 작업하면 되며, 개인화 설정에 규칙을 중복 입력할 필요는 없습니다. 모든 MD의 자동 검사를 구현했다고 가정하지 않습니다.

## 이번에 반영한 핵심

- 완료 화면의 BODY 패딩과 `Title / DataList Group` 반복 구조는 [디자이너 원문](docs/sources/designer-ui-rules.md)의 완료 화면 절 및 [D18·D19](docs/designer-rules.md)를 적용합니다. BODY padding `40px 20px 32px`, 계층별 gap 40 / 32 / 16 / 12px와 Title의 Vertical Auto Layout을 구분합니다.
- 이름이나 비슷한 모양이 아닌 **원본 component key / variable key / style key**를 기록합니다.
- 템플릿의 HEADER / BODY / FOOTER와 역할별 여백을 먼저 선택합니다.
- 기획 요구사항, 참조 노드, 선택 근거, 제작 노드를 연결합니다.
- 이미지 사용, 외부 컴포넌트, 토큰 연결 누락, 간격 변경, 기획 누락을 검사합니다.
- 구조 검사와 스크린샷 시각 검수를 모두 요구합니다. 미검수는 통과가 아닙니다.
- 오류·부분 성공·미지원 구조를 숨기지 않고 남은 제한을 알립니다. 보고서를 요청한 경우 리포트에도 기록합니다.

단일 버튼의 배치용 Auto Layout은 실제 컴포넌트와 동일명으로 만듭니다(`BoxButton > BoxButton`, `TextButton > TextButton`). 공통 `Button Area` 래퍼 명명은 폐기하며, DS 원형 내부명은 유지합니다.

## 파일

|경로|역할|
|---|---|
|`AGENTS.md`|이 폴더의 디자인 작업 규칙|
|`docs/sources/designer-ui-rules.md`|사용자가 제공한 디자이너 원문과 승인된 후속 규칙 개정|
|`docs/designer-rules.md`|필수 실행 규칙·우선순위·상황별 검수·지원 차이|
|`docs/workflow.md`|작업별 실행 절차와 복구 규칙|
|`docs/design-rules.md`|실측한 배치·폰트·간격과 예외|
|`knowledge/registry.json`|원본 변수 584개, 텍스트 스타일 114개, 컴포넌트/세트 1,273개|
|`knowledge/templates.json`|화면 유형·모드별 실제 템플릿 노드 목록|
|`knowledge/reference-header.json`|대표 템플릿 42개 노드의 전체 수집 결과|
|`knowledge/screenshots/`|직접 확인한 대표 템플릿 PNG 3개|
|`src/`|수집·계획 검사·제작 스크립트 생성·산출물 검사·리포트 CLI|
|`src/screen-guard.mjs`, `knowledge/screen-rules.json`|제작 호출에 포함하는 공통 필수 검사와 토큰 규칙|
|`docs/screen-guard.md`|팀 공통 실행 방법·작업별 명세·지원 범위|
|`test/`|위반·누락·잘림·변경을 차단하는 회귀 테스트|
|`reports/setup-report.md`|이번 구축의 근거·오류·검증 범위|
|`runs/<run-id>/`|개별 디자인 작업의 계획·증거·리포트|

## 명령

Node.js 22 이상이 필요합니다. 이 환경에서는 PowerShell의 npm.ps1 실행이 제한되어 있으므로 `node` 명령을 그대로 사용하면 됩니다.

```powershell
node --test
node src/cli.mjs help
node src/cli.mjs catalog "Title / Page"
node src/cli.mjs catalog "spacing/"
node src/cli.mjs init task-001 "기획서 노드 URL" "산출물 페이지 또는 프레임 URL"
```

컴파일러는 참조 자동 레이아웃, 기존 인스턴스, 단일 스타일 텍스트를 지원합니다. SLOT 편집, 복잡한 중첩 override, 절대 배치, 혼합 스타일, 이미지 포함 인스턴스는 별도 MCP 작업과 같은 수준의 검증이 필요합니다. 모호한 구조를 자동으로 비슷하게 그리는 기능은 제공하지 않습니다.

현재 원본 읽기와 수집기는 실제 Figma에서 확인했고, 로컬 회귀 테스트를 통과했습니다. **기획서와 산출물 URL이 아직 없어 실제 화면 제작의 종단간 검증은 미실행**입니다. 전체 템플릿을 모두 깊이 분석한 것은 아니며, 작업마다 선택한 화면을 다시 수집합니다.

