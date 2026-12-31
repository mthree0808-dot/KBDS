# MO Figma 공통 제작·검수 지침

## 시작점과 우선순위

- 최신 사용자 지시 우선. 디자인 단일 기준은 `docs/sources/designer-ui-rules.md`이며, 해당 절과 승인 근거를 읽는다. `docs/history/`는 변경 이력 보관 전용이다.
- 16KiB 이내 유지. 검사: `docs/screen-guard.md`, 실행: `docs/workflow.md`.
- 원본 라이브러리 `09eGMNTNnkE0CTxPdr7lnk`와 기획서는 읽기 전용이다. 사용자가 지정한 작업 파일·범위만 수정한다. Figma 작업 전에 `figma-use`, 화면 제작 시 `figma-generate-design` 스킬을 읽는다.

## 제작과 속도

- 일반 화면: 기획·범위 확인 → 필요 variant 조회 → 검증 코드·문구·아이콘 적용 → 공통 검사·시각 대조. 전체 variant 열거·불필요한 재조립·중복 검사를 줄인다. AppBar는 최신 라이브러리 원형을 import한다. 원형 iOS StatusBar의 SF Pro Text Semibold 누락만 완료 차단에서 제외하고 재로딩·업로드·대체를 시도하지 않는다. 다른 서체 검사는 유지한다. 상세 원문 「단일 화면 제작 절차 단축과 시스템 폰트 예외」 참고.
- 임시 우회 코드는 검증된 템플릿으로 재사용하지 않는다. 방향 변경 뒤 최종 Hug/Fill·실측 경계를 확인한다. StatusBar iOS/light·HomeIndicator iOS를 유지하며 폰트 오류로 OS를 바꾸지 않는다. 어노테이션·알려드립니다 승인 규격과 자동검사의 미지원 범위까지 대조한 뒤 완료한다. 상세 원문의 「제작 코드 재사용과 완료 판정 교정」을 따른다.
- 독립 조회·import를 묶고 검증 자산·절차를 재사용한다. 준비·대기 포함 화면당 3분 목표. 초과 시 원인과 남은 작업을 알린다.
- **단순 수정**: 기존 화면에서 기획·범위 확인 → 변경 원형·옵션만 조회 → 일괄 반영 → 영향 부모의 구조·서체·실측과 화면 1회 검수. 공통 검사·검증 스크립트를 재사용하고 실패 범위만 재검사한다. 무관한 헤더·전체 variant 재탐색, 재조립·옵션별 분리 호출 금지. 상세 원문 「단순 수정의 속도와 공통 개선 반영」 참고.
- 컴포넌트는 지정 MO 라이브러리의 현재 원형에서 직접 import한다. `knowledge/`는 시점별 캐시이며 원본 확인을 대체하지 않는다. 주변 화면·이전 제작본의 override를 새 컴포넌트 기준으로 복제하지 않는다.
- 기획 원문·순서·불릿·번호·강조·링크·선택/비활성 상태를 보존한다. 화면 ID·화면명 지정·재검수는 [screen-naming.md](screen-naming.md)를 먼저 읽고 적용한다.
- **Card detach·분리 프레임 재사용 금지**: Data Block·Text Box는 새 일반 Auto Layout 프레임으로 만들고 루트·숨김 하위의 `detachedInfo === null`을 확인한다. 기존 Infobox·공개 옵션·원형 Hug/Fill·variant 동작을 보존한다. 새 컴포넌트/토큰·임의 색상/폰트/간격·이미지 평탄화를 금지한다. 상세 MD의 「Card detach 프레임 재사용 금지」와 더미 Image Area 예외를 따른다.

## 기본 검수

검수·재검수마다 「기획 대조 필수 검수」 적용: 기획 기준 띄어쓰기·오탈자, 항목·화면 누락, 화면 ID 불일치, 컴포넌트 상태, 헤더 구조·좌우 아이콘 수·순서·상태, 레이어명·계층(BODY 단일 Container·복수 1부터 순번), 문자·숫자 서체. 원문 이상도 보고. 승인 예외·정상은 빼고 이슈·미확인 사유만 직접 링크로 보고. 요청 시만 수정한다.

## 필수: 제작 호출에 공통 검사를 포함

- 매번 AppBar56, Title / Page 기본24, 카드 버튼 tertiary, 본문 TextList16, Page→Infobox / Card16, 카드→Section32(직전 Page가 있으면24)를 상세 원문 기준으로 검수한다.

1. `build`는 공통 검사를 포함한다. 복잡한 Slot·중첩 구성용 전용 스크립트도 반드시 `node src/cli.mjs guard-build <build.js> <file-key> <page-id> <output.js> [contract.json]`으로 감싼 뒤 실행한다.
2. 제작 함수는 실제 `rootId` 또는 `mapping[].id`를 반환한다. 반환된 화면들만 같은 MCP 호출에서 한 번씩 수집하고 `src/screen-guard.mjs`로 검사한다. 필수값마다 추가 MCP 호출을 만들지 않는다.
3. 기획 원문·선택한 최신 component key·공개 옵션·특정 레이아웃 요구는 `contract.checks`의 실제 경로로 명시한다. 경로/옵션 키를 추정하지 않는다. 자동 판정이 어려운 MD 규칙은 해당 작업의 필수 직접 검수 항목으로 남긴다.
4. `BLOCKED` / `BLOCKED_REQUIRES_FIX` 또는 오류가 있으면 완료 보고를 금지한다. 오류 노드와 영향받는 부모만 수정한 뒤 해당 화면을 재검사한다. `STRUCTURE_OK_REQUIRES_VISUAL_REVIEW` / `BUILT_REQUIRES_REVIEW`는 시각 검수 완료가 아니다.
5. 실제 스크린샷으로 문구·아이콘·줄바꿈·잘림·겹침·위계를 한 번 확인한다. 관련 수정이 없으면 반복하지 않는다. 일반 `verify`도 같은 공통 검사와 현재 구조/스크린샷 증거를 요구한다. 별도 보고서 파일은 요청이 있을 때만 작성한다.

## 누락을 막는 핵심 확인

- 복합 부모명은 실제 구성에서 계산한다. 조회기간 SegmentedControl + InputField + BoxButton은 `SegmentedControl / Contents`(gap12), 앞선 InputField까지 아우르는 부모는 `InputField / Contents`(gap24)다. 과거 `Sorting Group` 특례는 폐기한다. 자식의 복합 이름을 그대로 이어 붙이지 않으며, 하위 구조/이름 변경 후 상위 부모까지 재판정한다.
- 레이어 정리는 기존 Container 수·부모·순서·분할을 기록하고 보존한다. Tab 그룹핑 삭제를 근거로 병합·Infobox / Contents 재포장하지 않는다. 허용 범위만 편집하고 직계 자식 계약으로 임의 병합·래퍼 추가를 차단한다. 승인된 전폭/자체 인셋은 경로별 근거로 검사하며 통과를 위해 구조·native 내부 패딩을 바꾸지 않는다.

- `## BODY`는 padding0이다. 일반 Container 좌우20px·전폭 UI 외부 래퍼 좌우0px, 첫 Container 상단 일반24px·Feedback/상단 아이콘40px(맨 앞이 Infobox / FullWidth·StepIndicator/1depth Tab이면0)를 적용한다. 단일 Container도 콘텐츠 증가에 대비해 하단32px·spacing/5xl을 선적용한다. 복수일 때는 마지막만 하32px다. 과거 BODY 자체 패딩·상단16 예외보다 새 규칙을 우선하며 키패드·패턴 Popup Body도 padding0·첫 Container 상단24이며, PDF/다른 Popup Body·BottomSheet Slot·원형 내부는 구분한다.
- Tab(1depth·2depth)과 후속 콘텐츠의 필수 그룹핑·특정 복합 부모명·상하위 탭의 동일 Container 강제는 삭제했다. 기존 그룹은 유지할 수 있으며 화면을 자동으로 해제하지 않는다. Tab 간격·Container 패딩 규칙은 유지한다.
- Segment·Chip은 후속 콘텐츠와 실제 Vertical·Fill/Hug·AUTO 복합 그룹으로 묶고 실제 구성으로 명명한다. Tab은 이 그룹핑 의무에서 제외한다. 기존 조합별 간격과 전폭 외부0px·본문 래퍼20px는 유지한다.
- PDF: `Body > Title Area`와 `Body > body`는 각각 `background/neutral/light-gray` Fill을 연결·노출한다. 흰색 아트보드·PDF Document와 구분한다. BG 변수 key, Paint visible/opacity, 레이어 노출과 렌더까지 확인한다.
- 버튼 래퍼는 실제 컴포넌트와 동일명, Button Area는 폐기(원형 내부명 유지). CTA Label은 Hug/WIDTH_AND_HEIGHT. 더보기는 MD 전용 명세의 Pagination / Basic(more)·동일명 중앙 래퍼·목록 앞20px를 적용한다.
- 더미 Image Area는 삭제 예정152:2214 링크 대신 `knowledge/dummy-image.json`과 `knowledge/assets/dummy-service-illustration.png`로 재현한다. 실제 native ImageContainer·저장 그래픽/CROP, 상하40, 편집 가능한 Pretendard SemiBold21 라벨·빨강40% Fill·흰색2px OUTSIDE·중앙 배치를 보존한다. 라벨을 이미지로 합치거나 빈 기본 이미지로 대체하지 않는다.
- 서체: 판정 단위는 실제 Text다. 숫자·숫자 서식만 있으면 Pretendard, 문자와 섞인 한 Text는 KBFG Text다. 하이픈이 있는 전화번호도 숫자다. 더미 라벨은 편집 가능한 Pretendard SemiBold를 보존한다.
- 기본844 화면의 키패드 노출 상태는 루트390×844 Fixed를 유지하고 Popup·Slot·Body Fill, 키패드 Footer AUTO로 배치한다. 키패드 때문에879 Hug 등으로 늘리지 않는다. 해당 계약은 `keyboardViewport: "fixed844"`이며 긴 약관/PDF 전체 노출과 구분한다.
- Title / Page→ConsentGroup은 실제 경계24px다. 사업자번호·휴대폰 숫자는 Numeric md 스타일의 실제 SemiBold 및 다섯 typography 변수 연결을 보존하고 스타일 적용 뒤 fontName/Bold를 덮어쓰지 않는다. `src/input-numeric.mjs`를 재사용한다. 특정 필드의 별도 TextList 설명은 FooterArea 밖 `InputField / TextList` 또는 `InputField / TextList Group`으로 묶어12px, 목록 내부8px·필드 단위 사이24px를 적용한다. 상세 독립 명세는 `knowledge/input-field-corrections.json`이다.
- Checkbox/Radio 일반 선택 그룹은 Title / Element→그룹8px·항목 세로8px/가로16px(Grid 행8/열16)와 spacing/md·xl을 적용한다. 종전20px 일괄 규칙은 폐기하며 native 내부·ConsentGroup·CheckSub 규칙은 구분한다. 상세는 원문의 「체크박스·라디오 배치 간격」을 따른다.
- 일반 선택 List형 바텀시트는 높이 Hug(`layoutSizingVertical: HUG`)·체크 미표시로 구성한다(2026-11-18). `hasSuffix: false`로 설정하고 Item / Suffix checkMark는 숨긴다. 두 번째 List 기본 선택·48px Fixed 규칙은 삭제했다. 기획의 문구·순서·부연 문구·비활성 상태·구분선·아이콘과 기존 간격을 보존하고 도움말·이동형 전용 패턴 및 휴대폰 앞자리 GridButton과 구분한다.
- 추가 본인 인증은 상세 MD의 List–MO Divider(tertiary/1px/inset) 교대 구조를 따른다. Slot 하20·Container 좌우20/gap8·List 상하12/좌우0·Hug, 끝선 생략을 유지한다.
- Card / Surface의 Slot 구조는 미사용이어도 삭제하지 않고 눈만 끈다. 해당 variant의 편집 전 구조를 숨김 포함 보존·대조한다. Card 내부 DataList는 실제 Card / Body / Group-C(variant: dataList) > Slot 안에 단일 DataList 또는 DataList Group(gap12)으로 배치하며 독립 Data Block·Text Box에는 확대하지 않는다. 상세 원문의 「Card Slot 구조 보존 및 DataList 조합」을 따른다.
- 반복 항목은 실제 `[명칭] Group`으로 묶는다. Text·TextList 혼합은 각각 묶고 `Text / TextList Group`, 그 위 제목은 `Title / Contents`로 재판정한다. 구조 변경 후 영향을 받는 부모도 검사한다. 원형 내부 레이어를 일괄 재명명하지 않는다.
- 일반 본문 Title / Element·Section 뒤16px(기존 전용 조합 예외 유지), 알려드립니다 내부 Element 뒤8px·Title / TextList Group 간20px, 그 밖의 반복 Title / TextList Group 간24px, Title / Page·Tab→Infobox / Card16px, 일반 Tab 후24px 등 해당 조합의 최신 간격을 구분한다. 값·spacing 토큰을 검사한다.
- Title / DataList Group 다음에 Infobox Group 등 독립 박스 UI가 오면 외부 간격32px·spacing/5xl을 적용한다. 데이터/박스 내부 간격·패딩과 분리하며 참조173:3046 삭제 후에도 상세 MD의 독립 명세를 따른다.
- Popup 내부는 Header/Body/Footer다. 일반 화면은 직계 ## HEADER/## BODY/## FOOTER를 기본으로 하며 사용자 승인 Footer 예외를 따른다. 하단 약관은 `Footer > ConsentFinal / StickyButton` 안에 `ConsentFinal` 래퍼(좌우20px) > 실제 ConsentFinal 인스턴스, 실제 StickyButton을 순서대로 배치한다. 그룹은 Vertical·Fill/Hug·AUTO·padding0·gap24이며 원문 「하단 고정 약관과 CTA의 복합 그룹」을 따른다. 참조4023:518에서는 이 그룹만 기준으로 삼고 다른 영역·문구·선택/버튼 상태는 기획대로 적용한다.
- 대표전화·응답코드 Dialog는 상세 MD 최종 틀을 따른다. 루트 중앙·Fixed320/Hug·안전영역 Absolute, 불릿 없으면 Title / Text·Slot16, 있으면 E-1을 적용한다. 전화는 Slot 직계 Title / Element·KBFG Medium14/primary이며 추가 Title / Text 래퍼를 금지한다. 펼친 solid/small Accordion·원형 버튼·기획 원문을 보존한다. 이전 분리 번호·Item Group·Dialog Area 보정은 폐기한다.
- Dialog: Item / Slot 단일 description·제목/설명 title→description(MD E-0), 불릿은 E-1: Slot20, Item / TextList Group(gap8) > Item / Slot(title) + TextList Group(gap4), 불릿·본문 tertiary.
- HomeIndicator elevated Fill은 Dialog에서만 숨기고 다른 화면에서는 노출한다. 바텀시트는 Dimmed·StatusBar만 Absolute, BottomSheet·HomeIndicator는 AUTO다. 오버레이 뒤의 이전 화면을 재현하지 않는다.
- 알려드립니다는 외부 Divider 없이 항상 펼치고 상단 콘텐츠와24px를 둔다. 중간 데이터가 없는 완료·Feedback 화면도 알려드립니다 앞24px를 적용하며 일반 후속 데이터 간격40px와 구분한다. Feedback hasButton true일 때 내부 BoxButton은 secondary다. Prefix·IconContainer·solid-info-circle은20×20px, 색상은 icon/neutral/secondary다. TextList Group 내부8px·하단 TextButton 래퍼까지12px, 우측 TextButton secondary/xsmall을 적용한다. 긴 약관 전체 노출과 고정 PDF 뷰어는 별도 유형으로 구분하고 상세 MD의 높이·Pagination·Footer 규칙을 따른다.
- 하단 전체 안내는 원문의 Infobox / Basic 규칙과 `screenWideNoticePaths` 계약을 따른다.
- 긴 약관 PDF의 마지막 콘텐츠와 Footer는 실제 간격0px로 붙인다. PDF Document 하단 패딩은 Footer 높이−body 하단 패딩으로 계산하며 레이아웃에 포함된 내부 하단 테두리도 차감한다(테두리 없음114px, INSIDE1px 포함113px). 이전146px·추가32px 공백을 복제하지 않고 마지막 문구의 비가림도 확인한다.

## 규칙 변경 시 유지보수

- 이 공유 프로젝트에서 “MD 업데이트”는 연결된 GitHub 저장소의 공유 브랜치 반영까지 포함한다. 로컬 편집·검증 후 해당 변경만 커밋해 업로드하고 원격 파일을 재조회해 반영을 확인한 뒤 완료를 보고한다. 업로드 실패 시 로컬 반영을 완료로 보고하지 않는다. 관련 없는 미업로드 커밋이나 다른 작업자의 변경은 함께 밀어 넣거나 덮어쓰지 않는다.
- 사용자가 합의한 공통 제작·검수 개선은 별도의 “MD에 반영” 요청 없이 이 저장소의 상세 MD와 실행 지침에 반영한다. 화면별 문구·일회성 예외를 전역 규칙으로 확대하지 않으며, 문서 반영과 실제 스크립트 구현·검증 여부를 구분해 보고한다.
- 공유 작업자는 작업 시작 전에 최신 저장소 변경을 반영하고 이 AGENTS.md와 상세 원문을 적용한다. 다른 작업자의 대화 기억·개인화 설정에만 의존하거나 사용자에게 같은 공통 지시를 반복 입력하도록 요구하지 않는다.
- 새 사용자 규칙을 상세 MD에 반영하고, 기계적으로 판정 가능한 항목은 `knowledge/screen-rules.json` / `src/screen-guard.mjs`와 재발 방지 테스트를 함께 갱신한다. 문서만 바꾸고 자동 검사까지 구현했다고 보고하지 않는다.
- 코드 변경 후 `node --test`, `git diff --check`를 실행한다. 실패·미지원·미검사를 숨기지 않으며 문서의 지시, 자동 검사의 지원 범위, 실제 화면 수정 여부를 구분한다.

- 전화번호 앞자리 선택은 상세 MD의 GridButton 전용 명세를 따르며 List 기본 선택을 적용하지 않는다.

- 서브 메인 링크 목록은 상세 MD 제6절을 따른다. 첫 Container 상16·외곽 좌우0, 내부 좌우20·제목뒤16, 항목선 전후8, 구획10px선 전24/후32·마지막 Container 하32를 적용한다. 과거 목록gap4/0·후속상24는 폐기한다.

