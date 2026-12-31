# UI Design & Code Generation Rules

## 정보성 카드의 헤더 메뉴

- **별도의 헤더 동작이 없는 정보성 `Card / Surface`는 `Card / Header / Affix`를 숨긴다.** 새로 만들거나 복제할 때 카드 직계의 기본 메뉴와 Slot 안의 Affix를 모두 확인한다. 기본 메뉴가 켜져 있으면 인스턴스 연결을 유지한 채 `visible=false`로 설정한다. 레이어 삭제·분리나 투명도 조절로 대신하지 않는다.
- 본문의 ‘조회하기’와 하단의 ‘착오송금 반환 다시 신청’은 각각 해당 위치의 동작이다. 이 버튼이 있어도 별도 메뉴를 추가하지 않는다. 정보성 카드의 값·버튼·간격과 원본 옵션을 보존한다. [승인된 조회불가 카드](https://www.figma.com/design/yojs1BhPrWxLmDDrpg1ihD/?node-id=6502-12182)
- 선택 카드의 라디오·체크, 상세 이동 카드의 pageIndicator, 기획에서 명시한 헤더 메뉴는 해당 기능에 맞춰 표시한다. 이 규칙은 카드 채택 여부와 별개다.
- 검사 시 숨긴 레이어의 원본 연결과 실제 화면의 우측 상단을 함께 확인한다. 공통 검사는 반환 신청내역의 필수 라벨이 모인 비선택 카드에서 보이는 메뉴형 Affix를 검사한다. 그 밖의 정보성 카드와 명시적 메뉴의 필요 여부는 기획과 직접 대조한다.

## 반환 신청내역 카드와 은행 계좌 행

- **반환 신청내역 조회에서 한 건의 신청일·금액·입금계좌·신청 결과·사유와 이체 정보를 묶는 유형은 항상 실제 `Card / Surface`를 사용한다.** 버튼이 없는 단건, 목록, 당행·타행, 접수완료·실패·조회불가에 동일하게 적용한다. 이 유형은 아래의 일반 사실 데이터용 Data Block 규칙과 동작 여부 분류보다 우선한다. 일반 정보 표시, 독립된 계좌 한 행, 조회 조건, 빈 결과에는 이 예외를 확대하지 않는다. [적용된 카드](https://www.figma.com/design/yojs1BhPrWxLmDDrpg1ihD/?node-id=6502-11112).
- `type=outline, variant=basic, select=false`로 시작한다. 원형의 미사용 Header·Logo·Group·Footer는 숨김으로 유지한다. 본문은 `Slot > Body > Groups > Group > Card / Body / Group-C (variant=dataList) > Slot` 경로로 구성한다. 실제 DataList의 항목 순서와 값, 강조, 상태, 구분선 옵션을 유지한다. 복수 행의 간격은 12px이다. 결과 조회는 해당 행에, 다시 신청은 원본 Footer의 버튼 그룹에, 더보기는 카드 밖 Pagination에 배치한다.
- **은행명과 계좌번호를 함께 보여주는 DataList**는 [적용된 계좌 행](https://www.figma.com/design/yojs1BhPrWxLmDDrpg1ihD/?node-id=I6502-11112%3B6543-43100%3B6502-11167%3B6130-116685%3B6502-11255)을 따른다. `DataList > Slot` 직계는 왼쪽 `Item / Slot (label)`과 오른쪽 `IconContainer / Item`이다. 오른쪽은 가로 Auto Layout Fill·Hug, 우측·세로 중앙, 간격 4px 토큰으로 지정한다. 직계에 실제 `IconContainer (size=16)`와 `Item / Slot (variant=data, Hug)`을 순서대로 둔다. 은행 원본 bg 심볼은 IconContainer의 공개 icon 교체 속성으로 연결한다. 라벨·은행·번호·마스킹·줄바꿈·서체를 보존하고 기관별 로고를 대조한다. 직접 넣은 로고, 텍스트로만 만든 계좌 행, 수동 카드 외곽, detach는 허용하지 않는다.
- 검수할 때는 보이는 행별 기관·계좌 원문과 심볼, 카드의 인스턴스 연결·Slot 계층, 조회 및 재신청 노출 상태, 실제 줄바꿈과 잘림을 확인한다.

## 기획 대조 필수 검수

“검수해줘”, “다시 확인해줘” 등 디자인 검수 요청마다 기존 UI 검사를 유지하고 아래 열 항목을 전수 대조한다. 지정한 페이지·섹션·프레임 범위에서 최신 기획과 디자인을 읽는다. 이전 검수 결과와 사용자가 확정한 표기·제외 사항은 해당 범위에만 적용한다. 요청이 검수뿐이면 원본과 디자인 모두 읽기 전용이다.

| 필수 항목 | 판정 방법 |
|---|---|
| 띄어쓰기 | 기획서 원문을 기준으로 어절과 단위 사이 공백을 비교한다. 레이아웃상 자동 줄바꿈과 실제 공백을 구분한다. 원문이 서로 다르면 근거를 함께 표시하고 사용자가 확정한 표기를 우선한다. |
| 오탈자 | 제목·본문·항목명·버튼·팝업·토스트의 글자, 숫자, 기호, 문장부호를 확인한다. 양쪽에 같은 오타가 있으면 기획서 원문 오류 후보로 표시한다. |
| 항목 누락 | 화면마다 기획 항목의 수와 순서, 하위 목록, 조건부 안내, 입력·선택 요소, 버튼, 아이콘 및 실제 노출 여부를 비교한다. 숨김·잘림도 화면에서 확인한다. |
| 화면 누락 | 기획서 목록과 상세 보드의 화면·분기·상태를 디자인 프레임에 대응시킨다. 동일 ID의 정상·오류·빈 화면·팝업·바텀시트·토스트를 각각 확인한다. 공통 화면은 참조·재사용 여부를 확인하고 누락과 구분한다. |
| 화면 ID 불일치 | [화면 명명 규칙](../../screen-naming.md)에 따라 기획서 페이지 ID와 실제 대응 프레임 ID를 접두어·자리수·대소문자까지 대조한다. ID 공란·충돌·확인 불가를 따로 기록한다. |
| 컴포넌트 상태 | 기획 설명의 기본값과 조건별 예시를 기준으로 실제 인스턴스와 중첩 컨트롤의 `disabled`, `readonly`/`readOnly`, `selected`, `checked`, `indeterminate`, `expanded`, `loading` 등을 비교한다. 미선택·비활성·읽기 전용을 구분한다. 속성이 없으면 원형의 동등한 variant를 확인하고, 근거가 없으면 미확인으로 둔다. |
| 헤더 구조와 상태 | 화면·분기별 기획 헤더의 유무, 뒤로가기·닫기, 제목 유무·문구·정렬, 좌우 아이콘과 텍스트 버튼의 종류·개수·순서·위치·문구를 대조한다. 특히 우측 홈·메뉴·취소 등은 실제 노출과 활성·비활성, 선택·로딩 등 지정 상태까지 확인한다. 숨겨진 슬롯과 상태바 아이콘은 개수에서 빼고 중첩 인스턴스의 속성과 실제 렌더링을 함께 확인한다. |
| 레이어명과 계층 | 화면 유형별 최신 규칙에 따라 실제 레이어 트리에서 영역·Slot의 직계 구조, 반복 항목의 Auto Layout·Group과 자식명, 단수·혼합 구성 및 상위 래퍼명을 확인한다. [레이어 명명 규칙](#레이어-계층-구조-및-네이밍-체계-layer-naming-hierarchy)과 전용 패턴의 승인 예외를 적용한다. 화면명·원형 내부와 직접 만든 레이어를 구분하고 편집 가능한 Slot 안도 포함한다. 불일치마다 해당 레이어의 Figma 링크, 현재 이름·구조와 필요한 이름·구조를 함께 제시한다. |
| BODY 내 Container 명명과 순서 | 각 `## BODY`에서 본문 Container가 하나면 정확히 `Container`만 허용한다. 둘 이상이면 위에서 아래로 `Container 1`, `Container 2`, … 순으로 1부터 연속인지 확인한다. 무번호 혼용·중복·누락·역순·대소문자·공백 오류를 해당 레이어 링크와 현재명 → 기준명으로 보고한다. 구조용 래퍼 안의 본문 구획은 이어서 세고, 본문 Container 내부와 다른 화면·별도 Slot은 합산하지 않는다. |
| 문자·숫자 사용 규칙 | 기획서와 금액·날짜·시간·전화번호·계좌번호의 자릿수, 구분 기호, 단위, 마스킹과 공백을 대조한다. 실제 Text 레이어별로 숫자와 숫자 서식만 있으면 Pretendard, 문자 또는 문자·숫자 혼용이면 전체 KBFG Text를 적용한다. `1,000원`이 한 레이어면 전체 KBFG Text, `1,000`과 `원`이 별도 레이어면 각각 Pretendard와 KBFG Text다. Table 셀·DataList 항목명과 값·입력값의 모든 구간에서 실제 서체, 스타일·변수 연결과 승인 예외를 [서체 판정 기준](#문자숫자-서체-판정-최종-기준-2026-10-28-사용자-확정)에 따라 확인한다. |

**원문 이상 징후도 매번 보고한다.** 기획서와 디자인을 각각 읽고 두 문구가 일치해도 고립된 한글 자모(예: `거래,ㅡ 비대면`), 문자 깨짐, 중복 단어·기호, 조사 누락이나 맥락상 이상한 단어를 찾는다. 쉼표 뒤 공백이 한쪽에만 빠졌다면 원문의 이상 문자와 디자인의 띄어쓰기 차이를 한 건에 함께 설명한다. 의도된 기호·약어는 문맥으로 구분한다. 기획 원문 자체의 오류 후보와 디자인에서만 생긴 오류를 구분해 원문, 의심 부분, 권장 문구와 근거 링크를 제시한다. 사용자가 승인한 예외를 존중하며 원문은 임의로 바꾸지 않는다.

**보고 범위**: 컴포넌트·KBDS는 자동 검사와 직접 검수를 모두 수행하되 오류가 있는 항목만 보여준다. 이슈별로 해당 노드 링크와 잘못된 값, 기준값을 간단히 제시한다. 통과 항목·정상 속성은 나열하지 않는다. 전체 이슈가 없으면 한 문장으로 끝낸다. 검증하지 못한 필수 사항은 근거 링크와 미확인 사유만 표시한다. 다른 화면과 자릿수가 달라도 기획 화면목록·상세 ID와 디자인이 일치하면 불일치로 보고하지 않는다.

**보고**: 불일치마다 화면 ID·항목명과 기획값 → 디자인값, 기획 및 디자인 노드 링크를 제공한다. 화면 전체가 빠진 경우 기획 화면과 대응 디자인 섹션 링크를 사용한다. 확인 불가·자료 미제공은 통과로 세지 않는다. 필수 자료가 없으면 가능한 검수를 먼저 하고 부족한 근거만 요청한다. 수정 후 재검수에서는 앞서 승인한 예외를 다시 지적하지 않는다.

## 매번 확인하는 높이·제목·버튼·본문·간격 (2026-12-30)

별도 요청 없이 신규 제작, 수정, 기획 대조 검수에 적용한다. 아래 조합은 종전의 일괄 간격과 과거 예시보다 우선한다.

- **AppBar** 인스턴스 자체 높이는 56px다. StatusBar가 포함된 Header 전체 높이와 구분한다. 60px이면 수정 대상으로 표시한다.
- **Title / Page**의 실제 제목 Text는 기본 모드 24px Medium·행간34px이다. 과거 승인 화면도 22px이면 검출한다. 접근성 Large는 원형 30/42와 변수 연결을 보존한다.
- **카드 내부 액션 버튼**은 `variant=tertiary`다. Slot과 ButtonGroup 안의 실제 버튼까지 검사한다. [Card / Footer 버튼 예시](https://www.figma.com/design/XUY5BGZuOdOAalO79h3vqV/?node-id=3044-21791&sublayer-id=I3044-21791%3B8427-194392%3B3044-21807). 화면 하단 CTA와 구분한다.
- **본문 TextList**는 Ordered·Unordered 및 하위 항목 모두 `size=16`을 적용한다. Infobox와 Card 안은 각 내부 규격을 유지한다. 테두리가 있는 안내 박스 안의 TextList는 14를 허용한다([M0091 예시](https://www.figma.com/design/XUY5BGZuOdOAalO79h3vqV/?node-id=3084-44561)). 이름만 Container인 일반 레이아웃에는 본문 16을 적용한다. 알려드립니다·약관·Dialog 등 전용 안내는 해당 패턴을 따른다.
- **연속 배치 간격**은 아래 표 순서로 판정한다. 보이는 직전 콘텐츠를 기준으로 하며 중간에 다른 콘텐츠가 있으면 앞선 Page 제목의 효과가 끝난다.

| 배치 순서 | 첫 간격 | 둘째 간격 |
|---|---|---|
| Title / Page → Infobox / Card → Title / Section | 16px (spacing/xl) | 24px (spacing/3xl) |
| Infobox / Card → Title / Section (바로 앞에 Title / Page 없음) | 32px (spacing/5xl) | — |
| Title / Page → Infobox / Card | 16px (spacing/xl) | — |

간격이 다르면 앞의 두 요소를 별도 수직 Auto Layout으로 묶는다. 래퍼나 Container가 나뉘어도 실제 컴포넌트 경계와 간격 토큰을 확인한다. Infobox / Card 뒤 일반 콘텐츠는 기존 24px를 유지한다.

## 알려드립니다 Prefix 크기 및 Page 제목·안내 카드 간격 (2026-12-23 사용자 확정)

- **알려드립니다 Prefix는 20×20px**이다. `Accordion > Title Area > Item / Prefix`와 내부 `IconContainer`·`solid-info-circle`의 실제 레이어 크기를 모두 20×20px로 맞춘다. 원형의 크기 옵션이 있으면 20을 적용하고, Vector 경로 자체를 20px로 늘려 아이콘을 왜곡하지 않는다. 다른 제목·버튼·일반 Accordion까지 이 크기를 일괄 적용하지 않는다.
- **`Title / Page` 다음 `Infobox / Card`의 간격은 16px·`spacing/xl`**이다. 같은 조합이면 화면 최상단에만 한정하지 않는다. 두 컴포넌트를 묶는 실제 Auto Layout의 `itemSpacing`과 변수 연결을 함께 적용하며, 다른 후속 콘텐츠에 필요한 24px와 다르면 제목·안내 카드 조합을 별도 그룹으로 묶어 구간별 간격을 보존한다. native 제목·카드의 내부 패딩을 외부 gap으로 대신하지 않는다.
- **검수**: Prefix·IconContainer·아이콘 인스턴스의 width/height가 각각 20인지, 제목→안내 카드 부모의 gap이 16이고 `spacing/xl`에 연결됐는지 확인한다. 문구·서체·아이콘 색상·펼침 상태와 다른 구간의 기존 간격은 유지한다.
- 이 절은 알려드립니다 Prefix를 특정 승인 화면에서만 20px로 취급하던 조건과 Title / Page→Infobox / Card를 최상단에 한정하던 문구보다 우선한다. 화면 URL·node-id에 의존하지 않고 적용한다.

## 화면 ID·화면명 지정과 재검수 (2026-12-18)

최상위 화면 프레임의 ID·화면명은 [화면 명명 규칙](../../screen-naming.md)을 먼저 읽고 적용한다. 기획/디자인 URL의 범위 전체를 실제 기획 화면과 대응시키며, 상태·파생 화면·dialog·공통 명칭과 원문 충돌을 구분한다. 이 작업의 상세 기준은 해당 문서에서 관리하며 아래 과거 아트보드 명명 예시보다 우선한다. 명칭만 바꾸는 요청은 신규 제작 절차로 시작하지 않고 기존 본문·서체·배치·컴포넌트·계층을 보존한다.


## 버튼 래퍼는 실제 컴포넌트와 동일명 사용 (2026-12-08 사용자 정정)

- 단일 버튼을 정렬·배치용 Auto Layout으로 감쌀 때 `Button Area`라는 공통 이름을 사용하지 않고 **실제 컴포넌트명과 동일하게** 명명한다. 예: `BoxButton` 프레임 > `BoxButton` 인스턴스, `TextButton` 프레임 > `TextButton` 인스턴스, `Pagination / Basic` 프레임 > `Pagination / Basic` 인스턴스.
- 기존 단수 래핑 규칙을 버튼에도 그대로 적용한다. 단일 래퍼에 `Group`을 붙이지 않으며, 복수 반복·혼합 구성과 상위 조합명은 기존 네이밍 규칙으로 실제 자식에 맞춰 판정한다. 외부 간격·정렬·패딩·Hug/Fill·컴포넌트 옵션은 이 명명 정정으로 바꾸지 않는다.
- 새로 구성하는 래퍼와 기존 화면 수정 범위에 적용한다. DS 원형 인스턴스 내부에 원래 존재하는 `Button Area` 등은 재명명·detach하지 않는다. 현재 문서의 과거 참조 노드명과 관측 기록은 당시 명칭이며 새 제작 이름의 기준이 아니다.

## Card detach 프레임 재사용 금지 (2026-12-02 사용자 확정)

- **`Card / Surface`를 detach한 뒤 `Data Block`·`Text Box` 등으로 이름이나 구조만 바꿔 재사용하지 않는다.** 빈 Card를 detach하는 경우뿐 아니라 내용이 있는 기존 Card의 변환도 금지한다. detach한 프레임의 clone도 새 일반 프레임으로 간주하지 않는다.
- `detachedInfo`에는 원래 컴포넌트의 분리 이력이 남으며, 이름·외형·토큰을 바꿔도 Check designs의 **Detached component** 경고 원인이 된다. `detachedInfo`는 읽기 전용이므로 값을 덮어써 경고를 숨기려 하지 않는다.
- Data Block·Text Box는 **분리 이력이 없는 새 일반 Auto Layout 프레임**으로 직접 만든다. 필요한 기존 DataList·Divider·버튼 등 실제 하위 인스턴스와 편집 가능한 Text를 유지하고, DS 토큰을 연결한다. 전환을 편하게 하려고 상위 Feedback·Card나 내부 Group-A·Group-C를 추가로 detach하지 않는다. 중첩 인스턴스의 구조 편집이 필요하면 필요한 부분을 새 일반 프레임과 실제 라이브러리 인스턴스로 조립한다.
- 기존 오류를 고칠 때는 새 일반 프레임으로 교체하고, 하위 내용·실제 인스턴스 연결·서체·스타일·변수·부모·순서·위치·크기를 보존한다. `strokesIncludedInLayout`까지 대조해 테두리로 2px 크기나 인셋이 달라지는 것을 막는다. 오류 프레임은 정상 내용이 보존된 뒤 제거한다.
- **완료 조건**: 루트와 모든 하위 프레임(숨김 포함)의 `detachedInfo === null`, 실제 하위 인스턴스의 원본 연결, 문구·서체·토큰·실측·렌더를 확인한다. 기존 snapshot에 `detachedInfo`가 없으면 다시 수집한다. Check designs를 실제로 실행하지 않았다면 실행·통과했다고 보고하지 않고 API로 확인한 범위만 보고한다.

## Data Block·Text Box 복원 및 역할 구분 (2026-11-27 사용자 확정)

Data Block과 Text Box를 독립 Auto Layout 프레임으로 다시 사용한다. 2026-11-19의 모든 데이터 박스를 Card / Surface, 모든 설명 박스를 Infobox / Card로 전환하던 지시는 철회한다. 아래 규칙과 본문 「Card / Surface / Data Block / Text Box」의 상세 규격을 현재 기준으로 적용하며, 예시 화면의 존속이나 이전 대화에 의존하지 않는다.

| 역할 | 구현·명칭 | 반복 래퍼 |
|---|---|---|
| 선택·이동·이체·버튼 등 내부 동작이 있는 카드 | 실제 `Card / Surface` 인스턴스 | `Card Group` |
| 내부 동작 없이 사실 데이터를 표시하는 박스 | 직접 구성한 `Data Block` Auto Layout 프레임 | `Data Block Group` |
| 기존 Infobox 전용 용도에 속하지 않는 설명·안내 박스 | 직접 구성한 `Text Box` Auto Layout 프레임 | `Text Box Group` |

### Data Block

- Vertical·가로 Fill·세로 Hug, padding20px(`spacing/2xl`), 기본 gap16px(`spacing/xl`), radius20px(`radius/2xl`).
- 항상 아웃라인형: Fill `surface/neutral/quaternary-muted`, Border `border/neutral/secondary-muted`, 두께 `stroke/md`. 회색 무테로 임의 변경하지 않는다.
- 제목이 필요하면 `Title` 안에 실제 제목 컴포넌트를 배치한다. 제목이 없으면 빈 제목 공간을 만들지 않는다. 부모님 기본정보처럼 별도로 승인된 제목↔목록20px 패턴은 해당 경우에만 유지한다.
- 한 행이면 `Data Block > DataList`, 복수 행이면 `Data Block > DataList Group(gap12px·spacing/lg) > DataList`로 구성한다. DataList는 실제 MO 인스턴스, `layout: split`, `size: 14`, `hasDivider: false`가 기본이다.
- Label은 Hug·좌측, Data는 Fill·우측 정렬이다. 실제 Text 단위의 KBFG/Pretendard 및 원형 스타일·변수를 보존한다. 독립 Data Block에는 Card Slot·Group-C를 추가하지 않는다.

### Text Box

- Vertical·가로 Fill·세로 Hug, padding20px(`spacing/2xl`), gap16px(`spacing/xl`), radius14px(`radius/lg`). 실제 Title·TextList·MO Divider와 `Text > Content`를 내용에 맞게 조합한다.
- 솔리드형은 Fill `surface/neutral/tertiary-muted`, `strokes: []`다. 독립 영역의 경계를 강조할 때는 Fill `surface/neutral/quaternary-muted` + `border/neutral/secondary-muted` + `stroke/md` 아웃라인형을 사용할 수 있다. 주변 테두리 중첩과 정보 위계에 따라 선택하며 Data Block의 항상 아웃라인 규칙과 구분한다.
- 일반 Text·TextList 혼합 및 반복 그룹의 명칭은 실제 구성으로 정하고, 숫자·문자 규칙과 연결된 DS 토큰을 유지한다. 빈 native Card나 Infobox를 detach해서 만들지 않는다.

### 유지되는 별도 규칙

- 기존 Infobox / Basic·Solid·Card·FullWidth, 알려드립니다, 박스 없는 완료 데이터, 선택형·링크형 Card, Feedback 내부 Card 등 전용 패턴은 일괄 대체하지 않는다.
- 실제 Card 내부에서 DataList를 사용할 때만 `Card / Body / Group-C(dataList) > Slot`을 경유하고 미사용 원형은 삭제하지 않고 숨긴다. 독립 Data Block·Text Box와 구분한다.
- 박스 외부의 형제 버튼 래퍼만 있거나 상태 Label만 있다는 이유로 Data Block을 Card로 바꾸지 않는다. 반복 박스 간12px, 더보기 `Pagination / Basic` 래퍼 앞20px, Title / DataList Group 뒤 독립 박스32px 등 기존 외부 간격은 유지한다.
- 페이지 Container·BODY 패딩, 최신 알려드립니다24px·Divider 없음, Tab 그룹핑 의무 삭제 등 다른 최신 규칙은 이번 복원으로 되돌리지 않는다. 기존 화면의 일괄 변환은 별도 화면 수정 요청 범위에서 수행한다.

## 본문과 알려드립니다의 제목·목록 간격 구분 (2026-11-18 사용자 확정)

적용 위치를 먼저 판정한 뒤 해당 부모 Auto Layout의 실제 gap과 spacing 변수를 함께 설정한다. 화면 링크나 예시 화면의 존속 여부에 의존하지 않는다.

| 적용 위치 | 실제 두 요소의 관계 | 간격 | 토큰 |
|---|---|---|---|
| 일반 화면의 본문 | `Title / Element` → 다음 콘텐츠 | 16px | `spacing/xl` |
| 알려드립니다 Accordion 내부 | `Title / Element` → 다음 콘텐츠(예: `TextList Group`, 단일 `TextList`, `Text`) | 8px | `spacing/md` |
| 알려드립니다 Accordion 내부 | 반복 `Title / TextList Group` 사이 | 20px | `spacing/2xl` |

- 알려드립니다는 실제 `Accordion`의 제목이 ‘알려드립니다’인 영역으로 식별한다. 일반 본문 안에 있다는 이유로 그 내부 제목·본문에16px, 구획 사이에24px를 상속하지 않는다. 일반 Accordion 전체에 이 예외를 확대하지 않는다.
- 예: `Title / Contents`(gap20) 아래에 각 `Title / TextList Group`(gap8)을 배치하고, 각 그룹은 실제 `Title / Element`와 `TextList Group`(목록 항목 간gap8)을 포함한다. 부모 이름이 `Title / Contents`여도20px 규칙을 적용한다. 목록 한 항목만 있는 `Title / TextList`가 섞여도 구획 사이20px·Element 뒤8px를 유지한다. 실제 반복 여부에 따른 Group 명명 규칙을 보존한다.
- **우선순위**: 알려드립니다 내부의 Element 뒤8px·구획 사이20px는 이전 해당 영역의16px·24px 지시보다 우선한다. 알려드립니다 밖의 반복 `Title / TextList Group` 사이 기본24px는 유지한다. Checkbox/Radio 선택 그룹의 제목8px 등 전용 조합은 유지한다. 대표전화의 추가 래퍼는 2026-12-21 정정에 따라 사용하지 않는다.
- 알려드립니다 외부 상단 콘텐츠와의24px, TextList 목록 항목 사이8px, 목록과 TextButton 사이12px, TextButton secondary/xsmall 등은 별도 계층이다. 이 변경을 이유로 외부 간격이나 native 컴포넌트 내부 간격을 일괄 변경하지 않는다.
- 검수 시 실제 알려드립니다 조상·직계 자식·부모 itemSpacing과 변수 연결을 확인한다. padding·빈 프레임으로 gap을 대신하지 않는다.

## 알려드립니다·Accordion·Feedback 버튼 최신 규칙 (2026-11-17)

- **알려드립니다 상단 Divider 제거**: 알려드립니다 앞에 별도 `Divider / Horizontal`을 배치하지 않는다. 독립 Container 안에는 실제 Accordion을 직접 배치하며, Accordion 내부 `hasDivider: false`도 유지한다. 상단 콘텐츠의 바깥 경계에서 알려드립니다 Accordion의 바깥 경계까지 **24px(`spacing/3xl`)**를 적용한다. 종전 외부10px Divider 및 앞32px 규칙을 대체한다. 다른 콘텐츠용 Divider를 일괄 제거하지 않는다.
- **중간 데이터 영역이 없는 완료·Feedback 화면**: Feedback 뒤에 DataList·Data Block·Card·Table 등 데이터 영역 없이 알려드립니다가 바로 이어지면, 상단 Feedback 콘텐츠 블록의 바깥 경계에서 알려드립니다 Accordion의 바깥 경계까지 **24px(`spacing/3xl`)**로 설정한다. Feedback → 일반 후속 데이터의40px 규칙을 이 구간에 적용하지 않는다. 외부 Divider·빈 데이터 래퍼·간격용 빈 프레임을 추가하지 않는다. Feedback 내부 버튼은 Feedback 블록에 포함하며 그 블록 하단을 기준으로 측정한다.
- **Accordion fullTouchArea 공통 강제 철회 (2026-11-17)**: 알려드립니다·Dialog를 포함해 `fullTouchArea`를 일괄 true 또는 false로 덮어쓰지 않는다. 해당 컴포넌트 원형·기획·개별 사용자 설정을 유지한다. 알려드립니다의 펼침·아이콘·목록·버튼 규칙은 유지한다.
- **Feedback 내부 버튼**: Feedback에서 **`hasButton: true`**이면 해당 Feedback의 버튼 슬롯 안 `BoxButton`은 **`variant: secondary`**로 적용한다. ‘증명서 보기’도 동일하다. 버튼 문구·size·아이콘·disabled/pressed·Hug/Fill 및 나머지 Feedback 속성은 원래 요구대로 유지한다. Feedback 바깥 CTA나 Card 내부 버튼으로 확대하지 않는다.
- 화면 링크에 의존하지 않고 위 조건·계층·수치·공개 속성으로 적용·검수한다. 이 절이 과거 패턴 기록의 상충 지시보다 우선한다.

## 실제 하위 구성에 따른 복합 부모명 (2026-11-11 사용자 교정)

기존 복합 명명 공식을 제작과 검사에 동일하게 적용한다. 과거 조회 컨트롤의 `Sorting Group` 특례는 폐기하며 아래 구조를 우선한다. 승인5199:6388의 Container 2와 교정 대상5206:48의 차이는 부모 두 곳의 명칭이며, 해당 수정에서 기존 계층·순서·패딩·간격·컴포넌트는 유지한다.

```text
Container 2
└─ InputField / Contents (Vertical / Fill·Hug / gap24)
   ├─ InputField — 출금계좌번호
   └─ SegmentedControl / Contents (Vertical / Fill·Hug / gap12)
      ├─ SegmentedControl — 조회기간
      ├─ InputField — 날짜 범위
      └─ BoxButton — 조회
```

- 세 종류 이상의 콘텐츠를 묶는 부모는 `[첫 구성의 대표 명칭] / Contents`다. 목적만 표현하는 Sorting Group 같은 별칭으로 일반 공식을 우회하지 않는다.
- 직계 자식이 두 개라도 둘째가 서로 다른 종류를 묶은 복합 콘텐츠라면 상위 부모는 `[첫 구성의 대표 명칭] / Contents`로 재판정한다. 이 사례의 `InputField / Sorting Group`, `InputField / SegmentedControl / Contents`는 오답이다. 자식 이름을 문자열처럼 이어 붙이지 않는다.
- 같은 종류의 단순 반복은 기존 `[명칭] Group`을 유지한다. TextList Group 같은 동종 목록·단수 래퍼를 모두 Contents로 바꾸지 않고, 페이지 Container 수·순서·분할과 native 내부 이름도 유지한다.
- 제작 시 실제 직계 자식의 종류·복합 여부로 이름을 정하고, 구조나 하위 이름을 바꾸면 영향을 받는 상위 부모까지 다시 계산한다. 자동검사도 이 구조에서 두 부모명과12/24px·토큰을 함께 검사한다. 기존 오류 이름을 정상으로 받아들이던 테스트는 교정된 구조와 오류 재현 사례로 교체한다.

## 단일 화면 제작 절차 단축과 시스템 폰트 예외 (2026-11-11 사용자 확정)

기획 확인·도구 대기·제작·필수 검수를 포함해 단일 화면3분 이내를 목표로 한다. 시간 보장이나 검수 생략을 뜻하지 않는다. 다음은 이번 조회 과다·매번 재조립·기본 문구 잔존에 대한 실행 교정이며 새 채팅 전환 등 철회된 별도 절차를 복원하지 않는다.

1. **요구와 범위 확정**: 기획 원문·선택/활성 상태·페이지ID·배치 영역을 먼저 정리한다. 독립된 기획/대상 조회는 묶는다. 보조 문구가 숨긴 부모 아래에 있는지 확인하고 숨긴 기획 메모를 제품 문구로 가져오지 않는다.
2. **필요한 variant만 확인**: 용도에 맞는 컴포넌트/variant를 먼저 좁힌다. 원형 key·옵션·Slot·서체/토큰은 선택한 자산만 상세 조회한다. InputField 전체 variant/내부 전체를 열거한 뒤 다시 선별하는 과정을 피한다. 기존 확인값과 달라진 자산·실패한 경로만 추가 조회하며 최신 라이브러리 확인은 유지한다.
3. **검증된 조립 절차 사용**: 같은 유형의 검증된 스크립트에 문구·항목·선택 상태·위치·확인한 자산을 매핑한다. 같은 폼을 화면마다 처음부터 재작성하지 않는다. 미지원 블록만 구현하고 검증되지 않은 임시 코드를 검증본이라고 간주하지 않는다. Auto Layout 방향 지정 후 sizing을 설정하며 generic helper에서 native 높이/모드를 일괄 변경하지 않는다.
4. **기본값은 제작 단계에서 정리**: Title 보조 문구·Tooltip/optional, InputField FooterArea·잔여 ‘레이블’, 버튼의 기본 ICON/Prefix/Suffix를 기획과 매핑하여 처음부터 설정한다. 필요한 아이콘은 실제 라이브러리 key를 연결한다. 미사용 Card Slot 구조는 삭제하지 않고 숨긴다. 문자/숫자 스타일·변수와 실제 부모 명칭도 이 단계에서 적용해 시각 검수 후 반복 수정을 줄인다.
5. **제작과 필수 검수 결합**: 같은 제작 호출의 공통 검사와 실제 시각 대조를 수행한다. 통과 후 변경 없는 자료는 재조회하지 않고 실패·변경한 항목과 영향받은 부모만 수정/재검사한다. 구조·기획 원문·서체·승인 규격을 생략하지 않는다.3분을 넘으면 실제 지연 원인·남은 작업을 짧게 알리고 계속 진행한다.

**AppBar와 iOS 시스템 폰트 예외**: AppBar는 지정 최신 디자인 라이브러리의 실제 컴포넌트를 가져오고 기획의 제목·취소·아이콘 옵션을 적용한다. AppBar와 StatusBar는 별도 컴포넌트이며 서로 대신하지 않는다. StatusBar iOS/light·HomeIndicator iOS는 유지한다. **수정하지 않은 라이브러리 iOS StatusBar 내부의 `SF Pro Text / Semibold` 누락은 사용자 확정 예외로서 완료를 막지 않는다.** 이 사유로 재로딩·시스템 폰트 탐색·업로드·OS/서체 대체를 반복하거나 폰트 연결을 사용자에게 요구하지 않는다. 원형 내부 시간 Text는 그대로 두고 재구성·outline 변환하지 않는다. 다른 본문/숫자/AppBar 폰트 누락, 원형 아닌 StatusBar, 다른 OS·다른 누락 서체는 기존 실패 조건을 유지한다. 예외 적용은 검사 근거에 기록하되 이 한 건 때문에 전체 화면을 미완료로 보고하지 않는다.

## 제작 코드 재사용과 완료 판정 교정 (2026-11-11)

이번 오류는 MD 규칙 부족이 아니라 임시 제작 코드의 잘못된 재사용과 실제 결과 대조 누락에서 발생했다. 3분 목표나 사용자 프롬프트를 규칙 생략의 근거로 삼지 않는다. 철회된 토큰 절약 절차를 복원하는 지시가 아니다.

- **방향 변경 후 sizing**: `layoutMode`를 먼저 정하고 최종 가로/세로 sizing을 설정한다. 방향을 바꾸면 축별 sizing 의미가 달라질 수 있으므로 다시 적용한다. `Title / TextButton`은 Horizontal·가로 Fill·세로 Hug·교차 축 가운데이며 제목은 Fill, 버튼은 원형 Hug다. 초기화용 `resize(width, 1)`의1px가 최종 Fixed 높이로 남으면 실패다. 부모 높이와 자식의 실제 y/height를 함께 확인하며 `clipsContent:false`로 넘쳐 보이는 화면을 정상으로 판정하지 않는다. 의도된1px Divider는 콘텐츠 래퍼와 구분한다.
- **iOS 유지**: 별도 사용자 지정이 없으면 StatusBar는 실제 `variant:iOS / mode:light`, HomeIndicator는 실제 `os:iOS`다. 원형 시스템 폰트 오류를 Android/AOS 전환이나 다른 서체 덮어쓰기로 해결하지 않는다. 위 사용자 확정 SF Pro Text Semibold 예외 외의 필요한 폰트가 없으면 해당 항목을 미완료로 남기고 원인·남은 작업을 알린다. 일시적 우회 설정을 다음 화면의 기준으로 전파하지 않는다. native 높이·안전영역·Fill·AUTO/Absolute는 유형별 기존 명세를 따른다.
- **어노테이션**: 산출물의 사용자 작성 주석과 라이브러리 버전/수정 메모를 구분한다. 요청하지 않은 버전 메모·구현 설명을 새로 추가하거나 그대로 남기지 않는다. 유입 경로가 확인되지 않으면 원인을 확정해서 보고하지 않는다. 필요한 주석은 근거를 남기고 보존하며 라이브러리 원본은 수정하지 않는다. 제거를 위해 detach·스타일 재구성을 하지 않는다. 실제 화면과 노드의 `annotations`를 함께 검사한다.
- **알려드립니다**: 독립 전폭 Container의 Accordion(외부 Divider 없음), 본문 앞24px, 펼침·hasDivider:false, solid-info-circle, TextList14·gap8 및 원형 내부 구조를 기존 명세와 대조한다. 알려드립니다의 Prefix·IconContainer·solid-info-circle은 공통으로20×20px이며24px 기본값을 그대로 쓰지 않는다. Prefix·Title Area·Expand Area·Slot의 크기/패딩·서체·아이콘까지 비교한다. key·expanded:true만 같다는 이유로 같은 템플릿이라고 판단하지 않는다. 참조 삭제 시 보존된 해당 유형의 명세를 쓰며 누락 수치는 추정하지 않는다. 20px 공통 기준은 알려드립니다에 적용하며 다른 일반 Accordion에는 확대하지 않는다.
- **재사용 자격**: 최신 원형·공개 옵션, 실제 구조/크기·숫자/문자 스타일·시각 대조까지 통과한 같은 유형의 코드만 재사용한다. 오류 수정 중인 임시 파일, 폰트 대체·고정1px·기본 ICON·보조 문구가 남은 코드는 검증본이 아니다. 일반 helper에서 모든 native 인스턴스의 sizing을 일괄 덮어쓰지 않는다. 변경한 부모와 관련 자식의 실측·노출 상태도 재검사한다.
- **완료 판정**: 자동검사 통과는 구현된 항목의 통과만 뜻한다. 이번 보강의 iOS 속성·콘텐츠 래퍼 높이·미확인 어노테이션 검사로 원문·아이콘 의미·모든 템플릿 세부 일치까지 자동 보장하지 않는다. 실제 속성/경계·문구/서체·승인 구성·최종 스크린샷 대조가 끝나야 검수 완료라고 보고한다. 실패·미확인·폰트 차단이 남으면 완료 보고하지 않는다. MD/검사 변경과 기존 Figma 화면 수정 여부를 구분한다.

## Card Slot 구조 보존 및 DataList 조합 (2026-11-09 사용자 확정)

### 불필요한 구조는 삭제하지 않고 숨김

- 최신 라이브러리의 실제 `Card / Surface` 인스턴스를 가져온 후 **Slot의 원형 구조를 보존**한다. 화면에서 쓰지 않는 Header·Body·Footer·Logo·Groups·Group·Affix 등의 구조는 삭제하지 않고 해당 레이어의 눈을 꺼서 숨긴다(`visible: false`).
- Slot 자식을 전부 remove한 뒤 필요한 것만 다시 만들거나, 사용하지 않는 Group을 지워 계층을 단순화하거나, 원형 그룹 이름을 임의로 바꾸지 않는다. 숨김은 투명도0·빈 텍스트·크기0·화면 밖 이동으로 대신하지 않는다.
- 실제 사용하는 상위 경로와 하위 콘텐츠만 노출한다. 숨겨진 부모 때문에 필요한 DataList나 버튼까지 안 보이지 않는지 확인한다. 원형의 컴포넌트 연결·공개 옵션·패딩·간격·Hug/Fill을 유지한다.
- 먼저 가져온 **해당 variant의 실제 Slot 구조**와 이름·타입·순서·부모·동명 Group 개수를 기록하고, 편집 후 숨겨진 구조까지 포함해 비교한다. 모든 Card variant에 같은 자식 수를 강제하지 않는다. 과거 예시에서 일부 구조가 이미 생략돼 있어도 새 제작에서 삭제하는 근거로 삼지 않는다.

확인한 기본 원형6130:116723의 구조는 다음과 같다. 다른 variant는 현재 원형을 다시 확인한다.

```text
Card / Surface
├─ Slot
│  ├─ Header
│  ├─ Body
│  │  ├─ Logo
│  │  └─ Groups
│  │     ├─ Group
│  │     ├─ Group
│  │     ├─ Group
│  │     └─ Group
│  ├─ Footer
│  └─ Card / Header / Affix (기본 숨김)
└─ Card / Header / Affix (원형 위치·옵션 유지)
```

위 구조의 눈 상태는 실제 기획에 맞춰 조절한다. 표시 예시25563:70592·6323:178819의 라벨·제목·메뉴·버튼·선택 상태를 모든 화면의 기본 콘텐츠로 복제하지 않는다. Affix의 Body 배치가 필요한 기존 승인 패턴에서도 원형의 미사용 구조를 제거하지 않고 필요한 Affix만 한 개 노출한다.

### Card 안의 DataList는 Group-C 사용

Card 내부에서 DataList를 배치할 때 **실제 `Card / Body / Group-C`의 `variant: dataList`**를 사용하고 그 안의 Slot에 실제 DataList를 넣는다.

```text
Card / Surface
└─ Slot
   └─ Body
      └─ Groups
         └─ Group
            ├─ Card / Body / Group-C (variant: dataList)
            │  └─ Slot
            │     └─ DataList
            ├─ Card / Body / Group-C (variant: dataList)
            │  └─ Slot
            │     └─ DataList
            └─ Card / Body / Group-C (variant: dataList)
               └─ Slot
                  └─ DataList
```

- 이 계층도는 **노출되는 DataList 경로만** 나타낸다. 앞 절의 미사용 Header·Logo·다른 Group·Footer 등을 실제로 삭제하라는 뜻이 아니다.
- 확인한6323:178819처럼 복수 행은 Group 안에 Group-C를 행별로 열거하고 각각의 Slot에 DataList를 배치한다. 단일 행도 Group-C를 생략하지 않는다. Card Slot·Body·Groups에 DataList/DataList Group을 직접 배치해 Group-C를 우회하지 않는다.
- Group-C의 dataList 원형을 사용하고, 이름만 같은 수동 프레임으로 대체하거나 detach하지 않는다. 확인한 원형 key는 `332ba87f5776e3391dec71ef4a011547c85ac1d8`이며 이후 최신 라이브러리 확인을 대체하지 않는다.
- 참조의 첫 두 DataList는 hasDivider true, 마지막은 false였다. 행의 원문·개수·순서·구분선 유무·공개 옵션은 실제 기획과 원형 조합에 맞춘다. Data Block의 hasDivider false 규칙을 Card에 일괄 상속하지 않는다.
- **적용 범위는 Card / Surface 내부**다. 독립 `Data Block > DataList Group > DataList` 및 단일 `Data Block > DataList`, Text Box의 역할·구조는 기존 규칙을 유지한다. DataList를 쓴다는 이유로 Data Block을 Card로 변경하지 않는다.
- 완료 시 숨김 포함 원형 구조 보존, 노출 DataList의 Group-C(dataList)·Slot 경유, 실제 컴포넌트 연결과 필요한 콘텐츠 노출을 대조한다. 삭제 방지는 편집 전 기준 구조와 비교해야 하며, 기준 없이 이름만 보는 검사로 삭제 여부를 보장했다고 말하지 않는다.

참조: 라이브러리 `09eGMNTNnkE0CTxPdr7lnk`의 [기본 원형6130:116723](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=6130-116723), [조합25563:70592](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=25563-70592), [DataList 조합6323:178819](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=6323-178819). 이번 요청은 규칙 갱신이며 라이브러리 및 기존 작업 화면은 수정하지 않는다.

## 선택 바텀시트: List Hug·체크 미표시 (2026-11-18 사용자 변경)

- 적용 대상은 일반 List형 선택 바텀시트다. 실제 `List` 인스턴스의 세로 크기를 **Hug (`layoutSizingVertical: HUG`)**로 설정해 문구·부연 설명·줄바꿈에 따라 높이가 늘어나게 한다. 48px Fixed나 최소 높이48px를 공통으로 강제하지 않는다.
- **체크는 표시하지 않는다.** 각 List의 공개 옵션은 **`hasSuffix: false`**로 설정하고, `Item / Suffix`의 `checkMark`는 비노출한다. 체크 레이어를 삭제하거나 List 원형을 detach하지 않는다. 기획에 체크 표시가 있더라도 이번 공통 변경을 우선한다.
- **두 번째 List를 기본 선택하는 규칙은 삭제한다.** 특정 순번의 List에 임의로 선택값·체크를 추가하지 않는다. 과거 `sheetListSelectedIndices` 계약은 체크 렌더링에 사용하지 않는다.
- 기획의 항목·문구·순서·부연 설명·비활성 상태·구분선·Prefix 아이콘은 보존한다. List를 담는 Container의 gap8px(`spacing/md`)와 List 자체 좌우padding0은 유지한다. 높이를 맞추기 위해 외부 gap·Slot 패딩을 변경하지 않는다.
- 도움말·이용 방법·이동 화살표 등 별도 List 패턴의 역할별 suffix는 해당 전용 명세를 따른다. 휴대폰 앞자리 선택은 List가 아닌 GridButton 전용 규칙을 유지한다.
- 이 명세는 이전48px Fixed·두 번째 항목 기본 선택·checkMark 노출 지시를 대체한다. 이번 요청은 공유 MD·검사 기준 갱신이며 기존 Figma 화면의 일괄 수정 요청은 아니다.

## 체크박스·라디오 배치 간격 (2026-11-05 사용자 최종 교체)

일반 폼에서 Checkbox와 Radio를 각각 열거할 때 아래 값을 공통 적용한다. 종전 「Radio/Checkbox Group 전체20px, Title / Element→그룹16px」 규칙은 이 명세로 교체한다. 아래 구조·수치·토큰이 기준이므로 참조 화면을 삭제해도 재현할 수 있다.

|적용 경계|값|연결 토큰|
|---|---:|---|
|Title / Element → Checkbox Group 또는 Radio Group|8px|spacing/md|
|선택 항목 사이 세로 간격 / Grid 행 간격|8px|spacing/md|
|선택 항목 사이 가로 간격 / Grid 열 간격|16px|spacing/xl|
|독립적인 제목+선택 그룹·InputField 등 폼 단위 사이|24px|spacing/3xl|

- **구조**: `Title / Checkbox Group > Title / Element, Checkbox Group > CheckBox…`, `Title / Radio Group > Title / Element, Radio Group > Radio…`처럼 실제 종류와 반복 구조로 명명한다. 기존 `CheckBox Group` 표기는 호환하되 체크박스 목록을 `Radio Group`이나 `Check Group`으로 복사하지 않는다. native CheckBox·Radio의 이름·내부 아이콘/Label 간격은 바꾸지 않는다.
- **배치 분기**: 참조의 3열×1행, 1열×3행, 2열×2행 모두 Grid 행8px·열16px다. 항목 수·문구 길이는 기획대로 유지하며 모든 목록에 같은 열 수를 강제하지 않는다. Vertical은 itemSpacing8, Horizontal은 itemSpacing16, Horizontal·WRAP은 itemSpacing16·counterAxisSpacing8로 같은 실제 간격을 재현한다. 줄바꿈 그룹은 가로Fill·세로Hug를 유지해 화면 밖 잘림을 방지한다.
- **Grid 필드 주의**: `gridRowGap:8`, `gridColumnGap:16`에 각 변수를 연결한다. Grid에 남아 있는 `itemSpacing:24` 또는 `counterAxisSpacing:0`는 실제 행·열 간격이 아니므로 복제·검수 기준으로 쓰지 않는다. 1행/1열도 두 Grid 필드와 토큰을 설정한다.
- **독립 실측 예시**: 콘텐츠 폭350px에서 3열은 각106px와 열간16px, 2열은 각167px와 열간16px다. 한 항목 높이24px인 3행은 y=0/32/64, 전체높이88px이며 2행은 높이56px다. 제목 높이20px 뒤8px로 선택 그룹이 y=28에 시작한다. 이 예시 폭·높이를 모든 화면/긴 문구에 고정하지 않는다.
- **토큰 key**: spacing/md8=`05c59452624fbed61e5be4c26c8a03c54be6dcad`, spacing/xl16=`dd4b6787bca3ceba45b9b41a16963083cacea533`, spacing/3xl24=`fb23d20e74566ea2a3280e9e3ca48e40122b6d95`.
- **적용 범위 구분**: 개별 컴포넌트 원형 내부, 단일 CheckBox 래퍼gap0, CheckSub의 들여쓰기·gap20, ConsentGroup/약관 depth 목록 원형, SelectButton·Card 선택 패턴은 별도 규칙이다. Title / Section 뒤16px 및 바텀시트 텍스트12px도 이 규칙으로 바꾸지 않는다. 참조의 과거 BODY padding을 가져오지 않고 최신 BODY0·Container 패딩 소유 규칙을 유지한다.
- **완료 검사**: 실제 항목 종류에 맞는 그룹명, 제목→그룹8px, 행8px·열16px, 각 필드의 토큰 연결과 실제 경계 간격을 검사한다. native 내부를 검사 통과용으로 변경하지 않는다.
- 삭제 예정 근거: [인풋필드·체크박스·라디오 조합273:8211](https://www.figma.com/design/VDNcua4WHKOtBMyerxWqdv/?node-id=273-8211). Grid6개에서 동일한 행8px·열16px 토큰 연결을 확인했다. 화면 수정·삭제는 이번 요청에 포함되지 않는다.

## 단순 수정의 속도와 공통 개선 반영 (2026-11-04)

- **Container 조회 범위**: `## BODY > Contents > Container 1 / Container 2`와 형제 `Container 3`처럼 기존 구조용 래퍼가 있으면 그 아래 페이지 Container까지 순서대로 검사하고 부모·분할을 보존한다. 페이지 Container를 찾으면 그 내부는 별도 페이지 Container로 세지 않으며, 네이티브 인스턴스 안의 동명 `Container`는 조회·패딩 수정 대상에서 제외한다. 검사기가 직계 자식만 읽는다는 이유로 기존 래퍼를 제거하거나 잘못된 상단·하단 패딩을 적용하지 않는다.
- **공유 범위**: 사용자가 합의한 공통 제작·검수 개선은 별도의 MD 반영 요청 없이 상세 원문·AGENTS.md·실행 절차에 함께 기록한다. 공유 작업자는 작업 시작 전에 최신 저장소 변경을 반영하고 이 규칙을 적용한다. 개인화 설정이나 특정 작업자의 대화 기억만을 기준으로 삼거나 같은 공통 지시를 사용자에게 반복 입력하도록 요구하지 않는다. 화면별 문구·좌표·일회성 예외는 해당 범위에만 적용한다. 문서에 적었다는 이유로 자동 검사·재사용 스크립트까지 구현됐다고 보고하지 않는다.
- **3분 목표와 편집 범위**: 준비·기획 대조·도구 대기·수정·필수 검수를 포함해 단순 단일 화면3분 이내 완료를 목표로 한다. 이미 대부분 만들어진 화면의 문구·데이터·일부 컴포넌트/옵션 조정은 아래 수정 경로를 우선하며 신규 화면 제작 절차로 다시 시작하지 않는다. 기존에 검증한 같은 유형의 제작 절차·공통 검사·토큰 매핑을 재사용하고 화면별 예시값이나 주변 화면 override를 최신 라이브러리 대신 사용하지 않는다.

### 기존 화면의 단순 수정 우선 경로 (2026-11-20 실행 보강)

1. **차이부터 확정**: 기획과 대상의 독립 조회를 묶고 문구·항목·상태·변경할 컴포넌트와 직접 영향을 받는 부모만 확인한다. 기존 화면의 전체 구조 분석이나 불필요한 라이브러리 탐색부터 시작하지 않는다. 별도 차이 보고서 파일을 만들 필요는 없다.
2. **원형 확인 범위 한정**: 새로 넣거나 교체하는 컴포넌트는 최신 MO 라이브러리에서 직접 확인·import한다. 기존 인스턴스의 문구·공개 옵션만 바꾸면 해당 자산의 key·필요 옵션·관련 스타일/토큰만 대조한다. 변경 없는 AppBar·StatusBar 등과 전체 variant·native 내부를 다시 열거하지 않는다. 같은 수정에서 확인한 근거는 해당 자산·요구가 바뀌지 않으면 다시 조회하지 않으며 독립 옵션 조회는 묶는다.
3. **수정을 일괄 처리**: 확정한 문구·데이터·옵션·스타일 변경은 검증된 같은 유형의 스크립트로 한 번에 적용하고 공통 검사를 함께 실행한다. 옵션 하나마다 확인·수정 호출을 분리하지 않는다. 현재 도구에서 검증된 공통 검사·제작 방식을 사용하고 화면마다 검사기나 빌더를 새로 작성하지 않는다. 구조를 바꿀 이유가 없는 기존 인스턴스는 재생성하지 않는다.
4. **변경에 필요한 폰트와 부모만 처리**: 영향받는 본문·숫자 스타일의 실제 폰트를 묶어 로드하고 기존 스타일·변수 연결을 보존한다. iOS 시스템 폰트 예외는 기존 규칙대로 처리한다. 문구 줄 수·항목 수·Slot 내용이 바뀌면 해당 부모까지 실제 높이·Hug/Fill·경계 간격을 확인한다. 기존 Container 분할은 보존하며 임의 Fixed 높이·전역 재배치로 문제를 가리지 않는다.
5. **필수 검수 후 종료**: 변경 내용과 영향 부모의 문구·상태·레이어·서체/변수·실측을 확인하고 최종 화면을 한 번 대조한다. 공통 구조 검사는 같은 제작 호출에서 유지한다. 통과한 항목은 변경 없이 재조회·재검사·재촬영하지 않는다. 불일치가 있으면 해당 항목·영향 부모·해당 화면만 수정·재검사한다. 전체 화면을 다시 재구성하지 않는다.
6. **지연을 사실대로 전달**: 3분을 넘기면 실제 지연 원인과 남은 작업을 짧게 알린다. 불필요한 재조회·분리 호출로 늦어진 경우 이를 단순히 필수 검수 때문이라고 설명하지 않는다. 속도 목표를 이유로 원형 확인이나 필수 검수를 생략하지 않는다.

위 항목은 공통 실행 절차다. 문서 변경만으로 새 자동 실행·시간 제한 기능이 생겼다고 보고하지 않는다. 철회된 토큰 절약·새 채팅 전환 절차를 복원하는 지시도 아니다.

### Slot 변경 및 기존 검수 기준

- **Popup 전환 시 재작업 방지**: 기존 원문·상태·크기·배치를 먼저 보존하고 실제 원본 Popup을 import한다. Slot으로 복사·삽입하면 자식 ID와 참조가 바뀔 수 있으므로 이전 참조로 후속 편집하지 않고 최종 계층에서 다시 수집한다. `Header / Body / Footer` 구조와 화면 유형에 맞는 AUTO/Absolute를 확인한다. Absolute Footer를 쓰는 PDF 유형은 Slot 크기가 확정된 뒤 `Footer.y = Slot.height − Footer.height`로 하단을 맞추고, 이전 화면의 y값을 고정 복사하지 않는다. 키패드 Footer 등 AUTO 유형에 이 공식을 적용하지 않는다.
- **필수 검수는 유지하고 중복은 줄임**: 변경한 화면의 구조·서체·변수 및 실제 스크린샷을 한 번 검수한다. 문제가 없으면 같은 항목을 반복하지 않는다. 실패하면 오류와 영향받는 부모만 교정한 뒤 필요한 범위를 재검사한다. 기존 native 폰트 누락 등 제한은 별도로 밝히며 통과를 위해 원형을 임의 변경하지 않는다. 3분을 넘기면 지연 원인과 남은 작업을 즉시 간단히 알린다. 별도 보고서는 요청 없으면 생성하지 않는다.

## 키패드 노출 상태의 고정844 뷰포트 (2026-11-04 사용자 교정)

- **적용 조건**: 암호 입력 등 기본390×844 화면에서 입력 상태로 키패드가 노출된 케이스는 **화면 높이844px·Fixed를 유지**한다. 키패드가 추가되어 본문과 Footer의 합이844를 넘는다는 이유로 루트·Popup·Body를 Hug로 확장하지 않는다. 별도 높이 지시가 없는 같은 유형에 적용하며, 긴 약관/PDF 전체 노출·일반 긴 본문에는 확대 적용하지 않는다.
- **구조·크기**: 실제 `Popup > Slot > Header / Body / Footer`와 키패드 원형을 유지한다. 루트는390×844 Fixed, Popup·Slot·Body는 남은 영역 Fill, Header·Footer는 Hug·AUTO다. StatusBar44·HomeIndicator34가 루트 AUTO 형제로 놓인 사례에서는 Popup/Slot 높이766, Header56·키패드 Footer294 뒤 Body의 남은 높이416이다. 이 내부 실측값은 원형 크기/상태가 바뀌면 재계산하고 전역 상수로 강제하지 않는다.
- **키패드에 가려지는 본문**: Body는 뷰포트에 맞춰 clip하고, 현재 입력 필드가 키패드 위에 보이는지 확인한다. 하단 안내가 키패드 표시로 일부 가려지는 것은 전체 문서 노출 유형과 다르다. 내용을 다 보이게 하려고 화면을 늘리거나 본문 서체·간격·키패드를 축소하지 않는다. 원문·오류·입력값·선택 상태와 기존 Container 분할은 유지한다.
- **삭제 가능한 근거**: [암호 오류·키패드 노출2603:28832](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=2603-28832)의 높이를879 Hug로 늘린 제작은844 Fixed로 교정한다. 참조가 삭제돼도 위 조건과 독립 명세를 적용한다. 제작/검수 계약에 `keyboardViewport: "fixed844"`를 명시해 루트844·Fixed와 Popup/Slot/Body Fill·키패드 Footer AUTO를 검사한다. 별도 판정 없이 모든 화면에 이 계약을 적용하지 않는다.

## Title / DataList Group 다음 박스 UI 간격32 (2026-11-04)

- **적용 조건**: `Title / DataList Group` 다음에 **Infobox Group 또는 Infobox / Card·Solid 등 Infobox, Data Block(그룹), Text Box(그룹), Card / Surface(그룹) 같은 독립 박스 UI**가 이어지면, 두 블록 **바깥 경계 사이 간격은32px (`spacing/5xl`)**다. 연결 key는 `840e7bd3a0d91d1161f8dcbd3c3299310e014cac`다. 단순히 모든 후속 콘텐츠를32로 변경하지 않고 실제 박스 역할을 기준으로 판정한다.
- **적용 계층**: 두 요소를 직접 배치하는 부모 Auto Layout에 gap32와 토큰을 연결한다. 예시는 `Container 2(gap32) > Title / DataList Group, Infobox Group`이다. 서로 다른 Container/래퍼에 있더라도 실제 경계32를 확인한다. 여백을 만들기 위해 빈 프레임·박스 padding-top·중복 gap을 추가하거나 native 내부 간격을 바꾸지 않는다.
- **유지되는 내부 규칙**: `Title / DataList Group` 내부 Title→DataList Group16px, DataList Group 내부12px, Infobox Group/각 native 박스의 별도 내부 gap·padding은 외부32와 구분한다. Infobox / Card→다음 독립 콘텐츠24px, Title / Section 후16px, Feedback 후40px 등 다른 조합의 기존 규칙은 이 지시로 일괄 변경하지 않는다.
- **삭제 가능한 근거**: [가맹점 신청 완료173:3046](https://www.figma.com/design/VDNcua4WHKOtBMyerxWqdv/?node-id=173-3046)의 실제 `Container 2`는 gap32·좌우20, `Title / DataList Group` 뒤에 `Infobox Group`을 배치한다. 화면 삭제 후에도 이 문장의 조건·계층·수치·토큰으로 적용한다. 이번 요청은 공유 MD·공통 검사 갱신이며 Figma 화면 수정/삭제는 포함하지 않는다.

## 입력 화면 교정: 제목·약관24 / 숫자 스타일·변수 / 필드 설명12 (2026-11-04)

- **삭제 독립 기준**: [사용자 교정152:3916](https://www.figma.com/design/VDNcua4WHKOtBMyerxWqdv/?node-id=152-3916)과 작업본152:4279의 차이를 실측했다. 참조 삭제 후에는 [재현 설정](../../knowledge/input-field-corrections.json)과 아래 규칙을 사용한다. 마지막 전달152:6777은 확인 당시 조회되지 않아 그 노드의 별도 설정을 추정하지 않았다. 이번 요청은 공유 규칙·검사 갱신이며 교정본/비교본을 임의 수정하거나 삭제하지 않는다.
- **Title / Page → ConsentGroup =24px(`spacing/3xl`)**: 작업본에서 서로 다른 Container 사이 BODY gap32를 그대로 적용한 것은 오류다. 교정본은 `## BODY > Container 1 > Title / Page, ConsentGroup`의 실제 두 형제로 배치하고 부모 gap24·token key `fb23d20e74566ea2a3280e9e3ca48e40122b6d95`를 연결했다. 새 제작 시 이 흐름을 따른다. 기존 구조 정리에서는 Container 수·분할 보존 원칙을 유지하되, 제목/약관이 서로 다른 부모일 때도 **두 컴포넌트의 실제 바깥 경계 간격24px**를 검수한다. Container가 각각 있다는 이유로32px를 통과시키거나 native Title / Page·ConsentGroup 내부 여백을 바꿔 맞추지 않는다.
- **숫자 서체만 맞으면 통과가 아니다**: 사업자번호(`Item / Input.variant=business-num`)와 휴대폰번호(`cellphone`)의 숫자 값은 최신 라이브러리 **Dynamic/Body/Numeric/2️⃣ md∙16∙Bold**(key `4f0d344ab0612acddd8acedee57db7177f112f8b`)를 적용한다. 이름의 Bold는 실제 **Pretendard SemiBold(600)**다. 기본 모드16px·행간22px·자간0, 확대 모드는 스타일의 동적 변수값을 따른다. 교정본의 변수 연결은 `fontFamily=font-family/numeric`(`3fe2dd8ed05301b57e2eb1396f29d2e68c659193`), `fontWeight=font-weight/semibold`(`77277e8ecef34e50d8989a43dc41f6d8a0ecebc8`), `fontSize=font-size/body/md`(`fd0ac40b0e09f620589f23034b99eb6339fe4029`), `lineHeight=line-height/body/md`(`e9c272c30adca31f471798715bd93e2341ef2f66`), `letterSpacing=letter-spacing/md`(`63a53d9f249d7dee6234a28ada6cb5a1bf303d7d`)다. 실제 Text Style 연결과 다섯 변수 alias를 함께 보존한다.
- **제작 오류 원인·방지**: 스타일 적용 후 `fontName={family:'Pretendard',style:'Bold'}`를 다시 대입해 스타일ID와 fontWeight 연결을 끊은 것은 제작 오류다. `loadFontAsync → setTextStyleIdAsync → characters` 순서를 사용하고 이후 family/style/size/weight/lineHeight/letterSpacing을 리터럴로 덮어쓰지 않는다. [공통 숫자 입력 helper](../../src/input-numeric.mjs)를 재사용하고 import한 숫자 스타일을 배치 단위로 전달한다. 다른 크기·역할 입력은 해당 최신 숫자 스타일을 선택하며16px를 전역 강제하지 않는다. 숫자 길이·분할·값/placeholder·입력 여부·색상·공개 상태는 **기획과 native 원형**을 유지한다. 교정본의 예시0000을 다른 사업자번호 값에 복사하지 않는다. 별도 Text로 된 구분자 `-`는 native KBFG Text Medium·Fixed16 스타일을 보존하며 숫자 값 Text로 오인하지 않는다.
- **특정 필드의 설명 TextList는 FooterArea 밖에 둔다**: `InputField` 뒤에 별도 불릿 설명이 오는 이 유형을 native `FooterArea` 안에 넣어 원형 gap8로 처리하지 않는다. 공개 `hasFooter=false`로 해당 별도 설명을 native Footer와 중복하지 않고 다음 실제 구조로 묶는다. 네이티브 검증 오류·count 등 실제 Item / Footer 용도는 별도이며 무조건 삭제하지 않는다.
  - 설명1개: `InputField / TextList`(Vertical·Fill/Hug·AUTO·padding0·**gap12/spacing/lg**) > `InputField`, 실제 `TextList / Unordered`.
  - 설명복수: `InputField / TextList Group`(동일 설정·**gap12**) > `InputField`, `TextList Group`(Vertical·Fill/Hug·AUTO·padding0·**gap8/spacing/md**) > 복수의 실제 TextList. 단일 TextList를 Group으로 부르지 않는다.
  - **필드 단위와 그 내부 설명을 구분**한다. 여러 필드 단위(위 복합 그룹 포함)와 다음 SelectButton 등의 외부 간격은24px다. 서로 다른 단위를 아우르면 교정본처럼 실제 구성에 맞는 `InputField / Contents` 등으로 명명하고, 전체 InputField Group 뒤의 일반 공통 TextList는 기존24px를 유지한다. 구조 변경 후 부모 이름도 재판정한다.
- **완료 조건**: 제목/약관 실제 경계24와 spacing 변수, 숫자 실제 SemiBold·Text Style·다섯 변수/동적 모드, TextList의 FooterArea 밖 실제 부모·12/8/24 계층을 확인한다. 공통 검사는 이전처럼 fontFamily 하나가 남았다는 이유만으로 깨진 숫자 스타일을 통과시키지 않는다. 문구 길이·줄바꿈·선택 상태·기획 값·향후 variant 동작은 별도 직접 확인한다.

## 더미이미지 최종 승인 구성 (2026-11-04, 삭제 독립 보존)

- 앞으로 더미이미지 영역은 [사용자 승인 화면152:2214](https://www.figma.com/design/VDNcua4WHKOtBMyerxWqdv/?node-id=152-2214)의 `Image Area` 구성을 사용한다. 이전3478:12649·10580:10543 참조와 임의로 만든 빈 이미지/검은색20px 라벨보다 이 최신 명세가 우선한다. 참조 화면은 삭제해도 된다. 제작은 삭제 예정 노드 조회·복제에 의존하지 않고 아래 독립 명세와 저장 자산으로 재현한다.
- **보존 파일**: [원본 PNG](../../knowledge/assets/dummy-service-illustration.png), [전체 재현 설정](../../knowledge/dummy-image.json). PNG는727×626px, SHA-256 `6ab927335c5dbd55a5a55c1ca22f13f590b80423712897cf328536bcc11a3653`이며, 원본 바이트 SHA-1/Figma imageHash는 `b1f2e8f30a4712713e5005c50b82808ca63b2cfb`다. 화면 캡처를 평탄화한 이미지가 아니라 **Image Fill의 원본 파일**을 보존했다. 라벨은 PNG와 별개인 편집 가능한 TEXT다.
- **구조**: `Image Area`(FRAME) 아래 `ImageContainer`(실제 INSTANCE)와 `더미이미지`(TEXT)가 직접 배치된다. Image Area는 Vertical·Fill/Hug·AUTO, padding **40/0/40/0**, gap0, Fill/Stroke 없음이다. 상하40은 `spacing/6xl` key `5bc593ee6f05df006566535e37f5fce0ed3a085b`에 연결한다. 콘텐츠 폭350px이면 전체350×255px다.
- **ImageContainer**: 최신 MO 라이브러리에서 ratio=`2:1` 인스턴스를 직접 import한다(확인 key `a680e6cb6e2aa701a6c19e00aadf45b42d947ec4`). Fill/Fixed·AUTO, 폭350 기준350×175px이다. 저장 PNG를 Image Fill로 넣고 **CROP**, opacity1·visible=true·NORMAL, scalingFactor0.5, 모든 filter0을 유지한다. imageTransform은 `[[1.9662922620773315,0,-0.48314616084098816],[0,1.1417688131332397,-0.08393318206071854]]`다. FIT/FILL이나 기본 빈 이미지로 대체하지 않는다. 다른 작업 파일에는 저장 PNG를 업로드한 뒤 재현 설정의 크롭을 적용하며, 원본 라이브러리는 수정하지 않는다.
- **라벨**: `더미이미지` 문구는 편집 가능한 **Pretendard SemiBold 21px**, 행간140%·자간0%·가운데 정렬·textAutoResize=`WIDTH_AND_HEIGHT`로 유지한다. fontFamily는 `type/font-family` key `6df184c7178de2fefb24f1c7673bb5bfb99eea9b`(값 Pretendard)에 연결한다. 라벨 자체 opacity1, **빨강 RGB(255,0,0) Fill opacity40%**, **흰색 Stroke2px / OUTSIDE / opacity100%**, 효과 없음이다. 이 색·외곽선은 승인된 더미 라벨만의 명시적 예외이며 일반 텍스트/토큰 규칙에 확대하지 않는다. ABSOLUTE·가로/세로 CENTER constraints로 Image Area 중앙에 둔다. 기준350×255에서 라벨 약91×29px, x130/y113이며 폭이 달라지면 중앙을 재계산한다. 20px·검정 Fill·외곽선 없음으로 바꾸거나 SVG/벡터/이미지로 평탄화하지 않는다.
- **현재 라이브러리 변수 호환(2026-11-05)**: 위 fontFamily key `6df184c7178de2fefb24f1c7673bb5bfb99eea9b`가 게시 라이브러리에서 조회되지 않으면, 현재 `font-family/numeric` key `3fe2dd8ed05301b57e2eb1396f29d2e68c659193`를 직접 import하여 사용한다. 두 모드 값이 모두 Pretendard임을 확인한 호환 경로이며, 실제 라벨의 Pretendard SemiBold21·행간140%·자간0·색상·외곽선·편집 가능성은 그대로 검사한다. 라벨 문구를 숫자로 간주하거나 새 변수를 만드는 규칙이 아니다.
- **외부 흐름**: Title / Page→Image Area gap0, Image Area 바깥 경계→후속 콘텐츠 gap24px는 유지한다. Image Area 내부 상하40과 별개다. 실제 콘텐츠 이미지가 명시된 경우까지 이 더미 그래픽으로 덮어쓰지 않는다.
- **필수 확인**: 실제 Image Fill 원본/hash·크롭, native ratio2:1 연결, 편집 가능한21px 라벨·fontFamily 변수·빨강40%/흰색2px·중앙 배치를 함께 확인한다. 공통 검사에서 식별된 더미 Image Area의 구조·수치·토큰·원본/hash·라벨 설정을 검사하고 실제 그래픽과 잘림·위치는 렌더로 확인한다. 다른 사용자는 최신 저장소를 동기화해 이 MD와 자산/JSON을 함께 사용한다.

## BODY 무패딩·Container 여백·선택 UI 복합 그룹 (2026-11-03 최종 변경)

- **적용 범위·우선순위**: 앞으로 실제 이름이 `## BODY`인 본문 영역은 **상·우·하·좌 padding 모두0px**다. 아래에 남아 있는 일반·완료·Feedback·키패드·약관·링크 리스트의 종전 BODY padding24/20/32, 상단40/16 또는 전폭 여부에 따른 BODY 패딩 분기는 이 규칙으로 대체한다. `gap`과 패딩은 구분하며, 컴포넌트 조합별 기존 외부 간격은 유지한다. 키패드·패턴 Popup의 `Body`에도 아래 무패딩·Container 소유 규칙을 적용한다(2026-11-04 교정). PDF 및 다른 유형의 Popup `Body`/PDF `body`·`PDF Document`, BottomSheet Slot, native 내부 padding은 별도 범위다.
- **서브 메인 링크 목록 예외 (2026-11-27)**: 제6절의 목록 전용 구획은 첫 Container 상단16px·외곽 좌우0·내부 콘텐츠 좌우20을 적용합니다. BODY padding0·마지막 Container 하단32는 유지하며 일반 화면의24px 규칙으로 이 전용 구조를 덮어쓰지 않습니다.
- **기본 Container**: `## BODY`의 실제 본문을 담는 `Container`/`Container 1, 2…`는 Vertical Auto Layout·Fill/Hug·AUTO로 구성하고 **좌우padding20px(`spacing/2xl`)**을 적용한다. BODY 자체와 중복 적용하지 않는다. Container가 하나면 순번 없는 `Container`이고, 복수일 때는 기존 번호 규칙을 유지한다.
- **상하 여백 (2026-11-05 최신 교정)**: BODY 직계에서 보이는 Container 순서를 기준으로 **첫 Container padding-top은 기본24px(`spacing/3xl`), 피드백 또는 상단 아이콘으로 시작하는 화면은40px(`spacing/6xl`)**, **단일·복수 모두 마지막 Container padding-bottom32px(`spacing/5xl`)**를 적용한다. 단일도 콘텐츠 증가에 대비해32px를 선적용한다. 단, **첫 Container의 맨 앞 UI가 Infobox / FullWidth, StepIndicator 또는 Tab(1depth)이면 그 Container의 padding-top은0px**로 적용한다. `Tab / Infobox`·`Tab / Contents` 같은 구조용 프레임 안에 시작 UI가 있어도 동일한 예외다. 첫 번째 보이는 일반 흐름의 자식 경로를 따라 판정하며, 뒤쪽에 해당 UI가 있다는 이유만으로 상단24px를 없애지 않는다. Tab(2depth)·Segment·Chip·다른 Infobox 타입만으로는 이0px 예외를 추정하지 않는다. Infobox / FullWidth 시작은2026-11-13 최신 확정으로0px를 적용한다. 중간 Container 외곽 상하 패딩은0이고, Container가 하나면 일반 상24·하32, 피드백/상단 아이콘 상40·하32, Infobox / FullWidth·StepIndicator/1depth Tab 시작 **상0·하32**다. BODY 자체는 계속 네 방향0px다.
- **전폭 UI**: StepIndicator, Tab(1depth), 알려드립니다 등 전폭 UI를 담는 **외부 Container·복합 래퍼는 좌우padding0px**로 배치한다. Infobox / FullWidth와 화면 전폭 Divider 등도 같은 전폭 경계를 보존한다. 전폭 UI와 일반 본문이 한 Container에 함께 있으면 외부 Container는 좌우0, 일반 본문을 실제 역할에 맞는 내부 Auto Layout으로 묶어 그 래퍼에만 좌우20px을 준다. 네이티브 컴포넌트 내부의 Title Area·Slot 등 고유 패딩을 외부 여백과 혼동해 일괄0으로 변경하지 않는다. Data Block 내부 Divider처럼 콘텐츠 폭만 채우는 요소는 전폭 요소로 추정하지 않는다.
- **Tab 후속 콘텐츠 그룹핑 의무 삭제 (2026-11-04 최신 변경)**: Tab(1depth·2depth)과 다음 콘텐츠를 반드시 같은 Auto Layout/Container로 묶도록 한 규칙을 삭제한다. `Tab / Infobox`, `Tab / Contents`, `Tab / Data Block Group` 등 별도 복합 그룹도 강제하지 않는다. 상위1depth Tab과 하위2depth Tab·목록을 반드시 같은 Container 안에 넣도록 한 제어 범위 검사도 이 그룹핑 의무와 함께 삭제한다. 기존 그룹은 필요에 따라 유지할 수 있으며 자동 해제·평탄화를 요구하지 않는다.
- **이전 사례의 효력**: 2013:6542와2059:1068을 근거로 만든 Container 충족/별도 그룹 필수 판정 및 그 의무 계층도는 더 이상 실행 규칙이 아니다. 화면 삭제 후 이 예전 규칙을 다시 적용하거나 공통 검사로 강제하지 않는다. 이번 요청은 MD·검사 기준 갱신이며 기존 Figma 화면의 그룹 해제 요청이 아니다.
- **유지되는 규칙**: Segment·Chip은 후속 콘텐츠와 실제 Vertical Auto Layout·Fill/Hug·AUTO 복합 그룹으로 묶고 실제 구성에 맞춰 명명한다. BODY padding0, 일반 Container 좌우20·전폭 외곽0, 첫 Container 상단 일반24·피드백/상단 아이콘40·Infobox / FullWidth·StepIndicator/1depth Tab 시작0, 하단은 단일·복수 모두 마지막32로 적용한다. 기존 컴포넌트 연결·variant·선택 상태·원형 내부 패딩을 보존한다.
- **Tab 간격은 유지**: Tab→Infobox / Card16px(`spacing/xl`), Tab→일반 콘텐츠24px(`spacing/3xl`) 등 조합별 기존 간격은 삭제하지 않는다. 그룹핑 유무나 부모 이름에 따라 간격을 바꾸지 않으며, 서로 다른 부모로 배치된 경우 실제 보이는 경계와 변수 연결을 직접 확인한다. 인포박스→다음 콘텐츠24px, Data Block Group 내부12px와 Chip / Basic→일반8px·Feedback24px도 기존 규칙대로 적용한다.

완료 전에 BODY·Container 패딩과 토큰, 유지되는 간격·일반 반복/혼합 레이어 규칙을 확인한다. Tab에 대해서는 후속 콘텐츠 그룹 존재·부모 명칭·같은 Container 제어 범위를 완료 조건으로 삼지 않는다.

## 단일 Container도 하단32px 선적용 (2026-11-05 최신 변경)

- **최신 기준**: 본문 페이지 Container가 하나여도 **padding-bottom32px와 spacing/5xl(key `840e7bd3a0d91d1161f8dcbd3c3299310e014cac`)을 미리 적용**한다. 현재 콘텐츠가844px 이내여도 동일하며, 나중에 콘텐츠가 늘어 스크롤되는 경우를 대비한다. 실제 화면 높이를844px 초과한 뒤에만 적용하는 조건부 규칙이 아니다. 종전 단일 하단0·변수 해제 규칙은 철회한다.
- **독립 구조 명세**: `화면 > ## BODY(padding0) > Container(padding-bottom32) > 실제 콘텐츠`를 유지한다. 첫 Container 상단은 일반24·Feedback/상단 아이콘40·최초 Infobox / FullWidth·StepIndicator/1depth Tab0, 좌우는 일반20·전폭 외곽0과 본문 자체 인셋 규칙을 그대로 따른다. Container가 복수이면 마지막만 하단32, 앞선 Container 하단0이다. 일반 BODY와 기존 동일 규칙을 적용하던 키패드·패턴 Popup Body에 적용하며, PDF·다른 Popup Body·BottomSheet Slot·native 내부 패딩은 별도다. Container 개수·부모·순서·전체 화면 높이 정책을 바꾸는 근거가 아니다.
- **삭제 가능한 승인 사례**: `bDKgQrkt0oHMJ1EbPUQTp8 / 3456:3137`의 기준 화면은390×844이고, `## BODY > Container`가 하나다. Container는 StepIndicator로 시작해 상0·좌우0·하32이며, 뒤 `Infobox / Contents`가 본문 좌우20을 소유한다. 이 예시의 문구·UI를 다른 화면에 복사하지 않는다. 링크가 삭제돼도 이 수치·계층·토큰·적용 조건으로 재현한다. 피드백 단일 Container도40/20/32/20으로 적용한다.
- **검사**: 화면이844px 이내·초과인 경우 모두 하단32와 변수 연결을 검사한다. BODY0, 시작 유형별 상단·좌우 인셋, 기존 분할과 실제 콘텐츠 비가림도 확인한다. 이번 요청은 공유 MD·공통 검사 갱신이며 기존 화면의 일괄 수정 요청은 아니다.

## 키패드·패턴 Popup의 Body 무패딩과 Container 여백 (2026-11-04 독립 보존)

- **제작 오류**: 5047:1927에서 일반 BODY 무패딩 규칙을 Popup Body의 예외로 해석해 Body 상단24px·첫 Container 상단0으로 남긴 것은 잘못이다. [사용자 수정5054:2599](https://www.figma.com/design/yojs1BhPrWxLmDDrpg1ihD/?node-id=5054-2599)처럼 **Popup > Slot > Body의 네 방향 padding0, 첫 Container 상단24px**로 적용한다. 단순히 겉보기 위치가 같다는 이유로 다른 레이어에 여백을 주지 않는다. 아래 독립 명세를 보존하므로 참조 삭제 후에도 적용한다.

```text
화면 (가로390 / 세로는 기존 Hug 유지)
├─ StatusBar Area (기존 최상단 Absolute / 높이44)
│  └─ StatusBar (원형 유지)
└─ Popup (실제 원형 / Fill·Hug)
   └─ Slot (Vertical / padding0 / gap0)
      ├─ Header > AppBar (sub / hasTitle:true / 이전 제목 유지)
      ├─ Body (Vertical / Fill·Hug / padding0 / gap32)
      │  ├─ Container 1 (24·20·0·20 / gap24)
      │  │  └─ Title / TextList Group > Title / Page, TextList Group
      │  └─ Container 2 (0·20·32·20 / gap16)
      │     ├─ Title / Section
      │     └─ Centerinput / Password (원형 tile·입력 상태 유지)
      └─ Footer > Keypad(security / AUTO), HomeIndicator(AUTO / 배경 노출)
```

- **수치와 적용 범위**:24px는 spacing/3xl, 좌우20px는 spacing/2xl, 단일·복수 모두 마지막 하단32px는 spacing/5xl을 연결한다. 단일 Container도 하단32·spacing/5xl을 연결한다. 기준에서는 Body 높이404, 첫 Container190, 둘째182이며 Body gap32는 유지된다. 화면862·Popup818 높이는 실제 콘텐츠에 따른 기존 Hug 결과이지 다른 화면에 강제할 고정값이 아니다. StatusBar 안전영역44와 Body 콘텐츠 여백24도 구분한다. 피드백/상단 아이콘40 및 최초 Infobox / FullWidth·StepIndicator/1depth Tab0 등 별도 시작 유형은 해당 최신 규칙을 따른다.
- **최소 수정·검수**: Body의24를 제거하고 첫 Container에 같은24를 옮긴다. Container 수·분할·순서, Header/Body/Footer 이름, 원문·폰트·입력/키패드 상태·원형 내부 패딩·Footer 배치를 보존한다. 본문의 실제 상단 경계·전체 높이가 이전과 같은지 확인한다. 다른 일반 Popup·PDF·BottomSheet에 이 입력 화면 규칙을 일괄 적용하지 않는다.

## 피드백·상단 아이콘 화면 첫 Container 상단40 (2026-11-04 독립 보존)

- **조건·우선순위**: 완료·실패·안내 등의 Feedback으로 시작하거나, 본문 상단에 아이콘을 먼저 배치하는 화면은 **첫 Container padding-top40px**, `spacing/6xl`(key `5bc593ee6f05df006566535e37f5fce0ed3a085b`)을 적용한다. 일반 첫 Container24px보다 우선한다. StepIndicator/1depth Tab이 실제 최초 UI인0px 예외는 유지한다. Header의 아이콘·본문 뒤쪽 아이콘·하위 Container의 Feedback만으로40을 적용하지 않는다.
- **적용 계층**: `## BODY` 자체는 계속 네 방향0이다. `## BODY > 첫 Container > Feedback` 또는 첫 Container의 구조용 래퍼 안에서 시작하는 아이콘에 적용하며 중복 BODY padding-top40이나 빈 프레임을 추가하지 않는다. 기본 좌우20·기존 분할·후속 콘텐츠 간격을 유지하고, 단일·복수 모두 마지막 Container 하단32를 적용한다. 단일 피드백 Container의 padding은 **40/20/32/20**이며 하단 spacing/5xl을 연결한다.
- **삭제 가능한 승인 근거**: 사고신고 파일의5047:1958은 성공 아이콘+‘인증이 완료되었습니다’,5047:1968은 실패 아이콘+‘발급에 실패했습니다’와 설명 블록을 가진 실제 Feedback(varient:large)이다. 각각 `## BODY > Container > Feedback`, HEADER/BODY/FOOTER 분할을 유지하고 상단40을 적용하고, 2026-11-05 최신 단일 Container 변경에 따라 하단32·spacing/5xl로 적용한다. 문구·아이콘·variant·본문 순서를 이 예시로 전역 복제하지 않는다. 두 화면이 삭제돼도 위 조건과 수치·토큰을 적용한다.
- **자동 검사 범위**: 첫 보이는 일반 흐름 경로의 실제 Feedback·IconContainer·status-* 인스턴스는40으로 식별한다. ImageContainer 등 의미가 이름만으로 불명확한 아이콘 사례는 실제 기획·원형을 확인한 뒤 `firstContainerRole:"top-icon"` 계약으로 명시한다. 모든 Image Area/사진을 아이콘으로 추정하지 않는다. 렌더와 실제 경계도 확인하고 변경 없는 항목을 반복 검사하지 않는다.

## 레이어 정리 시 기존 Container 분할 보존 (2026-11-04 제작 오류 교정)

- **최소 변경**: 레이어 정리는 기존 Container 개수·직계 부모·순서·역할 분할을 먼저 기록하고 유지한다. 그룹핑 의무 삭제는 Container 병합이나 다른 복합 그룹 재포장의 근거가 아니다. 사용자 요청 또는 명시된 규칙 위반이 있을 때만 필요한 최소 범위를 바꾼다. 검사기의 판정 제약을 피하려고 화면 구조를 바꾸지 않는다. 승인 화면과 기본 판정이 다르면 실제 경계·내부 패딩을 확인하고 근거 있는 경로별 계약으로 검사한다.
- **이번 오류와 복원**: 2067:2078·2125·2172·2192·2239의 Container1·2를 합치고 Infobox / Contents·Contents·인포박스 래퍼를 추가한 것은 제작 판단 오류다. 기준2067:2030처럼 아래 계층을 보존한다. 이 사례를 이유로 다른 모든 화면에 두 Container를 강제하지 않는다. 각 화면의 기존 분할이 기준이다.

```text
## BODY (padding0 / gap24)
├─ Container 1 (전폭390 / CENTER / padding0 / gap16)
│  ├─ Tab (1depth / Fill390 / 원형 내부 유지)
│  └─ Infobox / Card (Fixed350 / 원형 내부20 유지)
└─ Container 2 (CENTER / 상0·하32 / gap24)
   ├─ Tab (2depth / 있는 화면만 / Fill390 / native 내부 좌우20 유지)
   └─ Data Block 또는 Data Block Group 또는 Card Group 또는 Feedback
```

- **승인 폭·인셋**: 기준390에서 Tab2depth는 자체 PaddingContainer 좌우20으로 내용을 인셋한다. Container2에 추가20을 중복하거나 native 내부 패딩을0으로 덮어쓰지 않는다. 단일 Data Block·Data Block Group은350px 중앙, Card Group은390px·자체 좌우20, 빈 결과 Feedback 래퍼는390px·자체 좌우20을 보존한다. 이 승인된 혼합/자체 인셋 배치의 Container2 좌우0은 경로별 근거로 명세하며 일반 Container 기본20을 전역 변경하지 않는다. Data Block 내부20과 바깥 여백을 구분한다.
- **필수 확인 순서**: 수정 전 Container 이름·개수·직계 자식·순서를 저장 → 허용된 범위만 수정 → 같은 분할·직계 자식·문구·컴포넌트/variant 대조 → 영향 부모명·간격·실제 경계 확인. 이번 복원에서는 BODY 직계 Container1·2, Container1 직계 Tab·Infobox / Card와 사례별 Container2 자식 목록을 계약 검사한다. 병합·불필요 래퍼가 발견되면 복구 후 재검사한다. 링크 삭제 후에도 이 독립 명세를 적용한다.

## 추가 본인 인증 바텀시트의 항목 사이 Divider (2026-11-27 최종 기준)

**적용 범위**: ‘추가 본인 인증(택1)’처럼 ARS 본인인증·해외출국 확인 등의 인증 방법을 고르는 **아이콘·제목·설명·우측 이동 화살표가 있는 List형 바텀시트**입니다. 아래 구조는 이 유형의 이전 Divider 없는 배치 및 gap0 List Group보다 우선합니다. 일반 체크 없는 선택 List, 계좌 선택, 라디오 선택형 Card, 모든 도움말/이동 목록에 일괄 적용하는 규칙은 아닙니다. 실제 항목 개수·문구·순서·아이콘·활성 상태는 기획을 따릅니다.

### 실제 계층과 배치

```text
화면 (390×844 Fixed / Vertical / 하단 정렬 / gap0 / padding0)
├─ Dimmed (Absolute / 전체 화면)
├─ BottomSheet (실제 인스턴스 / AUTO / 세로 Hug)
│  ├─ Item / BottomSheet (기획 제목·닫기 버튼)
│  └─ Slot (Vertical / Fill·Hug / AUTO / gap0 / padding0·0·20·0)
│     └─ Container (Vertical / Fill·Hug / AUTO / gap8 / padding0·20·0·20)
│        ├─ List (실제 인스턴스 / 세로 Hug / padding12·0·12·0)
│        ├─ Divider / Horizontal (실제 MO 인스턴스 / tertiary·1px·inset)
│        ├─ List
│        ├─ Divider / Horizontal(다음 항목이 있을 때만)
│        └─ List(마지막 항목 아래 Divider 없음)
├─ StatusBar (실제 iOS/light / Absolute)
└─ HomeIndicator (실제 iOS / AUTO / elevated 배경 Fill 노출)
```

- `Item / BottomSheet`와 `Slot`은 BottomSheet의 **직계 형제**입니다. Slot을 헤더 인스턴스 안에 넣지 않습니다. 헤더는 원형 상하좌우20px padding·제목·닫기 버튼을 보존합니다. BottomSheet는 hasScrollDim true·hasStickyButton false, elevated 배경·상단 radius24를 유지합니다. 계산 높이282px·y528px는 고정하지 않습니다.
- Slot은 상단·좌우0, **하단20px**, gap0입니다. 단일 `Container`는 상하0·**좌우20px**, gap **8px**입니다. 단일 Container에 순번·불필요한 List Group/Divider 래퍼를 추가하지 않습니다. List와 Divider를 **같은 부모의 직계 형제**로 교대로 배치하며, 이 승인된 조합은 일반 반복 List Group 강제의 예외입니다. 다른 일반 목록까지 그룹을 해체하지 않습니다.
- **항목 경계는 `List → 8px → Divider(1px) → 8px → List`**입니다. 항목 N개이면 Divider는 N−1개이며 첫 항목 위·마지막 항목 아래에는 넣지 않습니다. 선을 항목 안에 넣거나 카드 테두리·임의 Rectangle·외부 빈 프레임으로 대신하지 않습니다.
- Divider는 실제 MO **`Divider / Horizontal`**, **thickness:1px / variant:tertiary / length:inset**, 가로 Fill·세로 Hug·AUTO·padding0·gap0입니다. 참조390px 화면에서 Container의 가용 폭350px를 그대로 채우며 선의 실제 폭도350px입니다. `inset`이라는 옵션명만 보고 Divider에 좌우20px를 다시 더하지 않습니다. 선은 **border/neutral/tertiary-muted** 변수로 연결·노출합니다. 확인한 원형 key는 `0b8158939dbf84047087d8336da266b779be2ae6`, 선 색상 key는 `54deeee507553e66e8c4673c11290d5eda8c5600`이며 최신 MO 자산의 연결을 유지합니다. PC Divider로 대체하지 않습니다.

### 항목 내부 여백과 재현 조건

- List 자체 padding은 **상12·우0·하12·좌0px**, 세로 Hug입니다. 가로는 Container의 가용 폭에 맞춥니다(390px 기준350px). 문구 줄 수에 따른 계산 높이90px를 Fixed로 저장하지 않습니다. 외부 gap8px와 List 내부12px를 하나의 값으로 합치거나 중복하지 않습니다.
- 따라서 승인된 구조에서 **앞 List의 Body 하단→선 상단은12+8=20px**, **선 하단→다음 Body 상단도8+12=20px**입니다. 선 자체1px는 이 간격과 별도입니다. 예시 두 항목 높이가 각각90px이면 부모는90+8+1+8+90=197px지만 이 높이를 고정하지 않습니다. 실제 문구/아이콘이 더 크면 Hug로 늘어납니다.
- 항목 Body는 원형 Horizontal·gap8px입니다. Prefix는 실제 `Item / Prefix(bgIcon)`의48×48px 아이콘 영역(우측4px 포함 래퍼 폭52px), Middle은 제목/설명의 Vertical gap4px, Suffix는 실제 `Item / Suffix(pageIndicator)`의24px 화살표를 보존합니다. hasPrefix·hasSuffix true, hasHeader·slot-subDepth false이며, List의 fullTouchArea true는 이 원형 옵션을 보존합니다. 이는 Accordion fullTouchArea를 일괄 변경하는 지시가 아닙니다. 체크 표시·두 번째 기본 선택은 적용하지 않습니다.
- 제목16px Bold·설명14px Light 등 원본 Text Style·색상·서체 변수·줄바꿈을 보존합니다. 확인한 List key는 `4e49c191a8a8b7aa357c533168784411107b1e9d`, Prefix(bgIcon) key는 `79287fcb98e330378785cba4e19e9e83a7475478`, Suffix(pageIndicator) key는 `e53ffc35cc7fc4c362102ceb06618845712183ce`입니다. 참조의 예시 아이콘·문구를 모든 인증 방법에 복사하지 않습니다.
- **필수 검사**: Slot/Container 실제 부모, List·Divider 교대 순서와 개수, Divider1px·tertiary·inset·Fill, 선 색상 변수/노출, 외부 gap8 토큰, List 상하12·좌우0, Container 좌우20·Slot 하단20 및 토큰, 실제 경계8px와 Body 기준20px, 자연 Hug 높이를 확인합니다. native 내부를 재조립하지 않고 문구·아이콘·화살표·잘림은 최종 화면에서 확인합니다. 검사 계약은 `sheetListPattern: "additional-auth"`이며 이 명세는 참조 화면/링크 없이 적용합니다.

## 공통 오류·대표전화·자세히보기 Dialog 최종 틀 (2026-11-27 갱신)

**적용 범위**: 공통 오류 안내·대표전화·응답코드 자세히보기를 함께 표시하는 Dialog의 기본 구조입니다. **불릿 목록이 있으면 E-1의 최신 Item / Slot title + TextList Group·Slot20·tertiary 구조를 우선합니다.** 아래 일반 Text 제목/본문·Slot16은 불릿이 없는 경우에 적용합니다. 이전 Item Group·Item / Slot 제목/설명 조합, 분리된 번호용 Pretendard SemiBold16, Dialog Area 및 상단34px 보정은 이 패턴에서 폐기합니다. 일반 단순 Dialog에 전화번호나 응답코드를 임의 추가하지 않습니다. 참조 화면 없이 아래 텍스트만으로 재현하며 실제 문구·번호·응답코드·문장부호는 각 기획을 따릅니다.

### 실제 계층

```text
화면ID_기획 화면명 (390×844 Fixed / Vertical / 양 축 CENTER / gap0 / padding0·20·0·20)
├─ Dimmed (Absolute / 전체 화면)
├─ HomeIndicator (실제 iOS / Absolute / 하단 / 배경 Fill만 숨김)
├─ StatusBar (실제 iOS/light / Absolute / 상단)
└─ Dialog (실제 인스턴스 / alertAccordion / Fixed320·Hug / AUTO)
   ├─ Slot (Vertical / Fill·Hug / gap16 / padding0)
   │  ├─ Title / Text (Vertical / Fill·Hug / gap8 / padding0)
   │  │  ├─ Title (실제 Text / KBFG Text Bold16 / 행간22 / primary)
   │  │  └─ Text (실제 Text / KBFG Text Light14 / 행간20 / tertiary)
   │  └─ Title / Element (Slot 직계 실제 인스턴스 / Fill·Hug / AUTO)
   │     └─ Text: 대표전화 + 줄바꿈 + 기획의 번호 목록
   ├─ Accordion (solid / standard / small / expanded:true)
   │  ├─ Title Area > 자세히보기 + 원형 펼침 아이콘
   │  └─ Expand Area > Slot-contents > 응답코드 Text
   └─ ButtonGroup (count:1 / orientation:vertical / ratio:full)
      └─ BoxButton (primary / medium) > Label > 기획 버튼명
```

### 화면·Dialog 외곽

- 루트는 흰색 `background/neutral/white`, Vertical, 가로·세로 Fixed, 양 축 CENTER, gap0, 상하 padding0·좌우20px입니다. Dialog는 루트 직계 AUTO 자식으로 중앙에 배치합니다. **Dialog Area 래퍼·34px 보정·Absolute 고정 y를 추가하지 않습니다.** Dimmed·HomeIndicator·StatusBar는 Absolute입니다. 이 규칙은 바텀시트의 HomeIndicator AUTO 규칙과 구분합니다.
- Dimmed는 전체 영역 Stretch, `background/overlay/dimmed`, 검정 Paint opacity0.2·레이어 opacity1입니다. 이전 화면·Popup·이미지를 밑에 재현하지 않습니다. HomeIndicator는 iOS 원형 하단34px이고 `background/neutral/elevated` Fill의 연결은 보존하면서 Paint 눈만 끕니다. 인디케이터 막대는 노출합니다. StatusBar는 원형 iOS/light를 보존하며 시스템 폰트 누락 때문에 AOS로 대체하지 않습니다.
- 실제 Dialog는 가로 Fixed320px·세로 Hug, Vertical·AUTO, padding **상24·우20·하20·좌20px**, 직계 형제 gap **20px**, 좌측 정렬입니다. 가용 콘텐츠 폭은280px입니다. 배경은 `background/neutral/elevated`, 모서리는 `radius/3xl` 24px, 원형 그림자는 offset(0,4)·blur16·spread0·`opacity/gray/950/gray950-a10`입니다. 예시 실측 높이346px를 고정하지 않습니다.

### Slot·제목·대표전화

- **대표전화 직계 배치 (2026-12-21 사용자 정정)**: Slot의 직계 자식은 상단 메시지 그룹과 실제 `Title / Element`입니다. 대표전화용 `Title / Text`·Item Group 등 추가 래퍼를 만들지 않습니다. 불릿 없는 상단은 `Title / Text` gap8·Slot16, 불릿 있는 상단은 E-1의 `Item / TextList Group` gap8·Slot20입니다. 대표전화 앞 간격은 Slot이 소유하며 제거한 래퍼의 gap4를 다른 곳에 추가하지 않습니다.
- 상단은 편집 가능한 실제 Text `Title`과 실제 Text `Text`를 순서대로 묶습니다. Title은 **KBFG Text Bold16·행간22·primary**, 본문은 **KBFG Text Light14·행간20·tertiary**, 좌측 정렬·가로 Fill·내용 높이 Hug입니다. 의미가 다른 제목/설명 한 쌍이므로 이 패턴의 상단을 일반 반복 Text Group으로 변경하지 않습니다. 이 예외를 일반 복수 Text에 확대하지 않습니다.
- 대표전화는 **native Slot 바로 아래 실제 `Title / Element` 하나**로 배치합니다. 가로 Fill·세로 Hug·AUTO를 유지하고 추가 `Title / Text`로 감싸지 않습니다. tooltip·optional·hasSuffix는 false입니다. 내부의 실제 Text 하나에 **‘대표전화’ + 줄바꿈 + 번호 목록**을 넣고, 전체에 **KBFG Text Medium14·행간20·primary**를 적용합니다. 번호용 별도 Text/래퍼, Pretendard SemiBold16 override, 부분별 숫자 스타일·밑줄·하이퍼링크를 추가하지 않습니다. 제거된 대표전화 래퍼의 gap4는 폐기하며 제목과 번호를 분리하지 않습니다.
- 서체 판정은 실제 Text 단위입니다. 위 조합은 문자가 포함된 단일 Text이므로 전체 KBFG입니다. **다른 구조에서 번호만 독립 Text이면 하이픈·쉼표·공백을 포함해 여전히 Pretendard**입니다. 일반 숫자 규칙을 폐기하는 예외가 아닙니다. 번호·줄 수·내부 Text의 계산 폭/높이를 고정하지 않고 원형의 자연 줄바꿈·Hug를 보존합니다.

### 자세히보기·버튼

- Accordion은 Dialog 직계에서 Slot 다음·ButtonGroup 앞에 둡니다. **type:solid / variant:standard / size:small / expanded:true**, hasContentDetail·hasDivider true, hasSubtitle·hasPrefix·hasContentEnd·hasNum·hasTooltip false입니다. fullTouchArea를 일괄 true로 설정하는 규칙은 없습니다. 배경은 `surface/neutral/tertiary-muted`, radius/sm 10px, Fill/Hug입니다. hasDivider true를 근거로 외부 수동 선을 추가하지 않습니다.
- Title Area는 padding16px·gap8px, contentStart gap4px입니다. ‘자세히보기’는 **KBFG Text Bold14·행간20·secondary**입니다. 원형 펼침 IconButton/아이콘 연결과 실제20×20 표시 영역, `icon/neutral/tertiary`를 보존합니다. 표시 크기를 임의의 공개 variant로 추정하거나 아이콘을 직접 그리지 않습니다.
- Expand Area는 padding **상8·우0·하16·좌0px**, Slot-contents는 padding **상0·우16·하0·좌16px**, gap8px·Fill/Hug입니다. 응답코드 Text는 **KBFG Text Light14·행간20·tertiary**, Fill/Hug입니다. 레이어명에 남은 오래된 코드가 아니라 **실제 characters와 기획 코드**를 대조합니다. 예시 번호·코드를 전역 기본값으로 복사하지 않습니다.
- ButtonGroup은 count1·vertical·full, 실제 BoxButton은 **primary·medium**, disabled·pressed·loading·hasPrefix·hasSuffix false입니다. 원형40px 높이·radius/sm 10px·Label/문구의 가로 Hug·WIDTH_AND_HEIGHT를 보존합니다. 이 variant의 배경은 **surface/neutral/secondary**, 글자는 **KBFG Text Bold14·행간20·inverse/white**입니다. primary라는 옵션명만 보고 노란 배경으로 덮어쓰지 않습니다. 실제 버튼명·행동은 기획을 따릅니다.

### 재현에 필요한 자산·검수

- 확인한 원형 key: Dialog `68b7371d2d3bf9d3fdcf2f52bfdcb1963ff5e8ad`, Title / Element `4fa94105877b4e3dad3e36f52b5be749deb2ce68`, Accordion `b75540953d639bbf5cdc9004c703491241f405a9`, ButtonGroup `85c65e15331a78e6822055885794dd4fcc7bc1fe`, BoxButton `0dc246bbb828b7b9f7eb6fddd20ed0ddfd5c8f16`입니다. 이는 역할 식별 근거이며 실제 생성 시 최신 MO 원형을 확인하고 연결을 유지합니다.
- Text Style key: 제목 Bold16 `c0b7c927f31310c8297f679419d5a38377fc74db`, 본문/응답코드 Light14 `b9f5d92dffa67d9779e50c32f2c9f732a727fe8a`, 대표전화 혼합 Text Medium14 `87439f01ad7a7fbf6b1556036328a19d5f0ef75c`, 자세히보기 Bold14 `b0999af182e5ce7eb9ea259cac7dfb02a47f9920`입니다. 실제 Text Style과 typography 변수 연결을 보존하고 적용 뒤 fontName·굵기를 따로 덮어쓰지 않습니다.
- 래퍼 gap4/8/16/20px와 외곽 padding24/20px에는 대응하는 최신 spacing 토큰을 연결합니다. 원형 내부 설정·Fill·radius·effect 토큰은 원형에서 유지합니다.
- 필수 확인: 직접 중앙 배치·Absolute 안전영역, 실제320px Dialog, 상단 메시지 그룹과 Slot 직계 Title / Element의 실제 계층·간격, 혼합 단일 전화 Text의 KBFG Medium14·primary, 원형 컴포넌트/옵션, 펼친 Accordion·실제 응답코드, CTA Hug와 실제 렌더입니다. 공통 검사 계약은 `dialogPattern: "phone-details"`이며 기계 검사 범위는 검사 사용 문서를 따릅니다. 참조 화면 삭제 후에도 이 텍스트 명세가 기준입니다.

## 하단 고정 약관과 CTA의 복합 그룹 (2026-11-03 사용자 확정)

- **참조 범위**: [승인 화면 4023:518](https://www.figma.com/design/9JLh1f258U8Ig06Y9DzKCk/?node-id=4023-518)의 **`Footer > ConsentFinal / StickyButton` 그룹만** 기준으로 사용합니다. 앞으로 약관 확인 영역이 화면 하단 CTA에 붙는 경우 아래 실제 계층을 적용합니다. 참조의 HEADER·BODY·Footer 외곽·HomeIndicator·Tooltip·화면 문구를 이번 규칙의 근거로 확대하지 않습니다.

```text
Footer
└─ ConsentFinal / StickyButton (Vertical / Fill·Hug / AUTO / gap24 / padding0)
   ├─ ConsentFinal (Auto Layout 래퍼 / Vertical / Fill·Hug / AUTO / gap0 / padding0·20·0·20)
   │  └─ ConsentFinal (최신 라이브러리의 실제 컴포넌트 인스턴스 / 세로 Hug / AUTO)
   └─ StickyButton (최신 라이브러리의 실제 컴포넌트 인스턴스 / Fill·Hug / AUTO)
```

- **계층과 폭**: Footer에 약관 래퍼와 CTA를 독립 형제로 평탄하게 놓지 않고 두 영역을 하나의 `ConsentFinal / StickyButton` Auto Layout으로 실제 묶습니다. 약관 래퍼와 실제 약관 인스턴스의 이름은 모두 `ConsentFinal`입니다. `ConsentGroup Area`·`ConsentGroup`·수동 체크 프레임으로 대신하거나, `StickyButton`을 약관 인스턴스 안에 넣지 않습니다. 그룹은 padding0·gap24이며, 래퍼는 상하0·좌우20px·gap0입니다. 참조390px 기준 약관 가용 폭은350px이고 실제 인스턴스는 가로 Fixed350·세로 Hug입니다. 다른 화면 폭에서는 좌우20px을 뺀 가용 폭에 맞추고 원형 sizing·긴 문구에 따른 높이를 보존합니다. 56/64/144px 등 참조의 계산 높이를 고정하지 않습니다.
- **토큰**: 24px 간격과 20px 패딩에는 현재 지정 MO 라이브러리의 대응 spacing 변수를 연결합니다. 현재 key는 각각 `fb23d20e74566ea2a3280e9e3ca48e40122b6d95`와 `5491ce4ce8c48cc4a679f8cedc426cb96bb9a141`입니다. 참조에서 관찰한 구형 `spacing-3xl`·`spacing-2xl`의 파일별 alias ID를 새 파일에 복사하지 않습니다.
- **컴포넌트와 상태**: 참조의 ConsentFinal은 outline, StickyButton은 elevated·hasCTA true·hasSubButton false·hasScrollDim false입니다. 이는 해당 하단 약관 패턴의 기본 조합이며 최신 원형의 공개 옵션·스타일·토큰을 직접 확인해 사용합니다. 실제 약관 문구·상세 이동 Suffix·선택 여부·CTA 문구·활성/비활성은 각 기획을 우선하고, 참조의 ‘다음’·미선택·disabled 상태를 전역 고정하지 않습니다. Label 문구는 원형 Hug를 보존하며, 이 규칙 때문에 새로운 Tooltip·HomeIndicator·동의 항목을 추가하지 않습니다.
- **필수 검사**: Footer의 직계 복합 그룹 유무, 두 자식의 순서·역할, 실제 ConsentFinal 및 StickyButton 인스턴스, 래퍼의 좌우20px·gap0, 그룹 gap24·padding0, AUTO·Fill/Hug·토큰 연결과 기획 상태를 대조합니다. 공통 검사기는 올바른 이름의 그룹이 있을 때만 검사하지 않고, 하단 약관을 평탄하게 배치했거나 다른 그룹명으로 우회한 경우도 차단합니다. 이 MD 업데이트는 기존 Figma 화면 수정 요청이 아닙니다.

## 공통 제작·검수 스크립트 실행 의무 (2026-11-02)

- 문서 지시를 실제로 검사하기 위해 `src/screen-guard.mjs`와 `knowledge/screen-rules.json`을 추가했습니다. 일반 `build`는 기본으로 포함하고, 전용 MCP 제작 코드도 `guard-build`로 감싸 **제작 → 결과 수집 → 공통 검사**를 같은 호출에서 실행합니다. [실행법과 현재 지원 범위](../screen-guard.md)를 따릅니다.
- BG·CTA Hug·Text 단위 서체·실제 반복/혼합 그룹·부모명·주요 간격·오버레이 규칙을 검사합니다. 기획별 원문·최신 원형 key·공개 옵션·추가 배치는 실제 경로의 contract로 연결합니다. 실패하면 해당 노드와 영향 부모를 수정하고 재검사하며, 통과 후 변경 없는 항목은 반복하지 않습니다.
- 자동 구조 통과는 시각 검수 완료가 아닙니다. 아이콘 의미·줄바꿈·겹침·위계·미지원 MD 항목과 variant 전환 동작은 기존 필수 검수를 유지합니다. 모든 MD 규칙이 이미 자동화됐다고 보고하지 않습니다. 새 규칙은 MD와 지원 가능한 코드·회귀 테스트를 함께 갱신합니다. 추가 보고서 파일은 요청한 경우에만 작성합니다.

## 약관 PDF 뷰어의 BG 토큰·Fill 노출 필수 검수 (2026-11-02 사용자 교정)

- **승인 근거**: [사용자가 BG를 보완한 Popup 4036:2220](https://www.figma.com/design/9JLh1f258U8Ig06Y9DzKCk/?node-id=4036-2220). 기존 제작에서 빠진 `Popup > Slot > Body > Title Area`의 배경 Fill을 누락 사례로 기록합니다. 컴포넌트·텍스트·구조가 맞거나 부모의 흰색 바탕으로 보인다는 이유만으로 배경 검수를 통과시키지 않습니다.
- **영역별 BG**: `Body > Title Area`(검색·다운로드·메뉴 툴바)와 형제 `Body > body`(PDF 뷰포트)는 각각 실제 Fill에 **`background/neutral/light-gray`**(key `a888f227e02f51f118bd937ae9d9ad73617f1765`)를 연결합니다. 승인 시점 해석값은 `#FAFAFA`이며 색상값을 하드코딩하는 대신 최신 라이브러리 변수를 사용합니다. **두 영역을 각각 검사**하며 `body`만 채우고 Title Area를 투명하게 남기지 않습니다.
- 아트보드와 `body > PDF Document`의 바탕은 **`background/neutral/white`**(key `f90471c40d02473a064c0edcaa006d4f8d251b9d`)를 유지합니다. 회색 툴바·뷰포트와 흰색 문서의 역할을 구분하며 Popup·Slot·Body 전체를 회색으로 덮거나 투명한 구조용 래퍼까지 일괄 Fill 처리하지 않습니다. 최신 컴포넌트의 연결·공개 옵션과 기존 문서 테두리·위계·간격은 보존합니다.
- **가시성·검수 조건**: 위 BG는 해당 레이어가 `visible: true`, 레이어 opacity `1`, 실제 SOLID Paint가 **`visible: true`, opacity `1`**인 상태여야 합니다. Fill 배열 존재, 변수명·key 연결, 해석 색상과 화면 렌더를 함께 확인합니다. 빈 Fill·숨긴 Paint·연결 누락을 발견하면 해당 영역을 수정한 뒤 재검사하고 완료합니다. 흰색과 연한 회색의 차이가 작다는 이유로 생략하지 않습니다.
- 이 규칙은 고정 PDF 뷰어와 긴 약관 전체 노출 유형 모두에 적용하며, 각 유형의 Fill/Hug·Pagination·Footer 배치 예외는 그대로 유지합니다. 사용자 보완 화면의 다른 구형 제목·구조를 새 제작 기준으로 복제하지 않습니다. 이번 요청은 공유 MD 갱신이며 사용자 수정본을 다시 편집하거나 다른 화면까지 수정했다는 뜻은 아닙니다.

## 긴 약관 상세의 제목 위계·그룹·전체 노출 (2026-11-02 사용자 승인)

- **적용 범위와 우선순위**: [간편로그인/전자서명 정보제공동의 승인 수정본 4005:4902](https://www.figma.com/design/9JLh1f258U8Ig06Y9DzKCk/?node-id=4005-4902)을 같은 유형의 긴 약관 상세 제작 기준으로 사용합니다. 기획 `dUJ53drCu5eV3E5FSIQvxs / 4276:47593`의 두 프레임은 한 약관의 연속 내용입니다. 제작본 `4036:2209`의 낮은 제목 위계·평탄한 그룹·24px 문서 간격·844px 고정 뷰포트·Pagination 노출을 이 유형의 기준으로 재사용하지 않습니다. 승인본은 구조·역할·간격의 근거이며 컴포넌트는 계속 지정 최신 MO 라이브러리에서 직접 확인·import합니다.
- **주 제목과 소제목**: 문서의 주 제목 “KB국민인증서 / 전자서명인증서비스”는 실제 **`Title / Page`**, 승인 시점 **KBFG Text / 24px / Medium**입니다. “KB국민은행 귀중”과 “제공 항목”은 실제 **`Title / Section`**, 승인 시점 **KBFG Text / 16px / Bold**입니다. 주 제목을 Section으로 낮추거나 “KB국민은행 귀중”을 일반 Text·Title / Element로 대신하지 않습니다. 기획의 글자 크기·볼드 외형을 복제하는 대신 역할에 맞는 원형 Text Style·fontFamily/fontSize/fontWeight/lineHeight/letterSpacing 변수와 공개 옵션을 보존합니다. 이 값들을 다른 제목 유형에 전역 강제하지 않습니다.
- **실제 문서 계층**: `Popup > Slot > Body > body > PDF Document` 안에서 아래처럼 묶습니다. 이름만 바꾸지 않고 실제 부모·자식 관계를 구성하며, 설명과 첫 표를 PDF Document의 독립 형제로 평탄하게 나열하지 않습니다.

```text
PDF Document (Vertical / Fill·Hug / gap 32px)
├─ Title / Page
├─ Title / Table Group (gap 16px)
│  ├─ Title / Text (gap 16px)
│  │  ├─ Title / Section — KB국민은행 귀중
│  │  └─ Text > 본문 Text
│  └─ Table Group > Slot-Body > Grid — 제공받는 자·이용 목적·보유 기간·거부 권리
├─ Title / Contents (gap 16px)
│  ├─ Title / Section — 제공 항목
│  └─ Table Group (표와 하단 TextList 사이 12px)
│     ├─ Slot-Body > Grid
│     └─ TextList / Unordered — 연계정보(CI) 설명
└─ Text > 동의 여부 질문
```

- **간격의 적용 계층**: PDF Document의 큰 형제 블록 사이는 **32px(`spacing/5xl`, key `840e7bd3a0d91d1161f8dcbd3c3299310e014cac`)**입니다. Title / Table Group 내부의 설명 그룹→표, Title / Text 내부의 Section→본문, Title / Contents 내부의 Section→표 그룹은 각각 **16px(`spacing/xl`, key `dd4b6787bca3ceba45b9b41a16963083cacea533`)**입니다. 제공 항목 표→하단 TextList의 **12px(`spacing/lg`)**는 별도 하위 계층입니다. 문서 전체에 24px를 넣거나 제목 내부 원형 gap8px를 제목과 외부 본문 간격으로 상속하지 않습니다. 패딩·빈 프레임으로 간격을 중복하지 않습니다.
- **긴 문서 전체 노출 예외**: 이 유형의 제작 아트보드·Popup·Slot·Body·body·PDF Document는 가로 Fill 또는 기준 폭390px를 유지하고 **세로 Hug로 실제 내용 전체가 보이도록 확장**합니다. 승인 수정본의 아트보드 높이 **1222px는 내용에 따른 실측 결과이며 고정 규격이 아닙니다.** 종전 §2.G의 844px 아트보드·Body/body Fill·708px 내부 뷰포트를 이 유형에 강제하여 아래 표·CI 설명·동의 질문을 제작 화면에서 가리지 않습니다. `body`의 세로 스크롤 설정만 추가하고 부모를 고정 높이로 남기는 것은 전체 노출의 대체가 아닙니다.
- **Pagination과 Footer**: 이 유형은 실제 `Pagination / Carousel` 인스턴스를 **`visible: false`로 숨깁니다.** 기획서가 편의상 두 연속 프레임으로 나뉘었다는 이유만으로 페이지 수를 추정해 Pagination을 노출하지 않습니다. Popup Slot 내부 **`Header / Body / Footer`** 명칭은 유지하고 Footer는 기존 **Absolute / 하단 MAX constraints**를 보존하여 확장된 Slot 하단을 따릅니다. 기준800px Slot의 y674나 승인 수정본의 y1052를 새 콘텐츠에도 고정 복사하지 않습니다. StickyButton white·hasCTA true·hasSubButton false·hasScrollDim true, CTA 원형 Label Hug와 실제 문구, iOS HomeIndicator의 elevated 배경 Fill 노출을 유지합니다.
- **최하단 콘텐츠와 Footer 연결 (2026-11-03 사용자 교정)**: [사용자 수정 4075:3947](https://www.figma.com/design/9JLh1f258U8Ig06Y9DzKCk/?node-id=4075-3947)처럼 **PDF Document의 마지막 콘텐츠 하단과 Footer 상단의 실제 간격은 0px**로 맞춥니다. 세로 Hug·Footer Absolute/하단 MAX 구조를 유지하고 `PDF Document.paddingBottom`으로 Footer가 덮는 영역을 보정합니다. 이 구조에서는 **`PDF Document.paddingBottom = Footer.height − body.paddingBottom`**이며, 확인한 값은 **126 − 12 = 114px**입니다. 기존 제작값146px는 32px의 불필요한 외부 공백을 만들었으므로 재사용하지 않습니다. 문서 내부 블록 사이 gap32px를 마지막 콘텐츠→Footer 사이에 추가하지 않습니다. 114px는 이 Footer 높이와 뷰포트 패딩의 계산 결과이며 공통 spacing 토큰이나 모든 PDF의 고정값이 아닙니다. Footer 높이·안전영역·뷰포트 패딩이 바뀌면 다시 계산하고, 실제 두 경계가 붙되 마지막 문구가 가려지지 않는지 확인합니다. 참조 삭제 후에도 이 독립 명세를 적용합니다.
- **기존 고정 PDF 뷰어와 구분**: 일반적인 고정 PDF 뷰어는 계속 §2.G의 StatusBar Auto·Popup·Body Fill·Pagination 원형을 적용합니다. 이번 변경은 승인본처럼 긴 약관의 실제 본문·표를 전체 노출하는 제작 유형의 예외이며, 모든 Popup·PDF·Carousel을 Hug 또는 비노출로 바꾸라는 규칙이 아닙니다. 두 유형 모두 최신 라이브러리 컴포넌트·표 원형과 텍스트/숫자 서체 규칙을 유지하며 약관을 전체 이미지로 평탄화하지 않습니다.
- **하단 테두리 보정**: `PDF Document.strokesIncludedInLayout:true`이고 하단 테두리가 노출돼 있으면, 위 계산에서 실제 내부 하단 stroke 두께도 뺍니다. 확인 화면4040:2042·4040:2474의 INSIDE1px 테두리는 **126−12−1=113px**입니다. 테두리를 지워114px에 맞추거나 이미 경계 간격0px인113px를 변경하지 않습니다. CENTER는 내부 절반, OUTSIDE 또는 레이아웃 미포함 stroke는 내부0px로 계산하고, 최종 실제 간격0px를 우선 확인합니다.
- **완료 조건**: 기획 원문·연속 내용·역할 → 실제 Page/Section 원형 및 스타일/변수 → Title / Table Group·Title / Text의 실제 부모 관계 → 계층별32/16/12px·토큰 → 전체 높이 Hug와 마지막 CI 설명·동의 질문의 노출 → Pagination 비노출·Footer 하단 정렬·CTA Hug를 함께 대조합니다. 컴포넌트 존재 여부나 문구 일치만으로 검수 완료를 보고하지 않습니다. 기존 규칙을 제작에서 놓친 제목·그룹·간격 문제와 이번에 명시한 Hug·Pagination 예외를 구분합니다. 이 MD 반영 자체가 기존 Figma 화면 수정 완료를 뜻하지는 않습니다.

## Tab → Infobox / Card 간격 16px (2026-11-02 사용자 변경)

- **Tab 바로 다음 Infobox / Card와의 외부 간격은 16px(`spacing/xl`, key `dd4b6787bca3ceba45b9b41a16963083cacea533`)**이다. 종전 24px(`spacing/3xl`) 규칙을 이 조합에 한해 대체하며 Tab의 depth와 무관하게 적용한다.
- **그룹핑 의무 삭제**: Tab과 후속 콘텐츠를 같은 Auto Layout/Container로 묶는 의무는 없다. Tab→Infobox / Card의 실제 간격16px는 유지한다. 전폭 Tab(1depth)은 외부 좌우0px, 일반 본문 래퍼는 좌우20px를 적용한다. Container 첫·마지막 상하 패딩은 문서 상단 2026-11-03 규칙을 따른다. Tab과 후속 콘텐츠의 부모는 별도로 둘 수 있으며 실제 간격을 확인한다.
- **역방향 Infobox → Tab과 Tab → 일반 콘텐츠는 24px를 유지**한다. Infobox / Card 다음 일반 콘텐츠 24px, 후속 Container·탭·Data Block·Feedback의 별도 간격과 원형 내부 패딩은 이번 변경 대상이 아니다.
- 완료 시 부모 gap과 토큰 연결뿐 아니라 Tab 하단 경계에서 Infobox / Card 상단 경계까지 실제 16px인지 확인한다. KB국민인증서 이용내역의 최근 제작 8개 화면(작업 파일 `LHQQGe8DG3PWQL0mNUaBkr`, 섹션 `2007:5670`)에 같은 기준을 적용한다.

## 고객확인 등록 안내의 불릿·복합 구조·옵션 대조 (2026-10-30 사용자 교정)

- **승인 근거·적용 범위**: [고객확인 등록 승인 화면 3478:41680](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3478-41680)을 해당 유형의 기준으로 사용합니다. [오류 제작본 3521:2924](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3521-2924)의 일반 Text 변환·임의 Container 분할·제목 및 버튼 옵션·StickyButton 기본값을 재사용하지 않습니다. 아래 수치는 이 승인 패턴의 명시적 예외이며, 다른 화면의 일반 TextList 간격·Title 원형·서비스 바로가기 secondary/small 규칙을 전역 변경하지 않습니다. 해당 고객확인 등록 패턴에서는 이 최신 교정을 우선합니다.
- **기획의 표현도 요구사항**: 문구만 추출하여 맞추면 완료가 아닙니다. 기획의 불릿·번호·항목 경계·순서·강조·링크 여부와 각 문장의 역할을 함께 매핑합니다. “고객님의 안전한 금융거래를 위해 고객님의 정보를 1년 또는 3년마다 재확인하고 있어요.”와 “영업점 방문 전 간편하게 등록해주세요.”는 각각 최신 라이브러리의 실제 `TextList / Unordered(size: 16)` 인스턴스로 배치합니다. 일반 Text나 문자열 앞에 직접 입력한 불릿으로 대신하지 않습니다. 기존 인포박스 단일 항목의 불릿 생략 예외를 인포박스 밖 일반 본문에 적용하지 않습니다.
- **실제 복합 계층**: `## BODY > Container 1` 안에 `StepIndicator`와 `Title / Contents`를 함께 배치합니다. `Title / Contents`의 자식은 `Title / Page`와 `TextList Group / TextButton`이며, 후자의 자식은 실제 복수 TextList를 묶은 `TextList Group`과 `TextButton`입니다. 알려드립니다는 BODY의 형제 `Container 2`로 분리합니다. 불릿 두 개를 Text Group으로 만들거나, Step·제목/본문을 임의로 독립 Container들로 분할하지 않습니다. 자식 구성을 바꾼 뒤 영향을 받는 부모 명칭도 재판정합니다.
- **계층별 간격·폭**: BODY는 padding0/0/32/0, gap32px(`spacing/5xl`)입니다. Container 1은 전폭·padding0·gap24px(`spacing/3xl`)이며, StepIndicator → Title / Contents 사이24px를 적용합니다. Title / Contents는 좌우padding20px·gap24px이고 내부 콘텐츠 폭은350px입니다. 이 패턴의 TextList Group 내부 두 항목 사이는12px(`spacing/lg`), TextList Group → TextButton 사이는12px입니다. Container 1 → 알려드립니다 Container 2 사이는 최신 규칙에 따라24px입니다. 각 부모의 실제 itemSpacing·padding과 실질 경계를 대조합니다.
- **제목의 실제 스타일·줄바꿈**: 승인본의 종전 22px/31px 예외는 폐기한다. Title / Page는 Default 24px Medium·34px 및 최신 스타일·변수로 검사한다. “부모님의 고객확인(CDD/EDD)정보를” 뒤에서 개행해 “등록해주세요”가 둘째 줄에 오는지 확인한다.
- **바로가기 공개 옵션**: 이 패턴의 “고객확인제도(CDD/EDD) 바로가기”는 우측 정렬의 실제 `TextButton(variant: secondary, size: xsmall, underline: false, hasPrefix: false, hasSuffix: true)`와 우측 chevron을 사용합니다. 컬러는 secondary로 적용하며 종전 primary 지정은 폐기합니다(2026-10-30 사용자 재교정). 크기 xsmall·밑줄 비노출 등 이 패턴의 지정 옵션은 유지하며, 본문 독립 서비스 버튼의 일반 secondary/small 규칙보다 이 사용자 지정 예외가 우선합니다. 승인본 텍스트는12px Medium이며 버튼과 Label 문구는 Hug를 유지합니다. size 이름이나 화면상 색상만 추정하지 않고 실제 componentProperties와 텍스트 스타일을 확인합니다.
- **알려드립니다·푸터 옵션**: 알려드립니다는 외부 Divider 없이 Accordion(hasDivider:false, expanded:true), TextList14·항목gap8px 구조를 유지합니다. 승인본의 정보 Prefix는20px이며 임의24px로 확대하지 않습니다. 하단은 `StickyButton(variant: elevated, hasScrollDim: false)` + HomeIndicator로 구성합니다. white 원형의 기본 ScrollDim28px를 남겨 푸터 높이126px로 만들지 않습니다. 이 패턴의 StickyButton64px + HomeIndicator34px = FOOTER98px를 대조하고 HomeIndicator의 배경 Fill 노출·원형 높이·AUTO 및 CTA Label Hug를 보존합니다.
- **완료 판정 강화**: 제작 전 `기획 노드의 표현/역할 → 승인 근거 → 요구 속성 → 실제 결과 노드`를 대응시키고, 제작 후 ① 두 불릿 원문·개수·컴포넌트, ② 복합 부모/자식 구조·명칭, ③ 24/12/32px의 적용 계층·실측·토큰, ④ 제목 크기/굵기/스타일/변수·줄바꿈, ⑤ TextButton variant/size/밑줄/아이콘·Hug, ⑥ StickyButton variant/ScrollDim·푸터 높이·HomeIndicator Fill을 승인본과 직접 대조합니다. placeholder 없음·텍스트 일치·같은 key·전체 스크린샷 중 일부만 검사하고 “검수 완료”로 보고하지 않습니다. 불일치는 수정 후 해당 범위와 부모를 재검사합니다. 기본 제작 스크립트·캐시의 값은 이번 요구값과 다르면 교정하며, 3분 목표를 위해 이 대조를 생략하지 않습니다.
- 이번 변경은 공유 MD의 제작·검수 기준 갱신입니다. MD 갱신만으로 기존 Figma 화면을 수정했다고 보고하지 않습니다.

## 단순 서비스 진입 링크 목록의 Card 매핑 (2026-10-30 사용자 확정)

- **적용 조건·우선순위**: [기획 5749:143981](https://www.figma.com/design/cLQlbxcEeZPBxBFz9c1rJk/?node-id=5749-143981)처럼 서비스명과 이동 화살표를 세로로 나열하고 각 항목이 해당 서비스·조회 화면으로 진입하는 단순 링크 목록은 [승인 화면 598:30627](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=598-30627)의 **`Card / Surface` 패턴**을 적용합니다. 이 유형을 일반 버튼형 선택지로 해석해 GridButton으로 바꾸거나, List·BoxButton·수동 프레임으로 외형만 만들지 않습니다. 인라인 링크·일반 메뉴 List 전체에 확대하지 않으며, 선택 바텀시트·은행/증권사 선택·라디오 Card 등 별도 전용 패턴도 유지합니다.
- **컴포넌트·옵션**: 지정 최신 라이브러리의 실제 `Card / Surface`를 새 인스턴스로 가져옵니다. 승인 사례의 공개 속성은 **`type: outline`, `variant: select`, `select: false`, `disabled: false`**입니다. 개별 기획의 비활성·상태가 있으면 그 값을 우선하며, 이동 링크라는 이유로 radio/check 상태를 추가하지 않습니다. 현재 참조의 원형 key `87e4f7ed5b778f83141856fd287deba5faa31b66`은 탐색 근거이며 이후 최신 원형 확인을 대신하지 않습니다.
- **Slot 내부 구조**: `Card / Surface > Slot > Body`를 사용합니다. `Body`는 Horizontal / 가로 Fill·세로 Hug / gap12px(`spacing/lg`) / 좌측·세로 가운데 정렬이며, 직계 자식은 `Logo`·`Groups`·`Card / Header / Affix`입니다. `Logo > Card / Body / Logo(variant: bgIcon)`는 승인 사례의 48px 원형 영역을 유지하고, `Groups > Group > Card / Body / Group-A(variant: title, size: 16)`에 항목명을 넣습니다. Groups는 가로 Fill·세로 Hug로 남은 폭을 사용합니다. 우측 Affix는 **`variant: pageIndicator` / 24px 원형 / visible true / AUTO**로 Body 안에 배치하며, 숨겨진 Absolute Affix를 중복 노출하지 않습니다.
- **내용·심볼**: 문구·항목 수·순서·이동 목적은 해당 기획대로 유지합니다. 승인 예시는 ‘은행에 서류 제출’의 `style-bankbook-won`, ‘제출 내역 조회’의 `style-phone-check`입니다. 이 두 심볼과 문구를 다른 서비스에 그대로 복사하지 않고, 기획·승인 맥락에 맞는 최신 라이브러리 원본 심볼을 연결합니다. 임의 그림이나 기본 ICON 더미로 대신하지 않습니다. 하위 컴포넌트의 서체·색상·변수·내부 Hug와 공개 옵션을 보존합니다.
- **그룹·간격**: 복수 카드는 실제 Vertical Auto Layout **`Card Group`**, 내부 반복 항목명은 모두 **`Card / Surface`**로 유지합니다. **카드 사이 gap12px(`spacing/lg`), Title / Page → Card Group gap24px(`spacing/3xl`)**를 적용합니다. 카드 자체 padding20px(`spacing/2xl`)와 내부 Body gap12px를 외부 간격과 구분합니다. 단일 페이지 컨테이너는 `Container`, 복수는 기존 순번 규칙을 따릅니다. 콘텐츠 폭에 맞게 Card Group·Card를 가로 Fill·세로 Hug로 배치하고 승인 사례의 실측350×88px를 모든 항목의 고정 폭·높이로 강제하지 않습니다.
- **완료 검수**: 서비스 진입 링크 역할, 실제 Card / Surface와 위 공개 속성, Slot/Body의 Logo·Groups·pageIndicator 구조 및 AUTO, 원문·심볼·순서, 실제 Card Group과 부모 명칭, 12px/24px 계층별 간격·토큰, 서체/변수·Hug/Fill·편집 옵션의 원본 동작을 대조합니다. 승인 화면은 현재 Card 패턴이며 과거 GridButton 제작 기록을 근거로 되돌리지 않습니다. 이번 MD 업데이트만으로 기존 Figma 화면을 수정했다고 보고하지 않습니다.

## 본문 서비스 바로가기 TextButton의 우측 배치 (2026-10-29 사용자 교정)

- **‘KB스타클럽 서비스 바로가기’처럼 본문 안내·설명 아래 별도 `TextButton`에 배치하는 서비스 바로가기·보조 TextButton은 우측 정렬, `variant: secondary`, `size: small`을 적용합니다.** 기획서가 좌측 정렬로 표현되어 있어도 이 사용자 확정 배치 기준을 우선합니다. 승인 적용 화면은 [KB스타클럽 등급 3411:3607](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3411-3607)입니다.
- `TextButton`는 가로 Fill·세로 Hug·gap0으로 만들고 실제 오른쪽 끝에 버튼을 배치합니다. Vertical Auto Layout이면 `counterAxisAlignItems: MAX`, Horizontal이면 `primaryAxisAlignItems: MAX`로 가로 우측 정렬하며 교차 축은 가운데 정렬합니다. 버튼은 가로·세로 Hug, Label 안 버튼명은 WIDTH_AND_HEIGHT·가로 Hug를 유지하고 좌표·고정 폭·빈 프레임으로 우측 정렬을 대신하지 않습니다.
- 최신 라이브러리의 실제 TextButton 인스턴스와 공개 variant/size를 사용합니다. 문구·이동 목적과 기획에 있는 우측 화살표는 보존하고, Prefix·Suffix·밑줄·아이콘은 해당 기획과 원형 용도에 맞춥니다. 별도 사용자 지정 예외가 없는 이 유형의 이전 xsmall 지정은 small로 변경하며 버튼 크기 변경만을 이유로 기존 외부 간격을 바꾸지 않습니다. 단, 고객확인 등록 승인 화면 `3478:41680`은 최신 교정 절의 secondary/xsmall·밑줄 비노출 예외를 우선합니다. Infobox / Card 등 다른 컴포넌트에 내장된 전용 버튼 영역과 독립 CTA·AppBar·인라인 링크에는 이 본문 독립 버튼 규칙을 일괄 적용하지 않습니다.
- 완료 검수에서 실제 variant가 secondary·size가 small인지, TextButton 오른쪽 경계와 버튼 오른쪽 경계가 일치하는지, 부모 명칭·문구·화살표·Hug·자연 너비 및 원본 연결을 확인합니다.

## Infobox 후속 Tab은 2depth (2026-10-29 사용자 교정)

- **Infobox 다음에 Tab이 배치되는 화면은 `Tab`의 `variant: 2depth`를 사용합니다.** `Infobox / FullWidth` 다음에 항목 탐색 탭이 이어지는 금융거래종합보고서 화면도 이 기준에 해당합니다. 승인 적용 화면은 [KB스타클럽 등급 3411:3607](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3411-3607)입니다.
- 최신 라이브러리의 실제 2depth Tab 원형을 import하고, 내부 `Item / Tab`도 실제 2depth로 연결된 기본 구성을 사용합니다. 이전 1depth Slot 항목을 그대로 옮겨 외곽 variant만 바꾸는 방식은 피합니다. 항목 문구·개수·기획의 선택 상태·탐색 순서와 필요한 extendable 설정은 유지하며, 공개 옵션·원본 연결을 보존합니다.
- Infobox 다음 탭의 외부 간격과 Tab 다음 일반 콘텐츠 간격은 각각 기존 **24px(`spacing/3xl`)**를 유지합니다. Tab은 가로 Fill이며 2depth 원형의 내부 패딩·간격·서체·선택/비선택 스타일을 사용합니다. 1depth의 밑줄이나 색상·내부 레이아웃을 override로 남기지 않습니다.
- 완료 검수에서 실제 앞선 형제가 Infobox인지, 외곽 Tab과 하위 Item / Tab의 variant가 모두 2depth인지, 항목·선택 상태·24px 간격과 부모 레이어명이 실제 구조에 맞는지 확인합니다. 이 규칙은 Infobox 뒤에 오는 탭의 판정 기준이며 다른 화면의 탭 유형은 해당 기획과 별도 사용자 규칙을 따릅니다.

## 숫자 전용 대표전화의 Pretendard 필수 적용 (2026-10-29, 2026-11-27 범위 명확화)

- 번호만 독립 Text이면 반드시 Pretendard입니다. 하이픈·쉼표·공백·괄호·국가번호 +는 숫자 서식이며 KBFG 판정의 근거가 아닙니다. 색상은 text/neutral/primary 변수입니다. 해당 크기·굵기의 원본 숫자 Text Style과 typography 변수 연결을 유지합니다.
- 문자와 숫자가 실제 하나의 Text이면 전체 KBFG Text입니다. 서체 적용을 피하려고 임의로 합치거나 나누지 않습니다. 단, **「공통 오류·대표전화·자세히보기 Dialog 최종 틀」은 사용자가 승인한 단일 혼합 Text 구조로 변경된 경우**이므로 ‘대표전화 + 줄바꿈 + 번호 목록’을 Title / Element 안의 하나의 Text로 구성하고 KBFG Text Medium14·행간20·primary를 적용합니다. 이 패턴에 이전 분리 구조나 Pretendard SemiBold16을 강제하지 않습니다.
- 완료 시 실제 Text 경계·characters를 먼저 확인한 뒤 혼합/숫자 전용에 맞는 서체·원본 스타일·색상·변수 연결을 판정합니다. 역할명이나 레이어명만으로 서체를 결정하지 않습니다.

## 더보기 간격·Dialog 문장부호 최종 기준 (2026-10-29 사용자 변경)

- **상위 목록 그룹 → 더보기 간격은 항상 20px(`spacing/2xl`)**입니다. 실제 `Pagination / Basic` 인스턴스를 같은 이름의 Auto Layout 프레임으로 감싸고, `Card Group`·`Data Block Group` 등 상위 목록과의 실제 경계에 적용합니다. 기존 목록·버튼 옵션과 원형 내부 패딩은 유지하고 상위 조합명은 실제 자식으로 재판정합니다. 과거 참조의 Button Area 명칭을 새 래퍼에 재사용하지 않습니다.
- **Dialog Title의 마침표는 기획 원문 그대로 유지합니다.** Title 단독인지 Title·Description 조합인지에 따라 마침표를 자동 추가하거나 제거하던 종전 공통 규정은 삭제합니다. 기획에 마침표가 있으면 유지하고 없으면 추가하지 않으며, Description 노출을 바꾸어도 제목의 문장부호를 별도로 정규화하지 않습니다. 문구·숫자의 소수점·기타 문장부호도 원문과 대조합니다.
- 완료 검수에서는 목록 하단 → 더보기 영역 상단의 실제 20px 및 토큰 연결, 실제 자식 구성에 맞는 부모 명칭, Dialog 원문과 마침표 일치를 확인합니다. 원형 컴포넌트·서체 변수·공개 옵션·HomeIndicator의 Dialog Fill 숨김 규칙은 유지합니다.

### 목록 더보기 컴포넌트·구조 (2026-12-21 사용자 정정)

```text
[실제 목록 Group명] / Pagination (Vertical / Fill·Hug / AUTO / padding0 / gap20·spacing/2xl)
├─ Data Block Group 또는 Card Group·List Group 등 실제 목록
└─ Pagination / Basic (일반 Auto Layout 래퍼 / Vertical / Fill·Hug / AUTO / 중앙 정렬 / gap0 / padding0)
   └─ Pagination / Basic (실제 MO 인스턴스 / variant: more / 가로·세로 Hug / AUTO)
      └─ 원형 hStack > TextButton(primary / small / line-plus prefix) > Label > 더보기
```

- **선택**: 목록의 다음 항목을 불러오는 더보기는 실제 `Pagination / Basic`의 **`variant: more`**를 사용한다. `BoxButton`·독립 `TextButton`에 plus와 문구를 붙여 비슷하게 만들지 않는다. 원형 인스턴스 연결을 유지하고 detach·수동 테두리/배경·새 컴포넌트 제작으로 대체하지 않는다.
- **배치**: 동일한 `Pagination / Basic` 이름의 일반 Auto Layout 프레임으로 한 번 감싼다. 래퍼는 가로 Fill·세로 Hug, Vertical·교차축 CENTER·AUTO·gap0·padding0이며 실제 인스턴스는 양 축 Hug다. 참조의 폭83px·높이36px를 수동 Fixed로 복제하지 않고 원형과 문구의 Hug 결과로 유지한다.
- **목록과의 조합**: 실제 목록 Group → Pagination 래퍼 순서로 묶고 부모명은 `Data Block Group / Pagination`, `Card Group / Pagination` 등 실제 구성으로 명명한다. 두 영역 간 gap과 실제 경계는20px·`spacing/2xl`이다. 래퍼 내부0과 목록 내부의 기존 간격은 별도로 보존하며 이 명세로 목록 자체 gap을 변경하지 않는다.
- **원형 내부**: `TextButton`은 primary/small·line-plus prefix 노출, suffix와 underline 비노출을 유지한다. 기본 문구는 **`더보기`**이며 `KBFG Text Medium14`·행간20·원형 `text/accent/brand-alt` 및 typography 변수 연결을 유지한다. 내부 hStack의 상하8/좌우12·gap6, TextButton gap2·Label Hug를 외부 간격과 혼동해 덮어쓰지 않는다. disabled·pressed·loading과 노출 조건·목록 수는 실제 기획을 따른다.
- **적용 범위**: 목록 항목 추가 로딩용 더보기에만 적용한다. 숫자 페이지 이동·Carousel·Accordion 펼치기·‘자세히보기’·일반 CTA는 각 원형을 유지한다. 화면별 예시 데이터와 URL/node-id는 이 명세에 저장하지 않는다.
- **검수**: 실제 more 인스턴스, 동일명 중앙 래퍼, 목록과의 조합명·20px 및 토큰·실제 경계, 내부 TextButton·plus·문구·원형 스타일을 확인한다. 실제 추가 로딩 동작과 긴 문구 렌더는 기획 및 화면으로 직접 검수한다.

## 뱃지·라벨 용도별 선택 기준 (2026-10-29 사용자 재정의)

**기획의 정보 역할을 먼저 판정한 뒤 최신 라이브러리의 실제 `Badge / Default` 또는 `Label / Default`를 선택합니다.** 짧은 문구를 둘러싼 외형이나 ‘뱃지’라는 통칭만 보고 두 컴포넌트를 혼용하지 않습니다. 아래 6개 Usage와 [승인 적용 화면 3386:36770](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3386-36770)을 이후 화면 제작의 기준으로 사용합니다. 종전 포괄 참조 `6261:123851`보다 이번 개별 용도 정의와 사용자 지정 사례를 우선합니다.

| 정보 역할·참조 | 실제 컴포넌트·variant | tone·문구 적용 기준 |
|---|---|---|
| [위험도 6261:129012](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=6261-129012) | `Label / Default`, `solid` | 고위험 red·중위험 celery·저위험 cyan. 세분화 예시는 매우높은위험 red·높은위험 orange·다소높은위험 yellow·보통위험 celery·낮은위험 cyan·매우낮은위험/초저위험 blue. 단계 체계·문구는 해당 기획을 따르며 없는 단계를 만들지 않습니다. |
| [가입조건 6261:128988](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=6261-128988) | `Label / Default`, `tint` | 안정추구형 이상 가입 cyan·안정형 이상 가입 blue·위험중립형 이상 가입 green·적극투자형 이상 가입 orange·공격투자형만 가입 red. 청약철회기간 미적용·청약철회제외 신청시에만 가능은 darkGray입니다. |
| [펀드 내 구분 6261:130820](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=6261-130820) | `Badge / Default`, `character` | NEW red 또는 redTint, 추천 blue 또는 blueTint, 투자상품·외화펀드·역외펀드 brandAltMuted. 두 tone 예시가 있는 경우 해당 기획·승인 사용 맥락에 맞추고 단어만으로 임의의 다른 색을 만들지 않습니다. |
| [상품 카테고리 6261:130167](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=6261-130167) | `Label / Default`, `line` | 입출금 blue·예금/적금 green·청약 orange·대출 red·펀드/신탁/ISA indigo·퇴직연금 seaform·보험 cyan·외화예금 olive·골드/실버 yellow. `seaform`은 라이브러리의 실제 공개 tone 이름을 사용합니다. |
| [상품유형·그 외 6261:129317](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=6261-129317) | `Label / Default`, `tint`, `darkGray` | 투자상품 상단의 계열사·ETF_주식형·적립식·채권혼합·채권·재간접·실물·기타·TDF·주식형·주식혼합형·채권혼합형·MMF 등. ‘1년제’는 퇴직연금 운용상품 미리보기의 원리금보장형, KB라이프생명·보험차익비과세는 보험상품 하단, ‘2025.09.05 까지’는 ISA 상품바구니 유효기간 예시입니다. 제한된 사용 맥락을 다른 화면에 일괄 확대하지 않습니다. |
| [상품 테마 6261:130427](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=6261-130427) | `Label / Default`, `tint`, `darkGray` | 국내 지수 추종형·해외 지수 추종형·주식테마형·주식 섹터형·채권 혼합형·기타 등 테마를 표시합니다. 예시 문구를 신규 화면에 임의 추가하지 않습니다. |

### 승인 수신거래현황 화면의 적용

- [3386:36770](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3386-36770)의 계좌 분류는 **입출금 `Label / Default(line, blue)`, 적립식 `Label / Default(line, green)`**입니다. 이 화면의 ‘적립식’은 수신계좌 분류로 사용자 승인된 line/green 사례이며, 투자상품 상단의 상품유형 ‘적립식’ tint/darkGray와 구분합니다. 같은 단어라도 실제 정보 역할과 승인 맥락을 먼저 확인합니다.
- Data Block 안에서 라벨은 `Label` Auto Layout으로 묶고 계좌 제목·데이터보다 위에 배치합니다. 승인 구조는 `Data Block > Label > Label / Default`, 그다음 `Title / DataList Group`, 필요한 경우 `Card / Footer / Accordian`입니다. **이 Data Block의 직계 블록 사이 gap은 16px(`spacing/xl`), Label 래퍼 내부 gap은 0**입니다. 라벨을 DataList의 Label Text나 계좌 제목으로 합치지 않습니다.
- 가로 Hug와 원형 높이·서체·내부 패딩·라운드·색상 변수 및 공개 variant/tone 연결을 유지합니다. 조회한 Label 사례의 원형 높이는 20px이며, 이 실측을 다른 Badge 유형 전체의 고정 높이로 강제하지 않습니다. 47px 등 현재 문구의 실측 너비를 고정값으로 복제하지 않습니다.
- 반복 항목은 실제로 묶고 복수 Label은 `Label Group`, 복수 Badge는 `Badge Group`으로 명명합니다. 단일 라벨을 정렬하기 위한 래퍼는 `Label`이며, 구조 변경 후 상위 복합 명칭도 재검사합니다. 라벨이 추가되었다는 이유만으로 액션 없는 Data Block을 Card로 바꾸지 않습니다.

### 공통 제작·검수

- 기획·사용자 지시의 배지/라벨 문구·개수·노출·의미를 보존하고, 위 역할에 맞는 최신 라이브러리 원형을 import합니다. 일반 Text·수제 도형·임의 컬러 문구로 대체하거나 주변 화면의 변형 인스턴스를 복제하지 않습니다. 상태 표시 등 이번 표 밖의 용도는 해당 기획과 별도 사용자 승인 기준을 따릅니다. 기존 제출현황의 처리중 Badge(character/blueTint)·처리완료 Badge(character/brandAltMuted)는 해당 업무 승인 사례이며 모든 상태에 고정 적용하는 규칙이 아닙니다.
- 공개 `variant`·`tone`으로 설정하고 원본 서체·토큰·자연 너비를 보존합니다. detach, 고정 폭, 내부 색상·스타일 override로 우측 프로퍼티 패널의 타입 전환을 막지 않습니다. Dot·Number·Account 등 Badge의 다른 유형도 실제 의미가 기획에 있을 때 사용합니다.
- 완료 전에 **역할 → 실제 Badge/Label 컴포넌트 → variant/tone → 원문·노출 → 자연 너비·주변 간격 → 실제 그룹·부모 이름**을 함께 대조합니다. 변경한 공개 옵션의 원본 동작도 확인하고 불일치가 있으면 수정 후 해당 범위만 재검사합니다. 이 문서 업데이트는 승인 참조를 이후 제작 기준으로 명시하는 작업이며 기존 Figma 화면 전체를 수정했다는 의미는 아닙니다.

## 알려드립니다 항상 펼침 (2026-10-29 사용자 확정)

- **‘알려드립니다’ Accordion은 제작·수정 후 항상 `expanded: true`로 펼쳐 본문을 노출합니다.** 기획서의 기본값이 접힘이거나 원형·이전 제작본이 접혀 있어도 이 사용자 확정 규칙을 우선 적용합니다.
- 완료 검수에서 실제 인스턴스의 `expanded` 값과 본문 가시성·줄바꿈·높이·잘림 여부를 확인합니다. 검수 중 상태를 전환했다면 마지막에는 반드시 펼침으로 복원하고 상위 Auto Layout·화면 높이를 반영합니다. 기존 전폭 Container·10px 외부 Divider·`hasDivider: false`·본문 크기·간격과 원형 화살표·공개 옵션 연결은 보존합니다.
- 적용 대상은 **‘알려드립니다’**이며 다른 용도의 Accordion은 각 기획·사용자 규칙을 따릅니다. 이번 요청은 공유 MD 갱신이며 기존 Figma 화면 전체를 일괄 수정했다는 의미가 아닙니다.

## 약관 참조 재확인·Slot 구분선 보존 (2026-10-29 사용자 교정)

- **현재 참조를 역할로 구분**: 약관 템플릿 탐색 시작점은 [Templates 페이지 10552:10031](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=10552-10031)이며 페이지 자체를 개별 화면으로 복제하지 않습니다. 상위·하위 동의 목록의 기본 참조는 [Depth 1+2 31061:78124](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=31061-78124)입니다. [78292 초기 레이블](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=31061-78292)·[78209 실제 문구](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=31061-78209)는 1~4뎁스·긴 문구·체크/라디오·Grid의 기준, [78333 BottomSheet](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=31061-78333)는 시트의 기준입니다. 필요한 사례의 실제 자식·속성·간격을 확인하고 최신 라이브러리 원형을 import합니다.
- **종전 참조 오분류 교정**: 2026-10-29 재확인 시 `31061:78151`은 프레임 이름이 “Depth 1+2”여도 실제로는 `Item / Consent(1d)`의 “상품설명서”만 있는 단일 항목 사례입니다. 이를 하위 동의가 있는 화면의 기준으로 사용하지 않습니다. 하위가 없는 경우에는 Divider·빈 목록을 추가하지 않습니다. 종전 `78179`(1+2+3)·`78354`(TextList16+ConsentFinal) 등 별도 유형은 해당 역할에만 유지하며 일반 동의 목록과 혼용하지 않습니다.
- **하위 항목이 있는 ConsentGroup의 필수 구조**: `ConsentGroup > Container > Item / Consent(1d)` 다음 `Slot`의 첫 자식은 `Divider` Vertical Auto Layout이며 그 안에 실제 `Divider / Horizontal(variant: secondary, thickness: 1px)`를 둡니다. `Divider` 래퍼는 가로 Fill·세로 Hug·gap0·padding 0 0 12px 0(`spacing/lg`), 선은 내부 폭 Fill·높이1px입니다. 그 뒤에 기획에 맞는 `Item / Consent(2d / 3d-group / 4d-group / description / textList)`를 배치합니다. 이 구분선은 상위 선택과 하위 목록 사이의 구조 요소이며 기획에 상세 이동 화살표가 없다는 이유로 제거하지 않습니다.
- **Slot 교체 시 구조 보존**: 문구·항목을 교체할 때 더미 콘텐츠만 선별하여 제거하고 필수 `Divider` 래퍼·선과 원형 계층은 보존합니다. 콘텐츠용 Slot을 재구성해야 한다면 위 필수 구조를 먼저 복원한 뒤 항목을 넣습니다. Slot을 비우고 체크 항목만 추가한 상태, Divider 누락·중복, 빈 프레임이나 외부 gap으로 12px를 대신한 상태는 실패입니다. 일반 콘텐츠용 Slot 편집은 허용하되 variant 자동 타입 전환의 원형 연결을 끊지 않습니다.
- **위계·서체·간격**: 1d는 원형 16px Bold·상하16px·check-large, 2d는 16px Medium·상하12px·check-small, 내부 Slot gap0·하단8px와 Container 좌우20px를 유지합니다. 3d/4d는 대응 원형의 32px 들여쓰기·하단12px·Grid 분기·각 Text Style/변수를 그대로 따릅니다. 반복 ConsentGroup은 실제 `[명칭] Group` Auto Layout으로 묶고 그룹 사이12px를 적용합니다. 원형 padding에 추가 들여쓰기를 중복하지 않습니다.
- **상태와 역할은 실제 기획 우선**: `78124`의 전체 선택 상태를 모든 화면의 초기값으로 복사하지 않습니다. 기획이 미선택이면 1d·각 하위 Item / Box를 checked false로 두고, 비활성·indeterminate와 구분합니다. 상세 이동이 없으면 hasSuffix false, 설명이 없으면 hasSubLabel false입니다. 개별 선택 문장은 해당 동의 뎁스로, 직접 설명은 description으로, 별도 본문+확인형은 TextList16+ConsentFinal로 매핑합니다. 긴 문장이라는 이유만으로 타입이나 Weight를 임의 변경하지 않습니다.
- **화면 외곽과 원형은 구분**: 일반 약관은 승인 참조의 BODY padding24/20/32/20·gap24 및 Title / Page를 적용합니다. 기획에 명시된 전폭 StepIndicator가 있는 작성 단계는 별도 전폭 규칙(BODY 상단·좌우0, 하단32 / Container 1 전폭 / 후속 본문 Container 좌우20)을 유지하고, 일반 참조에 없다는 이유로 단계를 제거하거나 제목을 중복 추가하지 않습니다. BottomSheet·TextList 확인형·PDF 상세 역시 각 대응 구조를 따릅니다.
- **완료 판정**: 현재 component key뿐 아니라 각 Slot 첫 Divider의 존재·secondary/1px·Fill·하단12px 토큰, 항목 개수·문구·실제 뎁스·Prefix/Suffix·선택 상태·그룹12px·서체/변수·긴 문구 줄바꿈을 함께 확인합니다. native 인스턴스를 사용했다는 사실만으로 통과시키지 않습니다. 구조를 고친 뒤 부모 명칭·실제 높이를 다시 확인하고 최종 화면을 직접 검수합니다. 이번 교정 대상 `bDKgQrkt0oHMJ1EbPUQTp8 / 3346:1492`는 두 그룹의 구분선 누락을 복원한 사례이며 기획의 6개 하위 문구·미선택·CTA는 유지합니다.

## StepIndicator → Infobox / Solid → Feedback 간격 (2026-10-28 사용자 확정)

- 승인 참조는 [원천징수영수증 계좌 없음 3272:24337](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3272-24337)입니다. **StepIndicator 아래에 Infobox / Solid, 그 아래에 Feedback이 이어지는 흐름에서는 두 구간의 외부 Auto Layout gap을 모두24px(`spacing/3xl`)로 적용합니다.** StepIndicator → Infobox / Solid와 Infobox / Solid → Feedback 각각에 적용하며 일반 BODY/인포박스 후속 간격32px를 상속하지 않습니다.
- 컴포넌트가 Container 또는 별도 래퍼로 묶여 있어도 해당 두 블록을 직접 배치하는 부모의 itemSpacing에24px 토큰을 연결합니다. Empty State 규칙에 따라 `Feedback` Auto Layout이 실제 Feedback 인스턴스를 감싸는 경우 **Infobox / Solid → Feedback 래퍼 사이 gap이24px**이며, 래퍼 내부의 상하24px 패딩은 별도 계층입니다. 승인된 데이터 없음 패딩을 외부 gap과 혼동해 삭제하거나, 외부 gap24px를 만들려고 패딩·빈 프레임으로 대신하지 않습니다.
- 적용 범위는 위 조합의 두 구간입니다. Feedback 뒤 후속 콘텐츠의 외부 gap40px, 알려드립니다의 외부 Divider 없는 Accordion(hasDivider:false) 구조, 원형 내부 간격·서체·아이콘 및 사용자 편집 상태는 유지합니다. 이 사례를 모든 Infobox나 모든 Feedback 앞뒤 간격의 일괄24px 변경으로 확대하지 않습니다.
- 완료 검수에서 부모 itemSpacing과 `spacing/3xl` 연결, StepIndicator→후속 블록24px 및 Infobox→Feedback(해당 래퍼)24px를 실측하고, 외부 gap과 Empty State 내부 패딩을 구분합니다. 기존 사용자 수정 구조가 이미24px이면 유지하고 관련 없는 레이어를 재구성하지 않습니다.

## 대표전화가 포함된 Dialog의 구조·서체·간격 (2026-11-27 통합)

공통 오류·대표전화·응답코드 조합은 위 **「공통 오류·대표전화·자세히보기 Dialog 최종 틀」**을 따르되, 불릿이 있으면 E-1의 Item / TextList Group·Item / Slot title·Slot20·목록 tertiary가 우선합니다. 아래 Title / Text·Slot16은 불릿 없는 경우입니다. 상단 Title / Text gap8, Slot 직계의 단일 Title / Element·혼합 KBFG Medium14, Slot gap16, Dialog 직계 gap20, 루트 직접 중앙 배치를 적용합니다. 대표전화의 추가 Title / Text 래퍼는 사용하지 않습니다. 종전 Item Group·분리 번호 SemiBold16·Dialog Area 보정은 해당 최종 패턴에 적용하지 않습니다. 숫자만 독립 Text인 다른 패턴의 Pretendard 원칙과 Dialog HomeIndicator 배경 숨김은 유지합니다.

## 긴 문장 선택의 sentence SelectButton·링크 primary/medium (2026-10-28 사용자 확정)

- **긴 문장의 선택 항목은 SelectButton(type: sentence)**을 사용합니다. 승인 사례는 [발급서류 선택 635:31188](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=635-31188)의 “직불카드 사용금액확인서 / 현금카드 사용금액확인서”입니다. 기존 기획·화면이 Radio로 표현돼 있어도 이와 같은 문장형 서류·항목 단일 선택은 **SelectButton(type: sentence, variant: single)와 Item / Sentence / Single**로 매핑합니다. 사용자 지정 이전 Radio 사례 링크는 3205:54840입니다.
- 문구가 간결한 항목은 기존 word 타입을 유지합니다. sentence 항목에 word용 한 행 균등 배치나 고정 폭·높이를 강제하지 않으며, 승인 사례와 최신 원형의 세로 배열·항목 가로 Fill/세로 Hug·줄바꿈·padding·Label/문구 크기 모드를 보존합니다. 설명이 없는 항목은 hasSubLabel false로 두고 문구·순서·선택/비활성 상태는 기획을 따릅니다. 이 규칙을 모든 Radio나 라디오 선택형 Card의 일괄 교체로 확대하지 않습니다. 별도 지정된 Card 선택 패턴은 유지합니다.
- **기획 또는 사용자 지시로 링크로 확정된 구간의 색상은 `text/neutral/primary`, 굵기는 동일 텍스트 크기·계열의 원본 Medium Text Style 및 `medium` 변수**를 사용합니다. 사용자 지정 링크 사례는 [3205:54857](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3205-54857)입니다. 종전 인라인 링크의 `text/neutral/secondary` 색상 지시는 primary로 대체합니다. 고정 색상·fontWeight, Bold/Semibold, 글자 크기 확대로 표현하지 않습니다.
- 링크 구간 외 본문의 스타일·변수를 보존합니다. 기존 인라인 링크의 Underline·Offset25% 규칙은 유지하며, 이 색상·굵기 교정을 이유로 기획에 없는 강조·밑줄·링크 URL·이동 동작을 추가하지 않습니다. 일반 메뉴명·대괄호만 보고 링크를 만들지 않고, 실제 URL·연결이 주어진 경우에만 그 값을 연결합니다. 모든 TextButton의 variant를 일괄 primary로 바꾸라는 규칙이 아닙니다.
- **완료 검수**: 실제 SelectButton type/variant와 내부 Sentence 아이템 타입·문구·선택 상태·Fill/Hug·긴 문구 줄바꿈·공개 옵션 연결을 확인합니다. 링크는 해당 구간의 primary 색상 변수·Medium 스타일/medium alias 연결, 동일 글자 크기, 밑줄과 실제 연결 유무 및 일반 본문 보존을 확인합니다. 직접 명시된 사용자 규칙을 우선하며 참조 화면을 조회했다는 이유만으로 원형 검수나 기존 화면 일괄 수정을 완료했다고 보고하지 않습니다.

## 바텀시트의 섹션 제목·텍스트 단락 간격 예외 (2026-10-28 사용자 확정)

- 승인 기준은 최신 MO 라이브러리 v0.95.4의 [단락 케이스 31034:86654](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=31034-86654)입니다. **바텀시트 본문에 `Title / Section`과 텍스트 콘텐츠를 조합하는 경우**, 아래 12px/20px 규칙을 일반 제목·반복 그룹 간격보다 우선 적용합니다.
- **각 그룹 내부의 `Title / Section` → 텍스트 콘텐츠 gap은 12px(`spacing/lg`)**입니다. 일반 Text, Text Group, TextList Group 및 Text·TextList가 조합된 텍스트 콘텐츠에 적용하며, 일반 화면의 제목 후속 gap16px(`spacing/xl`)를 이 패턴에 상속하지 않습니다.
- **이러한 제목·본문 그룹 사이의 gap은 20px(`spacing/2xl`)**입니다. 이 그룹들을 직접 담는 BottomSheet Slot 또는 실제 부모 Auto Layout의 itemSpacing에 20px 토큰을 연결합니다. 일반 반복 제목·본문 그룹 사이 기본24px를 이 패턴에 적용하지 않습니다. 참조에서는 Slot의 세 Container 사이20px, 각 Container 내부 제목→본문12px입니다.
- **적용 범위를 구분합니다.** 바텀시트가 아닌 일반 화면은 기존 제목→콘텐츠16px·반복 제목/본문 그룹 사이24px를 유지합니다. TextList Group 내부 개별 항목 사이8px 등 하위 간격, 바텀시트 헤더·CTA와의 원형 간격, 별도 명시된 선택·약관 등 다른 패턴의 규칙은 이 예외로 일괄 변경하지 않습니다. 제목 컴포넌트 내부 gap8px를 제목과 외부 본문 사이12px와 혼동하지 않습니다.
- **구조·검수**: 실제 자식 구성에 따라 Text는 Text Auto Layout, 복수 Text는 Text Group, 복수 TextList는 TextList Group으로 구성하고, 혼합·상위 래퍼는 기존 명명 공식을 적용합니다. 참조의 일반 Group 명칭이나 예시 문구를 그대로 복제하지 않습니다. 필수 검수에서 바텀시트/일반 화면 분기를 먼저 판정한 뒤 해당 부모의 실제 itemSpacing·토큰과 실질 간격12px/20px, 하위 항목 간격 보존을 확인합니다. padding이나 빈 프레임으로 간격을 중복 가산하지 않습니다.

## 레이어 구조 자동 검수와 단일 화면 3분 목표 (2026-10-28 사용자 확정)

모든 제작 AI와 작업자는 다음 네 검사를 제작·수정 과정의 완료 조건으로 적용합니다. 기존 명명 규칙을 바꾸는 것이 아니라 실제 자식 구성에 맞게 적용됐는지를 검사하는 절차입니다.

1. **동일 항목 반복**: 실제 자식 유형·역할·개수를 확인합니다. 동일 항목이 복수로 연속 반복되면 하나의 Auto Layout으로 묶였는지와 `[명칭] Group`인지 검사합니다. 복수 Text는 `Text Group`, 복수 TextList 컴포넌트는 `TextList Group`입니다. 단수에 Group을 붙이거나 이름만 Group으로 바꾸고 실제로 묶지 않으면 실패입니다. 원형 컴포넌트 명칭과 별도 Container 순번 규칙은 유지합니다.
2. **Text·TextList 혼합**: Text와 복수 TextList가 함께 있으면 TextList들을 실제 `TextList Group`으로 먼저 묶고, Text와 그 그룹의 부모를 `Text / TextList Group`으로 명명합니다. 여기에 Title이 결합된 상위는 `Title / Contents`입니다. 텍스트만 있는 곳이나 혼합 본문 전체에 `TextList Group`을 일괄 적용하지 않습니다. 다른 조합도 실제 구성과 기존 복합 명명 공식을 대조합니다.
3. **구조 변경 후 부모 재검사**: 자식 추가·삭제·재배치·그룹핑·컴포넌트 교체 후 해당 래퍼와 영향을 받는 상위 부모의 이름을 다시 판정합니다. 예를 들어 본문이 Text / TextList 혼합으로 바뀌었다면 과거의 `Title / TextList Group`을 남기지 않습니다. 문구·서체/변수·컴포넌트 연결·기획 순서·해당 계층의 간격도 보존됐는지 확인합니다.
4. **불일치 수정 후 재검사**: 불일치가 있으면 구조와 명칭을 수정한 뒤 영향을 받은 범위와 상위 부모를 다시 검사하고 통과한 경우에만 완료 보고합니다. 변경 ID와 실제 부모·자식 구성, 검사 결과를 제작 호출에서 함께 반환합니다. 미검사·실패·도구 제한은 PASS로 처리하지 않으며, 문서에 검사를 기재한 것만으로 실행한 것으로 간주하지 않습니다.

**시간 목표는 단일 화면 3분 이내로 유지합니다.** 네 검사는 가능한 한 같은 제작 스크립트·호출 안에서 이미 읽거나 생성한 노드 정보를 사용해 묶어서 수행합니다. 검수만을 위한 반복 전체 조회를 추가하지 않고, 불일치·변경·미확인 범위만 재조회·재검사합니다. 최신 라이브러리 확인과 필수 구조·서체·화면 검수는 생략하지 않으며, 통과 후 변경이 없으면 반복하지 않습니다. 3분을 넘으면 지연 원인과 남은 작업을 짧게 알리고 작업을 이어갑니다. 3분은 목표이며 품질 검사 생략이나 완료 시간 보장을 뜻하지 않습니다. 별도 요청 없는 추가 보고서는 작성하지 않습니다.

## 중첩 제목 그룹 명명과 아코디언 제목 위계 (2026-10-28 사용자 교정)

- 승인 기준은 [주택자금대출 납입연도 선택 3205:51104](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3205-51104)입니다. `Container 1` 안에서 두 개 이상의 `Title / Accordion Group`처럼 완성된 제목·콘텐츠 조합 그룹을 다시 감싸는 상위 래퍼는 **`Title / Contents`**로 명명합니다. `Title / Accordion Group > Title / Accordion Group`처럼 상·하위 역할을 같은 조합명으로 중첩하지 않습니다. 하위의 각 실제 제목·아코디언 조합은 `Title / Accordion Group`을 유지합니다. 직접 자식이 두 개라는 이유로 상위 래퍼도 같은 이름을 붙이지 않으며, 기존 3개 이상 요소의 Contents 규칙과 별도로 이 복합 위계에도 Contents를 적용합니다. 단순 동일 컴포넌트 반복의 `[명칭] Group` 규칙은 유지합니다.
- **알려드립니다를 제외한 반복 `Title / TextList Group` 사이 기본 간격은 24px(`spacing/3xl`)**입니다. 알려드립니다 내부는 최신 명세의20px·제목 뒤8px를 우선합니다. 아코디언 `Slot-contents`가 이 그룹들을 직접 담으면 Slot의 실제 itemSpacing을 24px 토큰으로 연결합니다. 원형 Slot의 기본 8px를 상속해 서로 다른 제목·본문 블록을 붙이지 않습니다. 개별 `Title / TextList Group` 내부의 제목→본문 16px와 `TextList Group` 내부 항목 간격 8px는 별도 계층이며 그대로 유지합니다.
- 상위에 `Title / Section`이 있으면 아코디언 내부의 **소득공제 대상·소득공제 한도 등 한 단계 아래 소제목은 최신 `Title / Element` 인스턴스**로 적용합니다. 이 사례의 바깥 “장기주택저당차입금 이자상환증명서”, “주택자금 상환증명서(전세자금대출)”는 `Title / Section`을 유지합니다. 내부 제목까지 같은 Section으로 만들거나 일반 Text의 크기·굵기만 임의 조정하지 않습니다. Element의 원형 스타일·변수·Hug/Fill·공개 속성을 보존하고 기획에 없는 optional·tooltip·suffix는 비노출합니다.
- 완료 검수에서 실제 부모·자식 명칭, 반복 그룹 사이 24px와 내부 16px/8px의 구분, 바깥 Section/안쪽 Element 인스턴스·서체 변수 연결, 전체 본문의 보존 및 줄바꿈을 확인합니다. 원본 라이브러리와 기획서는 수정하지 않습니다.

## 정렬순서·정보 표시방법의 SelectButton 매핑과 균등 Fill (2026-10-28 사용자 교정)

- **기획의 컴포넌트 명칭을 그대로 복제하지 않는다.** 기획은 항목·순서·문구·선택 상태·동작의 근거이고, 실제 UI 컴포넌트는 사용자 승인 패턴과 최신 MO 라이브러리의 역할을 기준으로 매핑한다. 기획에서 `segmented_control`로 그렸다는 이유만으로 정렬순서를 SegmentedControl로 제작하지 않는다.
- **정렬순서**: [승인 화면 3205:38245](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3205-38245)처럼 **SelectButton(type: word, variant: single, hasTitle: true)**을 사용한다. 제목은 “정렬순서”, 항목은 “최신순 / 과거순”이다. 기본값은 기획의 최신순 선택을 따르며 별도 지정된 초기 상태가 있으면 이를 우선한다.
- **조회기간과 구분**: 같은 화면의 “1개월 / 3개월 / 6개월 / 직접 입력” 조회기간 프리셋은 **SegmentedControl을 유지**한다. 이 교정을 모든 SegmentedControl의 일괄 교체로 해석하지 않는다. 조회기간·정렬순서가 같은 시각 형태로 그려졌더라도 역할별로 분리 매핑한다.
- **이름·계좌번호 표시**: [승인 화면 3205:38078](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3205-38078)처럼 “이름 표시”, “계좌번호 표시”의 “보임 / 일부가림”을 각각 SelectButton(word/single)으로 구성한다. 이와 같은 두 항목 단일 선택 UI는 아래 균등 Fill 패턴을 적용한다. 선택 상태는 기획을 따르고 승인 예시의 선택값을 다른 화면의 고정 기본값으로 복사하지 않는다.
- **실제 Auto Layout 필수값**: SelectButton 가로 Fill·세로 Hug → 내부 `slot` Horizontal, 가로 Fill·세로 Hug, 원형 Wrap 유지, gap8px(`spacing/md`) → 두 `Item / Word / Single` 모두 **가로 Fill·세로 Hug**. 좌우가 한 행에서 같은 폭으로 콘텐츠 영역을 채워야 한다. 부모만 Fill이고 개별 Item이 Hug인 작은 칩 형태는 실패다.
- 승인 예시의 콘텐츠350px에서 두 Item은 각각171px, 사이 gap8px, 원형 높이44px/Hug, SelectButton 전체 높이72px다. **171px·44px를 고정값으로 입력하는 지시가 아니다.** 폭은 `(부모 폭 - gap) / 2`로 계산되도록 Item Fill을 사용하며 원형 높이·내부 Label/문구 Hug·서체/변수·선택 스타일을 유지한다. 이번 Fill 조정은 사용자 승인 범위의 레이아웃 커스텀이고 detach나 시각 재현을 위한 프레임 교체를 허용하지 않는다.
- 복수 SelectButton은 `SelectButton Group`으로 묶고 기존 그룹 gap24px(`spacing/3xl`)를 유지한다. 제목은 원형 `Title / Element`를 사용하며 기획에 없는 optional·tooltip·suffix를 노출하지 않는다.
- **제작 전 분기와 완료 검수**: 조회기간 프리셋=SegmentedControl, 정렬순서·이름 표시·계좌번호 표시=SelectButton인지 먼저 확인한다. 실제 root type/variant, Item의 Fill/Hug, 항목 수·순서·선택 상태, 실측 균등 폭·gap8px, 한 행 배치와 문구 Hug를 최종 화면과 대조한다. 정렬순서의 SegmentedControl 잔존, Item Hug, 고정171px, 선택값 임의 변경은 실패다. 원형 공개 옵션 전환 검수도 별도로 유지하고 Slot 편집에 따른 자동 타입 전환 제한은 숨기거나 해결됐다고 보고하지 않는다.

## Figma 작업 속도와 필수 검수 (2026-10-29 공통 실행 기준)

이 절은 이 저장소의 MD를 공유하는 모든 작업자와 AI에 동일하게 적용합니다. 필수 디자인 규칙과 네 가지 레이어 검사는 유지하며, 아래 절차를 기본값으로 실행합니다. 다른 절의 원본 재조회·기록 지시도 이 작업 묶음과 보고 범위에 맞춰 적용합니다.

- **시간 목표**: 단순 다이얼로그는 1분 안팎, 일반 단일 화면은 3분 이내 완료를 목표로 합니다. 기획·원본 확인, 도구 대기, 제작과 필수 검수를 포함한 실제 작업 시간을 기준으로 하며 준비 시간을 제외해 달성한 것으로 보고하지 않습니다. 보장 시간이 아니며 3분을 넘기면 지연 원인과 남은 작업을 짧게 알리고 계속 진행합니다.
- **작업 묶음과 요구사항 먼저 확정**: 한 요청의 기획 URL·페이지 ID·제작 대상·배치 위치·케이스 수를 한 번에 정리하고, 이어지는 기획 프레임은 같은 화면의 콘텐츠로 연결합니다. 화면별 문구·순서·필수/선택·선택/비활성·오류 상태는 각각 매핑합니다. 같은 디자인 시스템과 공통 원형을 사용하는 여러 화면을 하나의 작업 묶음으로 처리하되 개별 화면의 내용·상태 검수를 생략하지 않습니다.
- **제작 전 적용 규칙 확정 (2026-10-30 실행 강화)**: 제작을 시작하기 전에 이번 화면에 해당하는 MD 규칙·예외·승인 참조를 골라, 기획의 요구값 → 적용 규칙/참조 → 확인할 실제 결과 속성으로 연결합니다. 최신 사용자 지시와 역할별 예외를 먼저 판정하며, 읽었다는 사실이나 이전 대화 요약만으로 적용 완료로 간주하지 않습니다. 이 매핑은 작업 중 사용할 상태·제작 스크립트의 입력으로 유지하고 별도 보고서 작성은 요구하지 않습니다.
- **최신 원본은 묶음당 필요한 자산별 한 번 확인**: 지정 라이브러리의 현재 component key, 필요한 공개 속성·옵션, 실제 Slot과 편집 가능 범위, 하위 타입 전환, Text Style·variable key와 연결을 제작 전에 함께 확인합니다. 이번 묶음에서 직접 확인한 매핑·스타일·토큰은 여러 화면과 인스턴스에 재사용하고 같은 원본을 화면마다 다시 조회하지 않습니다. 새 작업 묶음, 원본 변경, 다른 파일/페이지 문맥, 새로 필요한 자산, 오류·불일치·누락이 있으면 해당 범위만 다시 확인합니다. 오래된 캐시나 주변 화면 복제를 최신 확인으로 대신하지 않습니다.
- **제작 중 승인 구성 보존 (2026-10-30 실행 강화)**: 컴포넌트는 최신 지정 라이브러리에서 가져오고, 사용자가 전체 구성을 재사용하도록 지정한 이미지·콘텐츠 자산은 승인 참조의 실제 구성까지 보존합니다. 더미이미지의 최신 승인 기준은 본 문서 상단 **더미이미지 최종 승인 구성(2026-11-04)**과 `knowledge/dummy-image.json`·저장 PNG입니다. 삭제 예정152:2214 및 이전3478:12649 링크만 보고 재조회하지 않습니다. 그래픽·이미지 Fill/크롭, 편집 가능한 “더미이미지” 라벨, Pretendard SemiBold·원본 fontFamily 변수 alias, 크기·행간·색상·외곽선·위치·Absolute와 부모 패딩을 함께 재사용합니다. 같은 ImageContainer key를 썼다는 이유로 빈 기본 이미지나 임의 라벨 조합으로 대체하지 않습니다. 승인된 전체 이미지 자산 재사용은 일반 UI를 주변 화면의 override로 복제하는 근거로 확대하지 않습니다.
- **독립 조회·가져오기 묶기**: 기획·배치 위치·필요 원본처럼 서로 독립인 조회와 컴포넌트·스타일·토큰 import는 도구가 지원하는 범위에서 묶어 실행하고 모든 결과를 확인합니다. 필요한 노드·속성만 좁혀 읽고, 이미 읽은 공통 문서와 확인한 매핑의 전체 재조회·대량 출력·출력 잘림을 줄입니다. 의존하는 작업과 같은 노드를 수정하는 작업은 순차 실행합니다. 이 절은 별도 sub-agent 사용을 요구하지 않습니다.
- **검증된 스크립트에 데이터 매핑**: KBDS의 검증된 제작 스크립트·구조·상황별 검수 절차를 우선 재사용하고 현재 기획의 문구·항목 수·상태·위치만 매핑합니다. 같은 유형의 여러 화면은 복구 가능한 범위에서 한 제작 호출로 구성합니다. 컴포넌트는 확인한 최신 라이브러리에서 import한 새 인스턴스로 사용하며 원형의 variant·Slot·변수·Hug/Fill/Fixed 연결을 보존합니다. 캐시 재사용을 이유로 구형 화면의 override를 복제하지 않습니다.
- **기본 옵션을 제작 시점에 처리**: 기획의 제목·설명·optional·tooltip·prefix/suffix·아이콘·버튼 및 선택/비활성 상태를 제작 전에 결정하고 인스턴스 생성과 함께 반영합니다. 공개 속성을 우선 사용하며, 콘텐츠용 Slot에 독립 삽입된 더미·TooltipButton은 원형에서 허용한 Slot 편집 범위로 정리합니다. variant가 하위 타입을 자동 전환하는 연결은 끊지 않습니다. CTA Label 문구 Hug 등 원형 규칙을 유지하고, 변경할 Text의 현재 폰트를 먼저 불러오되 무관한 폰트 조회·설치·업로드는 반복하지 않습니다.
- **네 검사와 필수 검수를 제작에 결합**: ① 동일 항목의 실제 그룹핑과 `[명칭] Group`, ② Text·TextList 혼합의 각 그룹과 복합 부모 명칭, ③ 구조 변경 후 부모 이름, ④ 불일치 수정 후 해당 범위 재검사를 유지합니다. 제작 호출에서 변경 ID와 실제 구조·간격·서체·변수·Hug/Fill/Fixed·공개 옵션 및 필요한 상태 전환을 함께 확인합니다. 마지막에 각 완성 화면의 전체 스크린샷을 확인하며, 해당 화면의 수정 뒤에는 영향을 받은 화면만 다시 확인합니다. 통과 후 변경이 없으면 반복 검사·반복 캡처하지 않습니다. 공통 원형 확인 재사용과 개별 화면 시각 검수는 구분합니다.
- **완료 전 요구값과 실제 결과 대조 (2026-10-30 실행 강화)**: 위에서 확정한 매핑의 각 항목을 실제 산출물에서 확인합니다. 기획 문구·순서·케이스·상태, 레이어명·부모/자식 구조, 계층별 실측 gap/padding, 실제 그래픽·크롭·라벨, 서체 family뿐 아니라 역할별 크기·굵기·Text Style/variable key·연결, Hug/Fill/Fixed와 공개 variant·size·가시성·instance-swap의 원본 동작을 대조합니다. 같은 component key, 폰트 계열 또는 스크린샷 한 가지만 일치한 것은 전체 통과의 근거가 아닙니다. 승인 참조가 있는 부분은 참조와 산출물의 실제 속성 및 화면을 직접 비교합니다. 불일치는 수정 후 영향을 받은 범위·상위 부모·화면을 재검사하며, 미검사·불일치가 남아 있으면 정상 완료로 보고하지 않습니다.
- **단순 수정·오류는 해당 범위만**: 문구·데이터·속성 수정은 대상 노드와 영향을 받는 부모·레이아웃만 처리합니다. 전체 화면 분석·전체 라이브러리 탐색을 처음부터 다시 시작하지 않습니다. 도구 오류 시 반환된 롤백·재시도 조건을 따르고, 같은 API/속성 오류가 반복되면 정확한 정의와 매핑을 확인하여 공통 스크립트를 고칩니다. 추정 수정과 불필요한 중간 확인 호출을 반복하지 않습니다.
- **보고 최소화와 완료 기준**: 별도 요청이 없으면 정형 보고서·규칙별 적용표·추가 설명 파일을 생성하지 않고 제작 호출의 반환값과 실제 속성·화면 검수 결과를 근거로 완료를 판정합니다. 완료 결과·작업 링크·실제 남은 제한만 짧게 전달합니다. 사용자가 보고서나 하네스 검증 산출물을 요청한 경우에만 아래 파일별 기록 양식을 작성합니다. 속도 목표를 이유로 요구사항·최신 원본 확인·필수 검수를 생략하거나 미검증을 PASS로 보고하지 않습니다.

이 문서는 Figma 와이어프레임을 바탕으로 일관된 UI 화면을 생성할 때 참조하는 디자인 가이드라인입니다.

## 1. Reference Sources (디자인 시스템)

### 헤더 직후 전폭 컴포넌트와 아웃라인 Data Block (2026-10-28 사용자 교정)
- 승인 기준은 [신청내용 확인 3138:27761](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3138-27761)입니다. **헤더 바로 아래에 StepIndicator·Tab처럼 좌우 여백 없이 화면 폭을 채우는 컴포넌트가 오면 BODY 자체에 좌우 20px를 주지 않습니다.**
- 구조는 `## BODY > Container 1 > StepIndicator 또는 Tab`, 그다음 독립 본문은 형제 `Container 2 > 콘텐츠`입니다. BODY는 `padding: 0 0 32px`, 전폭 Container 1은 padding 0·가로 Fill, 컴포넌트도 Fill로 화면 폭 390px를 채웁니다. 후속 일반 Container 2 이상에만 좌우 padding 20px를 적용하고 상하 padding은 0으로 둡니다. 실제 참조는 StepIndicator390px / Container 2(390px, 좌우20px) / Data Block350px입니다.
- StepIndicator·Tab 직후 일반 콘텐츠와의 gap은 기존 24px를 유지합니다. 컴포넌트 원형 내부의 좌우 패딩은 제거하지 않으며 외부에 20px를 더해 이중 여백을 만들지 않습니다. 기존 Tab + Infobox / Card처럼 같은 Container를 쓰도록 별도 확정한 복합 패턴도 계층은 유지하되 외부 padding 0과 Tab 전폭·본문 콘텐츠 폭을 준수합니다.
- **Data Block은 아웃라인형으로 제작합니다.** Fill `surface/neutral/quaternary-muted`, Border `border/neutral/secondary-muted` + `stroke/md`, padding·radius20px를 연결합니다. 종전 Data Block의 회색 배경·무테 선택 재량은 이 최신 지시로 대체하며 단일 항목에도 적용합니다. Text Box의 회색 무테 선택과 Card / Surface의 공개 variant는 별도입니다.
- DataList Group gap12px·각 DataList split/14/hasDivider false, 단일 항목의 Data Block > DataList 직접 구조, 문구·숫자 서체·기존 공개 속성은 유지합니다. 기획에 없는 Title·툴팁·아이콘은 추가하지 않습니다.
- 최종 검수에서 BODY/Container 패딩과 실제 전폭 컴포넌트390px·후속 박스350px, gap24px, 아웃라인 Fill·Border·네 변 stroke 토큰을 각각 확인합니다.

### Dialog HomeIndicator 예외·발급정보 SelectButton 교정 (2026-10-28 사용자 확정)
- [Dialog 3141:17347](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3141-17347)처럼 **다이얼로그의 HomeIndicator 배경 Fill은 반드시 눈을 끕니다.** 레이어·내부 막대·elevated 변수 연결은 유지하며 배경 Paint만 `visible: false`로 설정합니다. 종전 모든 화면에서 Fill을 켜라는 지시의 Dialog 예외입니다.
- 발급정보 화면 [한글 3142:17373](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3142-17373)·[영어 3142:17946](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3142-17946)의 **발급 언어와 주민등록번호 뒷자리 표기 여부는 실제 SelectButton(type: word / variant: single)으로 구성**합니다. 기획 설명의 라디오 명칭이나 Slot 편집 문제를 이유로 사용자 지정 컴포넌트를 Radio로 대체하지 않습니다. 각 항목의 초기 선택 상태와 CTA 상태는 기획을 유지합니다.

### 오버레이는 Dimmed만 배경으로 사용 (2026-10-28 사용자 교정)
- **바텀시트·다이얼로그·입력용 키패드 시트의 Dimmed 아래에 배경 화면을 재현하지 않습니다.** 기획서에서 뒤 화면이 비쳐 보여도 Popup·일반 화면·복제 프레임·스크린샷·숨김 배경을 추가하지 않고 루트 `background/neutral/white`와 `Dimmed`만 배경으로 둡니다.
- 전경 BottomSheet/Dialog와 필요한 입력 키패드·StatusBar·HomeIndicator의 내용·컴포넌트 연결은 보존합니다. 바텀시트에서는 Dimmed·StatusBar만 Absolute, BottomSheet·HomeIndicator는 AUTO이며 HomeIndicator의 elevated Fill을 노출합니다.
- 종전 바텀시트 뒤에 배경 Popup을 Fill로 넣거나 동명 Fill·clip 래퍼로 보존하라는 지시는 철회합니다. 불필요한 배경은 숨기기만 하지 않고 제거하며 전경 컴포넌트와 배치를 유지합니다. 실제 전경으로 명시된 풀팝업·키패드/패턴 Popup까지 삭제하는 규칙은 아닙니다.
- 최종 검수에서 Dimmed 아래의 재현 화면·Popup·이미지·배경 보존 래퍼가 0개인지, Dimmed 뒤로 이전 화면이 비치지 않는지 확인합니다. 교정 기준은 [3089:16173](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3089-16173)입니다.

### HomeIndicator 배경 Fill은 화면 유형별 적용 (2026-10-28 사용자 최종 교정)
- **Dialog에서는 HomeIndicator의 `background/neutral/elevated` 배경 Fill 눈을 반드시 끕니다(`visible: false`). Dialog 외 화면에서는 해당 Fill을 노출합니다(`visible: true`).** 정상 적용 기준은 [HomeIndicator 49:21704](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=49-21704)입니다. Dialog 외 화면은 레이어 자체가 보이더라도 Fill의 눈이 꺼져 있으면 잘못 적용된 상태입니다. Dialog는 배경 Fill만 숨기며 HomeIndicator 레이어와 내부 막대는 계속 노출합니다.
- Dialog 외 화면은 원형의 해당 Paint가 숨김(`visible: false`)이어도 산출물 인스턴스에서는 **해당 Fill만 `visible: true`**로 교정합니다. Dialog는 반대로 해당 Fill의 `visible: false`를 적용합니다. 이는 사용자 승인 가시성 예외이며 라이브러리 원본은 수정하지 않습니다. 변수 연결·모드·색상·opacity, 컴포넌트 연결·공개 `os: iOS`, 내부 막대·원형 높이·Auto 배치는 유지합니다. 고정 흰색·추가 배경 사각형으로 대체하지 않습니다.
- 최종 검수는 레이어 노출과 별도로 **Fill의 실제 visible 값, background/neutral/elevated 변수명·key 연결, 화면 하단 배경**을 확인합니다. 바텀시트·키패드에서도 뒤쪽 Dimmed가 HomeIndicator 배경으로 비쳐 보이지 않게 합니다.

### 바텀시트 화면의 position 사용 범위 (2026-10-27 사용자 교정)
- **바텀시트 화면에서 position(Absolute)은 `Dimmed`와 `StatusBar`에만 적용합니다. `BottomSheet`와 `HomeIndicator`는 position으로 띄우지 않습니다.** 화면 루트는 Vertical Auto Layout으로 구성하고, 두 컴포넌트는 `layoutPositioning: AUTO`인 자식으로 하단에 연속 배치합니다. 루트 gap·하단 padding은 0이며 BottomSheet 가로 Fill·세로 Hug(해당 유형의 최소/고정 높이 예외 유지), HomeIndicator 가로 Fill·원형 높이 및 os: iOS를 유지합니다.
- 문자 입력 바텀시트에 키패드가 있으면 `BottomSheet → Keypad(실제 Item / Pad) → HomeIndicator`를 Auto Layout 흐름으로 배치합니다. 배경 Popup이나 이를 보존하는 Fill·clip 래퍼는 추가하지 않습니다. 기획의 뒤 화면은 재현하지 않고 루트 배경과 Dimmed만 사용합니다. 원형 컴포넌트 내부에서 정의한 position은 이 규칙으로 일괄 변경하지 않습니다.
- 최종 검수는 화면 레벨 Absolute 목록이 Dimmed·StatusBar뿐인지, BottomSheet·HomeIndicator 및 키패드가 AUTO인지, 높이가 달라져도 하단 안전영역에 이어 붙는지 확인합니다. 기존 좌표를 유지한 채 이름·외형만 바꾼 것은 수정 완료가 아닙니다.

### Popup 내부 레이어명 원복 (2026-10-27 사용자 최종 교정)
- **Popup > Slot 안의 3단 영역은 `Header`, `Body`, `Footer`로 명명합니다.** 약관 상세(PDF)·키패드·패턴·일반 풀팝업에 동일하게 적용하며 `## HEADER`, `## BODY`, `## FOOTER`로 바꾸라는 이전 지시는 철회합니다.
- 이번 변경은 Popup 내부 영역의 레이어명에만 적용합니다. 일반·완료 화면의 아트보드 직계 `## HEADER`, `## BODY`, `## FOOTER` 명명은 유지합니다. Popup의 Slot 계층·컴포넌트 연결·속성·Fill/Hug/Absolute·패딩·간격과 하위 `Title Area`, `body` 명칭은 그대로 유지합니다.

### 문자·숫자 서체 판정 최종 기준 (2026-10-28 사용자 확정)
- **서체 판정 단위는 실제 Text 레이어입니다.** 문자와 숫자가 하나의 Text에 함께 있으면 그 Text 전체를 **KBFG Text**로 적용합니다. 같은 Text의 숫자 구간만 Pretendard로 바꾸지 않습니다.
- **숫자와 문자가 각각 별도의 Text 레이어로 분리되어 있으면 숫자 Text는 Pretendard, 문자 Text는 KBFG Text**를 사용합니다. 숫자 전용 텍스트·입력값은 Pretendard입니다. 서체를 바꾸기 위해 기존 혼용 Text를 임의로 쪼개지 않습니다.
- **Table에서 숫자만 사용하는 셀은 Pretendard**를 적용합니다. 한 Text에 숫자와 문자가 섞인 셀은 KBFG Text이며, 셀 안에서도 별도 Text로 분리되어 있으면 각 Text 단위로 위 기준을 적용합니다.
- **DataList의 데이터(값) Text가 숫자만이면 Pretendard, 문자와 숫자가 섞이면 KBFG Text**를 적용합니다. 항목명 Text는 KBFG Text이며 항목명과 값이 같은 DataList에 있다는 이유로 둘을 하나의 혼용 Text로 판정하지 않습니다.
- 예: 하나의 Text인 `123,000원`, `총 3건`, `2026년 7월`은 전체 KBFG Text입니다. 별도 Text로 된 `123,000`과 `원`은 각각 Pretendard와 KBFG Text입니다. 숫자 값의 자릿수 구분자·소수점 등 서식 기호는 해당 숫자와 같은 서체를 사용합니다.
- 종전 **“동일 Text 안에서도 분리된 데이터는 구간별로 서체를 매핑”**하는 지시는 철회합니다. 의미상 분리되어 보이는 것이 아니라 **실제 별도 Text 레이어인지**로 판단합니다.
- 최신 라이브러리의 해당 역할·크기·굵기에 맞는 Text Style과 서체 변수를 적용하고 Pretendard Variable로 대체하지 않습니다. 크기·굵기·행간·자간·색상·Hug/Fill·인스턴스 연결·공개 옵션은 보존하며 OS 상태바와 승인된 더미이미지 등 별도로 정한 서체 예외는 유지합니다.
- 최종 검수에서 실제 Text 레이어 경계·문구·family·style/variable 연결, Table 숫자 셀과 DataList 값의 분기를 확인합니다. 문서 갱신만으로 기존 Figma 화면 일괄 수정을 완료한 것으로 보고하지 않습니다.

### v0.95 약관 상세·약관 동의 레이아웃 갱신 (2026-10-27 사용자 확정)
- 이번 사용자가 지정한 7개 참조는 `Templates(작성중)` 페이지에 있더라도 **약관 상세 및 동의 레이아웃의 승인 기준**입니다. 페이지 이름만으로 적용을 보류하지 않습니다. 최신 라이브러리 `09eGMNTNnkE0CTxPdr7lnk`에서 원형을 직접 확인·import하고, 기획의 문구·개수·순서·선택 상태에 맞춥니다. 라이브러리 원본은 읽기 전용이며 산출물에서 적용합니다.
- **약관 상세**는 §2.G의 `Popup > Slot > Header / Body / Footer` 구조를 사용합니다. **약관 동의 입력·선택**은 §4의 `ConsentGroup` / `Item / Consent` / `ConsentFinal` 조합을 사용합니다. 약관 동의 화면 전체를 자동으로 Popup으로 바꾸지는 않습니다.
- 이 갱신은 종전 약관 상세의 아트보드 직계 3단 구조·Container 1/2 유지 지시와, 종전 약관 동의의 `Depth 1~4` 일반 프레임·`Consent solid/basic`·수동 `Outline Container` 제작 규칙을 대체합니다. 해당 구형 구조를 새 약관 제작의 기본으로 사용하지 않습니다. 다른 유형의 일반 화면·키패드 Popup 규칙은 유지합니다.
- v0.95 참조의 `Title / Page > Item / Label(page)` 제목은 현재 Default 기준 **24px Medium / 행간 34px**입니다. 과거 22px/31px 실측값을 고정해 덮어쓰지 않고, 현재 원형 Text Style·font-size/title/3xl·line-height/title/3xl·font-weight/medium 변수 및 실제 모드를 유지합니다.

### 모든 컴포넌트는 최신 라이브러리 원형에서 직접 적용 (2026-10-23 사용자 확정)
- **모든 컴포넌트의 기준은 [MO 디자인 라이브러리](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=0-1)의 현재 원본**입니다. `Title / Page`에만 한정하지 않고 입력·약관·버튼·목록·인포박스·아이콘·헤더·푸터 등 전체에 적용합니다. 주변 화면이나 이전 제작본의 외형·스타일·변수·override를 기준으로 새 화면을 만들지 않습니다.
- 기획안에서는 문구·순서·상태·필수/선택·행동·화면 유형을 읽습니다. 기획안의 기존 인스턴스나 주변 화면은 필요한 컴포넌트의 역할을 찾는 단서일 뿐이며, 그 인스턴스의 수정된 텍스트·크기·색상·변수를 그대로 복제하지 않습니다. 사용자가 명시한 승인 예시는 구성·위계·간격 규칙의 근거로 유지하되, 하위 컴포넌트와 토큰은 최신 라이브러리 원형을 확인하여 적용합니다.
- 제작 전에 사용할 원본의 component key, 공개 속성, 실제 Slot 구성, Text Style key와 변수 연결을 직접 확인하고 **해당 라이브러리 컴포넌트를 import하여 새 인스턴스로 배치**합니다. 캐시·레지스트리·검증된 제작 스크립트는 탐색과 절차 재사용에만 사용하며 현재 원본 확인을 대신하지 않습니다. 현재 정의와 다른 오래된 로컬 원형이나 이전 화면의 clone을 최신 원형으로 간주하지 않습니다.
- Slot 안의 텍스트도 라이브러리에서 정의한 실제 하위 컴포넌트를 사용합니다. 예를 들어 `Title / Page`의 페이지 제목은 **`Item / Label (variant: page)`**, 현재 원본 Medium 스타일(v0.95 Default 기준 24px)과 `font-weight/medium` 연결을 유지하고 문구만 매핑합니다. 기획의 Bold 일반 Text를 그대로 넣거나 모든 컴포넌트의 굵기를 일괄 Medium으로 바꾸지 않습니다. 다른 컴포넌트 역시 각각의 원본 Weight·색상·크기·행간·서체 변수를 따릅니다.
- 원형 내부의 Hug/Fill/Fixed, 패딩·간격, 스타일·변수와 공개 속성 연결을 보존합니다. 일반 래퍼용 Auto Layout 처리를 모든 인스턴스에 일괄 적용하지 않습니다. 기획에 없는 더미 제목·설명·툴팁·아이콘은 원형 공개 속성으로 숨기고, 필요한 아이콘은 라이브러리 원본을 instance-swap으로 지정합니다. 문서에 명시된 높이·간격 등 사용자 교정은 해당 범위에만 적용합니다.
- 완료 전 라이브러리 원본과 실제 인스턴스·텍스트 구간의 style/variable key, Slot 계층, 크기 모드, 문구·상태를 대조하고 화면의 잘림·겹침을 확인합니다. variant·size·선택·가시성·instance-swap 등 편집 옵션은 원본이 지원하는 연결과 전환을 유지합니다. 현재 원형을 확인하지 못했거나 전환 검수가 실패하면 주변 화면으로 추정 대체하거나 정상 완료로 보고하지 않습니다.

### Infobox / Card 버튼은 원형 Button Area 사용 (2026-10-23 사용자 확정)
- 인포박스 안에 버튼이 필요하면 [라이브러리 기준25386:80100](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=25386-80100)처럼 **`hasButton: true`로 원형 `Button Area`를 노출**합니다. **`Slot-Contents` 안에 버튼을 넣지 않습니다.**
- 계층은 **`Infobox / Card > Slot-Contents`(본문)와 `Infobox / Card > Button Area > TextButton`(버튼)**입니다. 두 영역은 인포박스의 직계 형제이며 원형 인스턴스와 공개 속성을 유지합니다. 버튼을 담으려고 Slot 안에 별도의 Button Area를 만들거나 detach하지 않습니다.
- 참조 TextButton은 **secondary / xsmall / hasPrefix false / hasSuffix true / underline false**, 우측 원형 `line-chevron-right`, Hug·Hug 및 문구 WIDTH_AND_HEIGHT를 사용합니다. 원형 Button Area는 Horizontal / Fill·Hug / 우측 정렬(MAX)·수직 center / gap12px / padding-top4px입니다. Slot-Contents gap8px와 원형 padding은 보존합니다.
- 제목·prefix·suffix는 기획에 필요한 경우에만 해당 공개 속성으로 노출합니다. 버튼 구조 교정을 이유로 참조의 더미 제목·아이콘·본문을 추가하지 않고 기존 안내 문구·목록·버튼명을 유지합니다. 기준 작업 인포박스는 [2180:8644](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2180-8644)의 `앱 알림 설정`입니다.


### Feedback 후속 콘텐츠 간격 (2026-10-23 사용자 확정)
- **`Feedback` 다음에 별도의 본문·설명·목록 등 후속 콘텐츠 블록이 이어지는 경우 외부 간격은 40px (`spacing/6xl`)**로 적용합니다. 일반 BODY 기본 gap 32px보다 우선하며 완료 화면의 후속 데이터뿐 아니라 [재외국민 비대상 안내 2157:9320](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2157-9320)처럼 안내 뒤 콘텐츠가 이어지는 화면에도 적용합니다.
- 참조 화면은 `## BODY` > `Container 1`(실제 Feedback) → `Container 2`(후속 안내) 구조이며 BODY의 itemSpacing을 **32px에서 40px로 교정**했습니다. Feedback 하단 경계부터 다음 콘텐츠 상단 경계까지 실제 간격 40px를 확인합니다. 래퍼 패딩과 gap을 중복 가산하거나 빈 프레임으로 여백을 만들지 않습니다.
- 이 규칙은 **Feedback 뒤의 외부 간격**입니다. Feedback 내부 아이콘·제목·보조 문구 간격, BODY 상단 패딩, 후속 콘텐츠 내부 Title / Section → 콘텐츠16px·알려드립니다 밖 반복 Title / TextList Group 사이24px는 각각 유지합니다. 알려드립니다 내부 Element 뒤8px·구획 사이20px는 최신 명세를 따릅니다. 앞쪽 `Chip / Basic` → Feedback의24px 규칙도 변경하지 않습니다.


### 항목에 포함된 스위치 크기 (2026-10-23 사용자 확정)
- [빠른 로그인 기준 2347:15715](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2347-15715)처럼 항목에 스위치를 조합하는 경우, 실제 스위치 컴포넌트의 공개 속성을 **`size: medium`**으로 설정합니다. 빠른 로그인과 같은 설정 항목의 스위치에 동일하게 적용합니다.
- 너비·높이를 임의로 조절해 medium 외형을 흉내 내지 않고 원본 인스턴스와 공개 size 속성을 사용합니다. 기획의 켜짐·꺼짐 및 비활성 상태, 레이블, 기존 항목 구조·간격·서체·변수 연결은 유지합니다.


### 키패드·패턴 입력 화면의 Popup 및 AppBar 제목 (2026-10-23 사용자 확정)
- 앞으로 **키패드 입력 화면과 패턴을 그리는 화면은 원본 `Popup` 컴포넌트 틀**로 제작합니다. 이 유형은 일반 화면의 최상위 3단 구조보다 본 최신 사용자 지시를 우선합니다. 기존 인증 화면 모두를 Popup으로 확대하는 규칙은 아닙니다.
- 구조는 `StatusBar`(최상단 Absolute) + `Popup > Slot > Header / Body / Footer`이며, 기존 본문·입력 컴포넌트·키패드·패턴의 원형 연결과 속성·문구·배치를 유지합니다. 키패드·패턴 Popup의 Body 패딩은0, 첫 Container 상단24px를 적용합니다. 종전 Body 자체 상단24px는 2026-11-04 사용자 교정으로 철회합니다.
- **AppBar는 `variant: sub`, `hasTitle: true`**로 설정하고 KB 로고를 노출하지 않습니다. [승인 기준 2380:12952](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2380-12952)처럼 AppBar의 **`Label` Auto Layout 안 `타이틀`**에 이전 화면에서 쓰던 실제 AppBar 제목을 적용합니다. 기준의 제목은 `KB국민인증서 발급`이며 다른 흐름에 이 문구를 고정 복사하지 않습니다.
- 이전 화면의 AppBar 제목을 그대로 이어받고, 아트보드명·페이지 ID·본문 입력 안내를 제목으로 대신하지 않습니다. 원형 Title Text Style·서체·변수·Label 구조를 유지하며, 기존 hasTitle false는 이 유형에서 최신 true 지시로 교정합니다. 닫기 버튼과 기획의 입력 상태도 보존합니다.


### 섹션 제목·반복 제목 목록 그룹 간격 (2026-10-22 사용자 확정)
- **`Title / Section` 다음 콘텐츠와의 외부 gap은 16px (`spacing/xl`)**입니다. Text·TextList Group 등 후속 콘텐츠의 종류와 관계없이 적용합니다. `TextList Group` 내부 항목 간격 8px와 혼동하지 않습니다.
- **알려드립니다 밖의 반복 `Title / TextList Group` 사이 기본 gap은 24px (`spacing/3xl`)**입니다. 알려드립니다 내부는 최신 명세의20px·Element 뒤8px를 적용합니다. 각 그룹 내부의 Title / Section → TextList Group은 16px, 그 안의 반복 TextList 항목 간격은 기존 8px를 유지합니다. 부모 래퍼 이름이 `Title / Contents`여도 반복 그룹 사이에는 24px를 적용합니다.
- [전자칩 태그 기준 2153:8503](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2153-8503)의 두 Title / TextList Group 내부는 각각 16px, 두 그룹을 감싼 Title / Contents는 24px입니다. 종전 제작본의 내부 8px·그룹 사이 16px는 승인 기준이 아닙니다.


### 이미지 영역 다음 콘텐츠 기본 간격 (2026-10-22 사용자 확정)
- **`Image Area` 또는 단독 `ImageContainer` 다음 콘텐츠와의 기본 외부 gap은 24px (`spacing/3xl`)**입니다. 후속 콘텐츠 종류와 무관하게 적용하고 일반 BODY gap 32px보다 우선합니다. 사용자가 별도로 명시한 간격이 있으면 해당 지시를 따릅니다.
- Image Area로 감싼 구성은 **Image Area의 바깥 경계부터** 다음 콘텐츠까지 24px, ImageContainer 단독 구성은 **ImageContainer의 바깥 경계부터** 다음 콘텐츠까지 24px를 적용합니다. 이미지 내부와 래퍼 외부에 각각 24px를 중복 적용하거나 빈 프레임·추가 padding으로 간격을 늘리지 않습니다. 기존 Image Area 내부 패딩·이미지 크기·Title / Page → Image Area gap 0px는 유지하며, 승인된 Image Area 전체를 빈 ImageContainer로 대체하라는 뜻은 아닙니다.

### 키패드 화면 본문 상단 패딩 (2026-11-04 교정)
- 일반 ## BODY와 키패드·패턴 Popup의 Body 모두 padding0이다. 상단24px는 첫 Container가 소유한다. Keypad 원형 내부 패딩은 그대로 유지하고 PDF 등 다른 Popup Body에 이 예외를 확대하지 않는다.

### Infobox 후속 간격·선택 그룹 간격·임의 강조 금지 (2026-10-21 사용자 최종 교정)
- **Infobox / Card 다음 일반 콘텐츠**: Title / Section은 첫 절의 조건별 32/24px를 적용하고, 나머지 후속 콘텐츠와의 외부 간격은 **24px (`spacing/3xl`)**로 적용합니다. 각각을 감싼 Container 사이에도 같은 실제 간격을 적용하며 BODY 기본 32px 및 종전 Infobox / Card → TextList 12px보다 우선합니다. 카드 내부 Slot·TextList 간격이나 카드 앞쪽 Title·InputField와의 간격은 이 규칙으로 변경하지 않습니다. 빈 프레임·중복 padding으로 간격을 더하지 않습니다.
- **선택 그룹 내부 간격 (2026-11-05 교체)**: `Radio Group`·`Checkbox Group`(`CheckBox Group`)은 항목 간 세로(행)8px (`spacing/md`), 가로(열)16px (`spacing/xl`), `Title / Element`→선택 그룹8px (`spacing/md`)을 적용합니다. 종전20px 일괄 규칙은 폐기하며 상세는 상단 「체크박스·라디오 배치 간격」을 따릅니다. 원형 내부와 CheckSub·약관 목록은 별도 유지합니다.
- **기획에 없는 문장 내 강조·링크 추가 금지**: 메뉴명·대괄호·다른 화면을 언급하는 문장이라는 이유만으로 Bold/Medium, 강조색, 밑줄, hyperlink·이동 동작을 추가하지 않습니다. 기획 또는 사용자 지시에 명시된 구간에만 해당 강조·링크 규칙을 적용합니다. `[고객정보조회(개인정보열람)]`처럼 기획에 강조·링크가 없는 구간은 주변 일반 본문과 동일한 원본 Text Style·Weight·색상을 유지합니다. 링크 스타일 규칙은 이미 링크로 확정된 구간의 표현 방법이며, 링크 여부를 임의 판정하는 근거가 아닙니다.
- **기획에 있는 강조는 반드시 반영 — 동일 크기 Medium (2026-10-21 최종 명확화)**: 위 금지 규칙은 기획의 강조·링크를 생략하라는 뜻이 아닙니다. 기획에 표시된 강조 구간과 링크는 보존하며, 본문 강조 굵기는 **현재와 동일한 텍스트 크기·계열의 `medium` 변수에 연결된 원본 Medium Text Style로만** 변경합니다. 기획에서 Bold로 표현했더라도 강조 의도를 동일 크기 Medium으로 매핑하고 Bold·Semibold·크기 확대·고정 fontWeight 값으로 대신하지 않습니다. 예: 14 Light → 14 Medium, 16 Light → 16 Medium. 굵기만 강조된 경우 색상·밑줄·링크를 덧붙이지 않고, 색상·밑줄·링크는 각각 기획에 명시된 표현만 따릅니다. 실제 링크 구간의 굵기도 Medium 기준을 우선합니다. 제목·CTA 등 DS 컴포넌트의 원형 Weight 전체를 일괄 Medium으로 바꾸는 규칙은 아닙니다.

### 인포박스 단일 안내와 본문 섹션 제목 (2026-10-21 사용자 재확정)
- **인포박스 안의 단일 안내 항목**: [발급폐기내역조회 2158:10984](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2158-10984)처럼 인포박스 콘텐츠에 `TextList / Unordered`가 하나만 들어가는 경우, 불릿 없는 일반 텍스트로 구성합니다. 한 항목이 여러 줄로 줄바꿈되거나 문장을 여러 개 포함해도 항목 수를 늘려 해석하지 않습니다. 일반 텍스트는 `Text` Vertical Auto Layout(gap·padding 0, Fill·Hug) > 편집 가능한 `Content`로 감싸고 원본 Text Style·변수·색상 연결을 유지합니다. Infobox / Card는 기존 단일 항목 규칙의 `Dynamic/Body/xs∙14∙Light` 및 `text/neutral/tertiary`를 따르고, 다른 인포박스는 각 원형의 해당 본문 스타일을 유지합니다. 복수 안내 항목의 TextList와 인포박스 밖 일반 본문의 단일 TextList 유지 규칙은 구분합니다.
- **본문 구획의 제목은 실제 Title / Section 사용**: [재외국민 비대상 안내 2157:9320](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2157-9320)의 `재외국민이란?`, `재외국민 등록방법(1가지 선택)`처럼 뒤따르는 설명·목록을 대표하는 섹션 제목은 실제 **`Title / Section` 컴포넌트 인스턴스**로 구성합니다. 일반 Text에 Medium/Bold를 적용하거나 래퍼 이름만 Title로 바꾸어 대신하지 않습니다. 제목 문구만 매핑하고 원형 서체·Weight·스타일·변수·공개 속성을 유지하며, 기획에 없는 SubTitle·Description·아이콘·suffix는 원형 노출 속성으로 숨깁니다. 아래 설명은 일반 Text, 목록은 해당 TextList 규칙을 따릅니다. 제목으로 보이는 외형뿐 아니라 실제 인스턴스·mainComponent key를 검수합니다.

### Chip 가로 스와이프·Data Block 아웃라인·데이터 없음 아이콘 (2026-10-21 사용자 확정)
- **Chip 직후 콘텐츠 간격 (2026-10-21 최종 교정)**: `Chip / Basic` 다음에 **`Feedback` 또는 이를 감싼 `Feedback` 래퍼가 오는 경우**, 부모 Auto Layout의 **gap은 24px (`spacing/3xl`)**로 설정합니다. [승인 기준 2180:10209](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2180-10209)을 참조하며, 이 경우에는 종전 8px 규칙보다 24px 예외를 우선합니다. `Data Block Group`·목록·일반 본문 등 **그 밖의 다음 콘텐츠와의 gap은 8px (`spacing/md`)**을 유지합니다. Chip 원형의 내부 패딩, Data Block Group 내부 반복 박스 간격, Feedback 래퍼 내부 패딩은 별도 규칙대로 유지합니다. 빈 프레임이나 중복 padding-top으로 외부 간격을 추가하지 않습니다.
- **Chip / Basic의 기획 방식 보존**: [사용자 수정 기준 2158:8074](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2158-8074)처럼 기획이 좌우 스와이프를 표현한 경우, Chip은 한 줄 가로 스와이프/스크롤 형태로 구성하고 우측 확장·접기 화살표를 노출하지 않습니다. `hasControl: false`, `extended: false`, Slot Horizontal / NO_WRAP과 원본 클리핑을 유지합니다. 모든 항목을 한 화면에 보이게 하려고 확장형·여러 줄·폰트 축소·문구 생략으로 바꾸지 않습니다. 뒤 항목이 일부 보이거나 뷰포트 밖에 있는 것은 가로 스와이프 기획의 일부입니다. 항목명·순서·선택 상태·원본 variant 및 전환 연결을 보존합니다. 속성 값만 false인지 보지 말고 실제 ControlContainer와 화살표가 비노출인지 확인합니다. 프로토타입 스크롤 동작을 구현·완료 보고할 때는 실제 가로 스크롤 설정과 동작을 별도로 검증합니다.
- **Infobox / Card와 이어지는 Data Block**: 위 사용자 수정본처럼 상단 회색 Infobox / Card와 Data Block의 솔리드 배경이 반복되어 시각적으로 중첩되는 경우, 하단 Data Block은 **아웃라인형**을 사용합니다. Fill `surface/neutral/quaternary-muted` + Border `border/neutral/secondary-muted` + `stroke/md`, padding·radius 20px를 적용하고 DataList의 문구·순서·스타일·변수·기존 간격을 보존합니다. 역할명은 Data Block이며 Card / Surface로 바꾸지 않습니다. 이 경우 아래 일반적인 아웃라인/회색 무테 선택 재량보다 본 규칙을 우선합니다. 다른 맥락의 회색 무테 허용까지 전역 폐지하지는 않습니다.
- **데이터가 없는 경우의 아이콘**: 조회 결과·이력·내역 등 표시할 데이터가 없는 모든 Empty State의 Feedback은 [기준 2150:14233](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2150-14233)처럼 **`status-nodata`** 원본 아이콘을 사용합니다. `status-noResult` 돋보기·검색 아이콘, 경고·완료 아이콘 등으로 임의 대체하지 않습니다. `Item / Feedback`의 공개 status instance-swap 속성으로 연결하고 실제 mainComponent key까지 확인합니다. Feedback 크기·문구·간격은 해당 Empty State 규칙을 유지하며, 아이콘 통일을 이유로 완료 화면 Large 규칙을 빈 상태에 적용하지 않습니다.

### 은행·증권사 선택 화면 통일 (2026-10-20 사용자 최종 확정)
- 앞으로 은행·증권사 선택 화면은 [은행/증권사 선택 2101:12453](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2101-12453)을 공통 기준으로 재사용합니다. 종전 `2109:3661`의 심볼 매핑만 참고하는 범위를 넘어, 바텀시트·Tab·GridButton·아이템·기관 심볼의 구성과 속성을 함께 통일합니다. 다른 선택형 버튼의 일반 primary/grid 예시보다 이 전용 기준을 우선합니다.
- **바텀시트와 Tab**: 제목은 `은행/증권사 선택`, 닫기 버튼을 유지합니다. BottomSheet의 `hasScrollDim: true`, `hasStickyButton: true`를 유지하고 StickyButton은 `hasCTA: false`, `hasSubButton: false`, `hasScrollDim: true`로 하단 스크롤 딤만 표시합니다. Slot은 가로 Fill·세로 Hug / padding `0 0 20px` / gap 24px이며, 직계 자식은 `Tab` → `GridButton` 순서입니다. Tab은 `1depth / extendable: false`, 은행·증권사 두 항목과 기획의 선택 상태를 사용합니다.
- **기관 Grid**: GridButton은 `variant: secondary / type: grid`, 가로 Fill·세로 Hug / 좌우 padding 20px입니다. 내부 Slot의 실제 Grid Auto Layout은 3열 균등 FLEX 1, 행·열 gap 8px, 행 높이 Hug를 유지합니다. 참조의 18개·6행은 현재 은행 목록의 결과이며 실제 행 수는 기획 항목 수에 맞춥니다. 기관명·순서·중복·선택/비활성 상태는 기획대로 보존합니다.
- **기관 아이템과 심볼**: `Item / Vertical`은 secondary / hasIcon true / hasSubLabel false, padding 16px / gap 12px / Grid 셀 가로·세로 Fill을 유지합니다. 참조의 셀 높이는 100px이며 고정 3열 기준 현재 폭은 약 111.33px입니다. IconContainer는 size 36, Label과 내부 문구는 원본 Hug·서체·변수를 유지합니다. 기관별 원본 심볼을 공개 instance-swap 속성으로 매핑하고 기본 ICON·공통 아이콘·다른 기관 심볼로 대체하지 않습니다. 카드·List·primary GridButton으로 임의 변형하지 않습니다.

### CTA Label Hug 및 은행·증권사 심볼 (2026-10-20 사용자 확정)
- **CTA 문구는 원본 Hug 상속**: `StickyButton > ButtonGroup > BoxButton > Label > 버튼명`에서 Label과 내부 텍스트의 원형 가로·세로 Hug를 유지합니다. 텍스트는 원형 `textAutoResize: WIDTH_AND_HEIGHT`를 상속하며 문구만 변경합니다. `resize()`·고정 width·`textAutoResize: HEIGHT`·일반 본문용 Fill/자동 높이 처리를 버튼명에 적용하지 않습니다. CTA 바깥 버튼의 Fill 또는 원형 높이와 내부 Label/문구의 Hug는 구분합니다.
- **크기 override 금지 및 검수**: 원본이 이미 Hug이므로 매번 크기 속성을 재설정하지 않습니다. 잘못된 크기 override만 제거하고 문구·상태·아이콘·원형 서체·스타일·변수를 보존합니다. `49px` 등 현재 측정된 폭은 Hug의 계산 결과일 수 있으므로 숫자만으로 고정폭 여부를 판단하지 않고 Resizing과 override를 확인합니다. 문구 변경 뒤 자연스럽게 폭이 갱신되는지 검수합니다.
- **은행·증권사 선택은 실제 기관 심볼 매핑**: [은행/증권사 선택 2109:3661](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2109-3661)처럼 `GridButton > Slot > Grid > Item / Vertical > IconContainer`를 유지하고 IconContainer의 공개 instance-swap 속성에 해당 은행·증권사의 원본 심볼을 적용합니다. 기본 `ICON`, 공통 아이콘, 임의 로고나 다른 기관 심볼로 대신하지 않습니다. 이 유형은 도움말 목록에서 작업자가 아이콘을 지정하도록 기본 아이콘만 두는 예외와 구분합니다.
- **범위와 출처**: 기획의 항목명·순서·중복·선택 상태와 Grid 행·열 구성을 보존합니다. 심볼은 MO 디자인 라이브러리 `09eGMNTNnkE0CTxPdr7lnk`의 F07. System Icon 페이지 `1:672` > `04 로고`(`18273:39357`)에서 기관명·기관 코드·component key를 확인하여 사용합니다. 은행은 `logo/bg/bank/` 원본을 우선하며 증권사는 해당 증권사 원본을 확인합니다. IconContainer의 원형 크기와 인스턴스 구조를 유지하고 detach·직접 그리기를 하지 않습니다. 심볼을 확인하지 못하면 다른 기관으로 추정 대체하지 않고 미확인으로 명시합니다.

### 사용자 승인 갱신 (2026-10-19): Tab 후속 간격과 조회 내역
- **Tab 후속 일반 콘텐츠 간격과 계층**: 1depth·2depth·3depth Tab 다음 입력, 목록, Data Block 등 일반 콘텐츠에는 **gap 24px (`spacing/3xl`)**을 적용합니다. **Tab 바로 다음 Infobox / Card는 최신 사용자 변경에 따라 gap 16px (`spacing/xl`)**을 적용합니다. 이 구간은 아래 BODY 기본 gap 32px보다 우선합니다. 같은 콘텐츠 블록은 하나의 `Container [순번]` 안에 구성하며, 간격을 맞추기 위해 각 요소를 별도 Container로 감싼 뒤 외부 복합 래퍼에 넣지 않습니다. 패딩이나 빈 프레임으로 간격을 대신하지 않습니다. 별도 명시된 특수 Feedback 패턴은 해당 규칙을 따릅니다.
- **Tab + Infobox / Card (2026-11-04 그룹핑 의무 삭제)**: 같은 Auto Layout/Container로 묶거나 특정 복합 레이어명을 사용하는 의무는 없다. 실제 Tab→Infobox / Card 간격16px, 전폭 외부 좌우0px·본문 래퍼 좌우20px 등 기존 간격·패딩 규칙은 유지한다.
- **건별 조회 내역의 Data Block 매핑**: 고객명·이용기관·이용서비스·인증완료처럼 한 건을 구성하는 사실 데이터는 와이어프레임의 평면 DataList Group·상하 Divider 형태를 그대로 복제하지 않고 **건별 Data Block**으로 치환합니다. 문구·값·순서·건수는 보존합니다. 일반 수평 DataList의 Divider 규칙보다 이 매핑을 우선하며, 완료 화면의 별도 Feedback·데이터 구조는 유지합니다.
- **승인 참조**: [아웃라인 Data Block](https://www.figma.com/design/0P0j17OPstNhC3LWjBdBGy/?node-id=4-979), [회색 무테 Data Block](https://www.figma.com/design/0P0j17OPstNhC3LWjBdBGy/?node-id=4-994). 두 링크는 기존 구조 참조이며 2026-10-28 최신 지시에 따라 Data Block 외형은 아웃라인으로 적용합니다. 회색 무테 참조를 기본 스타일 대안으로 재사용하지 않습니다.
- **구조와 토큰**: Vertical Auto Layout, padding 20px (`spacing/2xl`), radius 20px (`radius/2xl`), Title↔DataList Group gap 16px (`spacing/xl`), 목록 내부 gap 12px (`spacing/lg`). 각 DataList는 `layout: split`, `size: 14`, `hasDivider: false`를 적용합니다. 아웃라인은 `surface/neutral/quaternary-muted` + `border/neutral/secondary-muted` + `stroke/md`, 회색 무테는 `surface/neutral/tertiary-muted` + `strokes: []`를 사용합니다.
- **기획에 없는 요소**: 제목이 없으면 참조의 Title을 숨기고 빈 공간이나 임의 제목을 추가하지 않습니다. 기획에 없는 툴팁·아이콘도 숨깁니다. 복수 건은 `Data Block Group` 안에 모두 `Data Block`이라는 동일한 레이어명으로 열거하고 gap 12px (`spacing/lg`)를 적용합니다.

- **Design System URL**: `https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/MO-%EB%94%94%EC%9E%90%EC%9D%B8-%EB%9D%BC%EC%9D%B4%EB%B8%8C%EB%9F%AC%EB%A6%AC?m=auto&node-id=0-1&t=k9nL7yLI1W2gR3hE-1`
- **컴포넌트 원형 보존 및 타이포그래피 우선순위 원칙 (CRITICAL)**:
  - **작업자 편집 가능성 및 완료 조건 (2026-10-21 사용자 확정)**: 앞으로 전달하는 컴포넌트는 작업자가 Figma 우측 프로퍼티 패널에서 `variant`, `size`, 선택/비활성 상태, 노출 여부, instance-swap 등 원본이 공개한 옵션을 변경해도 원본이 지원하는 범위에서 정상 반영되어야 합니다. 실제 컴포넌트 인스턴스와 공개 속성·내부 연결 구조를 유지하며, 외형만 같게 만들거나 동작을 막는 구조 교체·override를 남기지 않습니다. Chip에만 한정하지 않습니다.
  - **실제 콘텐츠 적용 후 옵션 검수**: 화면용 문구·항목·상태를 적용한 최종 인스턴스에서 제공되는 옵션의 유효한 조합을 양방향으로 전환하여 내부 타입·시각 상태·레이아웃·문구·선택 상태·서체·변수가 원본의 전환 규칙대로 반영되는지 확인합니다. 원본에서 전환에 따라 바뀌도록 정의된 상태는 그 정의를 따릅니다. 프로퍼티 값만 바뀌고 실제 결과가 따라 바뀌지 않으면 완료가 아닙니다. 검수 후에는 기획 상태로 되돌립니다. Slot 수정이나 도구의 제약으로 자동 전환이 제한되면 정상 동작으로 전달하지 않고 영향을 받는 옵션과 제한을 명확히 알립니다. 원본이 지원하지 않는 동작까지 보장하거나 임의 추가하지 않습니다.
  - **원본 동작 보존 검수 (2026-10-21)**: 컴포넌트 인스턴스라는 사실과 외형 일치만으로 원형 보존을 판정하지 않습니다. 부모 variant가 내부 아이템 타입을 바꾸는 컴포넌트는 원본 기본 아이템과 연결 방식을 우선 유지하고, Slot을 비운 뒤 특정 타입의 아이템으로 일괄 교체하지 않습니다. 콘텐츠를 넣도록 설계된 일반 Slot까지 편집 금지하는 규칙은 아닙니다.
  - **Chip 전환 회귀 검수**: `Chip / Basic`은 원본에서 single은 `Item / SolidChip`, multiple은 `Item / LineChip`입니다. 실제 화면에 넣을 문구·항목 수·선택 상태를 적용한 뒤 `single → multiple → single` 및 사용하는 extended 상태를 왕복하여 내부 실제 component key·타입, 문구·선택 상태·서체·변수·배치를 비교합니다. 바깥 variant 값만 바뀌고 Slot 내부 타입이 고정되면 실패입니다. 검수 후에는 원래 기획 상태로 복원합니다.
  - **Slot override 한계 처리**: 기본 아이템의 문구·상태·가시성 변경도 도구에서 Slot override로 처리될 수 있으므로 '기본 아이템만 수정하면 해결된다'고 추정하지 않습니다. 원본과 수정본을 분리해 검증하고, 도구·원본 연결 구조·제작 방식 중 원인을 확인합니다. 동작이 보존되지 않으면 완료로 보고하지 않고 제한을 명시합니다. 검증 없이 원본 라이브러리 수정이 필수라고 단정하거나, 별도 허용 없이 원본을 변경·detach·새 컴포넌트로 대체하지 않습니다.
  - 디자인 시스템에 등록된 **컴포넌트 명칭은 절대로 변경하지 않습니다** (예: `Consent / 계열사 정보제공`, `CheckBox / 휴대폰번호` 등 한글 명칭이나 임의의 수식어를 덧붙여 컴포넌트명을 변형하는 행위 절대 금지).
  - 와이어프레임과 컴포넌트를 매핑하는 과정에서 **`Title / Page`**, **`Title / Section`**, **`Title / Element`** 등의 타이틀 컴포넌트를 매핑할 때, **와이어프레임 상에서 볼드(Bold) 등으로 임의 표기되어 있더라도 이를 개별 수정하지 말고 디자인 시스템 컴포넌트에 사전 정의된 원형 폰트 스타일/Weight를 최우선으로 유지**하여 적용합니다.
  - 가이드라인에 명시된 `DataList (layout: split, size: 14, hasDivider: false)`, `size: medium`, `variant: standard`, `os: iOS` 등의 속성은 Figma 컴포넌트 우측 패널의 **Component Properties(컴포넌트 속성)**를 의미하므로 정확히 일치시켜 적용합니다.
  - 임의의 신규 스타일을 정의하기 전에 디자인 시스템에 일치하는 컴포넌트가 있는지 먼저 확인하고 매핑합니다.
- **텍스트 스타일·변수 연결 보존 (2026-10-19 사용자 교정, CRITICAL)**:
  - 일반 본문과 문장 내 강조 구간 모두 원본 KBDS Text Style의 key로 스타일을 연결합니다. 변수의 이름·key와 alias 연결을 보존하며, 동일 이름의 새 변수나 고정 수치로 대체하지 않습니다.
  - 기획에 표시된 강조 구간을 생략하지 않고 동일 크기 계열의 원본 Medium Text Style 및 연결된 medium 변수를 해당 구간에 적용합니다. 예: 일반 본문 `Dynamic/Body/md∙16∙Light`, Face ID·지문 강조 구간 `Dynamic/Body/md∙16∙Medium`. Bold·Semibold 또는 크기 확대를 강조 수단으로 대신하지 않습니다. `fontName`, `fontWeight` 또는 크기·행간·자간을 직접 덮어써 Text Style과 변수 연결을 끊지 않습니다. 혼합 스타일을 적용할 때는 구간별 Text Style 적용 API(예: `setRangeTextStyleIdAsync`)를 사용합니다.
  - 변경 전 현재 구간의 서체를 로드하고, 변경 후 모든 구간의 style key와 `fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing` 변수 alias를 원본 스타일과 대조합니다. 텍스트 색상 변수도 유지합니다. 화면에 같은 서체로 보이더라도 스타일·변수 연결이 누락된 구간은 검수 실패입니다.
- **HomeIndicator 속성 규칙**:
  - `## FOOTER` 및 바텀시트/Dialog/Popup 최하단에 배치되는 `HomeIndicator` 컴포넌트는 우측 패널의 Component Property **`os: iOS`**를 필수로 선택하여 적용합니다.
- **SelectButton 타입 규칙**:
  - 간결한 항목들을 다룰 경우: Property **`word`** 타입 적용
  - 그렇지 않은 일반/문장형 항목인 경우: Property **`sentence`** 타입 적용 — 635:31188처럼 긴 발급서류명 단일 선택은 SelectButton(type: sentence, variant: single)으로 매핑하며 기획의 Radio 외형을 그대로 복제하지 않습니다.
- **텍스트 강조 및 Color Token 세부 규칙**:
  - **적용 전제**: 기획 또는 사용자 지시에 명시된 문장 내 강조에만 아래 스타일을 적용합니다. 메뉴명·대괄호만 보고 강조를 새로 만들지 않습니다.
  - 텍스트에 강조색(긍정, 부정, 단순 강조 등)을 적용할 때, 기본적으로 **동일 폰트 크기 계열 내 `medium` 타입의 텍스트 스타일/변수**를 적용합니다.
  - **테이블 내 예외 규칙 (CRITICAL)**: **`Table / Cell`에 들어가는 텍스트는 시맨틱(의미형)/비시맨틱(단순 강조) 특정 컬러를 적용하더라도 폰트의 Weight를 `medium`으로 변경하지 않고, 원형 그대로 `light`를 유지합니다.**
  - **시맨틱 상태 강조**:
    - 긍정: **`text/status/positive`**
    - 부정: **`text/status/negative`**
  - **단순 텍스트 강조 (비시맨틱)**:
    - 단순 파란색 강조: **`text/accent/blue`**
    - 단순 빨간색 강조: **`text/accent/red`**
    - 단순 검정색 강조: **`text/neutral/primary`**
- **인라인 링크 텍스트 스타일 (TextList / Unordered 및 일반 텍스트 공통)**:
  - **적용 전제**: 기획 또는 사용자 지시에서 링크로 명시된 구간에만 적용합니다. 단순 메뉴명·다른 화면 언급·대괄호를 링크로 추정하지 않으며, 기획에 없는 링크 외형이나 URL·이동 동작을 추가하지 않습니다.
  - 문장 중간에 링크 처리되는 부분을 표기할 경우:
    - **Color Token (2026-10-28 최종 교정)**: `text/neutral/primary` (종전 secondary 대체)
    - **Typography (2026-10-21 최종 교정)**: 동일 텍스트 크기·계열 내 `medium` 변수에 연결된 원본 Medium Text Style 적용. 종전 링크 구간 Bold 지정은 Medium으로 교정
    - **Type Settings**:
      - `Decoration`: **Underline** 체크
      - `Underline Details > Offset`: **`25%`** 설정
- **텍스트 버튼(TextButton) 및 아이콘 조합 규칙**:
  - 바로가기 버튼을 제외하고, 아이콘과 버튼이 조합될 경우 `TextButton`의 **`hasPrefix: True`**로 설정하고 버튼의 명칭/역할과 매핑되는 아이콘을 적용합니다.
  - 아이콘이 들어가지 않되 버튼으로 쓰여야 하는 경우: **`hasPrefix: False`**, **`hasSuffix: False`**, **`underline: True`** 설정
- **InputField 필수/선택 표기 규칙 (`Title / Element`, 2026-10-20 최종 교정)**:
  - 기획서상 **필수 항목(`*` 등)은 `optional` 래퍼 레이어를 비노출**합니다. 공개 속성 **`optional: false`**로 설정하고 실제 `optional` 프레임의 `visible: false`를 검수합니다. 텍스트만 지워 공간을 남기지 않으며, `*`나 `(필수)` 표기를 새로 노출하지 않습니다.
  - 기획서상 **필수가 아닌 항목은 `optional: true`**로 설정하고 원형 `Title / Element`의 기본 **`(선택)`**을 그대로 노출합니다. **색상·서체·Text Style·변수 연결은 어떤 것도 변경하지 않습니다.** 임의 강조색이나 필수 표기용 스타일로 덮어쓰지 않습니다.
  - 기존 `(필수)`·강조색 재정의가 남아 있다면 원형의 `(선택)` 텍스트·스타일·색상으로 복원한 뒤 필수 여부에 따라 래퍼 가시성만 제어합니다. 종전 `optional: true + (필수) + 3xs medium + text/accent` 지시는 폐기합니다.
- **InputField 자체 하단 안내/힌트 문구 규칙 (`hasFooter`)**:
  - `InputField`에 붙는 부연 설명이나 안내 문구 중, 불릿 리스트 형태가 아닌 단순 일반 문장 형태인 경우:
    - `InputField`의 Property **`hasFooter: True`** 설정
    - 하위 계층인 **`Item / Footer / hint`**에 해당 안내 텍스트를 적용
- **InputField 및 박스 아래 보조 TextButton (2026-10-20 최종 교정)**:
  - [휴대폰 인증 기준 2025:6834](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2025-6834)처럼 입력 필드 다음에 해결방법·도움말 등의 보조 버튼이 오는 경우, **`InputField / TextButton`** Vertical Auto Layout 안에 **`InputField` → `TextButton`** 순서로 배치합니다. 조합은 가로 Fill·세로 Hug, **gap 12px (`spacing/lg`)**입니다.
  - `TextButton` 래퍼는 가로 Fill·세로 Hug, gap 0, 가로 우측 정렬(`counterAxisAlignItems: MAX`), 세로 가운데 정렬입니다. 내부는 실제 **`TextButton` (`variant: secondary`, `size: small`, `hasPrefix: false`, `hasSuffix: true`, `underline: false`)** 인스턴스와 우측 이동 화살표를 사용하며 버튼 자체는 Hug·Hug입니다.
  - **최종 variant 기준**: [휴대폰 인증 2025:7407](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2025-7407)의 하단 TextButton `2025:7417`처럼 **인풋 조합 및 박스 아래에 별도 배치하는 TextButton은 `variant: secondary`**를 사용합니다. 앞서 이 패턴에 기록한 `primary`는 `secondary`로 교정합니다. 박스의 기존 간격·정렬은 유지하며 버튼 크기는 최신 small 기준을 적용하고, 박스 아래에도 InputField 조합의 간격·크기를 일괄 복제하지 않습니다. InputField 내부의 버튼과 독립 CTA에는 이 규칙을 일괄 적용하지 않습니다.
  - 상위 Container에서 `Title / Page`와 이 조합 사이 간격은 24px (`spacing/3xl`)입니다. InputField 내부 타이머·다시받기 등의 기존 속성과 기획 문구는 유지합니다. 입력 필드 뒤의 보조 이동 버튼 패턴이며, 독립 CTA나 InputField 내부 버튼까지 일괄 변경하지 않습니다.

---

## 2. Screen Frame & Base Structure (아트보드 규격 및 기본 구조)

### A. 아트보드(화면 프레임) 네이밍 및 배경 규칙
- **아트보드 네이밍 (2026-10-19 사용자 확정)**: 화면 내부뿐 아니라 기획서의 주변 페이지 ID 영역과 해당 화면의 연결 관계를 확인하고, 기획서 상의 중괄호(`{ ... }`)로 표기된 화면 명칭을 함께 읽어 명명합니다.
  - **페이지 ID가 있는 경우**: 페이지 ID 필드에 기재된 실제 값을 그대로 사용하여 `실제페이지ID_화면명`으로 명명합니다. 예: `F730_한글잔액증명서_발급신청`. `F730`은 형식 예시이며 실제 기획서에 없는 ID를 만들어 넣지 않습니다.
  - **페이지 ID가 공란인 경우**: 기존 방식인 `화면ID_화면명`을 유지합니다. 예: `화면ID_한글잔액증명서_발급신청`.
  - **접두어 출처 제한**: 접두어는 기획서의 `페이지 ID` 필드만 기준으로 합니다. 요구사항 ID, 상위 프레임명, 화면명 또는 흐름 주석의 `730MF`·`750MF` 등을 페이지 ID로 해석하거나 조합하지 않습니다. `-` 등 미기재 표시도 공란으로 처리합니다. 기존 화면명에 포함된 숫자나 약어를 추출하여 ID로 사용하지 않습니다.
  - **미확인과 공란 구분**: ID 영역을 읽지 못했거나 어느 화면의 ID인지 불명확한 경우 공란으로 단정하거나 임의로 추정하지 않고 미확인 상태를 명시합니다.
- **바텀시트, Dialog, Full Popup 아트보드 Background**: 바텀시트, Dialog, 풀팝업 화면 프레임 자체의 Background는 반드시 **`background/neutral/white`** 변수를 적용합니다.

### B. 일반 페이지 기본 규격 및 Resizing
- **일반 화면과 Popup 적용 범위 (2026-10-21 사용자 교정, 우선 적용)**:
  - 일반 화면은 **`## HEADER` / `## BODY` / `## FOOTER`를 아트보드의 직계 자식**으로 두는 구조를 기본으로 합니다. 일반 화면 전체를 `Popup > Slot > Header / Body / Footer`로 감싸지 않습니다.
  - **`Popup`은 기획의 페이지 형태 또는 사용자의 명시 지시에서 풀팝업으로 확인된 경우에만** 사용합니다. iOS 화면, 인증·PIN 입력 화면, 닫기(X) 버튼, 이전 제작본의 Popup 사용 여부만으로 풀팝업이라고 추정하지 않습니다. 풀팝업임이 확인되지 않은 일반 화면에는 기본 3단 구조를 적용하며, 근거가 불명확하면 임의로 Popup을 추가하지 않습니다.
  - [휴대폰 인증 2025:6834](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2025-6834)의 최상위 3단 구조를 기준으로 합니다. [인증 요청(iOS) 2027:732](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2027-732)를 Popup으로 감싼 기존 제작은 사용자 교정 대상이며, 일반 인증 화면용 템플릿의 근거로 재사용하지 않습니다.
  - 템플릿 복제 전에 화면 유형과 루트 계층을 대조하고, 완료 전 실제 직계 자식·레이어명·Vertical Auto Layout·StatusBar의 HEADER 소속을 검수합니다. 외형이 같더라도 일반 화면에 불필요한 Popup 래퍼가 남으면 구조 검수 실패입니다.
- **규격**: 가로 `390px`, 기본 세로 `844px`
- **Auto Layout**: Flow 속성은 **Vertical (세로 방향)** 적용
- **스크롤/콘텐츠 양에 따른 Resizing 규칙**:
  - **콘텐츠가 세로 844px 내에서 소화되는 경우**:
    - 아트보드 높이: `844px` 고정 (Fixed: 844)
    - `## BODY` 영역 높이: **Fill**
  - **콘텐츠가 세로 844px를 초과하는 경우**:
    - `## BODY` 영역 높이: **Hug**
    - 아트보드 세로 Resizing: 콘텐츠 길이에 맞춰 가변 대응하도록 **Hug** 적용

### C. 일반 페이지 최상위 레이어 그룹핑 구조
화면 프레임 바로 아래의 루트 레이어는 반드시 다음 3가지 영역으로 그룹핑하며, 세 영역 모두 **Auto Layout (Flow: Vertical)**을 적용합니다.

1. **`## HEADER`**:
   - 내부 필수 컴포넌트: `StatusBar`, `AppBar` 순차 배치
2. **`## BODY`**:
   - 실질적인 화면 콘텐츠(Container, Container 1, Container 2 등)가 위치하는 메인 영역
   - **Auto Layout 속성 (기본 및 예외)**: Flow: **Vertical**, **`gap: 32px` (`5xl` 토큰)**
     - **컴포넌트 조합 간격 우선 적용**: `StepIndicator` 직후 및 `Infobox / Solid` 다음 `InputField` 사이에는 **`gap: 24px` (`3xl` 토큰)**을 적용합니다. 각 컴포넌트를 감싼 `Container` 또는 `Container [순번]` 사이에도 동일하게 적용하며, 해당 구간에서는 기본 `gap: 32px`보다 우선합니다. (상세 규칙: 섹션 3 및 7-C)
     - **링크 리스트 전용 화면 예외**: 링크 리스트만 열거되는 화면의 경우 `## BODY`의 간격을 Auto Layout **`gap: 0px`**로 적용합니다.
   - **패딩 (2026-11-03 최종 변경)**: `## BODY`는 상하좌우0px다. 일반 Container 좌우20px·전폭 Container 좌우0px, 첫 Container 상단은 일반24px·피드백/상단 아이콘40px·Infobox / FullWidth·StepIndicator/1depth Tab 시작0px, 단일·복수 모두 마지막 Container 하단32px를 적용한다. 단일도 시작 UI별 상24/40/0과 하단32·spacing/5xl을 적용한다. 일반 본문과 전폭 UI가 섞이면 전폭 외부 래퍼0px + 본문 내부 래퍼20px로 나눈다. 상세는 문서 상단 「BODY 무패딩·Container 여백·선택 UI 복합 그룹」을 따른다.
   - **선택 UI**: Tab의 후속 콘텐츠 그룹핑은 의무가 아니다. Segment·Chip의 기존 복합 Auto Layout 그룹핑, 조합별 간격·원형 동작은 유지한다.
   - **'알려드립니다' 컨테이너 분할 필수 원칙**: `## BODY` 내에 '알려드립니다'가 위치할 경우, 다른 상단 요소들과 결합하지 않고 반드시 독립된 **`Container [순번]`으로 그룹핑하여 분할**합니다.
   - 높이 속성은 위 콘텐츠 양 규칙(Fill 또는 Hug)을 준수
3. **`## FOOTER`**:
   - **하단 고정 버튼(StickyButton / CTA)이 없는 경우**: `HomeIndicator` (Property: **`os: iOS`**)만 배치
   - **하단 고정 버튼(StickyButton / CTA)이 있는 경우**: `StickyButton(CTA)` + `HomeIndicator` (Property: **`os: iOS`**) 순차 배치

### D. 바텀시트(Bottom Sheet) 화면 규격 및 구조
바텀시트로 기획된 화면 역시 가로 `390px`, 세로 `844px` 규격 및 오토레이아웃을 적용하며 아래 레이어 구조를 준수합니다.

- **최소 콘텐츠 바텀시트의 Slot 높이 (2026-10-19 사용자 교정)**: 본문이 짧아 원본 BottomSheet의 최소 높이가 적용되는 경우, **Slot의 세로 Resizing을 Fill**(`layoutSizingVertical: FILL`)로 설정합니다. 원본 minHeight와 바텀시트 높이는 유지하고 남는 높이를 Slot이 흡수하여 하단 버튼 뒤에 불필요한 여백이 남지 않도록 합니다. Slot 안의 Container·Text·텍스트 자체는 Hug를 유지합니다. 긴 콘텐츠의 기존 Hug·스크롤 패턴까지 일괄 Fill로 바꾸지 않습니다. 승인 예시는 [권유직원 등록](https://www.figma.com/design/0P0j17OPstNhC3LWjBdBGy/?node-id=44-898)입니다.

- **아트보드 자체 Background**: **`background/neutral/white`**
- **레이어 계층 및 Position 구조**:
  1. **`Dimmed`**:
     - 사이즈: `390px * 844px` 사각형 (Rectangle)
     - Color Token: `background/overlay/dimmed` 변수 값 적용
     - 속성: **Position 설정(Absolute Position)하여 화면 전체에 띄움**
  2. **`BottomSheet` 컴포넌트**: 본문 바텀시트 UI 배치
  3. **`StatusBar`**:
     - 속성: `variant: iOS`, `mode: light`
     - 속성: **Position 설정(Absolute Position)하여 최상단에 띄움**
  4. **`HomeIndicator`**: Property **`os: iOS`** 적용, 최하단 배치
- **일반 선택형 바텀시트 (List Component 매핑 규칙)**:
  - **컴포넌트 계층**: `BottomSheet` > `Item / BottomSheet` > `Slot` 내부에 **`Container 1`**을 배치하고 그 안에 `List` 컴포넌트들을 열거합니다.
  - **오토레이아웃 간격 및 패딩**:
    - `List`들을 감싸는 `Container 1`의 Auto Layout **`gap: 8px` (`md` 토큰)**을 적용합니다.
    - `Container` 내에 삽입되는 `List` 컴포넌트 자체의 **좌우 패딩(padding-left, padding-right)은 `0px`**으로 설정합니다.
  - **체크 미표시·기본 선택 삭제 (2026-11-18)**:
    - 모든 일반 선택 List는 `hasSuffix: false`, `Item / Suffix checkMark`는 비노출합니다. 두 번째 List 등 특정 순번의 항목을 기본 선택하지 않습니다. 이전 선택 인덱스 계약으로 체크를 다시 노출하지 않습니다.
  - **List 높이 (2026-11-18)**:
    - 세로 **Hug (`layoutSizingVertical: HUG`)**로 설정합니다. 48px Fixed·공통 최소 높이48px를 강제하지 않습니다.
    - 원형 서체·변수·문구·순서·구분선·아이콘·부연 문구를 보존하고 줄바꿈이 잘리지 않도록 합니다. 높이와 외부 gap·Slot 패딩은 구분합니다. 도움말·이동형 등 전용 패턴은 해당 명세를 유지합니다.
  - **데이터 매핑**: 기획서에 명시된 리스트 항목 텍스트를 `List` 컴포넌트에 순차적으로 1:1 매핑합니다.
- **도움말·이용 방법 선택 바텀시트 (2026-10-19 사용자 승인, 위 일반 선택형보다 우선)**:
  - [인증번호 입력 도움말 기획](https://www.figma.com/design/CdyCQv4aFslTl7MGoQxmU9/?node-id=4469-44517)과 같은 이용 방법 선택 화면은 [추가 본인 인증 기준 185:14891](https://www.figma.com/design/KFlklMvGmg0MXGfAXvpprn/?node-id=185-14891)처럼 **테두리 카드 없이 `List` 인스턴스**로 구성합니다.
  - `BottomSheet > Slot > Container > List Group > List`를 기본으로 하며, 기획에 본문 안내가 있으면 Container의 `Text > Content` 다음에 `List Group`을 배치하고 둘 사이 gap 16px (`spacing/xl`)을 적용합니다. 단일 Container 이름에는 순번을 붙이지 않습니다.
  - **추가 본인 인증 방법 선택 유형은 위 「추가 본인 인증 바텀시트의 항목 사이 Divider」를 우선**합니다. Container에 List·Divider를 직계 교대로 두고 선 전후8px·List 상하12px를 적용합니다. 그 밖의 기존 도움말 전용 유형에서 Slot padding은 `0px 0px 20px`, Container는 `0px 20px`, 내부 `List Group` gap은 **0px**입니다. List는 가로 Fill·세로 Hug, 자체 padding `12px 0`, `hasHeader: false`, `hasPrefix: true`, `hasSuffix: true`입니다.
  - `Slot-Prefix`에는 **`Item / Prefix (variant: bgIcon)` 기본 인스턴스**를 둡니다. 원형의 48×48px 아이콘 영역(래퍼 폭 52px)을 유지하며, 최종 아이콘은 작업자가 직접 교체하므로 임의의 전화·챗봇 아이콘으로 매핑하지 않습니다.
  - Middle은 주 문구 16px Bold, 부연 문구가 있으면 14px Light 및 보조 텍스트 색상으로 배치합니다. Suffix는 **`Item / Suffix (variant: pageIndicator)`** 우측 화살표를 사용합니다. 원본 Text Style·색상·서체 변수 연결을 유지하고 기획의 문구와 항목 순서를 보존합니다.
- **계좌 선택 전용 바텀시트 화면 패턴**:
  - **BottomSheet Property**: **`hasScrollDim: True`** 설정
  - **컴포넌트 계층**: `BottomSheet` > `Slot` 내부를 **`Container`**로 감싸고 Auto Layout **`gap: 4px` (`xs` 토큰)** 설정
  - **List 내부 구조**:
    - `Slot-Prefix`: `Item / Prefix (variant: icon, size: 32)`, `IconContainer: icon` 항목을 기획서에 상응하는 은행명 아이콘으로 설정
    - `Middle`: `first` 내 폰트 스타일 유지, 상단 텍스트는 **통장명**, 하단 텍스트는 **`[은행명] 123456-04-123456`** 형식으로 기재 (Prefix 아이콘과 일치하는 은행명 반영)
    - `Slot-Suffix`: `Item / Suffix`에서 **`variant: checkMark`** 적용

### E. 다이얼로그(Dialog) 화면 규격 및 구조
Dialog 화면은 바텀시트와 동일한 레이어 구조를 가져가되, Dialog 컴포넌트의 위치 속성만 중앙으로 설정합니다.

- **Dialog Title 문장부호 (2026-10-29 변경)**: Title·Description의 구성과 관계없이 기획서의 마침표 유무와 문구를 그대로 적용합니다. 제목에 마침표를 강제로 추가하거나 제거하지 않습니다.

- **아트보드 규격 및 Background**: 가로 `390px`, 세로 `844px`, Background는 **`background/neutral/white`** 적용
- **레이어 계층 및 Position 구조**:
  1. **`Dimmed`**:
     - 사이즈: `390px * 844px` 사각형 (Rectangle)
     - Color Token: `background/overlay/dimmed` 변수 값 적용
     - 속성: **Position 설정(Absolute Position)하여 화면 전체에 띄움**
  2. **`Dialog` 컴포넌트**:
     - **오토레이아웃 상 화면 정중앙(Center Alignment)에 위치**하도록 설정
  3. **`StatusBar`**:
     - 속성: `variant: iOS`, `mode: light`
     - 속성: **Position 설정(Absolute Position)하여 최상단에 띄움**
  4. **`HomeIndicator`**: Property **`os: iOS`** 적용, 최하단 배치

### E-0. Dialog 문구 구성별 Item / Slot 사용 (2026-12-15 사용자 확정)

- **단일 문구형**: 별도 제목과 설명 구분 없이 한 문구만 전달하는 Dialog는 `Dialog > Slot > Item / Slot` 한 개를 두고 공개 속성을 **`variant: description`**으로 설정한다. 문장이 시각적으로 여러 줄로 줄바꿈되어도 한 문구형이면 동일하게 적용한다. 단일 문구를 title로 쓰거나 빈 title을 추가하지 않는다.
- **제목·설명형**: `Dialog > Slot` 안에 실제 `Item / Slot` 인스턴스 두 개를 직계 형제로 배치한다. 첫 번째는 **`variant: title`**, 두 번째는 **`variant: description`**이며 제목 → 설명 순서를 유지한다. 한 Item / Slot의 Text에 둘을 합치지 않는다.
- **컴포넌트 사용**: 레이어명을 Title·Description으로 바꾸는 대신 실제 Item / Slot의 공개 variant를 변경한다. 인스턴스 연결과 각 variant의 원형 Text Style·서체·변수·Hug 및 기존 Dialog 간격을 보존하며, detach·일반 Text 대체·수동 굵기 변경으로 흉내 내지 않는다. 문구·문장부호·의도된 줄바꿈은 기획을 따른다.
- **적용 범위**: 일반 문구형 Dialog의 콘텐츠 구성 규칙이다. 불릿이 추가되는 경우 E-1의 별도 목록 구조를, 대표전화·응답코드 Dialog는 전용 Title / Text 구조를 유지한다. 예시 화면의 Dialog Area·버튼 개수·문구·외곽 치수를 새로운 공통 규칙으로 복사하지 않는다.
- **검수**: 숨김 원형 요소를 제외한 실제 노출 Item / Slot의 개수·순서·공개 variant와 제목/설명 역할을 대조한다. 단순 문구형 Slot의 개수·옵션은 공통 검사에서 확인하며 기획상 역할과 실제 텍스트는 직접 대조한다.

### E-1. Dialog 제목과 불릿 목록 구조 (2026-12-18 사용자 정정)

- **적용 범위와 우선순위**: 불릿 안내를 포함한 Dialog에 적용하며, 대표전화·응답코드가 함께 있어도 이 구조를 우선한다. 불릿이 없는 단일 문구·제목/설명형은 E-0을, 불릿 없는 대표전화 Dialog는 전용 Title / Text 구조를 유지한다. 이 절은 과거 불릿의 Slot gap8·직계 형제 배치·primary 색상 및 대표전화 패턴의 일반 Text 제목/본문·Slot16 적용을 대체한다.

```text
Dialog (직계 gap20)
├─ Slot (Vertical / Fill·Hug / AUTO / padding0 / gap20·spacing/2xl)
│  ├─ Item / TextList Group (Vertical / Fill·Hug / AUTO / padding0 / gap8·spacing/md)
│  │  ├─ Item / Slot (실제 인스턴스 / variant: title)
│  │  └─ TextList Group (Vertical / Fill·Hug / AUTO / padding0 / gap4·spacing/xs)
│  │     └─ TextList / Unordered (실제 인스턴스 / bullet / 14 / depth1) × 기획 항목 수
│  └─ Title / Element (대표전화가 기획된 경우만 / Slot 직계 / 추가 래퍼 없음)
├─ Accordion (응답코드가 기획된 경우만 유지)
└─ ButtonGroup
```

- **Slot 간격**: native Dialog Slot의 실제 itemSpacing은20px이며 `spacing/2xl`을 연결한다. 제목과 불릿 사이8px는 `Item / TextList Group` 소유다. Slot을8px나16px로 줄여 내부 간격을 대신하지 않는다.
- **제목**: 실제 `Item / Slot`의 공개 `variant: title`을 사용한다. 일반 Text를 Title로 명명하거나 수동 Bold override로 대체하지 않는다. title의 원형 스타일·서체·변수·컴포넌트 연결을 보존한다.
- **목록 그룹**: 한 항목이어도 `TextList Group`으로 감싸며, 복수 항목 사이 gap4px·`spacing/xs`를 적용한다. 각 실제 `TextList / Unordered`는 bullet/14/depth1·Fill/Hug·AUTO다. native Container·Marker Wrapper·들여쓰기·내부 gap은 보존한다. 부모명은 실제 조합인 `Item / TextList Group`으로 정리한다.
- **색상·서체**: `TextList / Unordered`의 **불릿과 본문 모두 `text/neutral/tertiary`**를 연결한다. 본문은 KBFG Text Light14·행간20px 및 원형 typography 변수/스타일을 유지한다. 이전 primary 규칙은 폐기한다. 제목과 대표전화까지 tertiary로 바꾸지 않는다.
- **원문과 원형 보존**: 불릿을 수동 Text 안 문자로 합치거나 Item / Slot description으로 대신하지 않는다. 기획 문구·순서·의도된 줄바꿈·항목 수·강조·버튼 개수와 상태를 보존한다. 대표전화는 Slot 직계 Title / Element로만 배치하고 Title / Text로 재포장하지 않는다. Accordion·Dialog 외곽·안전영역은 해당 전용 규칙을 유지하며 예시 문구·번호·코드를 전역 기본값으로 복사하지 않는다.
- **검수**: Slot20/제목→목록8/항목4의 실제 수치와 각 spacing 토큰, native Item / Slot title·TextList Group·TextList / Unordered, 불릿과 본문의 tertiary 바인딩, 서체·Hug·줄바꿈·잘림을 확인한다. 특정 화면의 URL이나 node-id는 이 명세에 저장하지 않는다.

### F. 풀팝업(Full Popup) 화면 규격 및 구조
기획의 페이지 형태 또는 사용자의 명시 지시에서 **풀팝업으로 확인된 화면과 2026-10-23 사용자가 지정한 키패드·패턴 입력 화면에** 적용하는 레이어 및 오토레이아웃 계층 구조입니다. 일반 화면에는 §2-B·C의 최상위 3단 구조를 적용하며, 이 절을 기본 템플릿으로 확대 적용하지 않습니다.
- **아트보드 Background**: **`background/neutral/white`**
- **레이어 계층 구조**:
  - `StatusBar` (Position 설정(Absolute)하여 최상단에 띄움)
  - `Popup`
    - `Slot`
      - `Header` (오토레이아웃) > 내부 필수: `AppBar`
      - `Body` (오토레이아웃) > 내부 필수: **`Container 1`**, **`Container 2`** 등 순차 열거
      - `Footer` (오토레이아웃) > 내부 필수: `HomeIndicator` (Property: **`os: iOS`**)

### G. 약관 상세 화면 (PDF 뷰어 화면) — v0.95 Popup 구조

**분기 우선 확인**: 아래 390×844·Body Fill·Pagination 노출 규격은 고정 PDF 뷰어 기준입니다. 승인 `4005:4902`와 같은 긴 약관 본문·표 전체 노출 제작 유형에는 문서 상단의 **「긴 약관 상세의 제목 위계·그룹·전체 노출」** 규칙을 우선하여 세로 Hug·Pagination 비노출 및32/16/12px 구조를 적용합니다.

최신 승인 기준은 [약관 상세 31888:30615](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=31888-30615)입니다. 종전 `72:9033 → 82:1994`의 직계 HEADER/BODY/FOOTER 구조 대신 실제 `Popup`을 사용합니다.

```text
화면 아트보드
├─ StatusBar
├─ Popup
│  └─ Slot
│     ├─ Header > AppBar
│     ├─ Body > Title Area, body
│     └─ Footer > StickyButton, HomeIndicator
└─ Pagination / Carousel (Absolute)
```

- **레이어명**: 산출물의 Popup Slot 안 3단 레이어명은 **`Header`, `Body`, `Footer`**로 유지합니다. 종전 `## HEADER`, `## BODY`, `## FOOTER`로 변경하라는 지시는 철회하며 해당 명칭은 원복합니다. `Popup`, `Slot`, `AppBar` 등 실제 컴포넌트 명칭과 하위 `Title Area`, `body`는 원형을 유지합니다. 이전 Container 1/2 명명·계층 유지 규칙으로 최신 구조를 되돌리지 않습니다.
- **아트보드·StatusBar·Popup**: 기준은 390×844, Vertical / gap·padding 0 / `background/neutral/white`입니다. StatusBar는 아트보드 직계 첫 자식이며 iOS/light, 가로 Fill·세로 Fixed 44px, **Auto Layout 일반 흐름**입니다. Popup은 그 아래 가로·세로 Fill(기준 390×800), Slot은 Fill·Fill / gap·padding 0입니다. 이 PDF 유형에 키패드 Popup의 StatusBar Absolute 규칙을 일괄 적용하지 않습니다.
- **`Header`**: Fill·Hug, 기준 56px. AppBar는 `variant: sub`, `hasTitle: true`, `hasPrev: false`, `hasTextButton: false`, `hasIconButton1/2: false`, `hasIconButton3: true`이며 원형 닫기 버튼과 실제 약관 제목을 사용합니다.
- **`Body`**: Fill·Fill / Vertical / gap·padding 0, 기준 390×744px. `Title Area`는 Horizontal / Fill·Hug / padding 12px 20px 0 / gap 16px, 기준 높이 36px입니다. 내부 `title + button > Suffix`의 아이콘 그룹은 gap 16px, 실제 IconContainer size 24이며 검색·다운로드·목차 아이콘의 원본 연결을 유지합니다. `body`는 Vertical / Fill·Fill / 양 축 center / padding·gap 12px, 기준 높이 708px입니다.
- **툴바·뷰포트 BG 필수**: `Body > Title Area`와 `Body > body` 각각에 `background/neutral/light-gray`(key `a888f227e02f51f118bd937ae9d9ad73617f1765`) Fill을 연결하고 Paint `visible: true`, opacity `1`을 확인합니다. 흰색 문서 배경과 구분하며 문서 상단의 「약관 PDF 뷰어의 BG 토큰·Fill 노출 필수 검수」를 따릅니다.
- **PDF 영역**: `body` 안 흰색 Rectangle은 원형 배경·테두리 변수와 Fill 크기를 유지하고, `pdf 약관 내용` 표시 텍스트는 실제 원형 스타일·서체·색상 변수와 Absolute 중앙 배치를 유지합니다. 콘텐츠를 이미지로 평탄화하지 않습니다.
- **`Footer`**: Popup Slot의 자식이지만 **Absolute**, 기준 x0/y674(Popup Slot 좌표), 가로 Fixed 390·세로 Hug 126px입니다. BODY의 Fill 높이를 줄이는 일반 흐름으로 바꾸지 않습니다. StickyButton은 white / hasCTA true / hasSubButton false / hasScrollDim true, HomeIndicator는 os iOS입니다. CTA 문구는 기획에 맞추되 Label과 버튼명은 원형 Hug를 유지합니다.
- **`Pagination / Carousel`**: 아트보드의 직계 실제 인스턴스 / Absolute / black·medium, 기준 103×32px, x143.5/y686 / horizontal CENTER·vertical MAX constraints입니다. Popup Slot 내부로 옮기거나 일반 흐름에 넣지 않습니다. 최신 원형을 import하고 서체·변수·원본 연결을 유지하며 SVG·벡터·일반 Frame이나 이전 화면 clone으로 대체하지 않습니다.
- **최종 검수**: Popup 연결, Slot 내부 `Header`, `Body`, `Footer` 레이어명, StatusBar Auto, BODY·body Fill, Footer Absolute, Pagination의 부모·좌표·constraints 및 실제 인스턴스를 대조합니다. 390×844 실측 높이는 StatusBar 44 / Popup 800 / HEADER 56 / BODY 744 / Title Area 36 / body 708 / FOOTER 126입니다. 다른 화면 크기나 모드에서는 원형 sizing·constraints를 따르고 과거 실측 숫자로 강제 고정하지 않습니다.

---

## 3. Figma Auto Layout & Naming Rules (피그마 오토레이아웃 및 네이밍)
- **기본 레이아웃 원칙**: `## BODY` 내부를 구성하는 모든 블록 요소는 기본적으로 **Auto Layout**을 적용합니다. (단, Infobox / FullWidth 등 자체 완결형 블록 제외)
- **단독 컴포넌트 Container 적용 및 기본 gap(10px) 제거 원칙**:
  - `StepIndicator`, `Tab` 등과 같이 단독으로 쓰이는 컴포넌트라 하더라도 독립 배치하지 않고 **`Container` (또는 `Container [순번]`)로 감싸서 적용**합니다.
  - 피그마에서 오토레이아웃 생성 시 기본으로 부여되는 **10px gap은 반드시 제거(0 또는 지정 토큰값으로 변경)**합니다.
- **간격 제어 원칙 (Padding 제어 배제 및 Gap 기반 제어)**:
  - 개별 `Container` 또는 `Container [순번]`에 적용되던 **`padding-top` 설정은 기본적으로 일체 배제(0 설정)**합니다. (단, Tab 직후 피드백 화면의 Container [순번] `padding-top: 40px`, 링크 리스트 Container, Infobox/FullWidth 하단 콘텐츠 패딩 제외)
  - 화면의 수직 간격 흐름은 **`## BODY`의 기본 `gap: 32px` (`5xl`)** (링크 리스트 전용 화면은 `gap: 0px`) 및 각 `Container` 내부 오토레이아웃의 **`gap` 속성**만으로 제어합니다.
  - **Infobox / Solid 다음 InputField 간격**: `Infobox / Solid` 바로 다음에 `InputField`가 위치할 경우, 두 요소 사이의 수직 간격은 Auto Layout **`gap: 24px` (`3xl` 토큰)**을 적용합니다. `InputField`가 `Container` 또는 `Container [순번]`으로 감싸져 있거나, 두 컴포넌트가 각각 Container로 감싸져 있어도 동일하게 적용합니다.
  - **StepIndicator 직후 간격**: `StepIndicator` 또는 이를 감싼 `Container` / `Container [순번]`과 바로 다음 UI(또는 이를 감싼 Container) 사이의 수직 간격은 Auto Layout **`gap: 24px` (`3xl` 토큰)**을 적용합니다.
  - **24px 간격 예외의 적용 우선순위**: 위 두 구간은 `## BODY`의 기본 `gap: 32px`보다 우선합니다. 해당 구간을 제어하는 부모 오토레이아웃의 `gap`에 `3xl` 토큰을 적용하고, 필요 시 해당 요소들을 별도 오토레이아웃으로 그룹핑하여 다른 구간의 간격을 유지합니다. `padding`, 빈 프레임 또는 음수 간격으로 대체하지 않습니다.
  - Container 좌우 패딩은 화면 내 Full-Width 요소(`Accordion`, `알려드립니다`, Full-Width `Divider / Horizontal` 등) 유무에 따른 규칙(섹션 2-C 참조)에 따릅니다.
- **Container 레이어 네이밍 (단일 컨텐츠 및 순차 부여 규칙)**:
  - **단일 컨텐츠인 경우**: 화면 내에 단 하나의 컨텐츠/블록만 존재하여 Container가 1개인 경우, 숫자 접미사 없이 **`Container`**로 단독 명명합니다.
  - **Slot 내부에도 동일 적용**: 바텀시트·Dialog·Popup 등의 개별 Slot 안에서 Container가 하나이면 **`Container`**로 명명합니다. 전체 파일의 다른 화면이나 다른 Slot의 Container 개수는 합산하지 않습니다. 해당 Slot에 Container가 복수인 경우에만 순번을 붙입니다.
  - **복수 컨텐츠인 경우**: 위에서 아래로 2개 이상의 블록이 배치될 경우, **`Container 1`**, **`Container 2`**, **`Container 3`**과 같이 숫자를 순차적으로 증가시켜 명명합니다.
  - **'알려드립니다' Container**: 화면 하단 '알려드립니다'는 반드시 별도의 **`Container [순번]`**으로 독립 그룹핑합니다.

---

### 레이어 계층 구조 및 네이밍 체계 (Layer Naming Hierarchy)
레이어 명, 그룹 명에는 **어떠한 경우에도 한글을 사용하지 않고 반드시 직관적인 영문**으로만 정의합니다. 컴포넌트 원형 고유 명칭은 절대 변경하지 않되, 오토레이아웃 그룹핑 시 아래의 명명 공식을 엄격히 준수합니다.

#### 1. 복합 컴포넌트 그룹핑 네이밍 공식
아래 공식은 필요한 내부 복합 그룹에 적용하며, 페이지 `Container [순번]`를 외부 복합 래퍼로 감싸는 근거가 아닙니다. Tab + Infobox / Card는 앞서 정의한 하나의 Container 안에 두 컴포넌트를 직계 자식으로 두는 구조를 우선합니다.

컴포넌트명이 `Title / Page`와 같이 슬래시(`/`)를 포함하는 경우, 오토레이아웃 레이어명을 조합할 때는 **슬래시 앞단의 대표 명칭(`Title`)만 사용**합니다.
- **2개 요소 결합형**: `[컴포넌트/그룹 1 앞단] / [컴포넌트/그룹 2 앞단]`
  - *(예: `Title / Page`와 `InputField` 결합 시 -> **`Title / InputField`**)*
- **3개 이상 요소 결합형 (세 덩이 이상 형성 시)**: `[첫 번째 컴포넌트/그룹 앞단] / Contents`
  - *(예 1: `Title / Page` + `InputField` + `Accordion` 결합 시 -> **`Title / Contents`**)*
  - *(동일 레이어 반복 예외: `Title / Text` + `Title / Text`처럼 같은 레이어를 열거하면 **`Title / Text Group`**으로 묶습니다. 서로 다른 콘텐츠를 결합하는 `Title / Contents` 공식과 구분합니다.)*

#### 2. 단수 및 복수 컴포넌트 오토레이아웃 네이밍
- **동일 컴포넌트·레이어 반복 열거 시 (2026-10-23 재확정)**: 동일한 컴포넌트 또는 같은 역할·명칭의 레이어가 2개 이상 연속 반복되면 반복 항목들을 하나의 Auto Layout으로 묶고 **`[명칭] Group`**으로 명명합니다. InputField뿐 아니라 일반 레이어·조합 레이어에도 적용하며, 반복 자식은 원래 명칭과 원형 연결을 유지하고 순번을 붙이지 않습니다. 서로 다른 역할의 항목이나 별도 정의된 Container 1·2 등의 구조는 이 규칙만으로 합치거나 바꾸지 않습니다.
  - 예시: `InputField Group` (복수의 InputField), `Accordion Group` (복수의 Accordion), `Radio Group` (복수의 Radio), `TextList Group`, `Table Group`, `Account Group`, `Consent Group`, `Card Group`, `Data Block Group` 등
- **실제 그룹핑 검수**: 이름만 확인하지 않고 반복 항목이 실제 Group의 자식인지 확인합니다. 연속 InputField는 `Container > InputField Group > InputField`로 구성하고 내부 gap24px를 적용합니다. Container의 페이지 패딩은 유지하고 Group에 중복 패딩을 추가하지 않습니다. 단일 InputField의 배치용 래퍼에는 기존 단수 규칙대로 Group을 붙이지 않습니다. 문의정보 입력2182:19277의 InputField5개는 문서에 있던 규칙을 제작에서 누락한 교정 대상입니다.
- **Group 내부 반복 자식의 레이어명 (2026-10-19 사용자 승인)**: `[레이어명] Group` 안에 반복되는 자식은 모두 원래 레이어명을 사용하며 숫자 순번을 붙이지 않습니다. 예를 들어 `Data Block Group`의 자식은 모두 `Data Block`, `Text Box Group`의 자식은 모두 `Text Box`, `InputField Group`의 자식은 모두 `InputField`로 명명합니다. `Container 1`, `Container 2`처럼 별도로 정의된 페이지 Container 순번 규칙은 예외로 유지하며, 컴포넌트 원형 명칭도 유지합니다.
- **단수 컴포넌트 래핑 시 (2026-10-20 사용자 재확정)**: 단일 컴포넌트를 패딩·정렬·배치 등 필요에 의해 오토레이아웃으로 감싸도 반복 그룹이 아니므로 `Group`을 붙이지 않고 해당 **`[컴포넌트명]` 단독**으로 명명합니다. Full-Width 화면의 좌우 패딩뿐 아니라 일반 화면·바텀시트의 단일 래퍼에도 동일하게 적용합니다. `Group`은 같은 컴포넌트가 복수로 반복될 때만 사용합니다.
  - 예시: 단일 InputField를 감쌀 경우 -> **`InputField`**, 단일 Accordion을 감쌀 경우 -> **`Accordion`**
  - [여권만료일 입력 2141:10091](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2141-10091)처럼 단일 InputField를 감싸는 오토레이아웃은 **`InputField > InputField`**(바깥 Auto Layout / 안쪽 원본 컴포넌트)로 명명합니다. 이 경우 `InputField Group`은 잘못된 이름이며, 이름 교정 시 기존 계층·패딩·크기·컴포넌트 속성은 유지합니다.

#### 3. 버튼 컴포넌트와 동일명으로 Auto Layout 래핑
- 본문에 배치하는 단일 버튼은 실제 컴포넌트와 같은 이름으로 감쌉니다. `BoxButton` 프레임 > 실제 `BoxButton`, `TextButton` 프레임 > 실제 `TextButton`, `Pagination / Basic` 프레임 > 실제 `Pagination / Basic`을 사용합니다.
- 단일 래퍼 gap0과 기존 center/right 정렬·패딩·Hug/Fill을 보존합니다. 복수 반복과 상위 복합 조합명은 기존 일반 규칙을 적용합니다. DS 원형 내부의 전용 레이어는 재명명하지 않습니다.

#### 4. 체크박스 및 라디오 컴포넌트 규칙
- **CheckBox**: 항상 오토레이아웃 프레임 **`CheckBox`** (Auto Layout **`gap: 0px`**)로 감쌉니다. (종속 하위 항목은 **`CheckSub`** 유지)
- **Radio**: 개별 `Radio`를 추가 래퍼로 감싸지 않고 `Radio Group`에 원형 그대로 열거합니다. 세로 간격8px·가로 간격16px를 적용합니다.
- **선택 그룹 공통**: `Radio Group`·`Checkbox Group`(`CheckBox Group`)은 항목 간 세로(행)8px (`spacing/md`), 가로(열)16px (`spacing/xl`), `Title / Element`→선택 그룹8px (`spacing/md`)입니다. Grid는 `gridRowGap:8`, `gridColumnGap:16`과 각각의 spacing 토큰을 사용합니다. 원형 내부·단일 CheckBox 래퍼 gap0은 유지합니다.

#### 5. 타이틀과 일반 텍스트 결합 규칙
- **일반 텍스트 공통 래핑 (2026-10-19 사용자 교정)**: 타이틀과의 결합 여부와 관계없이, Slot·Container에 배치하는 일반 본문은 **`Text`**라는 Vertical Auto Layout 프레임으로 감쌉니다. gap과 padding은 0, 가로 Fill·세로 Hug로 설정하고 내부 텍스트도 가로 Fill·세로 Hug 및 자동 높이로 구성합니다. 바텀시트의 단일 본문 블록은 **`Slot > Container > Text > Content`** 구조를 적용합니다. `Content`는 편집 가능한 텍스트 레이어이며, 일반 텍스트를 Container의 직계 자식으로 두지 않습니다. 기존 DS 컴포넌트 내부의 원형 계층과 불릿 TextList 사용 규칙은 유지합니다.
- **본문과 제목 역할 구분 (2026-10-21)**: 위 일반 Text 래핑 규칙은 제목 컴포넌트를 일반 본문으로 대체하라는 뜻이 아닙니다. 본문 섹션 제목은 실제 `Title / Section`을 사용하고, 설명·안내 본문만 `Text > Content`로 구성합니다. `재외국민이란?`, `재외국민 등록방법(1가지 선택)`을 일반 Text로 만든 기존 제작 방식은 잘못된 매핑입니다.
- `Title / Section` 또는 `Title / Element`와 일반 텍스트(Description 등)가 결합될 때:
  - 텍스트를 단독으로 두지 않고, 반드시 **`Text` (Auto Layout `gap: 0px`)**라는 오토레이아웃 프레임으로 감싸서 계층을 구성합니다.
- **일반 본문 내 `Title / Section` + 단일 TextList 결합 예외 (CRITICAL)**:
  - 일반 본문에서 계층(Hierarchy)을 정의하는 도중 **`Title / Section` 바로 다음에 단일 항목의 `TextList / Unordered`가 올 경우, 불릿을 임의로 제거하거나 일반 텍스트로 치환하지 않고 불릿이 유지된 디자인 시스템 컴포넌트 `TextList / Unordered`를 그대로 정의**하여 사용합니다.

---

- **타이틀 관련 레이아웃 규칙**:
  - **Title / Page 직후 Description 노출 시**: `Title / Page` 하위 레이어 중 **`Description`** 레이어의 가시성(눈 아이콘)을 활성화하여 사용합니다.
  - **Title / Section 우측에 버튼이 위치할 때**: 두 요소를 오토레이아웃으로 그룹핑하고 레이어명을 **`Container Title`** (Flow: **`horizontal`**, Auto Layout **`gap: 8px` (`md`)**, Alignment: **`align left`**)로 설정합니다.
- **조회 컨트롤 복합 패턴**:
  - `SegmentedControl (조회기간)` + `InputField` + `BoxButton (size: medium, variant: secondary)`이 함께 그룹핑될 때:
    - 오토레이아웃 레이어명: **`SegmentedControl / Contents`**
    - 간격: Auto Layout **`gap: 12px` (`lg` 토큰)** 적용
- **안내 문구 컴포넌트 분기 매핑 규칙**:
  - **Card / Surface 다음에 안내성 문구가 노출될 때**: **`Infobox / Basic`** 컴포넌트로 매핑하여 배치합니다.
  - **입력 폼(InputField, SelectButton 등)에서 안내 문구가 노출될 때**: **`Infobox / Solid`** 컴포넌트로 매핑하여 배치합니다.
  - **InputField, SelectButton 등 밑에 Infobox / Card가 위치할 때**: 두 요소 사이 간격은 Auto Layout **`gap: 20px` (`2xl` 토큰)**을 적용합니다.
  - **Infobox / Card 내부 단일 항목 텍스트 규칙 (2026-10-21 재확정)**: 항목이 단 1개인 경우, 기획서상 불릿으로 표기되어 있거나 기존 화면에 `TextList / Unordered` 하나로 들어가 있더라도 불릿 없는 일반 `Text > Content`로 구성합니다. 타이포그래피 스타일은 **`Dynamic/Body/xs∙14∙Light`**, 컬러는 **`text/neutral/tertiary`**를 적용합니다. 문구·줄바꿈·변수 연결은 보존합니다. 복수 항목의 불릿 및 인포박스 밖 `Title / Section` 다음 단일 TextList 유지 예외와 혼동하지 않습니다.
- **입력 폼 항목 추가 버튼 패턴**:
  - 입력 폼 형태에서 사용자가 항목을 추가할 수 있는 구조인 경우, 마지막 입력 항목 바로 아래에 동일명 Auto Layout으로 감싼 **`BoxButton (variant: tertiary, size: medium)`**을 배치하고, 위 항목과의 간격은 Auto Layout **`gap: 24px` (`3xl` 토큰)**을 적용합니다.
- **체크박스 아이템 및 서브 항목 패턴 (CheckBox & CheckSub)**:
  - `CheckBox`는 항상 **`CheckBox`** (Auto Layout **`gap: 0px`**) 프레임으로 감쌉니다.
  - 체크박스 선택 시 펼쳐지는 하위 종속 항목들은 **`CheckSub`** 오토레이아웃으로 감싸고:
    - 간격 및 패딩: Auto Layout **`gap: 20px` (`2xl` 토큰)**, **`padding: 16px 0 12px`**
    - **마지막 CheckBox 내의 CheckSub**: **`padding: 16px 0 0`** 적용
- **Table 구조 및 TextList 연계 규칙 (Table Pattern)**:
  - **계층 구조**: **`Table Group`** > **`Slot-Body`** > **`Grid`**
  - **`Table Group` 속성**:
    - 오토레이아웃 프레임으로 묶음
    - Flow: **`vertical`**
    - 간격: Auto Layout **`gap: 1px` (`3xs` 토큰)** 적용
  - **`Slot-Body` 속성**:
    - 오토레이아웃 프레임으로 세팅
    - Styling: **`border-top: stroke/md`**, Border Color: **`border/neutral/quaternary`**
    - 내부의 `Grid` 오토레이아웃 프레임을 감싸는 Wrapper 레이어로 동작합니다.
  - **`Grid` 속성 및 레이아웃 분기**:
    - 오토레이아웃 프레임으로 세팅
    - Flow: **`grid`**
    - Grid Column 설정: 와이어프레임 구조를 참조하여 **`2*auto`**, **`3*auto`**, 또는 **`4*auto`**로 가변 적용합니다.
  - **Thead (헤더 셀) 컴포넌트 매핑 규칙**:
    - 기본 헤더 셀: **`Table / Header` (variant: `default`)**
    - 우측 맨 마지막 헤더 셀: **`Table / Header` (variant: `last`)**
  - **Tbody (본문 셀) 컴포넌트 및 타이포그래피 규칙**:
    - 행 타이틀 셀: 행의 타이틀 성격인 경우 헤더 컴포넌트 규칙을 준용하거나 시스템에 정의된 타이틀 셀을 매핑
    - 타이틀이 아닌 일반 본문 셀: **`Table / Cell` (variant: `default`)**
    - 행의 우측 맨 마지막 본문 셀: **`Table / Cell` (variant: `last`)**
    - **Table Cell 텍스트 컬러 및 Weight 규칙 (CRITICAL)**: **`Table / Cell` 내 텍스트에 특정 컬러(상태 의미색 또는 단순 강조색 무관)를 적용할 때, 폰트의 Weight는 `medium`으로 변경하지 않고 반드시 `light` 스타일을 유지합니다.**
  - **Table 하단 부속 텍스트 리스트 (`TextList / Unordered`) 연계 규칙**:
    - 단일 리스트인 경우: `Table Group` 내부에 `Slot-Body` 다음 형제 요소로 **`TextList / Unordered`** 배치
    - 복수 리스트인 경우: 리스트들을 **`TextList Group`** (Auto Layout **`gap: 8px` (`md` 토큰)**)으로 그룹핑하여 `Slot-Body` 다음 형제 요소로 배치

---

### 박스 UI 역할 및 스타일 선택 규칙 (Box UI Rules)
박스는 외형이 아닌 **사용자 동작과 콘텐츠의 주된 목적**으로 분류합니다. 먼저 역할을 정한 뒤 아웃라인 또는 회색 배경 스타일을 선택합니다. 배경·테두리를 바꿔도 역할과 레이어 명칭은 바뀌지 않습니다.

|역할|사용 방식|대표 예시|
|---|---|---|
|단순 서비스 진입 링크 목록|디자인 시스템의 `Card / Surface` 인스턴스|서비스명·이동 화살표로 다음 화면에 진입하는 세로 목록. 598:30627의 outline/select·Logo/Groups/pageIndicator 패턴 우선|
|버튼형 선택지|디자인 시스템의 `GridButton` 인스턴스|모바일 주민등록증·운전면허증 등 선택지를 버튼으로 열거하고 선택하는 UI|
|동작·복합 카드|디자인 시스템의 `Card / Surface` 인스턴스|이체, 상세 이동, 정보와 동작을 결합한 카드. 버튼형 선택지는 GridButton 규칙 우선|
|사실 데이터 표시|직접 구성한 Auto Layout 프레임 `Data Block`|이름, 전화번호, 부모님 기본정보, 거래내역, 계좌정보, 금액|
|설명·안내·주의·상태 전달|직접 구성한 Auto Layout 프레임 `Text Box`|이용 안내, 유의사항, 한국어 상담센터 안내 등 기존 Infobox로 정의되지 않은 안내 박스|

기존 `Infobox / Basic`, `Infobox / Solid`, `Infobox / Card`, `Infobox / FullWidth`의 용도에 해당하면 해당 컴포넌트와 전용 규칙을 우선 적용합니다. `Text Box`를 이유로 기존 Infobox를 일괄 대체하지 않습니다.

#### 0. 선택지 버튼 UI: `GridButton` (2026-10-20 사용자 승인)
- **적용 조건**: [신분증 촬영_모바일 2074:1554](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2074-1554)처럼 복수의 선택지를 버튼 형태로 제시하고 사용자가 선택하는 UI는 실제 **`GridButton`** 컴포넌트로 구성합니다. 이 패턴은 일반적인 Card / Surface의 선택·동작 판정 규칙보다 우선하며, Card들을 나란히 놓아 대체하지 않습니다. 단순 서비스 진입 링크 목록은 598:30627의 Card / Surface 전용 규칙을 우선합니다. 셀렉트 바텀시트의 List·계좌 선택 등 별도로 정한 전용 패턴은 해당 규칙을 유지합니다.
- **계층**: **`GridButton > Slot > Grid > Item / Vertical`** 등 원형 아이템 인스턴스 구조를 유지합니다. 컴포넌트를 detach하거나 Slot 밖에 별도 Grid를 만들어 흉내 내지 않습니다. 원형 컴포넌트와 반복 아이템의 이름에 임의 순번을 붙이지 않습니다.
- **기획별 Grid 수정**: **Slot 안의 `Grid` 오토레이아웃**에서 행·열 수, 아이템 수·배치 순서, 열 너비와 간격을 기획에 맞춰 조정합니다. 기준 화면의 1행 2열을 모든 화면에 고정 적용하지 않습니다. 실제 `layoutMode: GRID`를 유지하며, 행 자동 확장(`gridAutoTracks: ROWS`)을 쓰는 경우 열 수와 아이템 수에 따라 행 수가 결정되도록 합니다.
- **현재 승인 예시**: `GridButton (variant: primary, type: grid)` / Grid **1행 2열**, 동일한 Fill 열 2개, 가로 Fill·세로 Hug, 행·열 gap **8px (`spacing/md`)**, 선택지 순서는 모바일 주민등록증 → 모바일 운전면허증입니다. 이 수치는 현재 기획의 예시이며 다른 기획에서는 Grid 구성을 다시 맞춥니다.
- **상태·내용**: 기획의 기본 선택 여부, disabled/pressed/selected 상태, 레이블·보조 레이블·아이콘을 원형의 공개 속성으로 매핑합니다. 현재 예시는 `Item / Vertical (variant: primary, selected: false)` 2개이며 기획대로 초기 CTA 비활성을 유지합니다. 서체·변수·아이콘 컴포넌트 연결을 보존합니다.
- **조합 네이밍**: 하단 별도 버튼은 실제 버튼 컴포넌트와 동일명으로 감싸고, GridButton과의 상위 조합명은 실제 두 자식에 따라 판정합니다. 내부 GridButton·Slot·Grid·아이템의 원형 이름은 유지합니다.

#### 1. 액션 포함형 카드: `Card / Surface`

- **2026-11-09 우선 규칙**: Slot의 미사용 구조는 삭제하지 않고 눈만 끈다. Card 내부 DataList는 실제 `Card / Body / Group-C(variant: dataList) > Slot > DataList`로 배치한다. 상세는 상단 「Card Slot 구조 보존 및 DataList 조합」을 따른다.

- **라디오 선택형 Card의 Affix Body 배치 (2026-10-28 사용자 확정)**:
  - 승인 참조는 [추가 본인 인증 방법 선택 552:13664](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=552-13664)입니다. 설명을 포함한 Card 자체를 라디오로 선택하는 유형에는 실제 `Card / Surface`와 원형 `Card / Header / Affix (variant: radio)`를 사용합니다. 사용자가 지정한 이 패턴을 GridButton이나 별도 일반 Radio로 임의 대체하지 않습니다. 입력 폼의 SelectButton 규칙과 다른 유형입니다.
  - 노출 구조는 **`Card / Surface > Slot > Body > Groups + Card / Header / Affix > Item / Radio`**입니다. 숨겨진 Absolute Affix를 카드 위에 띄워 쓰지 않고 **Body 안의 일반 Auto Layout 흐름으로 배치하고 노출합니다(`layoutPositioning: AUTO`, `visible: true`)**. 컴포넌트 원형 명칭은 Body 안에서도 변경하지 않습니다.
  - Body는 Horizontal / 가로 Fill·세로 Hug / gap12px(`spacing/lg`) / 좌측·상단 정렬(MIN/MIN)입니다. `Groups`는 Fill·Hug, 오른쪽 Affix는 원형 24×24px Fixed를 유지합니다. 여백을 만들기 위해 Absolute 좌표나 빈 프레임을 사용하지 않습니다.
  - 참조에서는 Card 원형 직계의 기본 Affix는 숨김 상태로 남고, Slot의 Body 안에 같은 원형의 Affix가 노출됩니다. 새 제작에서도 최신 라이브러리 원형을 가져와 Body에서 사용하고 **카드당 실제 노출되는 Affix는 1개만** 둡니다. 기본 숨김 Affix까지 켜서 두 개를 노출하지 않습니다. 원형을 detach하거나 라디오 도형을 직접 그리지 않습니다.
  - Card의 `select/disabled`와 Body Affix 안 `Item / Radio`의 `checked/disabled/invalid`를 기획 상태에 맞춰 대응시킵니다. 선택·미선택 모두 같은 Body 계층과 Auto 배치를 사용하며 기존 문구·스타일·변수·공개 속성·컴포넌트 연결을 보존합니다. 최종 실제 부모·Position 해제·가시성·노출 수·상태 일치를 검수합니다.
- **적용 조건**: 위 GridButton 버튼형 선택지에 해당하지 않는 박스에서 **이체·상세 이동 버튼, 체크박스·라디오 등 복합 선택 요소가 있거나 박스 전체가 이동·선택의 동작 대상**인 경우 사용합니다. 푸터 버튼 유무만으로 판단하지 않습니다. 상품 선택, 계좌 선택, 항목 선택 등이 이에 해당합니다.
- **동작의 경계**: `Data Block` 바깥의 형제 동일명 버튼 래퍼에 수정 버튼 등이 있어도 박스 자체가 동작하지 않으면 `Data Block`을 유지합니다. 데이터 표시만 하는 박스에 임의의 이동·선택 동작을 추가하여 Card로 바꾸지 않습니다.
- **푸터 버튼형 계층 구조 예시** (선택·상세 이동형은 해당 원본 variant/공개 속성 및 Slot 구조를 따르며 불필요한 Footer를 추가하지 않음):
  1. **`Header`**: 상단에 위치하며, 기획/필요에 따라 **`badge`** 노출
  2. **`Body`**:
     - 하위 요소들을 감싸는 **`Groups`** 오토레이아웃 프레임 생성 (**Auto Layout `gap: 16px`**)
     - `Groups` 내부 첫 번째 요소: **`Group`** 오토레이아웃 프레임 내에 **`Card / Body / Group-A` (variant: `titleMedium`)** 배치
     - `Groups` 내부 두 번째 요소: **`Group`** 오토레이아웃 프레임 (Flow: **`vertical`**, Auto Layout **`gap: 12px`**) 생성 후, 하위에 **`Card / Body / Group-C` (variant: `textList`)**를 1개 또는 그 이상 순차 배치
  3. **`Footer`**: `Body` 하단에 위치하며 **`Card / Footer / Button` (variant: `buttonGroup`)** 배치
- **데이터 상태 값 노출형 (Status Value Pattern)**:
  - 상태 값이나 Label이 있다는 이유만으로 `Card / Surface`를 사용하지 않습니다. 아래 Card 패턴은 실제 동작이 함께 있을 때만 적용하며, 동작 없는 사실 데이터는 `Data Block`, 설명·안내 중심 상태 메시지는 `Text Box`로 분류합니다.
  1. `Card / Surface` > `Body` 내부의 **`Groups`** 속성을 Flow: **`horizontal`**, Alignment: **`align left`**로 설정
  2. `Groups` 내부 좌측: **`Group`** 오토레이아웃 (Auto Layout **`gap: 4px`**) 내에 **`Card / Body / Group-A` (variant: `titleMedium`)** 및 **`Card / Body / Group-A` (variant: `Description`)** 수직 배치
  3. `Groups` 내부 우측: **`Label / Default`** (variant: `tint`) 배치 (긍정 `blue`, 부정 `red`, 중립 `darkGray`)
  4. 좌측 `Group`과 우측 `Label / Default` 사이 간격은 Auto Layout **`gap: 16px` (`xl` 토큰)** 적용

#### 2. 액션 미포함 정보성 카드: `Data Block` (타이틀 + DataList UI)
- **적용 조건**: 내부 동작 없이 이름·전화번호·거래내역·계좌정보·금액 등 **사실 데이터를 보여주는 UI**인 경우, `Card / Surface`를 사용하지 않고 직접 오토레이아웃 프레임으로 구성합니다. 타이틀과 DataList가 대표 구조이며, 정보의 성격에 맞는 원본 텍스트·컴포넌트 조합도 허용합니다.
- **최상위 프레임 Spec 및 레이어 네이밍**:
  - 레이어 명칭: 단일·복수 모두 **`Data Block`**. 복수는 **`Data Block Group`**으로 묶고, 내부 자식은 모두 **`Data Block`**으로 명명하며 순번을 붙이지 않습니다.
  - Layout: Auto Layout, Flow: **`vertical`**, **`gap: 16px` (`xl` 토큰)**
  - 기본 아웃라인 Styling: **`border: stroke/md`**, Border Color: **`border/neutral/secondary-muted`**, Fill: **`surface/neutral/quaternary-muted`**, **`border-radius: 20px` (`radius/2xl`)**, **`padding: 20px` (`spacing/2xl`)**. 2026-10-28 사용자 교정에 따라 Data Block은 아웃라인형을 사용하며 회색 무테로 임의 변경하지 않습니다.
  - **승인 예시의 간격 차이**: 아래 부모님 기본정보 예시(`2659:18577`)는 타이틀과 `DataList Group` 사이가 **`20px` (`spacing/2xl`)**입니다. 이 패턴을 재사용할 때는 20px를 적용하며, 기존 기본 16px 규칙을 모든 Data Block에서 일괄 변경하지 않습니다.
- **내부 계층 구조**:
  1. **타이틀 영역**:
     - 텍스트 Spec: Font Size: **`font-size/body/md`**, Color: **`text/neutral/primary`**
     - 오토레이아웃 프레임으로 감싸고 레이어 명칭은 **`Title`**로 설정
  2. **DataList 영역**:
     - 개별 컴포넌트: **`DataList (layout: split, size: 14, hasDivider: false)`**
     - 복수의 `DataList`들을 단일 오토레이아웃 프레임으로 한 번 감쌈
     - 래핑 프레임 레이어명: **`DataList Group`**, 간격: Auto Layout **`gap: 12px` (`lg` 토큰)** 적용

- **단일 항목 Data Block 전용 구조 (2026-10-20 사용자 승인)**:
  - 적용 조건은 **박스 안의 라벨·값 쌍이 하나인 경우**입니다. Data Block 자체의 개수가 하나라는 뜻과 구분합니다. [고객정보 제공 안내 1147:62](https://www.figma.com/design/KFlklMvGmg0MXGfAXvpprn/?node-id=1147-62)의 `고객정보 제공내역` 아래 **`제공회사 / KB국민은행`** 박스(`1148:3021`)를 기준으로 합니다.
  - **`Data Block > DataList`**로 직접 배치하며, 단일 DataList를 `DataList Group`으로 감싸지 않습니다. DataList는 실제 인스턴스 **`layout: split`, `size: 14`, `hasDivider: false`**를 사용하고 원형 `Slot > Label, Data` 계층을 유지합니다.
  - Data Block은 Vertical Auto Layout / 가로 Fill·세로 Hug / padding 20px (`spacing/2xl`) / radius 20px (`radius/2xl`) / gap 16px (`spacing/xl`)입니다. 단일 항목의 내부 구조는 참조를 유지하되 외형은 2026-10-28 최신 지시에 따라 **`surface/neutral/quaternary-muted` + `border/neutral/secondary-muted` + `stroke/md` 아웃라인**으로 적용합니다. 단일 자식의 gap을 여백이나 빈 프레임으로 구현하지 않습니다.
  - DataList는 가로 Fill·세로 Hug, Slot은 Horizontal / gap 12px (`spacing/lg`)입니다. Label은 좌측 정렬·가로 Hug·14px Light·`text/neutral/tertiary`, Data는 남는 폭 Fill·우측 정렬·14px Medium·`text/neutral/primary`입니다. 원본 Text Style과 서체·색상 변수 연결을 유지합니다.
  - 섹션 제목이 있으면 참조처럼 **Data Block 바깥의 형제 `Title / Section`**으로 두고 제목↔박스 gap 16px를 적용합니다. 박스 안에 임의의 Title이나 Divider를 추가하지 않습니다. 참조 폭 350px에서 박스 높이는 60px이나 **높이 Fixed 60px로 고정하지 않고 Hug**를 유지합니다.
  - 이 단일 항목 구조는 일반 Data Block의 복수 DataList 그룹 규칙보다 우선합니다. 복수 항목은 기존 `DataList Group`을 유지하고, 별도로 정의된 완료 화면의 `Title / DataList Group` 구조에는 일괄 적용하지 않습니다.

#### 3. 설명·안내형 박스: `Text Box`
- **적용 조건**: 데이터의 조회·대조보다 설명, 이용 안내, 주의, 상태 전달이 주목적이며 기존 Infobox 용도에 해당하지 않는 박스입니다. 한국어 상담센터처럼 전화번호·이메일이 포함되어도 안내 문맥이 주목적이면 `Text Box`로 분류합니다. 단순 연락처 텍스트의 존재를 버튼이나 선택 동작으로 간주하지 않습니다.
- **구성**: `Card / Surface`를 사용하거나 분리(detach)하지 않고 Auto Layout 프레임으로 직접 만듭니다. 레이어명은 단일·복수 모두 `Text Box`이며, 반복 목록은 `Text Box Group`으로 묶고 내부 자식에 순번을 붙이지 않습니다.
- **참조 예시의 기본 구조**: Flow `vertical`, 패딩 **20px (`spacing/2xl`)**, 내부 간격 **16px (`spacing/xl`)**, 라운드 **14px (`radius/lg`)**. 필요에 따라 원본 `Title / Section`, `TextList / Unordered`, `Divider / Horizontal` 등을 조합합니다. Data Block의 DataList 구조나 20px 라운드를 일괄 적용하지 않습니다.

#### 4. Data Block 아웃라인 및 Text Box 스타일 선택
- **2026-10-28 우선 적용**: Data Block은 항상 아웃라인형입니다. 아래 회색 무테와 선택 재량은 Text Box에만 적용하며 Data Block에는 적용하지 않습니다.
- **2026-10-21 우선 적용**: 회색 Infobox / Card와 솔리드 Data Block이 같은 화면에서 연속되어 배경이 반복·중첩되면, 사용자 수정 기준 `2158:8074`처럼 Data Block을 아웃라인형으로 적용합니다. 아래 선택 재량보다 이 구체적 상황 규칙이 우선합니다.
- **아웃라인형**: 독립된 정보 영역의 경계를 명확히 구분할 때 사용합니다. 직접 만드는 `Data Block` / `Text Box`의 참조 스타일은 Fill **`surface/neutral/quaternary-muted`**, Border **`stroke/md` + `border/neutral/secondary-muted`**입니다.
- **회색 배경·무테형**: Fill **`surface/neutral/tertiary-muted`**, **외곽 border 제거(`strokes: []`)**로 적용합니다. 같은 화면에 아웃라인 박스가 이어지거나 박스 안에 박스가 놓여 경계선이 중첩되는 경우, 보조 설명·안내 영역을 부드럽게 구분할 때 우선 고려합니다. 내부 콘텐츠 구분용 Divider까지 일괄 제거한다는 뜻은 아닙니다.
- **선택 재량**: 고정된 한 형태를 모든 화면에 적용하지 않습니다. 주변 박스의 테두리 반복, 주·보조 정보 위계, 콘텐츠 밀도와 구분 필요성을 보고 두 형태를 유연하게 선택합니다. 중첩을 줄이되 서로 다른 영역의 구분과 가독성은 유지합니다. 선택은 매번 사용자 승인 없이 진행할 수 있으며 적용 이유를 작업의 기존 검수 기록에 간단히 남깁니다.
- **유지할 것**: 역할명, 콘텐츠·동작, 원본 서체·컴포넌트, 역할별 패딩·라운드·간격과 연결된 DS 토큰은 유지합니다. 색상·간격·스타일·컴포넌트를 새로 만들지 않습니다. `Card / Surface`는 원본 variant/공개 속성이 지원하는 범위에서 스타일을 선택하며 임의 재구성하거나 detach하지 않습니다.
- **네이밍 적용 범위**: 페이지 레이아웃용 `Container [순번]`과 콘텐츠 박스인 `Data Block` / `Text Box`는 별개입니다. 페이지 Container 규칙 때문에 콘텐츠 박스 이름을 Container로 바꾸거나 박스 자체의 20px 내부 패딩을 제거하지 않습니다.

#### 5. 사용자 승인 Figma 예시 (2026-10-15 확인)
- [동작형 Card / Surface — 계좌 선택·이체](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=2659-18345): 박스 `2659:18395`, `2661:26306`.
- [정보 표시형 Data Block — 부모님 기본정보](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=2659-18558): 박스 `2659:18577`; 외부 수정 버튼은 형제 동일명 버튼 래퍼에 위치합니다.
- [아웃라인형 Text Box — 한국어 상담센터](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=2659-18992): 박스 `2659:19033`.
- [회색 배경·무테형 Text Box — 아웃라인 Data Block과 함께 배치](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=2659-19168): 박스 `2659:19188`; Fill `surface/neutral/tertiary-muted`, `strokes: []`.

---

- **컴포넌트별 조합 및 레이아웃 규칙**:
  - **SelectButton 조합 패턴**:
    - `SelectButton`이 `hasTitle: True` 외에 `Title / Section` (Slot에서 Description이 노출되는 경우)과 함께 쓰일 때 둘 사이 Auto Layout **`gap: 24px` (`3xl` 토큰)** 적용
  - **Title / Section 조합 패턴**:
    - `Title / Section`과 `Infobox / Card`가 조합될 시 둘 사이 Auto Layout **`gap: 16px` (`xl` 토큰)** 적용
  - **Infobox / Card 조합 패턴**:
    - `Infobox / Card` 다음 콘텐츠와의 외부 간격은 단수·복수 `TextList`를 포함하여 **`gap: 24px` (`spacing/3xl`)** 적용. 카드 내부 간격과 카드 앞쪽 간격은 별도 규칙을 유지
  - **Input & TextList 조합 패턴**:
    - **InputField Group 다음 일반 TextList 노출**: `InputField Group`과 `TextList`를 그룹핑하고 둘 사이 간격은 Auto Layout **`gap: 24px` (`3xl` 토큰)** 적용
    - **특정 InputField의 부가설명 성격 TextList**: FooterArea 밖에 `InputField / TextList` 또는 `InputField / TextList Group`으로 실제 묶고 **gap12px**를 적용한다. 복수 설명 목록 내부는8px이며 문서 상단 입력 화면 교정을 따른다
    - *(참고: 불릿이 아닌 단순 문장형 부연 설명은 `InputField` 내부의 `hasFooter: True` 및 `Item / Footer / hint`를 사용합니다.)*
  - **TextList (size: 14, depth: 1) 상호 결합 패턴**:
    - `TextList (size: 14, depth: 1)` 및 `TextList` 컴포넌트들이 오토레이아웃으로 함께 묶일 때 내부 Auto Layout **`gap: 8px` (`md` 토큰)** 적용
  - **Title / Element + Radio Group / CheckBox Group 조합 패턴**:
    - **Title / Element와 Radio/Checkbox Group 사이 간격**: **8px (`spacing/md`)**
    - **Radio Group 내부 구조**: 원형 Radio를 그대로 열거하고 세로8px·가로16px, Grid 행8px·열16px 적용
    - **Checkbox Group 내부 구조**: 원형 CheckBox를 열거하고 세로8px·가로16px, Grid 행8px·열16px 적용. 원형 내부·단일 래퍼 gap0은 유지
    - **CheckBox 그리드 레이아웃**:
      - Flow: **`grid`** (기획서에 따라 `3*1`, `2*auto` 등 설정)
      - 간격: **`gap between columns: 20px` (`2xl`)**, **`gap between rows: 20px` (`2xl`)** 적용
    - **항목 텍스트가 긴 경우 (Vertical 형태)**:
      - 항목 텍스트 길이가 길어 grid 배치가 곤란한 경우 `Group`의 Flow 속성을 **`vertical`**로 설정하고 Auto Layout **`gap: 20px` (`2xl` 토큰)** 적용
  - **일반 화면 계좌 선택 패턴**:
    - 상단에 타이틀이나 탭이 배치되고 하단에 계좌 선택 리스트가 위치할 때, 계좌 항목들을 **`Account Group`**으로 그룹핑하여 `Container [순번]` 내에 배치하고 Auto Layout **`gap: 4px` (`xs` 토큰)** 적용
    - `List` 내부 Spec: 바텀시트 계좌 선택과 동일하게 `Slot-Prefix`의 `Item / Prefix (size: 32)`로 설정하되, `Slot-Suffix`의 `Item / Suffix`는 **`variant: checkBox`**로 적용
    - **`Title / Page` -> `Tab` -> `Container [순번]` (은행 선택 항목) 구조인 경우**: 요소 간 Auto Layout **`gap: 24px` (`3xl` 토큰)** 적용
  - **Title / Page 조합 패턴**:
    - **Title / Page + Infobox / Solid**: Property **`size: medium`** 적용 후 오토레이아웃 그룹핑, Auto Layout **`gap: 16px` (`xl` 토큰)** 적용
    - **Title / Page + Infobox / Card**: 배치 위치와 무관하게 이 조합 사이 Auto Layout **`gap: 16px` (`spacing/xl` 변수)** 적용
    - **Title / Page + Image Area + 후속 콘텐츠 흐름 (2026-10-19 사용자 교정)**:
      1. `Title / Page`와 `Image Area`는 같은 `Container [순번]`의 직계 자식으로 배치하고 **gap 0px**을 적용합니다. 이미지 앞에 별도 Container나 여백을 추가하지 않습니다.
      2. `Image Area`는 [승인 참조 10580:10543](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=10580-10543)를 따릅니다. Vertical Auto Layout, 가로 Fill·세로 Hug, 내부 gap 0, **padding 40px 0 (`spacing/6xl`)**입니다. 내부 `ImageContainer`는 **ratio 2:1 / 가로 Fill / 세로 Fixed**이며 콘텐츠 폭 350px일 때 **350×175px**, 전체 Image Area는 **350×255px**입니다. 임의의 96×96 정사각형으로 축소하지 않습니다. **더미 그래픽과 “더미이미지” 라벨이 포함된 승인 원본 Image Area 전체를 가져와 재사용합니다.** 크기·패딩만 본떠 빈 ImageContainer로 대체하거나 그래픽·라벨을 생략하지 않습니다. 앞으로 별도 지시가 없는 안내 화면의 Image Area도 이 원본을 기본으로 사용합니다. **Pretendard 텍스트 유지 최종 교정**: 현재는 문서 상단 **더미이미지 최종 승인 구성(2026-11-04)**의 저장 PNG·독립 명세를 재현합니다. 이전3478:12649 구성은 최신152:2214 기준으로 대체합니다. 이전 승인 버전 `0P0j17OPstNhC3LWjBdBGy / 67:2127`의 후속 적용본이며, 같은 컴포넌트 key의 빈 기본 이미지로 대체하지 않습니다. “더미이미지” 라벨은 **편집 가능한 TEXT / Pretendard SemiBold**로 유지하며 원본 fontFamily 변수 alias·크기·행간·자간·색상·테두리·위치를 보존합니다. 폰트를 깨거나 SVG·벡터·이미지로 바꾸지 않고 임의 대체 폰트도 쓰지 않습니다. 기존 outline SVG 대체 예외는 폐기합니다. 이는 기존 이미지 영역만 표시 규칙의 명시적 예외이며, 임의의 새 이미지 생성·외부 이미지 사용을 허용하는 뜻은 아닙니다.
      3. `Image Area` 또는 단독 `ImageContainer` 다음에 `ProgressStep`, `Infobox / Card` 등 콘텐츠가 이어지면 종류와 무관하게 **기본 외부 gap 24px (`spacing/3xl`)**을 적용합니다. Image Area가 있으면 래퍼 바깥 경계, 단독 구성은 ImageContainer 경계를 기준으로 하며 내부와 외부에 중복 적용하지 않습니다. 내부 패딩 40px와 외부 후속 gap 24px를 구분합니다.
      4. `ProgressStep` 다음에 `Infobox / Card`가 올 경우 둘 사이 **gap 24px (`spacing/3xl`)**을 유지합니다.
    - **Title / Page + InputField + Card / Surface**: 세 요소를 오토레이아웃으로 그룹핑하고 Auto Layout **`gap: 24px` (`3xl` 토큰)** 적용
    - **Title / Section + InputField 조합**:
      1. `InputField`들을 먼저 오토레이아웃으로 묶어 **`InputField Group`**으로 명명하고 **`gap: 24px` (`3xl` 토큰)** 적용
      2. `Title / Section`과 `InputField Group`을 오토레이아웃으로 그룹핑하여 **`Title / InputField`**로 명명하고 **`gap: 16px` (`xl` 토큰)** 적용
  - **InputField 연속 배치**: 단일 오토레이아웃 프레임(`InputField Group`)으로 묶고, 내부 간격은 Auto Layout **`gap: 24px` (`3xl` 토큰)**을 적용합니다.
  - **Card / Surface 또는 Data Block 연속 배치**:
    - 카드들이 열거될 경우 각각 **`Card Group`** 또는 **`Data Block Group`**으로 그룹핑하고 내부 간격은 Auto Layout **`gap: 12px` (`lg` 토큰)**을 적용합니다.
    - **더보기 버튼 연계**: `Card Group` 또는 `Data Block Group` 바로 다음에 더보기 컴포넌트(`Pagination / Basic`)가 위치할 경우, 더보기 컴포넌트를 **동일명 `Pagination / Basic` Auto Layout**으로 감싸고, 그룹과 해당 래퍼 사이의 간격은 Auto Layout **`gap: 20px` (`2xl` 토큰)**을 적용합니다.
  - **List 컴포넌트 패딩 예외**:
    - `List` 컴포넌트가 `Container` 내부로 들어올 때, `List` 자체에 기본 설정되어 있는 **좌우 패딩(padding-left, padding-right) 값은 `0px`로 재설정**합니다.
  - **일반 본문 TextList 연속 배치**:
    - `Infobox / Card`, `Card`, 알려드립니다 외부의 일반 본문에 쓰이는 `TextList`가 여러 개 열거될 경우, 오토레이아웃으로 그룹핑하고 **기본 `gap: 12px` (`lg` 토큰)**을 적용합니다.
  - **Form 내 Accordion 배치**: 폼 형태로 열거되는 도중 위치하는 `Accordion`은 오토레이아웃을 적용하여 `Container [순번]`으로 명명합니다. (복수 열거 시 `Accordion Group`)
  - **하단 "알려드립니다" 공통 패턴 및 상태 규칙**:
    - `Container` 또는 `Container [순번]` 내부에 외부 Divider 없이 `Accordion (type: basic, variant: standard, size: medium, hasDivider: false)`을 직접 배치합니다.
    - **독립 컨테이너 분할 필수**: '알려드립니다'는 다른 본문 요소와 합치지 않고 반드시 **독립된 `Container [순번]`으로 그룹핑하여 분할**합니다.
    - **하단 구성 최신 기준 (2026-11-17)**: 외부 Divider 없이 Accordion을 직접 배치합니다. 상단 콘텐츠와 실제 간격24px를 적용합니다.
    - **Accordion 속성**: `type: basic`, `variant: standard`, `size: medium`, `hasPrefix: true`, Prefix와 내부 IconContainer·아이콘 인스턴스는 **20×20px**, 아이콘은 **`solid-info-circle`**, `hasDivider: false`, **`expanded: true`로 항상 펼칩니다. 기획·원형의 기본값이 접힘이어도 이 상태를 우선 적용합니다.** 원형 제목·화살표·슬롯 계층을 유지합니다. 본문 `TextList / Unordered`는 size14·목록 항목 gap8px를 유지하며 불릿을 일반 텍스트로 바꾸지 않습니다. Slot이 제목별 구획을 직접 담으면 구획 간gap20px, 각 구획의 Element→본문은8px를 적용합니다.
    - **내부 Divider 숨김**: 알려드립니다 내부에 위치하는 Accordion은 **`hasDivider: false`를 적용하며, Accordion 내부의 divider는 항상 숨김(비노출)** 처리합니다.
    - **오토레이아웃 해제 및 속성**: `Accordion`을 별도의 오토레이아웃 프레임으로 다시 감싸지 않고(오토레이아웃 해제/단일 컴포넌트 직접 배치), `Accordion` 컴포넌트 자체의 수평 크기는 **`width: fill`**로 설정합니다.
    - 이 Container의 Auto Layout **`gap: 0px`**을 적용합니다.

---

## 4. 약관 화면 전용 패턴 — v0.95.4 ConsentGroup

### A. 현재 승인 사례와 화면 외곽 구조

| 경우 | 최신 라이브러리 참조 | 적용 기준 |
| --- | --- | --- |
| 템플릿 탐색 시작점 | [10552:10031](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=10552-10031) | Templates 페이지의 실제 약관 사례를 찾아 해당 노드의 현재 구조 확인 |
| Depth 1+2 | [31061:78124](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=31061-78124) | 상위 1d + Slot 첫 Divider + 하위 동의 목록의 기본 참조 |
| 단일 1d 상품설명서 | [31061:78151](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=31061-78151) | 프레임 이름과 달리 현재는 1d 한 항목만 있음. 하위 목록·Divider 없는 유형에만 적용 |
| Depth 1+2+3 | [31061:78179](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=31061-78179) | 3d-group·3d, 직접 설명(description), 보조 레이블(hasSubLabel) 분기 |
| Depth 1+2+3+4 초기 레이블 | [31061:78292](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=31061-78292) | 뎁스별 기본 이름과 Slot·반복 구조를 확인하는 원형 |
| Depth 1+2+3+4 실제 문구 예시 | [31061:78209](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=31061-78209) | 긴 문구 줄바꿈, 체크·라디오 상태, 4d Grid와 설명 목록의 조합 |
| 다단계 약관 초기 레이블 추가 사례 | 삭제 예정 승인본 `bDKgQrkt0oHMJ1EbPUQTp8 / 3615:26089` | 아래 §4.D의 독립 보존 명세를 사용. 삭제 예정 노드 조회·복제를 제작 전제조건으로 삼지 않음 |
| 다단계 약관 긴 문구·선택 혼합 추가 사례 | 삭제 예정 승인본 `bDKgQrkt0oHMJ1EbPUQTp8 / 3615:26006` | 아래 §4.D의 체크/라디오·2열 Grid·긴 문구·하단 목록 분기 적용 |
| 약관 BottomSheet | [31061:78333](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=31061-78333) | BottomSheet Slot의 안내문과 ConsentGroup 조합 |
| TextList(16) + 확인 동의 | [31061:78354](https://www.figma.com/design/09eGMNTNnkE0CTxPdr7lnk/?node-id=31061-78354) | Title / Section + TextList Group + 별도 ConsentFinal |

- 위 참조는 경우별 **구조**입니다. 페이지 링크와 개별 화면 링크를 구분하고 실제 자식이 프레임 이름과 일치하는지 확인합니다. 더미 문구·항목 수·순서·선택 상태·높이를 제품 화면에 고정 복사하지 않습니다. 실제 기획에 따라 해당 경우를 선택하고 현재 라이브러리에서 컴포넌트를 import합니다.
- 일반 약관 동의 화면은 아트보드 직계 `## HEADER / ## BODY / ## FOOTER`를 유지합니다. BODY는 Vertical / padding 24px 20px 32px / gap 24px입니다. Container 1에는 Title / Page, Container 2에는 반복 ConsentGroup을 gap 12px로 배치하고 Container 패딩은 0입니다. 짧은 콘텐츠는 844px 아트보드와 BODY Fill, 긴 콘텐츠는 아트보드·BODY Hug로 확장합니다. 참조의 881/1863/2185px를 고정 높이로 재사용하지 않습니다.
- 일반 약관 참조의 AppBar는 sub / 뒤로가기 true / 취소 TextButton true / hasTitle false입니다. TextList 확인형은 실제 AppBar 제목이 있는 참조처럼 구성합니다. 모든 유형에 제목·취소·아이콘을 일괄 고정하지 않고 기획과 대응 참조를 따릅니다.

### B. 실제 컴포넌트와 Slot 계층

```text
Container 2 (gap 12px)
└─ ConsentGroup (실제 인스턴스, 필요한 수만큼 반복)
   └─ Container (원형 좌우 padding 20px, gap 0)
      ├─ Item / Consent (variant: 1d)
      └─ Slot (gap 0, padding-bottom 8px)
         ├─ Divider > Divider / Horizontal (필요한 경우)
         ├─ Item / Consent (variant: 2d)
         ├─ Item / Consent (variant: 3d-group)
         │  └─ Slot-Depth-3 > GridContainer > Item / Consent (3d)
         ├─ Item / Consent (variant: 4d-group)
         │  └─ Slot-Depth-4 > GridContainer > Item / Consent (4d)
         └─ Item / Consent (description / textList, 기획에 있을 때)
```

- **`ConsentGroup`**, **`Item / Consent`**, **`ConsentFinal`**은 이름 그대로 실제 라이브러리 인스턴스를 사용합니다. 외형만 비슷한 일반 프레임, 구형 Consent solid/basic 및 `Depth 1~4` 프레임·수동 Outline Container 조합으로 대신하지 않습니다. ConsentGroup을 `Consent Group`으로 이름만 바꾸거나 detach하지 않습니다. 원형 내부 Container의 라운드(현재 14px)·border/neutral/secondary-muted·stroke/md 및 변수 연결을 상속합니다.
- ConsentGroup의 최상위 1d 항목은 원형 Container에 있으며 하위 항목은 해당 **Slot**에 넣습니다. 하위 항목이 없는 그룹에 Divider·빈 항목·여백을 임의 추가하지 않습니다. 하위가 있으면 Slot의 **첫 자식**에 참조의 `Divider` 래퍼(하단 padding 12px)와 실제 1px secondary Divider를 반드시 유지·복원하고, 종전 tertiary Divider·추가 외부 gap을 강제하지 않습니다.
- 뎁스는 Item / Consent의 공개 **`variant`**로 지정합니다. `hasSubLabel`, `hasSuffix`, Prefix·Suffix의 공개 속성과 내부 실제 컴포넌트 연결을 유지하며 기획에 없는 보조 설명·이동 화살표는 숨깁니다. 문구만 해당 Label에 매핑하고 원형 텍스트 스타일·크기·Weight·색상·변수를 보존합니다.

| Item / Consent variant | 역할 및 원형 레이아웃 |
| --- | --- |
| `1d` | 상위 약관. 상하 padding 16px, gap 8px, Prefix check-large. 보조 문구는 hasSubLabel true로 원형 SubLabel 사용 |
| `2d` | 하위 약관. 상하 padding 12px, gap 8px, Prefix check-small. 상세 이동이 있으면 Suffix pageIndicator |
| `3d-group` | 동의항목 소제목 + 하위 체크. padding 0 0 12px 32px, Top 상하 12px, Slot-Depth-3 안 GridContainer에 3d 항목 배치. 참조 펼침 Suffix는 up |
| `3d` | 하위 체크 항목. 상하 padding 4px, gap 8px, Prefix check-small. 참조의 hasSuffix false 보존 |
| `4d-group` | 추가 선택 소제목 + 선택 항목. padding 0 0 12px 32px, Top 상하 6px, Slot-Depth-4 안 GridContainer에 4d 항목 배치 |
| `4d` | 4단계 선택. 상하 padding 4px, gap 8px. Prefix는 기획에 따라 radio 또는 check-small로 실제 원형을 선택 |
| `description` | 그룹에 직접 노출되는 설명. 원형 14px Light, padding-bottom 12px를 유지하고 별도 Text·Infobox로 임의 치환하지 않음 |
| `textList` | 약관 그룹 하단 부가 안내. 원형 Divider 래퍼 상하 8px, Container 상하 12px, Slot-TextList gap 8px 및 실제 TextList / Unordered size 14 유지 |

- **Grid 분기**: Slot-Depth-3의 체크 목록은 참조처럼 GridContainer Vertical / gap 0입니다. Slot-Depth-4는 짧은 항목에 GridContainer GRID / 2열 균등 FLEX / 행 Hug / 행·열 gap 0을 사용하며, 4항목은 2×2, 2항목은 1×2입니다. 행 수는 기획 항목 수에 맞추고 긴 항목은 대응 참조의 줄바꿈·배치를 유지합니다. 이름이 GridContainer라도 실제 flow를 확인합니다. 일반 Radio Group·Checkbox Group의 행8px·열16px를 이 원형 Slot 목록에 덮어쓰지 않습니다.
- 원형 내부 padding으로 들여쓰기를 구현하므로 예전 `Depth 3 padding 4px 20px 12px`·Consent Area padding-left 20px·수동 Outline Container를 추가하여 중복 들여쓰기하지 않습니다. 그룹 내부 gap 0, 그룹 간 gap 12px, BODY gap 24px를 구분합니다.

### C. 약관 BottomSheet와 TextList 확인형
- **BottomSheet**: 제목 `약관동의` 및 닫기 표시, handle 비노출 / hasStickyButton true / hasScrollDim false를 대응 참조에서 유지합니다. Slot은 Fill·Hug / padding 0 20px 20px / gap 20px이며, Container 1 안내문(16px Light) → Container 2 ConsentGroup(gap 12px) 순서입니다. StickyButton은 elevated / hasCTA true / hasSubButton false / hasScrollDim false, iOS HomeIndicator는 아트보드 하단 형제로 둡니다. 최소 콘텐츠 Slot Fill 등 별도 명시 조건은 해당 경우에만 적용합니다.
- **TextList 확인형**: Container 1 Title / Page(기획에 있는 Description), Container 2 `Title / Section → TextList Group` gap 16px, 목록 내부 gap 8px / TextList / Unordered size 16·bullet·depth 1, Container 3 **`ConsentFinal (variant: outline)`** 순서입니다. 원형 내부 Item / Consent(1d)는 hasSuffix false이며 확인 문구·체크 상태를 기획에 맞춥니다. 일반 약관 묶음인 ConsentGroup이나 구형 Consent로 대체하지 않습니다. ConsentFinal의 다른 variant(muted)는 기획·대응 원형에 맞을 때만 사용합니다.
- **검수**: 실제 최신 component key·Slot 부모·뎁스 variant, checkbox/radio와 선택 상태, hasSubLabel/hasSuffix·펼침 상태, 문구 줄바꿈·서체·변수, 그룹/항목 간격 및 Grid flow를 원형과 대조합니다. 공개 속성 전환을 유지하고 검수 뒤 기획 상태로 복원합니다. 참조의 더미 문구·디스크립션·상태를 임의 노출하지 않습니다.

---

### D. 삭제 예정 다단계 약관 사례의 독립 보존 명세 (2026-11-02 사용자 확정)

**보존·적용 범위**: 승인 사례는 `bDKgQrkt0oHMJ1EbPUQTp8 / 3615:26089`(초기 레이블)와 `3615:26006`(긴 문구·선택 혼합)이다. 두 화면은 삭제 예정이므로 node ID는 출처 이력으로만 보관한다. 아래 명세로 사례를 재현하며 삭제된 화면의 재조회·복제를 제작 전제조건으로 삼지 않는다. 컴포넌트는 계속 지정 MO 라이브러리 `09eGMNTNnkE0CTxPdr7lnk`의 현재 원형을 확인·import한다. 사례 화면 삭제와 원본 라이브러리 자산 삭제는 구분한다.

**공통 외곽**: 일반 페이지의 Vertical Auto Layout `## HEADER / ## BODY / ## FOOTER`이며 Popup으로 감싸지 않는다. BODY는 Fill·Hug / padding **24/20/32/20px** / gap **24px**다. `Container 1 > Title / Page` 다음 `Container 2`에 실제 ConsentGroup들을 gap **12px**로 배치하고 Container 패딩은0이다. 별도 반복 래퍼가 필요하면 `ConsentGroup Group`으로 명명하되 native 이름 `ConsentGroup`은 바꾸지 않는다. 제목 예시는 “KB스타뱅킹 이용을 위해 / 약관 동의가 필요해요”의 두 줄이다. AppBar는 sub·뒤로가기 노출·hasTitle false이며 **이 두 사례는 취소 TextButton 비노출**이다. 기존 참조의 취소 노출을 모든 약관에 강제하지 않는다. FOOTER는 StickyButton(white, CTA large) + iOS HomeIndicator이고 예시의 “다음”은 disabled true다. 새 기획의 제목·CTA 활성 조건·취소 유무를 우선한다. 폭390px 기준 ConsentGroup350px → 원형 Container 좌우20px 안310px → 3d/4d 들여쓰기 후278px이며, **1863/2185px 높이는 문구에 따른 Hug 결과이지 고정 높이가 아니다.**

**실제 계층**: 각 2d와 뒤따르는 3d-group·4d-group은 **동일 Slot의 형제**다. 의미상 2d의 세부 동의라고 해서 3d/4d group을 2d 또는 개별3d 체크의 자식으로 옮기지 않는다. 하위 항목이 없는2d에는 빈 group을 추가하지 않는다.

```text
Container 2 (Vertical, gap12)
└─ ConsentGroup (필요한 수만큼 반복)
   └─ Container (원형 좌우padding20, gap0)
      ├─ Item / Consent (1d)
      └─ Slot (gap0, padding-bottom8)
         ├─ Divider (padding-bottom12) > Divider / Horizontal (secondary, 1px, Fill)
         ├─ Item / Consent (2d: 첫 번째 약관)
         ├─ Item / Consent (3d-group: 동의 항목, 있는 경우)
         │  └─ Slot-Depth-3 > GridContainer (Vertical, gap0) > Item / Consent (3d) 반복
         ├─ Item / Consent (4d-group: 추가 선택, 있는 경우)
         │  └─ Slot-Depth-4 > GridContainer (GRID, 2열) > Item / Consent (4d) 반복
         ├─ Item / Consent (2d: 다음 약관) → 해당3d-group/4d-group 형제들
         └─ Item / Consent (textList: 기획에 있을 때)
            ├─ Divider (상하padding8)
            └─ Container (상하padding12) > Slot-TextList (gap8)
               └─ TextList / Unordered (size14, 불릿 및 기획의 dash 하위 항목)
```

**사례 A — 초기 레이블 구조**: 첫 ConsentGroup은 1d 아래 `2d → 3d-group(3d 두 항목) → 2d → 3d-group(3d 두 항목) → 2d`다. 두 번째 ConsentGroup은 1d 아래 `2d → 3d-group(3d 두 항목) → 4d-group(4d 네 항목)`을 세 번 이어 놓고 마지막에 textList의 불릿 두 항목을 둔다. 3d는 check-small, 4d는 radio의2×2 미선택 예시다. “약관1/2/3/4뎁스”·더미 안내문·항목 수는 구조 설명용이며 제품 화면에 고정 복사하지 않는다.

**사례 B — 긴 문구·체크/라디오 혼합**:

| 의미상 약관 묶음 | 실제 구성·선택 분기 |
| --- | --- |
| 금리우대를 위한 카드매출정보 조회 선택 동의 | 1d 아래2d 세 항목. 첫 두 항목의3d-group에는 체크를 각각2개/3개 배치. 세 번째 금융거래정보 제공 동의서에는 하위 group 없음 |
| 마케팅 안내 동의서 | 2d → 3d-group(수집·이용/광고성 수신 체크2개) → 4d-group(문자·이메일·전화·우편 체크4개, 2×2) |
| 카카오톡 채널추가 동의서 | 2d → 3d-group(체크2개) → 4d-group(추가/차단 **radio**2개, 한 행2열) |
| 계열사정보제공 동의서 | 2d → 3d-group(체크3개) → 4d-group(문자·이메일·전화·우편 체크4개, 2×2) |
| 그룹 하단 경로 안내 | 마지막 textList에 size14 불릿 “경로”와 dash 하위 경로2개. 예시는 KB스타기업뱅킹/KB스타뱅킹 → 전체메뉴 → 고객센터 → 고객정보 관리이며 실제 문구·경로는 기획대로 적용 |

**컨트롤·상태**: 1d Prefix는 check-large, 2d/3d는 check-small이다. 4d는 다중 안내수단이면 check-small, 상호 배타적인 추가/차단이면 radio다. 모든4d를 Radio·SelectButton 등 한 타입으로 통일하지 않는다. native Item / Box·Item / Radio의 checked·disabled·indeterminate·invalid와 Prefix/Suffix 연결을 유지한다. 사례 B의 일부 선택 예시는 카카오톡 하위 “개인정보 제3자 제공 동의” 체크와 “추가” 라디오 선택, 계열사 하위 “광고성 정보 수신 동의”와 안내수단4개 선택이다. 상위1d/2d의 미선택과 하위 일부 선택을 구분하고 전체선택으로 임의 보정하지 않는다. 이 상태를 신규 기획에 강제하지 않으며 실제 기획의 초기값·활성 조건을 따른다. 상세 이동이 있는1d/2d는 Suffix pageIndicator, 펼쳐진3d-group은 up을 사용하고, 실제 동작이 없는 항목에는 Suffix를 추가하지 않는다.

**간격·서체**: 1d는 KBFG Text16 Bold·상하padding16·gap8, 2d는16 Medium·상하padding12·gap8이다. 3d-group 제목은16 Light·Top 상하padding12, 4d-group 제목은14 Light·Top 상하padding6이다. 두 group 바깥 padding은 **0/0/12/32px**, 내부 gap0이다. 3d/4d 항목은14 Light·상하padding4·gap8이다. 4d Grid는2열 균등FLEX·행Hug·행/열gap0이며4항목=2행,2항목=1행이다. 일반 Radio/Checkbox Group 행8px·열16px을 원형에 덮어쓰지 않는다. 4/6/8/12/16/24/32px는 각각 `spacing/xs/sm/md/lg/xl/3xl/5xl`을 연결한다. 긴 문구는 원형 Label·Fill/Hug로 높이가 늘어나도록 하며 폰트 축소·고정높이·말줄임으로 맞추지 않는다.

**삭제 후 라이브러리 탐색 근거**(2026-11-02 확인): ConsentGroup key `3e734ffbcf9495c4b93f0cf5ecaf1c2b368c2063`; Item / Consent는1d `6496a1d3f06ba209cd782b2c11083e895e14c609`,2d `a74ee42ace75cc01015fc5a1fbf2ae23fdb24287`,3d-group `d6538a2ef603acb50d5dbecfcf4638bafa990b20`,3d `6b4292485405d45ac581450fde1049e17f086f54`,4d-group `abee473e01d486c0b794a8a17357381a84751e0d`,4d `d97b6bd74b0eb3f3a6e8b18800cc28a8152bbd47`,textList `c5125fd24a5180ae3ed2cdaef685b7895208fb48`다. Text Style 탐색 기준은16Bold `c0b7c927f31310c8297f679419d5a38377fc74db`,16Medium `1c8368513c856adb717a8f46922bc5f4a800bb66`,16Light `161acb8a632b6627494a8a2b575e49ed8a12f3a6`,14Light `b9f5d92dffa67d9779e50c32f2c9f732a727fe8a`다. key는 탐색 근거이며 최신 원형 확인·스타일/변수 연결을 대체하지 않는다. 과거 사례 내부 node ID로 새 인스턴스를 탐색하지 않는다.

**완료 조건**: 2d와 하위 group의 대응·실제 Slot 부모·필수 첫 Divider·Grid 흐름/열수·항목 개수/순서·checkbox/radio·일부선택/미선택·불릿/dash·간격·서체/변수·긴 문구 줄바꿈과 구조 변경 후 부모 이름을 확인한다. 삭제 예정 참조가 열리지 않는다는 이유로 주변 화면·추정 스타일로 대체하지 않는다. 이번 요청은 MD 보존이며 Figma 화면 수정·삭제는 포함하지 않는다.


---

## 5. 피드백 / Empty State 화면 전용 패턴 (Feedback Layout Rules)

**추가 Feedback 래퍼·패딩의 적용 범위 (2026-10-22 사용자 교정, 우선 적용)**:
- `Feedback`이라는 Auto Layout 프레임으로 실제 Feedback 인스턴스를 한 번 더 감싸 상하 24px 패딩을 주는 패턴은 **아래에서 정의한 데이터 없음(Empty State)의 해당 상황에만** 적용합니다. 컴포넌트 이름이 Feedback이라는 이유로 일반 안내·발급불가·오류·완료 화면에 일괄 적용하지 않습니다.
- [발급불가 안내 2130:4205](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2130-4205)는 데이터 없음 케이스가 아니므로 **`## BODY > Container > Feedback`(실제 인스턴스)**로 구성합니다. `Container > Feedback` 프레임 > `Feedback` 인스턴스 구조와 추가 상하 24px 패딩을 제거합니다. Container 패딩은 0이며 기존 원형 Feedback의 내부 패딩·간격은 바꾸지 않습니다.
- 이 화면의 좌우 여백 20px는 `## BODY`에 두고 Feedback 폭 350px를 유지합니다. BODY의 해당 화면용 상단 패딩(이 화면 40px)과 추가 Feedback 래퍼의 24px는 별개입니다. 래퍼 제거 시 기존 본문/제목·hasSubText·variant·아이콘·버튼·스타일·변수를 보존합니다. 사용자나 기획에 별도 명시된 래퍼가 있다면 해당 지시를 우선합니다.

**Feedback 제목·보조 안내 분리 (2026-10-22 사용자 교정)**:
- `Feedback > Title+error_text`에서 핵심 결과·제한 안내는 원본 `title`에, 뒤따르는 설명·해결 방법·다음 행동 안내는 해당 그룹의 원본 **`Text`**에 매핑합니다. 문구가 같은 기획 화면에 있다고 해서 모두 제목에 합치거나 빈 줄만 추가해 구분하지 않습니다. 기획과 사용자 지시의 제목/본문 위계를 유지합니다.
- [발급불가 안내 2130:4205](https://www.figma.com/design/zNwpdAWcBMOM5ExkiBUoGn/?node-id=2130-4205)의 `1회용 신청번호가 없으면\n가까운 지점에 방문해서 신청해주세요.`는 **`Title+error_text > Text`**에 넣고 공개 속성 **`hasSubText: true`**로 노출합니다. `title`에는 `만 14세 미만 고객은\n1회용 신청번호를 발급한 후\n신청할 수 있습니다`만 유지하며 보조 안내를 중복하지 않습니다.
- 동명의 `csInfomation > Text`나 Feedback 바깥 일반 Text로 잘못 매핑하지 않습니다. `Title+error_text`의 직계 자식 여부·실제 문구·가시성·공개 속성 연결을 검수하고 title/Text 각각의 원본 Text Style·변수·색상·원형 간격을 보존합니다. 주 제목의 굵기·크기를 보조 안내에 복제하지 않으며 문장 내 임의 강조·링크도 추가하지 않습니다.

**데이터 없음 아이콘 필수 (2026-10-21)**: 데이터가 없는 Feedback은 항상 `status-nodata`를 사용합니다. 검색을 연상시키는 `status-noResult` 돋보기로 대체하지 않으며, 아래 패턴별 크기·컨테이너·간격은 그대로 적용합니다. 승인 기준은 `zNwpdAWcBMOM5ExkiBUoGn / 2150:14233`입니다.
'조회할 계좌가 없습니다', '내역이 없습니다' 등 데이터 부재(Empty State) 화면의 상황별 오토레이아웃 규칙입니다. 아래의 추가 래퍼·패딩을 데이터 없음이 아닌 일반 안내·오류·완료 화면에 확대 적용하지 않습니다.

### A. 화면 유형별 배치 및 간격 규칙
1. **단독 피드백 화면 (헤더 직후 피드백만 노출되는 경우)**:
   - 컴포넌트 Spec: `Feedback (variant: medium)`
   - 계층 구조: `## BODY` > **`Container [순번]`** 내부에 `Feedback` 배치
   - **`## BODY` 패딩**: **`padding-top: 40px` (`6xl` 토큰)** 적용 (상단에 헤더만 존재하는 경우)
   - **`Container [순번]` 패딩**: **`padding: 24px 0` (`3xl` 토큰)** 적용
2. **헤더 직후 Tab 등과 맞닿는 피드백 화면 (Tab 직후 피드백)**:
   - 컴포넌트 Spec: `Feedback (variant: medium)`
   - **`## BODY` 패딩**: **`padding-top: 0px`**, 좌우 패딩은 **`0px`** 설정
   - 계층 구조: `Tab` 바로 다음에 오는 `Feedback` 영역은 **`Container [순번]`**으로 감싸고, 그 내부에 **`Feedback`**이라는 오토레이아웃 프레임을 한 번 더 생성하여 컴포넌트를 배치
   - **`Container [순번]` 패딩**: **`padding-top: 40px` (`6xl` 토큰)** 적용
   - **내부 `Feedback` 오토레이아웃 프레임 패딩**: **`padding: 24px 0` (`3xl` 토큰)** 적용
3. **Tab + Infobox FullWidth + InputField + Feedback 흐름**:
   - 상위 구조: Tab과 Infobox / FullWidth를 같은 Container로 묶는 의무는 없다(2026-11-04 삭제). 전폭 경계·기존 조합별 간격을 유지한다.
   - 인포박스 다음 하위 `InputField` 간격: **24px (`3xl` 토큰)** 적용
   - `InputField`와 하단 피드백 영역 간격: Auto Layout **`gap: 32px` (`5xl` 토큰)** 적용
   - **피드백 계층 및 패딩**: `Feedback (variant: small)`을 사용하며, **`Feedback`** 오토레이아웃 프레임으로 한 번 더 감싸고 **`padding: 24px 0` (`3xl` 토큰)** 적용
4. **Infobox FullWidth + Group + Feedback 흐름**:
   - 구조: `Container [순번] (Infobox / FullWidth)` -> `Container [순번] (Group)` -> `Feedback (Feedback)` 구조
   - 직전 Container와 `Feedback` 사이 간격: Auto Layout **`gap: 32px` (`5xl` 토큰)** 적용
   - 컴포넌트 Spec: `Feedback (variant: small)`을 사용하며, **`Feedback`** 오토레이아웃 프레임으로 감싸고 **`padding: 24px 0` (`3xl` 토큰)** 적용
5. **Card / Surface + Filter Group + Feedback 흐름**:
   - 상위 구조: `Container [순번] (Card / Surface)` + `Container [순번] (Filter Group + Feedback)`
   - **Filter Group 내부 구조**:
     - `Divider / Horizontal (thickness: 10px)` + `Filter Area (Filter)` 조합
     - `Filter Area`의 패딩: **`padding: 0 20px`**
     - `Filter Group` 내부 간격: Auto Layout **`gap: 0px`**
   - `Filter Group`과 `Feedback (Feedback)` 프레임 간격: Auto Layout **`gap: 16px` (`xl` 토큰)** 적용
   - **Filter Group이 없는 경우**: 부모격인 `Container [순번]`의 Auto Layout **`gap: 0px`** 적용
6. **카드 형태 피드백 (Card Feedback)**:
   - 데이터가 없을 때 카드로 노출되어야 하는 경우:
   - `Container [순번]` 내에 **`Card`** 오토레이아웃 프레임을 생성하고 내부에 `Feedback` 배치
   - **Card 프레임 Spec**:
     - `padding: 48px 0` (`7xl` 토큰)
     - `border-radius: 16px` (`radius/xl`)
     - `border: 1px`, `border-color: border/neutral/secondary-muted`
     - `background: background/neutral/white`

---

## 6. 서브 메인·타이틀과 링크 리스트 화면 최종 규칙 (2026-11-27)

**적용 범위**: 서브 메인에서 서비스 이동 항목을 List로 열거하거나, Title / Section과 링크 목록을 구획별로 배치하는 일반 화면입니다. 이 절은 종전 첫 목록 gap4·후속 목록 gap0, 후속 콘텐츠 상단24px·중간 하단16px를 대체합니다. BODY padding0 원칙은 유지하며 **첫 Container 상단16px**만 이 패턴의 전용 예외입니다. 일반 입력 화면·데이터/선택 Card·추가 본인 인증 바텀시트·계좌 선택에 일괄 적용하지 않습니다. 참조 링크 없이 아래 수치와 구조로 재현합니다.

### A. 계층과 역할

```text
화면
├─ ## HEADER > 원형 iOS StatusBar·AppBar
├─ ## BODY (Vertical / Fill·Hug / AUTO / padding0 / gap0)
│  ├─ Container 1 (상16·좌우0·하0 / gap0)
│  │  └─ Title / List Group (상0·좌우20·하24 / gap16)
│  │     ├─ 실제 Title / Section
│  │     └─ List Group (padding0 / gap8)
│  │        ├─ 실제 List
│  │        ├─ 실제 Divider / Horizontal (tertiary·1px·full)
│  │        ├─ 실제 List
│  │        └─ 항목 수에 맞게 반복 (마지막 List 아래 Divider 없음)
│  ├─ Container 2 (상하좌우0 / gap0)
│  │  ├─ 실제 Divider / Horizontal (tertiary·10px·full / 화면 전폭)
│  │  └─ Title / List Group (상32·좌우20·하24 / gap16)
│  │     ├─ 실제 Title / Section
│  │     └─ List Group (padding0 / gap8 / List와1px Divider 교대)
│  └─ Container N (상0·좌우0·하32 / gap0)
│     ├─ 실제 Divider / Horizontal (tertiary·10px·full / 화면 전폭)
│     └─ Title / List Group (상32·좌우20·하0 / gap16)
│        ├─ 실제 Title / Section
│        └─ List Group (padding0 / gap8 / 마지막 List 아래 Divider 없음)
└─ ## FOOTER > 원형 iOS HomeIndicator (elevated Fill 노출)
```

- Container·제목/목록 래퍼·List Group은 실제 Vertical Auto Layout·AUTO·세로 Hug입니다. 가로는 부모 가용 폭에 맞춥니다. 기준390px 화면의 바깥 Container와10px Divider는390px, 제목·List Group·List·1px Divider는350px입니다. 가로 Fixed350인 승인된 기존 목록/제목도 가용 폭을 채우면 유지하며, 신규에서는 가로 Fill을 우선합니다.
- **제목 + List Group만 있는 신규 복합 부모명은 `Title / List Group`**입니다. 승인된 기존 `Title / Contents`의 동일한 제목/목록 배치는 재현할 수 있지만, 단순 List 자체를 래퍼명으로 사용하지 않습니다. 다른 종류의 콘텐츠가 추가되면 실제 구성에 따라 Title / Contents로 재판정합니다. 이 이름 차이로 간격·패딩을 달리하지 않습니다.
- 제목 없는 단순 링크 열거는 기획에 없는 Title / Section·빈 제목 공간을 만들지 않습니다. 콘텐츠 래퍼 아래 List Group만 두고, 바깥 래퍼는 실제 역할에 맞는 `Contents`로 명명합니다. 제목이 없으면 제목→목록16px도 남기지 않으며 아래 Container별 여백과 목록 경계 규칙은 유지합니다. 여러 구획이면 Container 1, 2… 순서, 단일 구획이면 순번 없는 Container를 사용합니다.
- List Group은 이 유형에서 **List와 항목 사이 Divider를 함께 묶는 목록 단위**입니다. 일반 동종 반복 규칙을 이유로 Divider를 그룹 밖으로 옮기거나 목록을 나누지 않습니다. 1개 항목뿐인 구획도 같은 List Group 구조로 취급하며 Divider는0개입니다. 기획의 구획·항목 개수·문구·순서는 그대로 반영합니다.

### B. 위치별 패딩과 실제 경계

| 위치 | Container padding (상/우/하/좌) | 상단 구획선 | 내부 콘텐츠 래퍼 padding (상/우/하/좌) |
| --- | --- | --- | --- |
| 단일 구획 | 16 / 0 / 32 / 0 | 없음 | 0 / 20 / 0 / 20 |
| 복수의 첫 구획 | 16 / 0 / 0 / 0 | 없음 | 0 / 20 / 24 / 20 |
| 두 번째부터 중간 구획 | 0 / 0 / 0 / 0 | 10px 전폭 | 32 / 20 / 24 / 20 |
| 복수의 마지막 구획 | 0 / 0 / 32 / 0 | 10px 전폭 | 32 / 20 / 0 / 20 |

- **BODY·Container gap은0px**입니다. 콘텐츠 래퍼 안 제목→List Group은 **16px (`spacing/xl`)**입니다. 첫 Container의16px는 BODY에 옮기지 않습니다. Container 좌우0과 내부 콘텐츠 좌우20을 중복하지 않습니다.
- 구획의 마지막 List 하단→다음10px Divider 상단은 **24px**, 해당10px Divider 하단→다음 Title / Section(제목 없으면 List Group) 상단은 **32px**입니다. 두 값은 서로 다른 쪽의 패딩이며 Container gap이나 선 자체 두께를 포함하지 않습니다.
- 마지막 콘텐츠 하단은 내부 래퍼 하단0 + 마지막 Container 하단32로 처리합니다. 끝에24+32 또는32+32를 중복하지 않습니다. 콘텐츠가 늘면 Hug로 높이를 늘리며 예시의 전체 높이897px·목록243/113px를 고정하지 않습니다.
- **List Group gap8px (`spacing/md`)**는 전 구획 동일합니다. 항목 경계는 `List → 8px → Divider(1px) → 8px → List`이며 N개 List에 Divider N−1개, 첫 항목 위·마지막 항목 아래 선은 없습니다.
- List 자체 상하 padding12px와 외부 gap8px를 구분합니다. 따라서 Body 콘텐츠 경계→선은12+8=20px, 선→다음 Body도8+12=20px입니다. 1px 선 두께는 별도이며 gap20으로 덮어쓰지 않습니다.

### C. 실제 컴포넌트·스타일·토큰

- List는 실제 MO `List` 인스턴스(확인 key `4e49c191a8a8b7aa357c533168784411107b1e9d`)를 사용합니다. 세로 Hug·가로 Fill, 자체 padding **12 / 1 / 12 / 1px**, 내부 gap12px·Body Horizontal gap8px·Middle의 First gap4px를 보존합니다. 기본 한 줄의 계산 높이는48px지만 **48px Fixed를 강제하지 않습니다**. 줄바꿈/부연 문구는 기획과 원형에 맞춰 Hug로 확장합니다. 바텀시트의 좌우0px 규칙으로 이 원형의1px 패딩을 덮어쓰지 않습니다.
- 기본 이동 항목은 hasHeader·hasPrefix·slot-subDepth false, **hasSuffix·fullTouchArea true**, Suffix는 실제 `Item / Suffix(pageIndicator)`입니다. 우측24px IconButton secondary와 line-chevron-right를 보존하고 체크 표시로 대체하지 않습니다. 이 List의 fullTouchArea 설정을 Accordion 전체에 확대하지 않습니다.
- 기본 항목 문구는 **KBFG Text Light16·행간22·text/neutral/primary**, Text Style key `161acb8a632b6627494a8a2b575e49ed8a12f3a6`입니다. Section 제목은 실제 `Title / Section`(확인 key `1e20dfb451f654cac59c084dcaf80587ab92520e`), align:left·hasSuffix:false, **KBFG Text Bold16·행간22·primary**, Text Style key `c0b7c927f31310c8297f679419d5a38377fc74db`입니다. 실제 Text 단위의 숫자 전용/Pretendard 규칙과 기획의 추가 상태·아이콘은 별도로 유지합니다. 폰트·크기·색상·굵기의 변수 연결을 보존합니다.
- **항목 사이 선**: 실제 MO `Divider / Horizontal`, thickness:1px·variant:tertiary·length:full, 가로 Fill·세로 Hug·높이1px·AUTO·padding0·gap0입니다. 확인 key는 `e8a92bfa2e742978443a0b4956de1ab62cdea21f`입니다.
- **구획 사이 선**: 실제 MO `Divider / Horizontal`, thickness:10px·variant:tertiary·length:full, Container의 첫 자식·가로 Fill·높이10px·AUTO·padding0·gap0입니다. 확인 key는 `d1a200f3e40be0db71dc5873437dedd977d1b3e7`입니다. 선을 콘텐츠의 좌우20px 래퍼 안에 넣지 않습니다.
- 두 Divider의 원형 line은 **border/neutral/tertiary-muted**(key `54deeee507553e66e8c4673c11290d5eda8c5600`) Fill 연결·노출을 유지합니다. Rectangle·테두리·PC Divider로 대신하지 않습니다. 추가 본인 인증 바텀시트 Divider의 inset 옵션과 달리 **이 패턴의 두 선은 full**입니다.
- 외부8/16/20/24/32px와 List 상하12px에는 대응하는 최신 spacing 토큰을 연결합니다. 원형 좌우1px는 spacing/3xs, 원형 내부12px의 기존 spacing-lg alias 등 실제 연결도 보존하며 단순히 이름이 구형이라는 이유로 native 내부를 일괄 수정하지 않습니다. key는 식별 근거이고 이후 최신 MO 원형 확인을 대체하지 않습니다.

### D. 완료 검사와 적용 우선순위

Container별16/0/32 패딩 소유, 구획선 전24·후32, 내부 좌우20, 제목→목록16, List/Divider 전후8, 실제 List 상하12·좌우1·Hug,1px/10px Divider 역할·MO 연결·색상, 마지막 선 생략과 하단32 중복 여부를 함께 확인합니다. 자동 검사 계약은 `pagePattern: "submain-list"`로 명시합니다. 전체가 이 패턴의 목록 구획으로 구성된 BODY도 자동 식별합니다. 다른 콘텐츠와 혼합된 화면은 이 전용 패턴을 전체에 강제하지 말고 해당 구획의 정확한 경로·상태를 계약과 직접 검수에 명시합니다.

이 절은 서브 메인 링크 목록에 한정해 일반 첫 Container 상단24px·좌우20px보다 우선하며, 일반 BODY padding0·마지막 Container 하단32·원형 컴포넌트 연결은 유지합니다. 참조 화면 삭제 후에도 이 텍스트 명세를 사용합니다.

---

## 7. Spacing Tokens & Layout Rules

### A. Spacing Token Reference (피그마 토큰 매핑 기준)
디자인 시스템에 정의된 기본 간격 스케일입니다. 간격 적용 시 임의의 픽셀 수치를 직접 하드코딩하지 말고, 반드시 아래 표의 Token 이름으로 매핑하여 피그마 오토레이아웃(Auto Layout) 및 코드에 적용하세요. (단, 0px 간격은 별도 토큰 없이 간격 0으로 처리합니다.)

| Token | Value |
| --- | --- |
| `3xs` | 1px |
| `2xs` | 2px |
| `xs` | 4px |
| `sm` | 6px |
| `md` | 8px |
| `lg` | 12px |
| `xl` | 16px |
| `2xl` | 20px |
| `3xl` | 24px |
| `4xl` | 28px |
| `5xl` | 32px |
| `6xl` | 40px |
| `7xl` | 48px |
| `8xl` | 80px |

---

### B. ## BODY 기본 간격 구조
- **최신 외곽 패딩**: BODY 상하좌우0px. 일반 Container 좌우20px, 전폭 UI를 담는 Container·외부 래퍼 좌우0px. 첫 Container 상단은 일반24px, 피드백/상단 아이콘40px, Infobox / FullWidth·StepIndicator/1depth Tab 시작0px다. 단일·복수 모두 마지막 Container 하단32px·spacing/5xl을 적용한다. 종전 BODY 자체 padding과 상단16 등 외곽 예외는 이 규칙으로 대체하며, 피드백/상단 아이콘40은 첫 Container에 적용한다.
- **선택 UI와 본문**: Tab의 후속 콘텐츠 그룹핑 의무는 삭제했다. Segment·Chip은 후속 콘텐츠와 실제 복합 Auto Layout으로 묶는다. 전폭 외부0px·본문 래퍼 좌우20px 등 기존 여백은 유지한다.
- **`## BODY` 내부 컴포넌트/Container 간 간격**: Auto Layout **`gap: 32px` (`5xl`)** 기본 적용 (단, 링크 리스트 전용 화면은 **`gap: 0px`** 적용)
  - **24px 우선 적용 구간**: `StepIndicator`(또는 이를 감싼 Container) 직후 및 `Infobox / Solid` 다음 `InputField`(또는 이를 감싼 Container) 사이에는 **`gap: 24px` (`3xl`)**을 적용합니다. 해당 구간을 구분해 기본 32px 간격과 혼용합니다. (상세 규칙: 섹션 3 및 7-C)

---

### C. 컴포넌트 배치 간격 및 옵션 규칙
- **`Infobox / Solid` 다음 `InputField` 사이 간격**: Auto Layout **`gap: 24px` (`3xl`)** 적용. `InputField`를 감싼 `Container` / `Container [순번]`이 이어지는 경우와 각 컴포넌트를 감싼 Container 사이에도 동일하게 적용하며, 해당 구간은 `## BODY` 기본 32px 간격보다 우선합니다.
- **`StepIndicator`와 바로 다음 UI 사이 간격**: Auto Layout **`gap: 24px` (`3xl`)** 적용. `StepIndicator` 또는 다음 UI를 감싼 `Container` / `Container [순번]` 사이에도 동일하게 적용하며, 해당 구간은 `## BODY` 기본 32px 간격보다 우선합니다.
- **단일 인풋 간 간격 (`InputField Group` 등)**: 내부 Auto Layout **`gap: 24px` (`3xl`)** 적용
- **`Title / Section`과 `Input Group` 사이 간격**: 내부 Auto Layout **`gap: 16px` (`xl`)** 적용
- **`Title / Section` 우측 버튼 조합 (`Container Title`)**: Flow `horizontal`, Auto Layout **`gap: 8px` (`md`)**, Alignment `align left`
- **`Title / Section` 또는 `Title / Element` + 일반 텍스트 결합**: 일반 텍스트는 **`Text (gap: 0px)`** 오토레이아웃으로 감싸서 결합
- **`Title / Element`와 `Radio Group`·`Checkbox Group` 사이 간격**: **8px (`spacing/md`)**
- **`Radio Group` 내부 간격**: 세로8px·가로16px, Grid 행8px·열16px. 개별 Radio는 추가 오토레이아웃 없이 원형 그대로 배치
- **`Checkbox Group` (`CheckBox Group`) 내부 간격**: 세로8px·가로16px, Grid 행8px·열16px. 원형 내부 간격은 보존
- **`Title / Section`과 `SelectButton` (Description 노출 시) 사이 간격**: 내부 Auto Layout **`gap: 24px` (`3xl`)** 적용
- **`Title / Section`과 `Infobox / Card` 사이 간격**: 내부 Auto Layout **`gap: 16px` (`xl`)** 적용
- **`Infobox / Card` 다음 콘텐츠와의 외부 간격**: `TextList`를 포함해 **`gap: 24px` (`3xl`)** 적용. 카드 내부 Slot/TextList 간격과 구분
- **`InputField Group`과 일반 `TextList` 사이 간격**: 내부 Auto Layout **`gap: 24px` (`3xl`)** 적용
- **`InputField`와 부가설명 `TextList` 사이 간격**: 내부 Auto Layout **`gap: 12px` (`lg`)** 적용
- **`InputField`, `SelectButton` 등과 하단 `Infobox / Card` 사이 간격**: Auto Layout **`gap: 20px` (`2xl`)** 적용
- **동일명 버튼 래퍼 속성**: Auto Layout **`gap: 0px`**, 필요에 따라 **`align center`**, **`align right`** 적용
- **입력 폼 하단 항목추가 버튼 (`BoxButton` 래퍼)과 상단 항목 간격**: Auto Layout **`gap: 24px` (`3xl`)** 적용
- **조회 컨트롤 그룹 (`SegmentedControl / Contents`) 내부 간격**: Auto Layout **`gap: 12px` (`lg`)** 적용
- **`TextList (size: 14, depth: 1)` + `TextList` 결합 간격**: 내부 Auto Layout **`gap: 8px` (`md`)** 적용
- **`Table Group` 내부 간격**: Auto Layout **`gap: 1px` (`3xs` 토큰)** 적용
- **`TextList Group` 내부 간격 (복수 TextList 결합 시)**: 내부 Auto Layout **`gap: 8px` (`md` 토큰)** 적용
- **정보성 카드 `Data Block` (액션 미포함) 내부 간격**: 프레임 Auto Layout **`gap: 16px` (`xl` 토큰)**, 내부 `DataList`를 묶는 `DataList Group` 간격은 Auto Layout **`gap: 12px` (`lg` 토큰)** 적용
- **`Card Group` 또는 `Data Block Group`과 하단 더보기(`Pagination / Basic`) 사이 간격**: 더보기 컴포넌트를 동일명 Auto Layout으로 감싸고 둘 사이 간격은 Auto Layout **`gap: 20px` (`2xl` 토큰)** 적용
- **`Title / Element` + CheckBox 그리드 간격**:
  - Grid 적용 시: **`gap between columns: 20px` (`2xl`)**, **`gap between rows: 20px` (`2xl`)** 적용
  - 긴 텍스트 (Vertical) 적용 시: Auto Layout **`gap: 20px` (`2xl`)** 적용
- **체크박스 아이템 간격 및 패딩**:
  - `CheckBox`: Auto Layout **`gap: 0px`**
  - `CheckSub` (종속 항목): Auto Layout **`gap: 20px` (`2xl`)**, **`padding: 16px 0 12px`** (마지막 아이템은 `padding: 16px 0 0`)
- **`Title / Page`와 `Infobox / Solid` 사이 간격**: 내부 Auto Layout **`gap: 16px` (`xl`)** 적용 (Infobox / Solid Property: **`size: medium`**)
- **`Title / Page`와 `Infobox / Card` 사이 간격**: 배치 위치와 무관하게 내부 Auto Layout **`gap: 16px` (`spacing/xl` 변수)** 적용
- **`Title / Page`와 `InputField + Card / Surface` 그룹 내부 간격**: 내부 Auto Layout **`gap: 24px` (`3xl`)** 적용
- **`Title / Page` -> `Tab` -> `Container` (은행 선택 항목) 사이 간격**: Auto Layout **`gap: 24px` (`3xl`)** 적용
- **계좌 선택 리스트 그룹 내부 간격 (일반 및 바텀시트)**: Auto Layout **`gap: 4px` (`xs`)** 적용
- **Image Area 흐름 간격**:
  - `Title / Page` → `Image Area`: 같은 Container 안에서 **gap 0px**
  - `Image Area` 내부 패딩: **40px 0 (`spacing/6xl`)**, Vertical / Fill·Hug / gap 0. 내부 `ImageContainer`는 **ratio 2:1 / Fill·Fixed**로 콘텐츠 폭 350px 기준 350×175px, 전체 영역 350×255px. **원본 더미 그래픽과 편집 가능한 Pretendard SemiBold TEXT 라벨을 함께 보존**
  - `Image Area` 또는 단독 `ImageContainer` → 후속 콘텐츠(`ProgressStep`, `Infobox / Card` 등): **기본 외부 gap 24px (`spacing/3xl`)**. 래퍼가 있으면 Image Area 바깥 경계부터 측정하며 내부와 외부에 중복 적용하지 않음
  - `ProgressStep`과 `Infobox / Card` 간격: Auto Layout **`gap: 24px` (`3xl`)** 적용
- **Infobox / FullWidth 최상단 배치 시 하단 간격**: Auto Layout **`gap: 24px` (`3xl`)** 적용
- **약관 UI 간격 (v0.95 우선)**: BODY gap 24px, 반복 ConsentGroup 사이 12px, ConsentGroup 내부 Container·Slot gap 0px 및 Slot padding-bottom 8px를 유지합니다. Item / Consent의 1d/2d/3d/4d·group variant별 원형 padding과 Slot 구조는 §4를 따릅니다. 종전 Depth 프레임·수동 Outline Container 간격 규칙은 새 약관 구조에 적용하지 않습니다.
- **데이터 없음(Empty State) 피드백 화면 흐름 패딩 및 간격** (일반 안내·발급불가·오류·완료 화면에는 아래 추가 래퍼 패딩을 일괄 적용하지 않음):
  - 단독 피드백 화면: `Container [순번]`에 **`padding: 24px 0` (`3xl`)** 적용
  - Tab 직후 피드백 화면: `Container [순번]`에 **`padding-top: 40px` (`6xl`)** 적용, 내부 `Feedback` 프레임에 **`padding: 24px 0` (`3xl`)** 적용
  - `Tab - Infobox FullWidth` Container와 `InputField` 간격: Auto Layout **`gap: 24px` (`3xl`)**
  - `InputField`와 `Feedback (padding: 24px 0)` 간격: Auto Layout **`gap: 32px` (`5xl`)**
  - `Group` Container와 `Feedback (padding: 24px 0)` 간격: Auto Layout **`gap: 32px` (`5xl`)**
  - `Filter Group`과 `Feedback` 간격: Auto Layout **`gap: 16px` (`xl`)**
- **서브 메인 링크 리스트 간격**: 제6절 최종 기준을 적용합니다. 첫 Container 상단16px·BODY/Container gap0·내부 콘텐츠 좌우20, 제목↔목록16px, 모든 목록의1px Divider 전후8px, 구획10px Divider 전24px·후32px입니다. 마지막 내부 하단0·Container 하단32를 구분하며 과거 목록 gap4/0·후속 상단24는 폐기합니다.
- **반복 Card / Surface 및 Data Block 간 간격**: 내부 Auto Layout **`gap: 12px` (`lg`)** 적용
- **선택형 바텀시트 List 간 간격**: `Container 1` 내부 Auto Layout **`gap: 8px` (`md`)** 적용 (List 자체 좌우 패딩: 0px)
- **셀렉트 바텀시트 List 높이·체크**: **세로Hug**, `hasSuffix: false`·checkMark 비노출입니다. 두 번째 항목 기본 선택 규칙은 삭제했습니다(2026-11-18).
- **알려드립니다 Container**: 외부 Divider 없이 Accordion 직접 배치, 내부 gap0px. 상단 콘텐츠와24px.

#### TextList 사이즈 및 그룹 간격 규칙
- **컴포넌트 내부 삽입 시 (`size: 14`)**:
  - `Infobox / Card`, `Card`, 알려드립니다 내에 들어가는 `TextList`는 Property **`size: 14`**를 적용합니다.
- **일반 본문 사용 시 (`size: 16`)**:
  - 위 컴포넌트 내부를 제외한 일반 본문에 위치하는 `TextList`는 Property **`size: 16`**을 적용합니다.
  - 연속 열거 시 오토레이아웃 그룹핑 후 **`gap: 12px` (`lg` 토큰)**을 적용합니다.

### 암호화 증명서 완료 화면의 열람비밀번호 안내 (2026-10-28 사용자 확정)

- 승인 참조: [3105:17567](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3105-17567), 적용 화면 [3176:21254](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3176-21254).
- 암호화된 증명서 발급 완료에서 열람비밀번호 안내가 있으면 **Large Feedback의 안내문과 비밀번호 데이터를 분리**한다. `Title+error_text > Text`에는 “발급받은 증명서를 확인할 수 있어요. / 확인 시 아래 열람비밀번호를 확인해주세요.” 안내만 둔다. 개인·사업자의 비밀번호 규칙을 이 Text에 이어 붙이지 않는다.
- Feedback 내부의 원형 `Card / Surface(type: lightGray, variant: basic)`를 노출하고 `Slot > Body > Groups > Group` 아래 행별 `Card / Body / Group-C(variant: dataList) > Slot > DataList` 두 줄로 `개인 / 생년월일 6자리`, `사업자 / 사업자번호 10자리`를 표시한다. 실제 항목·값은 기획을 우선한다. 원형 카드 padding20px·radius16px·회색 무테를 유지한다. 이 지정 Feedback 내부 Card는 일반 Data Block의 아웃라인 규칙으로 임의 변환하지 않는다.
- DataList는 `layout: split, size: 14, hasDivider: false`, 목록 gap12px(`spacing/lg`), Label Hug·Data Fill/우측 정렬이다. 불필요한 suffix·tooltip은 숨기고 원형 KBFG Text 스타일·변수를 보존한다. “생년월일 6자리”처럼 문자와 숫자가 하나의 Text에 섞이면 전체 KBFG Text를 쓴다.
- `증명서 보기`는 **Card Slot 안에 넣지 않고**, Feedback의 형제 `Slot-buttonGroup`에 `BoxButton(variant: secondary, size: medium)`으로 둔다. Label/버튼명은 원형 Hug를 유지한다. 순서는 **아이콘 → 제목·안내문 → 비밀번호 카드 → 증명서 보기**이며 Feedback Large의 원형 간격을 따른다.
- 실제 공개 속성 `hasErrorCode`가 이 Card의 가시성을 제어하므로 이 패턴에서는 `true`로 설정한다. 속성 이름만 보고 오류 코드 문자열을 넣거나 카드를 숨기지 않는다. `hasSubText`, `hasButton`도 true다. 후속 증명서 데이터는 기존 D19의 상단 primary Divider·16px/12px 간격을 유지한다.
- **실패 조건**: 비밀번호 규칙을 안내 Text에 합침, 카드 누락, 버튼을 Card Slot 안으로 이동, 임의 Infobox로 대체, 기본 오류 코드·더미 문구 노출, 후속 데이터 Divider 누락. 실제 구조와 최종 화면에서 검수한다.

### 공유 방법 선택 바텀시트 공통 패턴 (2026-10-28 사용자 확정)

- 모든 공유 방법 선택 바텀시트는 [승인 화면 3138:31620](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3138-31620)을 따른다. 적용 화면은 [3176:20994](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3176-20994)다. 승인 예시는 구조·배치 기준이며 컴포넌트와 아이콘은 현재 MO 라이브러리에서 직접 확인해 새 인스턴스로 가져온다.
- `BottomSheet(hasStickyButton: false, hasScrollDim: false) > Slot > GridButton(variant: secondary, type: grid) > Slot > Grid > Item / Vertical` 구조를 사용한다. primary의 테두리형 GridButton이나 기본 ICON 더미로 대체하지 않는다. 시트 제목 “공유 방법 선택”·닫기 버튼은 노출하고 Handle·하단 StickyButton은 숨긴다.
- Grid는 **1행 × 3열**, 열 균등 Fill, 행·열 gap8px(`spacing/md`), 콘텐츠 폭350px다. 항목은 **카카오톡 → 문자메시지 → 더보기** 순서이며 승인 예시처럼 높이121px를 적용한다. 각 `Item / Vertical`은 `variant: secondary, hasIcon: true, hasSubLabel: false, selected: false, disabled: false`이며 원형 서체·토큰·연결을 보존한다.
- 각 항목의 `IconContainer(size: 36)` 공개 instance-swap에 최신 원본 **solid-kakaotalk / solid-message / line-ellipsis-horizontal**을 각각 연결한다. 임의 그림·기본 ICON·잘못된 기관 심볼을 사용하지 않는다. 아이콘 안의 제작 주석·더미 텍스트는 화면 콘텐츠로 노출하지 않는다.
- 승인 규격390×844에서 BottomSheet 높이211px, Slot 높이 Fill, 내부 좌우·하단 padding20px를 유지한다. BottomSheet와 HomeIndicator는 Auto Layout의 AUTO 흐름으로 하단 연속 배치(gap0)하고, HomeIndicator elevated 배경 Fill은 노출한다. Absolute는 화면 레벨 Dimmed·StatusBar에만 적용한다. Dimmed 밑에 이전 화면·Popup을 깔지 않는다.
- **필수 검수**: secondary 원형, 3개 문구·순서, 실제 공유 아이콘과36px 크기, 단일 행·균등 열·gap8px·높이121px, subLabel/StickyButton 비노출, Slot Fill, AUTO·HomeIndicator Fill 및 기본 ICON·주석 노출0개를 최종 화면과 대조한다. 공유 주의 다이얼로그는 공유 방법 시트와 별도 화면으로 분리한다.

#### 완료 화면(Completion Screen) 전용 레이아웃 규칙
- **Feedback 크기 필수 규칙 (2026-10-19 사용자 교정)**: **완료 화면에서 Feedback은 항상 Large**를 사용합니다. 디자인 시스템의 실제 공개 속성명은 `varient`, 값은 `large`이므로 API에서는 `varient: large`로 설정합니다. 완료 화면에는 Medium·Small을 적용하지 않으며, 일반 피드백·Empty State의 크기 규칙보다 이 완료 화면 규칙을 우선합니다. [외국인 이용불가 안내](https://www.figma.com/design/0P0j17OPstNhC3LWjBdBGy/?node-id=47-972)도 사용자가 지정한 이 규칙의 적용 화면입니다. 상태 아이콘·문구·버튼은 해당 기획을 유지하고, 내부 아이콘 크기·서체·간격은 Large 원형을 따릅니다. 완료 화면이 아닌 Empty State에는 기존 상황별 크기 규칙을 유지합니다.
- **승인 기준**: [업데이트된 완료 화면](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=2668-26353) (`2668:26353`, 2026-10-15 확인). 아래 규칙은 상단 Feedback + 후속 데이터 그룹을 가진 완료 화면에 적용하며, 일반 화면이나 Empty State의 간격을 일괄 변경하지 않습니다.
- **`## BODY` 구조 및 패딩**:
  - Flow **`vertical`**, **`padding: 40px 20px 32px`** (상단 `spacing/6xl`, 좌우 `spacing/2xl`, 하단 `spacing/5xl`).
  - `Container 1` (Feedback)과 `Container 2` (데이터 영역) 사이의 Auto Layout **`gap: 40px` (`spacing/6xl`)**. 일반 BODY 기본 gap 32px보다 우선합니다.
  - 좌우 정렬은 승인 예시처럼 **center**를 유지하며, 데이터 영역 `Container 2`는 가로 **Fill**로 콘텐츠 폭 350px를 채웁니다. 내용이 기본 화면 높이에 들어가면 기존 일반 규격대로 BODY 높이는 Fill입니다.
- **상단 Feedback 영역**:
  - `## BODY` 최상단에 `Feedback` 컴포넌트를 위치시키고 `Container 1` 오토레이아웃으로 감쌉니다.
  - 하위 계층: `Item / Feedback`에서 status 아이콘을 **`status-circleCheck`**로 지정합니다.
  - `Container 1` 및 후속 데이터용 Container의 패딩은 **0px**로 유지합니다. 상단 40px를 Container의 `padding-top`에 다시 더하지 않습니다. Feedback 내부 원형 속성·서체는 유지합니다.
- **`Container 2` — 복수 데이터 그룹 간격**:
  - Flow **`vertical`**, padding **0px**, 가로 **Fill**, 세로 **Hug**.
  - 하나 이상의 **`Title / DataList Group`**을 순서대로 배치합니다. 복수일 때 그룹 사이의 Auto Layout **`gap: 32px` (`spacing/5xl`)**을 적용합니다. 후속 그룹의 `padding-top: 24px`로 대체하거나 추가하지 않습니다.
- **각 `Title / DataList Group` 내부 구조**:
  - Flow **`vertical`**, padding **0px**, 가로 **Fill**, 세로 **Hug**.
  - 자식은 **`Title` → `DataList Group`** 순서이며, 둘 사이 Auto Layout **`gap: 16px` (`spacing/xl`)**을 적용합니다.
  - **`Title`**: 별도의 **Vertical Auto Layout** 프레임, padding **0px**, 가로 **Fill**, 세로 **Hug**. 내부에 **`Title / Element` → `Divider / Horizontal`**을 순서대로 배치하고 **`gap: 12px` (`spacing/lg`)**를 적용합니다. Title / Element의 원형 서체(승인 예시 `KBFG Text Medium`)를 유지합니다. 기획상 타이틀이 없으면 **`Title / Element`만 숨깁니다. `Title` 래퍼와 내부 Divider는 반드시 노출 상태로 유지하며, Title 전체를 숨기거나 생략하지 않습니다.** Title은 Divider 높이만 Hug하고 빈 제목 공간이나 잔여 12px 간격을 남기지 않습니다. Divider 아래 `DataList Group`과의 **16px** 및 목록 내부 **12px** 간격은 유지합니다.
  - **Title 내부 Divider의 실제 Component Properties**: **`thickness: 1px`, `variant: primary`, `length: full`**. 이전 완료 화면의 `tone: quaternary` 규칙을 이 패턴에 적용하지 않습니다. 여기서 full은 콘텐츠 폭 350px이며 BODY 좌우 20px 패딩을 유지합니다.
  - **`DataList Group`**: Vertical Auto Layout, padding **0px**, 가로 **Fill**, 세로 **Hug**. **`DataList (layout: split, size: 14, hasDivider: false)`**를 열거하고 내부 **`gap: 12px` (`spacing/lg`)**를 적용합니다. 단일 항목도 같은 그룹 구조를 유지합니다.
- **제목 없는 완료 데이터 필수 검수 (2026-10-28 사용자 교정)**: [승인 화면 `3138:30128`](https://www.figma.com/design/bDKgQrkt0oHMJ1EbPUQTp8/?node-id=3138-30128)처럼 `Title / DataList Group > Title > Divider / Horizontal`과 형제 `DataList Group`이 실제 노출되어야 합니다. 상단 Divider 누락, Title 전체 숨김·생략, Divider↔첫 데이터 16px 누락은 실패입니다. 완료 화면 D19의 규칙이며 일반 Data Block의 제목 숨김 규칙과 혼동하지 않습니다.
- **간격 계층 검수**: BODY **40px** → 복수 `Title / DataList Group` 사이 **32px** → `Title`과 `DataList Group` 사이 **16px** → Title 내부 및 DataList 목록 내부 각각 **12px**를 서로 구분합니다. 데이터 영역 전체를 하나의 12px gap으로 평탄화하지 않습니다.

#### 특수 공지 및 상태별 컴포넌트 규칙
- **하단 화면 전체 안내 (2026-12-09 사용자 교정)**:
  - 화면 하단에서 모든 입력·내용을 포괄하는 안내 문구는 **`Infobox / Basic`**, **`size: medium`, `status: info`, `hasPrefix: true`**로 배치합니다. 정보 아이콘과 라이브러리 원형의 서체·색상·내부 구조를 유지하며 가로 Fill / 세로 Hug로 사용합니다.
  - 승인 예시: [2116:20927](https://www.figma.com/design/Ef9xyFrjZuUdaypAmgRS00/?node-id=2116-20927). PIN 변경 화면의 유출 주의 문구가 해당합니다. 기획 문구는 유지하고 줄바꿈만 가독성에 맞게 조정합니다.
  - 기존 하단 Container의 좌우20px·마지막 하단32px 및 앞 콘텐츠와24px를 유지합니다. 별도의 TextList 불릿으로 재현하지 않습니다.
  - 안내의 적용 범위가 화면 전체인 경우 이 규칙을 아래의 일반 위치별 안내·공지 카드 규칙보다 우선합니다. 특정 필드에만 속한 설명, 별도 공지 카드, 제목 있는 알려드립니다는 각 전용 규칙을 유지합니다.
  - 의미 범위는 기획 대조로 직접 판정하고, 해당 노드의 실제 경로를 `contract.screenWideNoticePaths`에 지정하여 컴포넌트 연결·옵션·아이콘·Fill/Hug를 자동 검사합니다. 문구나 하단 위치만으로 자동 분류하지 않습니다.
- **Title / Page 직후 단일 공지 문구**:
  - `Title / Page` 다음에 공지 성격의 단일 문구가 나오는 경우 `Infobox / Solid` 컴포넌트 사용
  - Property: **`size: medium`**, `status: warning`, `hasSuffix: false`
  - 두 요소 간 오토레이아웃 그룹핑 후 **`gap: 16px` (`xl` 토큰)** 적용
- **화면 하단 공지형 카드 (Infobox / Card)**:
  - 화면 하단에 '알려드립니다' 대신 공지 성격의 내용을 넣을 때 `Infobox / Card` 컴포넌트 사용
  - 영역 제어: `Title Area`, `Slot-Contents`, `Button Area` 요소를 기획에 따라 선택적으로 노출/숨김 처리하고 `Slot-Contents` 내에 콘텐츠 배치
- **하단 "알려드립니다" 패턴 컴포넌트 상세 Spec**:
  - 구성: 외부 Divider 없이 `Accordion` 직접 배치, 상단 콘텐츠와24px
  - 알려드립니다 상단의 외부 Divider는 배치하지 않습니다.
  - Accordion Property: `type: basic`, `variant: standard`, `size: medium`, **`width: fill`**, **`hasDivider: false`** (오토레이아웃 감싸기 해제)
  - **Divider 숨김**: Accordion 내부의 divider는 항상 숨김 처리
  - **최종 승인 기준 (2026-10-20)**: `2075:2064` 하단처럼 `hasPrefix: true` + `solid-info-circle`, `expanded: true`, 본문 TextList size14 / 목록 항목 gap8px를 적용합니다. 제목별 구획 사이20px·Element→본문8px는 최신 명세를 따릅니다. 외부 Divider는 제거하고 내부 Divider도 숨깁니다.
  - **아이콘·본문·버튼 최종 기준 (2026-11-11)**: `solid-info-circle`의 Vector Fill은 `icon/neutral/secondary`(key `a4f21a3df17c7c591e78cfe160ccb895c3644489`)를 연결하고 노출합니다. primary 컬러로 덮어쓰지 않습니다. 참조5224:7783 삭제 후에도 이 토큰을 사용합니다.
  - 본문 TextList가 복수면 `TextList Group`(Vertical / Fill·Hug / AUTO / gap **8px**, `spacing/md`)으로 묶습니다. 그 아래 `TextButton`가 있으면 두 형제 사이 **12px**(`spacing/lg`)을 적용합니다. Slot 전체 gap8로 버튼 경계를 처리하지 않습니다. `TextButton` 내 TextButton은 **variant secondary / size xsmall**, 우측 정렬이며 문구·아이콘·밑줄은 해당 기획을 따릅니다.
  - 그룹핑 간격: Auto Layout **`gap: 0px`**

---

## 8. Workflow & Processing Order (작업 지침)
1. **Figma 링크 분석 및 화면 식별/네이밍**:
   - 사용자가 전달한 Figma 와이어프레임 링크(또는 JSON/구조)에서 화면 흐름을 파악하고 일반/완료/바텀시트/Dialog/풀팝업/약관상세(PDF)/피드백/링크 리스트 화면 여부를 판별합니다.
   - 템플릿 선택 전에 페이지 형태와 사용자 지시로 화면 유형을 확인합니다. 일반 화면은 아트보드 직계 `## HEADER` / `## BODY` / `## FOOTER`가 기본이며, 풀팝업 명시 근거가 있을 때만 Popup을 사용합니다. iOS·인증·X 버튼·기존 Popup 템플릿만으로 분류하지 않고, 제작 후에도 실제 루트 계층을 대조합니다.
   - 링크된 화면과 주변 기획 영역의 페이지 ID를 함께 읽고 해당 화면과 연결합니다. 기획서 내 중괄호(`{ ... }`) 표기 명칭을 기반으로, ID가 있으면 **`실제페이지ID_화면명`**(예: `F730_화면명`), ID가 공란이면 **`화면ID_화면명`**으로 아트보드 레이어명을 확정합니다. 미확인 ID는 공란으로 처리하거나 추정하지 않습니다.
2. **아트보드 및 루트 프레임 세팅**:
   - **일반 및 완료 화면**: 가로 `390px` 기준 프레임 생성 후 `## HEADER`, `## BODY`, `## FOOTER` 3단 구조 세팅 (콘텐츠 양에 따라 Fill / Hug 적용). `## FOOTER` 내 `HomeIndicator`는 **`os: iOS`** Property를 적용합니다.
   - **바텀시트 화면**: 가로 `390px * 844px` 프레임에 배경 **`background/neutral/white`** 지정 후 `Dimmed` 배경(Absolute) -> `BottomSheet`(Auto) -> `StatusBar`(Absolute, iOS/light) -> `HomeIndicator`(Auto, Property: **`os: iOS`**) 구조로 세팅. 루트 Vertical Auto Layout 하단 정렬·gap 0을 적용하고 화면 레벨 Absolute는 Dimmed·StatusBar에만 허용합니다.
   - **Dialog 화면**: 가로 `390px * 844px` 프레임에 배경 **`background/neutral/white`** 지정 후 `Dimmed` 배경(Absolute) -> `Dialog`(화면 정중앙 배치) -> `StatusBar`(Absolute, iOS/light) -> `HomeIndicator` (Property: **`os: iOS`**) 구조로 세팅.
   - **풀팝업 화면**: 배경 **`background/neutral/white`**, `StatusBar` (Absolute) -> `Popup` > `Slot` > `Header` (`AppBar`) + `Body` (`Container [순번]`) + `Footer` (`HomeIndicator: os iOS`) 구조로 세팅.
   - **약관 상세 화면 (PDF, v0.95)**: 아트보드 직계 StatusBar(Auto) + `Popup > Slot > Header / Body / Footer`와 직계 Pagination / Carousel(Absolute) 구조를 사용합니다. §2.G 및 승인 참조31888:30615를 따릅니다.
   - **공통 Body Auto Layout 세팅**:
     - 상하 패딩: 기본 **`padding-top: 24px` (`3xl`)**, **`padding-bottom: 32px` (`5xl`)**
     - 상단 Feedback + 후속 데이터 그룹이 있는 완료 화면은 **`padding: 40px 20px 32px`**, Container 간 **`gap: 40px` (`spacing/6xl`)**을 우선 적용합니다. 내부 Title의 full-width Divider 때문에 BODY 좌우 패딩을 제거하지 않습니다.
     - 최상단이 `StepIndicator`, `Tab(1depth)`, `InputField(searchIcon)` 또는 헤더 직후 `Tab` 배치 시: **`padding-top: 0px`** 적용
     - 단독 피드백 화면(헤더 바로 다음 피드백만 위치): **`padding-top: 40px` (`6xl`)** 적용
     - `Infobox / FullWidth` 최상단 배치 시: **`padding: 0 0 32px`**
     - 링크 리스트 화면의 경우 **`padding-top: 16px` (`xl`)** 적용
     - 수직 간격: 기본 **`gap: 32px` (`5xl`)** (링크 리스트만 열거 시 **`gap: 0px`** 적용). 단, `StepIndicator` 직후 및 `Infobox / Solid` 다음 `InputField` 사이에는 **`gap: 24px` (`3xl`)**을 우선 적용하며, 해당 컴포넌트를 감싼 `Container` / `Container [순번]` 사이에도 동일하게 적용합니다.
     - **좌우 패딩 제어**: 화면 내에 `StepIndicator`, `Tab`, `Accordion`, `알려드립니다`, Full-Width `Divider / Horizontal`, `Tab` 직후 피드백, `Infobox / FullWidth`, 링크 리스트 등 가로를 꽉 채워야 하는 요소가 포함되는 경우 `## BODY`의 좌우 패딩을 **`0px`**로 설정하고, 그 외의 일반 콘텐츠 `Container [순번]`들에 **`padding-left: 20px`, `padding-right: 20px`**을 부여합니다. Full-Width 요소가 전혀 없는 화면은 `## BODY`의 좌우 패딩을 **`20px`**로 설정합니다.
     - **'알려드립니다' 분할**: '알려드립니다'는 항상 독립된 `Container [순번]`으로 분할하여 배치합니다.
3. **컴포넌트 매핑 및 Property 적용**:
   - 와이어프레임의 요소를 디자인 시스템 컴포넌트로 치환하고, 문서에 정의된 Property(`size`, `variant`, `layout`, `hasDivider`, `os` 등)를 Figma 우측 속성 패널 기준으로 일치시킵니다.
   - **컴포넌트 원형 명칭은 절대로 변경하지 않으며, 와이어프레임 상 볼드 여부와 무관하게 디자인 시스템의 Title 컴포넌트(`Title / Page`, `Title / Section`, `Title / Element`) 원형 스타일을 우선시하여 적용합니다.**
   - `Title / Page` 다음에 디스크립션이 오는 경우 하위 `Description` 레이어의 가시성을 활성화합니다.
   - `Title / Section` 또는 `Title / Element`에 일반 텍스트가 결합될 시 일반 텍스트를 **`Text (gap: 0px)`** 오토레이아웃으로 감싸서 계층을 구성합니다. 단, **일반 본문에서 `Title / Section` 다음에 단일 항목의 `TextList / Unordered`가 올 경우 불릿이 유지된 컴포넌트 그대로 정의**합니다.
   - `Title / Element`→Radio/Checkbox Group8px, 그룹 내부 세로8px·가로16px와 각각의 토큰을 검사합니다. Radio는 원형 그대로 열거합니다.
   - Grid 행8px·열16px를 실제 Grid 필드로 검사합니다. 개별 Radio·CheckBox 내부 간격과 단일 CheckBox 래퍼 gap0은 변경하지 않습니다.
   - `Title / Section` 우측 버튼 조합은 `Container Title (horizontal, gap: 8px, align left)`로 오토레이아웃 그룹핑합니다.
   - 텍스트 강조 시 같은 폰트 크기 내 `medium` 변수를 쓰고 `positive`, `negative`, `blue`, `red`, `primary` 토큰 규칙을 준수합니다. (단, `Table / Cell` 내 텍스트 컬러 지정 시에는 Weight를 `medium`으로 올리지 않고 `light`를 유지)
   - 바로가기 버튼 외 아이콘 결합 버튼은 `TextButton`의 `hasPrefix: True` 설정, 아이콘 없는 버튼형 텍스트는 `hasPrefix/hasSuffix: False`, `underline: True`로 적용합니다.
   - `SelectButton`은 간결한 항목일 경우 `word`, 그렇지 않을 경우 `sentence` 타입을 적용합니다.
   - 안내 문구는 위치에 따라 `Card / Surface` 다음은 `Infobox / Basic`, 입력 폼 내는 `Infobox / Solid (size: medium)`, 인풋 하단 배치는 `gap: 20px`의 `Infobox / Card`로 매핑합니다.
   - `Infobox / Card`의 단일 항목은 불릿을 생략하고 `Dynamic/Body/xs∙14∙Light`, `text/neutral/tertiary`로 적용합니다.
   - 본문 버튼과 더보기(`Pagination / Basic`)는 실제 컴포넌트와 동일명의 Auto Layout 래퍼로 배치합니다. 예: `BoxButton > BoxButton`, `Pagination / Basic > Pagination / Basic`. gap0과 기존 center/right 정렬을 유지합니다.
   - 조회 컨트롤 그룹은 `SegmentedControl / Contents (gap: 12px)`으로 묶습니다.
   - `CheckBox`는 `CheckBox (gap: 0)` 및 하위 `CheckSub (gap: 20px, padding: 16px 0 12px / 마지막 16px 0 0)`으로 감쌉니다.
   - 단독 컴포넌트(`StepIndicator`, `Tab` 등)라도 반드시 `Container [순번]`으로 감싸며, Figma 기본 10px gap은 0으로 제거합니다.
   - `InputField` 필수/안내 설정:
     - `Title / Element` 필수 항목은 **`optional: false` 및 optional 래퍼 비노출**. 필수가 아닌 항목은 **`optional: true` 및 원형 `(선택)` 문구·색상·서체·스타일·변수 그대로** 노출. `(필수)` 표기나 색상 재정의를 추가하지 않습니다.
     - 단순 문장형 부연 설명/안내 문구는 `InputField`의 **`hasFooter: True`** 및 **`Item / Footer / hint`**에 적용
   - `SelectButton`과 `Title / Section (Description 노출)` 조합 시 `gap: 24px`를 적용합니다.
   - `Title / Section` 다음 `Infobox / Card` 조합 시 gap 16px를 유지하고, `Infobox / Card` 다음 콘텐츠와의 외부 gap은 TextList를 포함해 24px를 적용합니다. 카드 내부 간격과 혼동하지 않습니다.
   - 문장 내 강조·링크는 기획 또는 사용자 지시에서 명시된 구간을 빠짐없이 반영합니다. 강조 굵기는 동일 텍스트 크기·계열의 Medium 스타일/medium 변수로만 매핑하고 Bold·Semibold·크기 확대로 대신하지 않습니다. 단순 메뉴명·대괄호는 주변 본문 스타일을 유지하며, 기획에 없는 강조 굵기·강조색·밑줄·링크 동작을 추가하지 않습니다. 굵기·색상·밑줄·링크 유무를 각각 독립적으로 대조합니다.
   - `InputField Group`과 일반 `TextList`는 `gap: 24px`, 부가설명 성격의 불릿 `TextList`는 해당 `InputField`와 묶어 `gap: 12px`로 매핑합니다.
   - `TextList (size: 14, depth: 1)`과 `TextList` 결합 시 오토레이아웃 `gap: 8px` (`md`)을 적용합니다.
   - `HomeIndicator` 컴포넌트는 항상 우측 속성 패널에서 **`os: iOS`** 속성을 지정합니다.
   - **Table 매핑**:
     - `Table Group` (오토레이아웃, Auto Layout `gap: 1px`) > `Slot-Body` (오토레이아웃, `border-top: stroke/md`, `border-color: border/neutral/quaternary`) > `Grid` (오토레이아웃, Flow: `grid`, `2*auto` / `3*auto` / `4*auto`) 계층 구조를 설정합니다.
     - Thead 셀: `Table / Header (variant: default)`, 행 맨 우측은 `Table / Header (variant: last)`를 적용합니다.
     - Tbody 셀: 비타이틀 셀은 `Table / Cell (variant: default)`, 행 맨 우측은 `Table / Cell (variant: last)`를 적용하며, 셀 내부 텍스트 컬러 지정 시 폰트 Weight는 반드시 `light`를 유지합니다.
     - 하단 부속 텍스트: 단일 리스트는 `TextList / Unordered` 단독 배치, 복수인 경우 `TextList Group (gap: 8px)`으로 묶어 배치합니다.
   - **계좌 선택 화면**:
     - 바텀시트: `hasScrollDim: True`, Slot 내 `Container (gap: 4px)`, Prefix에 해당 은행 아이콘(`size: 32`), Middle에 통장명 및 `은행명 계좌번호`, Suffix에 `checkMark` 적용
     - 일반 화면: `Container [순번]` 내 `Account Group (gap: 4px)`, 바텀시트와 동일 구조(Prefix `size: 32`)에 Suffix만 `checkBox`로 적용 (`Title / Page` -> `Tab` -> Container 간격은 `gap: 24px`)
   - **박스 UI 매핑** (역할을 먼저 분류하고 아웃라인 / 회색 배경·무테 스타일을 선택; 상세 규칙과 승인 예시는 섹션 3의 Box UI Rules 참조):
     - **버튼형 선택지**: `GridButton` 실제 인스턴스를 우선 사용하고 Slot 내부 Grid의 행·열·아이템 수와 순서를 기획에 맞게 조정합니다. `2074:1554`의 1행 2열을 전역 고정하지 않습니다.
     - **액션 포함형**: `Card / Surface` 사용 (버튼/액션이 들어갈 때만 한정). 푸터 버튼형의 예시는 `Header (badge)` + `Body` 내 `Groups (gap: 16px)` > `Group (Card / Body / Group-A: titleMedium)` + `Group (vertical, gap: 12px, Card / Body / Group-C: textList)` + `Footer (Card / Footer / Button: buttonGroup)`. 상세 이동·선택형에 이 Footer 구조를 강제하지 않고 원본 variant/공개 속성·Slot을 따릅니다.
     - **액션 미포함형 (정보성 카드)**: **`Data Block`** 오토레이아웃 프레임(`border: stroke/md`, `border-color: border/neutral/secondary-muted`, `radius: 20px`, `padding: 20px`, `gap: 16px`) 구축. 상단에 `Title` 오토레이아웃 프레임 내 타이틀(`font-size/body/md`, `text/neutral/primary`) 배치 + 하단에 `DataList Group` 오토레이아웃 프레임(`gap: 12px`) 내 `DataList (layout: split, size: 14, hasDivider: false)` 배치
     - **동작 판정**: Footer 버튼 외에 상세 이동·이체·체크·라디오·박스 전체 선택도 Card에 해당합니다. 외부 형제 동일명 버튼 래퍼의 버튼만으로 Data Block을 Card로 바꾸지 않습니다. 상태 Label만 있는 경우도 자동으로 Card에 해당하지 않습니다.
     - **설명·안내형**: 기존 Infobox로 정의되지 않은 설명·주의·상태 메시지는 **`Text Box`**로 직접 구성합니다. 참조 패딩 20px, 내부 gap 16px, 라운드 14px를 각각 DS 토큰으로 연결합니다.
     - **스타일 선택**: 아웃라인 경계가 반복·중첩되면 `surface/neutral/tertiary-muted` + border 제거 형태를 우선 고려합니다. 역할과 스타일을 혼동하지 않고 주변 위계·밀도·가독성으로 선택합니다. Data Block의 승인된 부모님 기본정보 패턴은 내부 gap 20px를 적용합니다.
   - **링크 리스트 패턴**: 제6절의 서브 메인 최종 규칙을 따릅니다. 첫 Container 상16·외곽 좌우0, 내부 좌우20·제목↔목록16, 모든 구획의 List/1px Divider 전후8,10px 구획선 전24·후32, 마지막 Container 하32입니다. 종전 목록 gap4/0·구획 뒤 상24·중간 하16을 적용하지 않습니다.
   - `TextList` 적용 시 위치에 따라 Property `size: 14` 또는 `size: 16`을 분기 적용합니다.
   - `List` 컴포넌트가 `Container` 내부로 들어갈 때 자체 좌우 패딩을 `0px`로 조정합니다.
   - **약관 UI (v0.95)**: §4의 ConsentGroup과 Item / Consent(1d·2d·3d-group·3d·4d-group·4d·description·textList), 각 Slot·GridContainer 및 TextList 확인형의 ConsentFinal을 실제 원형으로 적용합니다. 구형 Consent/Depth 프레임·수동 Outline Container로 재구성하지 않습니다.
   - **피드백(Empty State) UI**:
     - 먼저 실제 데이터 없음 케이스인지 판별합니다. 데이터 없음이 아닌 일반 안내·발급불가·오류·완료 화면은 추가 Feedback 프레임과 상하 24px 패딩 없이 Container에 실제 Feedback 인스턴스를 직접 배치합니다. 원형 내부와 BODY의 해당 화면 패딩은 보존합니다.
     - 단독형: `## BODY`의 `padding-top: 40px`, `Container [순번]` 패딩 `padding: 24px 0` 매핑
     - Tab 직후형: `## BODY`의 `padding-top: 0px`, `Container [순번]`에 `padding-top: 40px` 부여 후 내부 `Feedback` 오토레이아웃 프레임에 `padding: 24px 0` 매핑
     - 인풋/그룹 직후형: `Feedback` 오토레이아웃 프레임으로 한 번 더 감싸고 `padding: 24px 0`, 상단과의 간격 `gap: 32px` 매핑
     - Filter 결합형: Filter Area `0 20px`, 간격 `gap: 16px` 매핑
     - Card 피드백형: Card `padding: 48px 0`, `radius: 16px`, 테두리/배경 매핑
   - **완료 화면**: `Container 1`의 `Feedback` 다음에 `Container 2`를 배치합니다. Container 2는 `Title / DataList Group`들을 **gap 32px**로 열거하며, 각 그룹은 `Title` + `DataList Group`의 **gap 16px** 구조입니다. Title은 Vertical Auto Layout으로 `Title / Element` + `Divider / Horizontal (thickness: 1px, variant: primary, length: full)`을 **gap 12px**로 묶고, DataList Group은 `DataList (layout: split, size: 14, hasDivider: false)`를 **gap 12px**로 묶습니다. Container와 하위 그룹의 패딩은 0이며, BODY 패딩과 40px 간격을 중복 적용하지 않습니다.
   - `Title / Page` → `Image Area` gap 0px, `Image Area` 또는 단독 `ImageContainer` → 후속 콘텐츠 기본 외부 gap 24px를 검수합니다. 래퍼가 있으면 Image Area 바깥 경계부터 측정하고 내부·외부 gap 중복이 없는지 확인합니다. 승인 참조 `10580:10543`처럼 Image Area padding 40px 0, 내부 이미지 ratio 2:1 / Fill·Fixed(폭 350px 기준 350×175px), 전체 영역 높이 255px와 **원본 더미 그래픽·“더미이미지” 라벨의 실제 포함 여부**를 확인합니다. 빈 이미지 영역만 배치하거나 라벨이 편집 가능한 Pretendard TEXT 대신 SVG·벡터·이미지인 경우 실패입니다.
   - 하단 알려드립니다는 외부 Divider 없이 Accordion(width: fill, hasDivider: false)을 독립 Container에 직접 배치하고 상단 콘텐츠와24px, expanded true를 적용합니다.
4. **오토레이아웃 및 네이밍 구조화**:
   - `## BODY` 내부 블록을 판별하여, 단일 블록인 경우 `Container`, 복수 블록인 경우 `Container 1`, `Container 2` 등으로 순차 명명합니다. 정보성 데이터 박스 자체는 단일·복수 모두 `Data Block`, 설명·안내 박스 자체는 단일·복수 모두 `Text Box`로 명명합니다. Group 내부 반복 자식에 순번을 붙이지 않으며 페이지 Container의 순번 규칙과 구분합니다.
   - **레이어 및 그룹 네이밍 (한글 사용 절대 금지)**:
     - 2개 요소 그룹핑: 슬래시 앞단 명칭을 결합하여 `[컴포넌트 1] / [컴포넌트 2]` (예: `Title / InputField`)
     - 3개 이상 요소 그룹핑: `[첫 번째 컴포넌트] / Contents` (예: `Title / Contents`)
     - 복수 열거 컴포넌트: `[컴포넌트명] Group` (예: `InputField Group`, `Accordion Group`, `Radio Group`, `TextList Group`, `Table Group`, `Account Group`, `Card Group`, `Data Block Group` 등)
     - 단수 컴포넌트 래핑(패딩 목적 등): `[컴포넌트명]` 단독 (예: `InputField`, `Accordion`)
     - 버튼 래퍼: **실제 컴포넌트와 동일명** (Auto Layout `gap: 0px`, `align center` / `align right`)
     - 일반 텍스트 래핑: **`Text`** (Auto Layout `gap: 0px`)
     - 기본 그룹: Title Case 영문 (`Group`, `Groups`, `Container Title`, `Card`, `Data Block`, `CheckBox`, `CheckSub`, `Feedback` 등)
   - 연속된 `InputField`는 `InputField Group`으로 묶고 `gap: 24px` (`3xl`)을 적용하며, 상위 `Title / Section`과 `gap: 16px` (`xl`)으로 묶어 `Title / InputField`를 구성합니다.
   - `Card / Surface` 및 `Data Block`은 각각 열거 시 `Card Group` / `Data Block Group` (`gap: 12px`, `lg`)으로 묶고, 하단 더보기(`Pagination / Basic` 래퍼)와의 간격은 `gap: 20px` (`2xl`)을 적용합니다.
   - 일반 본문 `TextList`는 `gap: 12px` (`lg`), 바텀시트 일반 `List`는 `gap: 8px` (`md`), 계좌 선택 `List`는 `gap: 4px` (`xs`)으로 그룹핑합니다.
   - `Table Group`은 `gap: 1px` (`3xs`), 복수 `TextList / Unordered`는 `TextList Group (gap: 8px)`으로 구조화합니다.
5. **토큰 기반 간격 검증**: 섹션 7에 정의된 간격 규칙(0px, `3xs`, `md`, `lg`, `xl`, `2xl`, `3xl`, `5xl`, `6xl`, `7xl`, `8xl` 등)이 오토레이아웃의 gap 및 Body padding에 올바르게 매핑되었는지 최종 확인 후 결과물을 출력합니다.

## 전화번호 앞자리 선택 GridButton (2026-11-13)

- 휴대폰 앞자리 선택과 자택전화 지역번호 선택은 List형 대신 최신 MO `GridButton(variant: primary, type: grid)` 인스턴스를 사용한다. 일반 선택 List 바텀시트의 두 번째 기본 선택 규칙을 이 패턴에 적용하지 않는다. 기존/기획 선택값과 항목·순서를 유지한다.
- 승인3507:7252의 독립 명세: `BottomSheet > Slot > Container > GridButton > Slot > Grid > Item / Vertical`이며 Grid는3열 균등폭·행/열 gap8px(spacing/md), 높이 Hug. 폭350px에서 각 항목 폭은(350−16)/3, 높이52px(Hug). 마지막 행은 남은 항목만 배치한다.
- Item / Vertical은 variant primary, selected는 실제 선택 상태, disabled/pressed false, hasIcon/hasSubLabel false. 숫자 라벨은 `Dynamic/Body/Numeric/2️⃣ xs∙14∙SemiBold`(key `3dac8340ea77d93f17bd05b66ebfd2e45c62ef73`)와 변수 연결을 보존한다.
- GridButton key `e48a66fa51b31fd8e86b1703a35f07c07e3373e0`, 미선택 Item key `291367f54029e6b11c4ca9550c83816ca72bffe1`, 선택은 공개 selected 옵션을 사용한다. 원본 참조 삭제 시에도 명세를 사용하되 컴포넌트는 최신 라이브러리에서 import한다.
- BottomSheet는 hasStickyButton false·hasScrollDim false, Header 제목·닫기 노출/handle 비노출. Slot 좌우20px·하단20px, Container padding0. Grid와 Slot·Container·BottomSheet 높이는 Hug로 연결해 모든 항목을 노출한다. 화면390×844 Fixed, Dimmed/StatusBar만 Absolute, BottomSheet/HomeIndicator AUTO, HomeIndicator elevated Fill 노출을 유지한다.

