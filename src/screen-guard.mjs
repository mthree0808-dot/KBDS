import fs from 'node:fs';
import { collect } from './collect.mjs';

export const screenRules = JSON.parse(fs.readFileSync(new URL('../knowledge/screen-rules.json', import.meta.url), 'utf8'));

// Pure, serializable checker: the CLI and live Figma builds run identical code.
// It never changes the canvas or claims that a screenshot has been reviewed.
export function auditScreen(snapshot, contract = {}, rules) {
  const errors = [], checked = [], warnings = [];
  if (!contract || typeof contract !== 'object' || Array.isArray(contract)) return {status:'BLOCKED',errors:[{severity:'error',code:'CONTRACT',message:'검수 명세는 객체여야 합니다'}],checked};
  const fail = (code, node, message) => errors.push({severity: 'error', code, nodeId: node?.id, message});
  const items = snapshot?.items ?? [], map = new Map(items.map(n => [n.id, n]));
  const root = map.get(snapshot?.rootId);
  const children = new Map();
  for (const n of items) {
    if (!children.has(n.parentId)) children.set(n.parentId, []);
    children.get(n.parentId).push(n);
  }
  const kids = n => children.get(n?.id) ?? [];
  const visible = n => {
    const seen = new Set();
    while (n) {
      if (seen.has(n.id)) return false;
      seen.add(n.id);
      if (n.visible === false || n.opacity === 0) return false;
      n = map.get(n.parentId);
    }
    return true;
  };
  const within = (n, predicate) => {
    const seen = new Set();
    while (n && !seen.has(n.id)) {seen.add(n.id); if (predicate(n)) return true; n = map.get(n.parentId);}
    return false;
  };
  const history = rules.returnHistory;
  if (history) {
    const shown = node => kids(node).filter(visible);
    const inst = (node, name) => node?.type === 'INSTANCE' && node.name === name;
    const lists = new Map();
    for (const row of items.filter(t => inst(t,'DataList') && visible(t))) {
      const slot = shown(row).find(t => t.type === 'SLOT' && t.name === 'Slot');
      if (!slot) continue;
      const parts = shown(slot);
      const word = n => shown(n).find(t => t.type === 'TEXT')?.characters?.trim() ?? '';
      const label = word(parts[0]).replace(/\s/g,'');
      const group = parts[1];
      const children = shown(group);
      const [icon, data] = children;
      const value = parts.slice(1).flatMap(p => [word(p), ...shown(p).map(word)]).find(v => /\d{4}/.test(v));
      const bank = history.banks.find(b => value?.startsWith(b));
      if (label.endsWith('계좌') && bank) {
        const logo = shown(icon).find(t => t.type === 'INSTANCE');
        if (parts.length !== 2 || group.name !== 'IconContainer / Item' || group.type !== 'FRAME' ||
            group.layoutMode !== 'HORIZONTAL' || group.itemSpacing !== 4 || children.length !== 2 ||
            !inst(icon,'IconContainer') || icon.width !== 16 || icon.height !== 16 ||
            !logo?.name.includes(bank) || !inst(data,'Item / Slot') ||
            data.componentProperties?.variant?.value !== 'data' || word(data) !== value)
          fail('ACCOUNT_ICON_SLOT', row, '계좌 행의 은행 심볼과 IconContainer / Item 구조를 확인하세요.');
      }
      if (!lists.has(row.parentId)) lists.set(row.parentId,new Set());
      lists.get(row.parentId).add(label);
    }
    for (const [id, labels] of lists) {
      if (!history.fields.every(field => labels.has(field))) continue;
      const group = map.get(id);
      const seen = new Set();
      let surface = group;
      while (surface && !inst(surface, 'Card / Surface') && !seen.has(surface.id)) {
        seen.add(surface.id);
        surface = map.get(surface.parentId);
      }
      if (inst(surface, 'Card / Surface') && surface.componentProperties?.variant?.value === 'basic' &&
          surface.componentProperties?.select?.value === 'false') {
        const menu = shown(surface).flatMap(child => child.type === 'SLOT' ? shown(child) : [child])
          .find(child => inst(child, 'Card / Header / Affix') && child.componentProperties?.variant?.value === 'menu');
        if (menu) fail('HISTORY_HEADER_MENU', menu, '정보성 반환 신청내역의 헤더 메뉴를 숨기세요. 본문·하단 버튼은 유지합니다.');
      }
      if (!inst(surface, 'Card / Surface') ||
          !within(group, p => inst(p,'Card / Body / Group-C') && p.componentProperties?.variant?.value === 'dataList'))
        fail('RETURN_HISTORY_CARD',group,'반환 신청내역은 Card / Surface의 Group-C(dataList)를 사용하세요.');
    }
  }

  const vars = new Map((snapshot?.variables ?? []).map(v => [v.id, v]));
  const styleKeys = new Map((snapshot?.styles ?? []).map(s => [s.id, s.key]));
  const token = alias => vars.get(alias?.id)?.key;
  const near = (a, b) => typeof a === 'number' && Math.abs(a - b) < 0.1;
  function resolve(path, start = root) {
    let matches = [start].filter(Boolean);
    for (const name of path) matches = matches.flatMap(kids).filter(n => n.name === name);
    return matches;
  }
  function one(path, start = root) {
    const found = resolve(path, start);
    if (found.length !== 1) fail('REQUIRED_PATH', start, `${path.join(' > ')}: 정확히 1개 필요, 실제 ${found.length}개`);
    return found.length === 1 ? found[0] : null;
  }
  function paint(n, key, show = true) {
    if (!n) return;
    const matches = (n.fills ?? []).filter(p => p.type === 'SOLID' && token(p.boundVariables?.color) === key);
    if (matches.length !== 1) fail('BG_TOKEN', n, `필수 배경 토큰 ${key} 연결 누락/중복`);
    else {
      const p = matches[0];
      if ((p.visible !== false) !== show) fail('BG_VISIBILITY', n, `배경 Paint visible은 ${show}여야 합니다`);
      if (show && (!visible(n) || within(n, a => !near(a.opacity ?? 1, 1)) || !near(p.opacity ?? 1, 1))) fail('BG_OPACITY', n, '배경 레이어·Paint 노출 및 opacity 1 필요');
    }
    checked.push({kind: 'fill', nodeId: n.id, tokenKey: key, visible: show});
  }
  function spacing(n, expected, following) {
    if (!n) return;
    if (!near(n.itemSpacing, expected)) fail('GAP', n, `${following ?? n.name}: gap ${expected}px 필요, 실제 ${n.itemSpacing}`);
    if (expected && token(n.boundVariables?.itemSpacing) !== rules.spacing[expected]) fail('GAP_TOKEN', n, `gap ${expected}px의 spacing 토큰 연결 누락/불일치`);
    checked.push({kind: 'gap', nodeId: n.id, expected});
  }
  const noticeAccordions = new Set(items.filter(n=>n.type==='INSTANCE'&&n.name==='Accordion'&&visible(n)&&items.some(t=>t.type==='TEXT'&&visible(t)&&t.characters?.trim()==='알려드립니다'&&within(t,a=>a.id===n.id))).map(n=>n.id));
  const inNotice = n => within(n, a => noticeAccordions.has(a.id));
  for (const ac of items.filter(n=>noticeAccordions.has(n.id))) {
    const flow=kids(map.get(ac.parentId)).filter(n=>visible(n)&&n.layoutPositioning!=='ABSOLUTE');
    const previous=flow[flow.indexOf(ac)-1];
    if(previous?.name==='Divider / Horizontal')fail('NOTICE_EXTERNAL_DIVIDER',previous,'알려드립니다 앞 외부 Divider를 제거합니다');
    let cursor=ac,prev=previous;
    while(!prev&&map.has(cursor.parentId)){cursor=map.get(cursor.parentId);const sib=kids(map.get(cursor.parentId)).filter(n=>visible(n)&&n.layoutPositioning!=='ABSOLUTE');prev=sib[sib.indexOf(cursor)-1];}
    const top=ac.absoluteBoundingBox?.y,bottom=prev?.absoluteBoundingBox;
    if(typeof top==='number'&&bottom&&previous?.name!=='Divider / Horizontal'&&!near(top-bottom.y-bottom.height,rules.notice.externalGap))fail('NOTICE_EXTERNAL_GAP',ac,'알려드립니다 앞 실제 간격24px 필요');
    const titleAreas=kids(ac).filter(n=>n.name==='Title Area'&&visible(n));
    const prefixes=titleAreas.flatMap(kids).filter(n=>n.type==='INSTANCE'&&n.name==='Item / Prefix'&&visible(n));
    for(const prefix of prefixes){
      if(!near(prefix.width,rules.notice.prefixSize)||!near(prefix.height,rules.notice.prefixSize))fail('NOTICE_PREFIX_SIZE',prefix,'알려드립니다 Prefix는20×20px입니다');
      for(const part of items.filter(n=>['IconContainer','solid-info-circle'].includes(n.name)&&visible(n)&&within(n,a=>a.id===prefix.id))){
        if(!near(part.width,rules.notice.prefixSize)||!near(part.height,rules.notice.prefixSize))fail('NOTICE_PREFIX_SIZE',part,'알려드립니다 IconContainer·아이콘 인스턴스는20×20px입니다');
      }
    }
    for (const icon of items.filter(n=>n.name==='solid-info-circle'&&visible(n)&&within(n,a=>a.id===ac.id))) {
      const vectors=items.filter(n=>visible(n)&&within(n,a=>a.id===icon.id)&&n.fills?.some(p=>p.type==='SOLID'));
      if (!vectors.length) fail('NOTICE_ICON',icon,'알려드립니다 아이콘 Fill 필요');
      for (const vector of vectors) paint(vector,rules.notice.iconColor);
    }
    for (const area of items.filter(n=>n.type==='FRAME'&&['TextButton','Button Area'].includes(n.name)&&kids(n).some(c=>c.type==='INSTANCE'&&c.name==='TextButton')&&visible(n)&&within(n,a=>a.id===ac.id))) {
      const parent=map.get(area.parentId), siblings=kids(parent).filter(visible), at=siblings.indexOf(area), before=siblings[at-1];
      if (before) {
        spacing(parent,rules.notice.buttonGap);
        if (before.name==='TextList Group') spacing(before,rules.notice.listGap);
        else if (/^TextList/.test(before.name)&&siblings.filter(n=>/^TextList/.test(n.name)).length>1) fail('NOTICE_LIST_GROUP',parent,'복수 TextList는 TextList Group으로 묶습니다');
      }
      for (const button of items.filter(n=>n.type==='INSTANCE'&&n.name==='TextButton'&&visible(n)&&within(n,a=>a.id===area.id))) if(button.componentProperties?.size?.value!==rules.notice.buttonSize) fail('NOTICE_BUTTON_SIZE',button,'알려드립니다 TextButton size xsmall 필요');
    }
  }
  for(const f of items.filter(n=>n.type==='INSTANCE'&&n.name==='Feedback'&&visible(n))){
    const enabled=Object.entries(f.componentProperties??{}).find(([k])=>k.split('#')[0]==='hasButton')?.[1]?.value;
    if(enabled===true)for(const b of items.filter(n=>n.type==='INSTANCE'&&n.name==='BoxButton'&&visible(n)&&within(n,a=>a.type==='SLOT'&&map.get(a.parentId)?.id===f.id)))if(b.componentProperties?.variant?.value!==rules.feedbackButtonVariant)fail('FEEDBACK_BUTTON_VARIANT',b,'Feedback hasButton true의 BoxButton은 secondary입니다');
  }
  const phonePrefixSheet=items.some(n=>n.type==='INSTANCE'&&n.name==='BottomSheet')&&items.some(n=>n.type==='TEXT'&&visible(n)&&/^(휴대폰번호 선택|(?:휴대폰|자택전화)번호 앞자리)$/.test(n.characters?.trim()));
  if(phonePrefixSheet){
    if(!items.some(n=>n.type==='INSTANCE'&&n.name==='GridButton'&&visible(n)&&n.componentProperties?.type?.value==='grid'&&n.componentProperties?.variant?.value==='primary')) fail('PHONE_PREFIX_GRID',root,'전화번호 앞자리는 primary/grid GridButton을 사용합니다');
    for(const n of items.filter(n=>n.type==='INSTANCE'&&n.name==='List'&&visible(n))) fail('PHONE_PREFIX_LIST',n,'전화번호 앞자리 선택은 List가 아닌 GridButton입니다');
  }
  if (!rules?.version || !rules?.colors || !rules?.spacing) fail('RULES', root, '공통 규칙 파일이 없거나 불완전합니다');
  if (!root || snapshot?.complete !== true || snapshot.total !== items.length || new Set(items.map(n => n.id)).size !== items.length) fail('SNAPSHOT', root, '완전한 현재 화면 스냅샷 필요');
  for (const n of items) if (typeof n.name !== 'string' || typeof n.type !== 'string') fail('SNAPSHOT_NODE', n, '노드 name·type 누락');
  for (const n of items) if (n.id !== snapshot?.rootId && !map.has(n.parentId)) fail('SNAPSHOT_PARENT', n, '부모 노드가 스냅샷에서 누락됐습니다');
  const reachable = new Set();
  const visit = n => {if (!n || reachable.has(n.id)) return; reachable.add(n.id); kids(n).forEach(visit);};
  visit(root);
  if (reachable.size !== items.length) fail('SNAPSHOT_TREE', root, '루트와 연결되지 않은 노드 또는 순환 계층이 있습니다');
  if (errors.length) return {status: 'BLOCKED', errors, checked, ruleVersion: rules?.version};
  const roots = kids(root);
  const noticePaths = contract.screenWideNoticePaths ?? [];
  if (!Array.isArray(noticePaths)) fail('CONTRACT',root,'screenWideNoticePaths는 실제 경로 배열입니다');
  for (const path of Array.isArray(noticePaths) ? noticePaths : []) {
    if (!Array.isArray(path) || !path.length || path.some(p=>typeof p!=='string'||!p)) {fail('CONTRACT',root,'하단 전체 안내의 실제 경로가 필요합니다');continue;}
    const n=one(path), spec=rules.screenWideNotice;
    if (!n) continue;
    if (!spec || n.type!=='INSTANCE' || n.name!==spec.name || n.component?.key!==spec.componentKey) {fail('SCREEN_WIDE_NOTICE_COMPONENT',n,'하단 전체 안내는 native Infobox / Basic medium/info를 사용합니다');continue;}
    if (!visible(n) || n.componentProperties?.size?.value!==spec.size || n.componentProperties?.status?.value!==spec.status || n.componentProperties?.[spec.prefixProperty]?.value!==true) fail('SCREEN_WIDE_NOTICE_PROPS',n,'하단 전체 안내는 노출·medium/info·hasPrefix true입니다');
    if (n.layoutSizingHorizontal!=='FILL'||n.layoutSizingVertical!=='HUG') fail('SCREEN_WIDE_NOTICE_SIZING',n,'하단 전체 안내는 가로 Fill / 세로 Hug입니다');
    if (!items.some(i=>i.type==='INSTANCE'&&i.name===spec.iconName&&visible(i)&&within(i,a=>a.id===n.id))) fail('SCREEN_WIDE_NOTICE_ICON',n,'하단 전체 안내의 정보 아이콘을 노출합니다');
    checked.push({kind:'screen-wide-notice',nodeId:n.id});
  }
  if(contract.firstContainerRole!==undefined&&!['feedback','top-icon'].includes(contract.firstContainerRole))fail('CONTRACT',root,'firstContainerRole은 feedback 또는 top-icon입니다');
  const insetOverrides=contract.containerInsetOverrides??[];
  if(!Array.isArray(insetOverrides))fail('CONTRACT',root,'containerInsetOverrides는 승인 경로·값·근거 배열입니다');
  const approvedInsets=new Map();
  for(const rule of Array.isArray(insetOverrides)?insetOverrides:[]){
    if(!Array.isArray(rule.path)||!rule.path.length||rule.path.some(p=>typeof p!=='string')||![0,20].includes(rule.value)||typeof rule.reason!=='string'||!rule.reason.trim()){fail('CONTRACT',root,'Container 인셋 예외에는 실제 path, value0/20, 승인 reason이 필요합니다');continue;}
    const n=one(rule.path);
    if(n&&(!/^Container(?: [1-9]\d*)?$/.test(n.name)||!(map.get(n.parentId)?.name==='## BODY'||map.get(n.parentId)?.name==='Container Group'&&map.get(map.get(n.parentId)?.parentId)?.name==='## BODY')))fail('CONTRACT',n,'인셋 예외는 BODY 직계 또는 간격 분리용 Container Group 하위 Container만 지정합니다');
    else if(n)approvedInsets.set(n.id,rule.value);
  }
  // Keypad/pattern Popup Body uses the same outside-padding ownership as
  // literal ## BODY; PDF and other native Popup bodies remain separate.
  const inputPopupBody=n=>{
    if(n.type!=='FRAME'||n.name!=='Body')return false;
    const slot=map.get(n.parentId),popup=map.get(slot?.parentId);
    return slot?.type==='SLOT'&&popup?.type==='INSTANCE'&&popup.name==='Popup'&&items.some(c=>c.type==='INSTANCE'&&['Keypad','Pattern','Centerinput / Pattern'].includes(c.name)&&visible(c)&&within(c,a=>a.id===popup.id));
  };
  const submainListGroups = new Set();
  if(contract.pagePattern!==undefined&&contract.pagePattern!=='submain-list')fail('CONTRACT',root,'지원하지 않는 pagePattern입니다');
  for (const body of items.filter(n=>n.type==='FRAME'&&(n.name==='## BODY'||inputPopupBody(n))&&visible(n))) {
    for (const field of ['paddingTop','paddingRight','paddingBottom','paddingLeft']) if (!near(body[field],0)) fail('BODY_PADDING',body,'일반 ## BODY 및 키패드·패턴 Popup Body의 상하좌우 padding은 모두0px입니다');
    // A structural wrapper may contain page Containers. Stop at each page
    // Container; native component internals are never page Containers.
    const containers=[];
    function collectContainers(parent) {
      for(const n of kids(parent)) {
        if(!visible(n)||n.layoutPositioning==='ABSOLUTE'||n.type!=='FRAME')continue;
        if(/^container(?:\s*\d+)?$/i.test(n.name.trim()))containers.push(n);
        else collectContainers(n);
      }
    }
    collectContainers(body);
    if (body.name === '## BODY') {
      containers.forEach((node, index) => {
        const base = rules.bodyContainerName;
        const expected = containers.length === 1 ? base : base + ' ' + (index + 1);
        if (node.name !== expected)
          fail('BODY_CONTAINER_NAME', node, JSON.stringify(node.name) + ' → ' + expected);
      });
    }
    const flow=n=>kids(n).filter(c=>visible(c)&&c.layoutPositioning!=='ABSOLUTE');
    const sections=containers.map(container=>{
      const children=flow(container),block=children.at(-1),content=block?.type==='FRAME'?flow(block):[];
      return {container,children,block,content,group:content.find(n=>n.type==='FRAME'&&n.name==='List Group'),title:content.find(n=>n.type==='INSTANCE'&&n.name==='Title / Section')};
    });
    const submain=body.name==='## BODY'&&(contract.pagePattern==='submain-list'||sections.length>0&&sections.every(s=>s.group&&s.block&&['Title / List Group','Title / Contents','Contents'].includes(s.block.name)&&s.content.every(n=>n===s.group||n===s.title)));
    if(submain){
      const spec=rules.submainList;
      spacing(body,0);
      if(!sections.length)fail('SUBMAIN_CONTAINER',body,'서브 메인 목록은 Container 구획이 필요합니다');
      function padding(n,values){for(const [field,value]of Object.entries(values))if(!near(n[field],value)||value&&token(n.boundVariables?.[field])!==(value===1?spec.onePixelSpacing:rules.spacing[value]))fail('SUBMAIN_PADDING',n,`${field}: ${value}px 및 대응 spacing 토큰 필요`);}
      function layout(n){if(n.layoutMode!=='VERTICAL'||n.layoutPositioning!=='AUTO'||n.layoutSizingVertical!=='HUG')fail('SUBMAIN_LAYOUT',n,'목록 구획은 Vertical / AUTO / 세로 Hug입니다');}
      function divider(n,height,width){
        const key=height===1?spec.itemDividerKey:spec.sectionDividerKey;
        if(n.type!=='INSTANCE'||n.name!=='Divider / Horizontal'||n.component?.key!==key||n.layoutSizingHorizontal!=='FILL'||n.layoutSizingVertical!=='HUG'||n.layoutPositioning!=='AUTO'||!near(n.height,height)||!near(n.width,width))fail('SUBMAIN_DIVIDER',n,'구획선10px·항목선1px의 실제 MO 원형·Fill 폭을 구분합니다');
        for(const [field,value]of Object.entries({thickness:`${height}px`,variant:'tertiary',length:'full'}))if(n.componentProperties?.[field]?.value!==value)fail('SUBMAIN_DIVIDER',n,`Divider ${field}=${value} 필요`);
        spacing(n,0);padding(n,{paddingTop:0,paddingRight:0,paddingBottom:0,paddingLeft:0});
        const lines=items.filter(c=>c.id!==n.id&&visible(c)&&within(c,a=>a.id===n.id)&&c.fills?.some(p=>p.type==='SOLID'));
        if(!lines.length)fail('SUBMAIN_DIVIDER',n,'원형 선의 색상 변수 연결·노출이 필요합니다');
        for(const line of lines)paint(line,spec.dividerColor);
      }
      sections.forEach((s,index)=>{
        const {container,children,block,content,group,title}=s,last=index===sections.length-1;
        layout(container);spacing(container,0);
        if(container.parentId!==body.id)fail('SUBMAIN_CONTAINER',container,'서브 메인 구획은 BODY 직계 Container입니다');
        if(children.length!==(index?2:1)||index&&children[0].name!=='Divider / Horizontal')fail('SUBMAIN_SECTION_ORDER',container,'첫 구획은 콘텐츠만, 후속 구획은10px Divider 다음 콘텐츠입니다');
        if(index&&children[0])divider(children[0],10,container.width);
        if(!block||!group){fail('SUBMAIN_CONTENTS',container,'콘텐츠 래퍼 안에 List Group이 필요합니다');return;}
        layout(block);spacing(block,title?spec.titleGap:0);
        padding(block,{paddingTop:index?spec.sectionTop:0,paddingRight:spec.inset,paddingBottom:last?0:spec.sectionBottom,paddingLeft:spec.inset});
        if(!near(block.width,container.width)||content.length!==(title?2:1)||title&&content[0]!==title||content.at(-1)!==group||!(title?['Title / List Group','Title / Contents']:['Contents']).includes(block.name))fail('SUBMAIN_CONTENTS',block,'제목(있을 때) → List Group의 실제 순서·명칭·전폭 래퍼를 유지합니다');
        layout(group);spacing(group,spec.listGap);padding(group,{paddingTop:0,paddingRight:0,paddingBottom:0,paddingLeft:0});
        submainListGroups.add(group.id);
        if(!near(group.width,block.width-spec.inset*2)||title&&!near(title.width,group.width))fail('SUBMAIN_WIDTH',group,'제목·목록은 콘텐츠 좌우20px를 제외한 동일 폭입니다');
        const cs=flow(group);
        if(!cs.length||cs.length%2!==1||cs.some((n,i)=>n.type!=='INSTANCE'||n.name!==(i%2?'Divider / Horizontal':'List')))fail('SUBMAIN_LIST_ORDER',group,'List와1px Divider를 교대로 두며 끝선은 생략합니다');
        for(let i=0;i<cs.length;i++){
          const n=cs[i];
          if(n.name==='Divider / Horizontal')divider(n,1,group.width);
          else if(n.name==='List'){
            if(n.type!=='INSTANCE'||n.layoutSizingVertical!=='HUG'||n.layoutPositioning!=='AUTO'||!near(n.width,group.width))fail('SUBMAIN_LIST',n,'실제 List는 가용 폭 / AUTO / 세로 Hug입니다');
            padding(n,spec.listPadding);
          }
          const previous=cs[i-1];
          if(previous?.absoluteBoundingBox&&n.absoluteBoundingBox&&!near(n.absoluteBoundingBox.y-previous.absoluteBoundingBox.y-previous.absoluteBoundingBox.height,spec.listGap))fail('SUBMAIN_BOUNDARY',n,'실제 List/Divider 경계는 각각8px입니다');
        }
      });
    }
    function leadingUi(container) {
      let current=container;const seen=new Set();
      while(current?.type==='FRAME'&&!seen.has(current.id)) {
        seen.add(current.id);
        const first=kids(current).find(n=>visible(n)&&n.layoutPositioning!=='ABSOLUTE');
        if(!first)break;current=first;
      }
      return current;
    }
    containers.forEach((n,index)=>{
      if (n.type!=='FRAME'||n.layoutMode!=='VERTICAL') fail('BODY_CONTAINER_LAYOUT',n,'BODY의 Container는 실제 Vertical Auto Layout 프레임입니다');
      const fullWidth=items.some(c=>visible(c)&&within(c,a=>a.id===n.id)&&(c.name==='StepIndicator'||c.name==='Infobox / FullWidth'||c.name==='알려드립니다'||c.name==='Tab'&&c.componentProperties?.variant?.value==='1depth'||c.type==='INSTANCE'&&c.name==='Accordion'&&items.some(t=>t.type==='TEXT'&&t.characters?.trim()==='알려드립니다'&&within(t,a=>a.id===c.id))));
      for(const field of ['paddingLeft','paddingRight']) {
        const value=approvedInsets.get(n.id)??(submain?0:fullWidth?0:20);
        if(!near(n[field],value)) fail('BODY_CONTAINER_INSET',n,`${fullWidth?'전폭':'일반'} Container의 ${field}=${value}px 필요`);
        if(value&&token(n.boundVariables?.[field])!==rules.spacing[value]) fail('BODY_CONTAINER_PADDING_TOKEN',n,`${field}: ${value}px spacing 토큰 필요`);
      }
      const lead=leadingUi(n);
      const beginsFlush=lead?.type==='INSTANCE'&&(lead.name==='Infobox / FullWidth'||lead.name==='StepIndicator'||lead.name==='Tab'&&lead.componentProperties?.variant?.value==='1depth');
      const beginsFeedbackOrIcon=lead?.type==='INSTANCE'&&(['Feedback','IconContainer'].includes(lead.name)||/^status-/.test(lead.name))||['feedback','top-icon'].includes(contract.firstContainerRole);
      const top=index===0?(submain?rules.submainList.firstTop:beginsFlush?0:beginsFeedbackOrIcon?40:24):0;
      const bottom=index===containers.length-1?rules.bodyContainerLastBottom:0;
      for (const [field,value]of [['paddingTop',top],['paddingBottom',bottom]]) {
        if (!near(n[field],value)) fail('BODY_CONTAINER_PADDING',n,`${field}: ${value}px 필요`);
        if (value&&token(n.boundVariables?.[field])!==rules.spacing[value]) fail('BODY_CONTAINER_PADDING_TOKEN',n,`${field}: ${value}px spacing 토큰 필요`);
      }
    });
    checked.push({kind:'body-container-padding',nodeId:body.id,containers:containers.map(n=>n.id)});
  }
  const inferred = roots.some(n => ['Dialog','Dialog Area'].includes(n.name)) ? 'dialog'
    : roots.some(n => n.name === 'BottomSheet') ? 'bottom-sheet'
    : roots.some(n => n.name === 'Popup') ? 'popup'
    : roots.some(n => n.name === '## BODY') ? 'page' : null;
  const screenType = contract.screenType === 'auto' || !contract.screenType ? inferred : contract.screenType;
  if (contract.dialogPattern!==undefined && contract.dialogPattern!=='phone-details') fail('CONTRACT',root,'지원하지 않는 dialogPattern입니다');
  if (!['page', 'popup', 'pdf', 'dialog', 'bottom-sheet', 'layout'].includes(screenType)) fail('SCREEN_TYPE', root, '화면 유형을 판정할 수 없습니다. screenType을 명시하세요');
  if (screenType !== 'layout' && screenType) paint(root, rules.colors.white);
  const systemOS=contract.systemBarOS??'iOS';
  if(!['iOS','Android'].includes(systemOS))fail('CONTRACT',root,'systemBarOS는 사용자 지정이 있을 때만 iOS 또는 Android로 명시합니다');
  if(screenType!=='layout')for(const n of items.filter(n=>n.type==='INSTANCE'&&visible(n)&&['StatusBar','HomeIndicator'].includes(n.name))){
    const p=n.componentProperties??{},expected=n.name==='StatusBar'?systemOS:systemOS==='Android'?'AOS':'iOS';
    if((n.name==='StatusBar'?p.variant?.value:p.os?.value)!==expected||n.name==='StatusBar'&&p.mode?.value!=='light')fail('SYSTEM_BAR_OS',n,'StatusBar iOS/light·HomeIndicator iOS를 유지합니다. 폰트 오류로 OS를 대체하지 않습니다');
    checked.push({kind:'system-bar-os',nodeId:n.id,expected});
  }
  const notes=contract.annotationAllowlist??[],allowedNotes=new Map();
  if(!Array.isArray(notes))fail('CONTRACT',root,'annotationAllowlist는 실제 경로·labels·유지 근거 배열입니다');
  for(const note of Array.isArray(notes)?notes:[]){
    if(!note||!Array.isArray(note.path)||!note.path.length||note.path.some(x=>typeof x!=='string')||!Array.isArray(note.labels)||!note.labels.length||note.labels.some(x=>typeof x!=='string'||!x.trim())||typeof note.reason!=='string'||!note.reason.trim()){fail('CONTRACT',root,'어노테이션 유지에는 실제 path, 정확한 labels, reason이 필요합니다');continue;}
    const n=one(note.path);if(n)allowedNotes.set(n.id,new Set(note.labels));
  }
  for(const n of items.filter(n=>visible(n)&&(n.annotations??[]).length)){
    if(n.annotations.some(a=>!allowedNotes.get(n.id)?.has(a.labelMarkdown??a.label??'')))fail('UNREVIEWED_ANNOTATION',n,'사용자 주석과 버전 메모를 구분하고 미확인 어노테이션을 정리합니다');
    checked.push({kind:'annotations',nodeId:n.id,count:n.annotations.length});
  }
  if (screenType === 'page') {
    one(['## HEADER']); one(['## BODY']);
    const footers = roots.filter(n => ['## FOOTER', 'Footer'].includes(n.name));
    if (footers.length !== 1) fail('FOOTER', root, '일반 화면의 푸터는 정확히 1개 필요');
    if (roots.some(n => n.name === 'Popup')) fail('PAGE_POPUP', root, '일반 화면을 Popup으로 감싸지 않습니다');
  }
  const popups = roots.filter(n => n.name === 'Popup');
  if (contract.keyboardViewport !== undefined && contract.keyboardViewport !== 'fixed844') fail('CONTRACT',root,'keyboardViewport은 fixed844만 지원합니다');
  if (contract.keyboardViewport === 'fixed844' && (screenType !== 'popup' || popups.length !== 1)) fail('KEYBOARD_VIEWPORT',root,'고정844 키패드 상태는 실제 Popup 하나가 필요합니다');
  for (const popup of popups) {
    const slot = one(['Slot'], popup);
    if (!slot) continue;
    one(['Header'], slot); const body = one(['Body'], slot); one(['Footer'], slot);
    if (contract.keyboardViewport === 'fixed844') {
      const spec=rules.keyboardViewport,footer=resolve(['Footer'],slot)[0];
      if (!near(root.width,spec.width)||!near(root.height,spec.height)||root.layoutSizingVertical!=='FIXED') fail('KEYBOARD_VIEWPORT',root,'키패드 노출 상태는390×844 Fixed입니다. 키패드 때문에 Hug로 확장하지 않습니다');
      for(const n of [popup,slot,body].filter(Boolean))if(n.layoutSizingVertical!=='FILL')fail('KEYBOARD_LAYOUT',n,'고정844 키패드 Popup·Slot·Body는 남은 높이 Fill입니다');
      if(body?.clipsContent!==true)fail('KEYBOARD_LAYOUT',body,'키패드 노출 Body는 뷰포트에 맞춰 clip합니다');
      const pads=items.filter(n=>n.type==='INSTANCE'&&['Keypad','Item / Pad'].includes(n.name)&&visible(n)&&within(n,a=>a.id===footer?.id));
      if(!footer||footer.layoutPositioning!=='AUTO'||footer.layoutSizingVertical!=='HUG'||!pads.length||pads.some(n=>n.layoutPositioning!=='AUTO'))fail('KEYBOARD_LAYOUT',footer,'Footer는 AUTO·Hug이며 실제 키패드를 AUTO로 포함합니다');
      checked.push({kind:'keyboard-fixed-viewport',nodeId:root.id,height:spec.height});
    }
    // A PDF document also identifies the type when its toolbar was omitted.
    const pdf = screenType === 'pdf' || resolve(['Title Area'], body).length || resolve(['body', 'PDF Document'], body).length;
    if (body && pdf) {
      paint(one(['Title Area'], body), rules.colors.pdf);
      const viewport = one(['body'], body); paint(viewport, rules.colors.pdf);
      if (viewport) {
        const document=one(['PDF Document'], viewport);
        paint(document, rules.colors.white);
        const footer=resolve(['Footer'],slot)[0];
        // Long, fully exposed terms reserve only the area covered by the
        // absolute footer; the viewport already contributes bottom padding.
        if (root.layoutSizingVertical==='HUG' && document?.layoutSizingVertical==='HUG' && footer?.layoutPositioning==='ABSOLUTE') {
          const strokeInLayout=document.strokesIncludedInLayout && (document.strokes??[]).some(p=>p.visible!==false&&(p.opacity??1)>0);
          const bottomStroke=strokeInLayout ? (document.strokeBottomWeight??document.strokeWeight??0)*(document.strokeAlign==='INSIDE'?1:document.strokeAlign==='CENTER'?0.5:0) : 0;
          const expected=footer.height-viewport.paddingBottom-bottomStroke;
          if (!Number.isFinite(expected) || expected<0 || !near(document.paddingBottom,expected)) fail('PDF_FOOTER_PADDING',document,'긴 약관의 문서 하단 패딩은 Footer 높이 − body 하단 패딩 − 레이아웃에 포함된 하단 테두리입니다');
          const last=kids(document).filter(n=>visible(n)&&n.layoutPositioning!=='ABSOLUTE').at(-1);
          const bottom=last?.absoluteBoundingBox?.y+last?.absoluteBoundingBox?.height;
          const top=footer.absoluteBoundingBox?.y;
          if (!Number.isFinite(bottom) || !Number.isFinite(top) || !near(top,bottom)) fail('PDF_FOOTER_JOIN',last??document,'긴 약관의 마지막 콘텐츠 하단과 Footer 상단은 실제 간격0px여야 합니다');
          checked.push({kind:'pdf-footer-join',nodeId:document.id,expectedPaddingBottom:expected,gap:top-bottom});
        }
      }
    }
  }
  if (['popup', 'pdf'].includes(screenType) && popups.length !== 1) fail('POPUP', root, 'Popup 인스턴스는 정확히 1개 필요');
  const overlays = ['dialog', 'bottom-sheet'].includes(screenType);
  if (overlays) {
    one(['Dimmed']);
    const allowed = new Set(['Dimmed', 'Dialog', 'Dialog Area', 'BottomSheet', 'StatusBar', 'HomeIndicator', 'Keypad']);
    for (const n of roots) if (visible(n) && !allowed.has(n.name)) fail('OVERLAY_BACKGROUND', n, 'Dimmed 아래에 이전 화면을 재현하지 않습니다');
  }
  const additionalAuthContainers = new Set();
  if (screenType === 'bottom-sheet') {
    const lists=items.filter(n=>n.type==='INSTANCE'&&n.name==='List'&&visible(n)&&within(n,a=>a.type==='INSTANCE'&&a.name==='BottomSheet'));
    const suffixes=n=>items.filter(c=>c.type==='INSTANCE'&&c.name==='Item / Suffix'&&within(c,a=>a.id===n.id));
    const auth=contract.sheetListPattern==='additional-auth'||items.some(n=>n.type==='TEXT'&&visible(n)&&/^추가\s*본인\s*인증/.test(n.characters??'')&&within(n,a=>a.type==='INSTANCE'&&a.name==='Item / BottomSheet'));
    const navigation=auth||contract.sheetListPattern==='navigation'||contract.sheetListPattern!=='selection'&&lists.some(n=>suffixes(n).some(c=>visible(c)&&c.componentProperties?.variant?.value==='pageIndicator'));
    if(contract.sheetListPattern!==undefined&&!['selection','navigation','additional-auth'].includes(contract.sheetListPattern))fail('CONTRACT',root,'sheetListPattern은 selection, navigation 또는 additional-auth입니다');
    if(lists.length&&!navigation){
      for(const n of lists){
        if(n.layoutSizingVertical!==rules.bottomSheetList.layoutSizingVertical)fail('SHEET_LIST_HUG',n,'선택 바텀시트 List는 내용에 따른 세로Hug입니다');
        const prop=Object.entries(n.componentProperties??{}).find(([k])=>k.split('#')[0]==='hasSuffix')?.[1]?.value;
        if(prop!==rules.bottomSheetList.hasSuffix||suffixes(n).some(c=>visible(c)&&c.componentProperties?.variant?.value==='checkMark'))fail('SHEET_LIST_CHECK_HIDDEN',n,'선택 List는 hasSuffix false·checkMark 비노출입니다');
        checked.push({kind:'sheet-list-sizing',nodeId:n.id,expected:'HUG',hasSuffix:false});
      }
    }
    if(auth){
      const spec=rules.additionalAuthSheet,sheet=one(['BottomSheet']),slot=sheet&&one(['Slot'],sheet);
      const flow=n=>kids(n).filter(visible);
      function padding(n,values){for(const [field,value]of Object.entries(values))if(!near(n[field],value)||value&&token(n.boundVariables?.[field])!==rules.spacing[value])fail('AUTH_SHEET_PADDING',n,`${field}: ${value}px 및 해당 spacing 토큰 필요`);}
      if(slot){
        if(slot.type!=='SLOT'||slot.layoutMode!=='VERTICAL'||slot.layoutSizingHorizontal!=='FILL'||slot.layoutSizingVertical!=='HUG'||slot.layoutPositioning!=='AUTO')fail('AUTH_SHEET_LAYOUT',slot,'Slot은 Vertical / Fill·Hug / AUTO입니다');
        spacing(slot,0);padding(slot,{paddingTop:0,paddingRight:0,paddingBottom:spec.slotBottom,paddingLeft:0});
        const groups=flow(slot),container=groups[0];
        if(groups.length!==1||container?.type!=='FRAME'||container.name.trim()!=='Container')fail('AUTH_SHEET_CONTAINER',slot,'Slot에는 단일 Container를 직접 배치합니다');
        if(container){
          additionalAuthContainers.add(container.id);
          if(container.layoutMode!=='VERTICAL'||container.layoutSizingHorizontal!=='FILL'||container.layoutSizingVertical!=='HUG'||container.layoutPositioning!=='AUTO')fail('AUTH_SHEET_LAYOUT',container,'Container는 Vertical / Fill·Hug / AUTO입니다');
          spacing(container,spec.gap);padding(container,{paddingTop:0,paddingRight:spec.inset,paddingBottom:0,paddingLeft:spec.inset});
          const cs=flow(container);
          if(!cs.length||cs.length%2!==1||cs.some((n,i)=>n.type!=='INSTANCE'||n.name!==(i%2?'Divider / Horizontal':'List')))fail('AUTH_SHEET_ORDER',container,'List와 실제 Divider를 교대로 배치하며 첫·마지막은 List입니다');
          for(let i=0;i<cs.length;i++){
            const n=cs[i];
            if(n.layoutPositioning!=='AUTO'||!near(n.width,container.width-spec.inset*2))fail('AUTH_SHEET_WIDTH',n,'항목·선은 같은 가용 폭 / AUTO입니다');
            if(n.name==='List'){
              if(n.layoutSizingVertical!=='HUG')fail('AUTH_SHEET_HUG',n,'인증 방법 List는 내용에 따른 Hug입니다');
              padding(n,{paddingTop:spec.listPadding,paddingRight:0,paddingBottom:spec.listPadding,paddingLeft:0});
            }else if(n.name==='Divider / Horizontal'){
              if(n.type!=='INSTANCE'||n.component?.key!==spec.divider.componentKey||n.layoutSizingHorizontal!=='FILL'||n.layoutSizingVertical!=='HUG'||!near(n.height,1))fail('AUTH_SHEET_DIVIDER',n,'실제 MO Divider는 가로 Fill / 세로 Hug / 1px입니다');
              spacing(n,0);padding(n,{paddingTop:0,paddingRight:0,paddingBottom:0,paddingLeft:0});
              for(const key of ['thickness','variant','length'])if(n.componentProperties?.[key]?.value!==spec.divider[key])fail('AUTH_SHEET_DIVIDER',n,`Divider ${key}=${spec.divider[key]} 필요`);
              const lines=items.filter(c=>c.id!==n.id&&visible(c)&&within(c,a=>a.id===n.id)&&c.fills?.some(p=>p.type==='SOLID'));
              if(!lines.length)fail('AUTH_SHEET_DIVIDER',n,'노출된 원형 선과 색상 변수 연결이 필요합니다');
              for(const line of lines)paint(line,spec.divider.color);
            }
            const prev=cs[i-1];
            if(prev?.absoluteBoundingBox&&n.absoluteBoundingBox&&!near(n.absoluteBoundingBox.y-prev.absoluteBoundingBox.y-prev.absoluteBoundingBox.height,spec.gap))fail('AUTH_SHEET_BOUNDARY',n,'실제 List/Divider 경계는8px입니다');
          }
        }
      }
    }
    for (const n of roots.filter(n => ['BottomSheet', 'HomeIndicator', 'Keypad'].includes(n.name))) if (n.layoutPositioning !== 'AUTO') fail('SHEET_FLOW', n, 'BottomSheet·HomeIndicator·Keypad는 AUTO 흐름이어야 합니다');
    for (const n of roots.filter(n => ['Dimmed', 'StatusBar'].includes(n.name))) if (n.layoutPositioning !== 'ABSOLUTE') fail('SHEET_OVERLAY', n, 'Dimmed·StatusBar만 Absolute로 배치합니다');
  }
  if (screenType !== 'layout') {
    const homes = items.filter(n => n.name === 'HomeIndicator' && n.type === 'INSTANCE' && visible(n));
    if (homes.length !== 1) fail('HOME_INDICATOR', root, '노출된 HomeIndicator 인스턴스 1개 필요');
    for (const home of homes) paint(home, rules.colors.elevated, screenType !== 'dialog');
  }
  const dialogAreas = roots.filter(n => n.name === 'Dialog Area' && visible(n));
  if (screenType==='dialog' && items.filter(n=>n.type==='INSTANCE'&&n.name==='Dialog'&&visible(n)).length!==1) fail('DIALOG_INSTANCE',root,'실제 노출된 Dialog 인스턴스는 정확히 1개 필요합니다');
  if (screenType === 'dialog' && dialogAreas.length) {
    const area=one(['Dialog Area']), home=one(['HomeIndicator']);
    if (area) {
      one(['Dialog'],area);
      if (kids(area).filter(visible).some(n=>n.name!=='Dialog') || roots.some(n=>n.name==='Dialog')) fail('DIALOG_AREA_CONTENT',area,'Dialog Area 내부에는 실제 Dialog만 배치합니다');
      if (area.type!=='FRAME' || area.layoutMode!=='VERTICAL' || area.layoutSizingHorizontal!=='FILL' || area.layoutSizingVertical!=='FILL' || area.layoutPositioning!=='AUTO' || area.primaryAxisAlignItems!=='CENTER' || area.counterAxisAlignItems!=='CENTER' || !near(area.itemSpacing,0)) fail('DIALOG_AREA_LAYOUT',area,'Dialog Area는 Vertical / Fill·Fill / AUTO / 양 축 CENTER / gap0입니다');
      if (home && (!near(area.paddingTop,home.height) || ['paddingLeft','paddingRight','paddingBottom'].some(p=>!near(area[p],0)) || !near(area.height,root.height-home.height) || home.layoutPositioning!=='AUTO')) fail('DIALOG_AREA_SAFE_AREA',area,'상단 패딩은 HomeIndicator 높이만큼 보정하며 HomeIndicator는 AUTO 흐름입니다');
    }
  }
  // Ordinary message-only Slots: line wrapping does not determine semantic roles.
  for(const slot of items.filter(n=>n.type==='SLOT'&&visible(n)&&map.get(n.parentId)?.type==='INSTANCE'&&map.get(n.parentId)?.name==='Dialog')){
    const content=kids(slot).filter(visible);
    // Bullet lists and phone-details have separate approved content structures.
    if(!content.length||content.some(n=>n.name!=='Item / Slot'))continue;
    const expected=content.length===1?rules.dialogMessage.single:rules.dialogMessage.titleDescription;
    if(content.length!==expected.length)fail('DIALOG_MESSAGE_COUNT',slot,'일반 문구형 Dialog는 description 하나 또는 title→description 두 개입니다');
    content.forEach((n,i)=>{
      if(n.type!=='INSTANCE'||!n.component?.key||n.layoutPositioning==='ABSOLUTE')fail('DIALOG_MESSAGE_COMPONENT',n,'실제 Item / Slot 인스턴스를 Slot 안 일반 흐름에 배치합니다');
      if(n.componentProperties?.variant?.value!==expected[i])fail('DIALOG_MESSAGE_VARIANT',n,`Item / Slot ${i+1}: variant ${expected[i]??'추가 항목 없음'} 필요`);
    });
    checked.push({kind:'dialog-message',nodeId:slot.id,variants:expected});
  }
  // Dialog bullet messages retain native title and list components, including phone details.
  const dialogBulletMessages = new Set(), dialogBulletGroups = new Set();
  for(const slot of items.filter(n=>n.type==='SLOT'&&visible(n)&&map.get(n.parentId)?.type==='INSTANCE'&&map.get(n.parentId)?.name==='Dialog')){
    const flow=n=>kids(n).filter(c=>visible(c)&&c.layoutPositioning!=='ABSOLUTE');
    const content=flow(slot),desc=items.filter(n=>visible(n)&&within(n,a=>a.id===slot.id));
    if(!desc.some(n=>n.name==='TextList Group'||n.name==='TextList / Unordered'||n.type==='TEXT'&&/^\s*[∙•]\s/m.test(n.characters??'')))continue;
    const spec=rules.dialogBulletList;
    const layout=n=>{if(n.layoutMode!=='VERTICAL'||n.layoutSizingHorizontal!=='FILL'||n.layoutSizingVertical!=='HUG'||n.layoutPositioning!=='AUTO'||['paddingTop','paddingRight','paddingBottom','paddingLeft'].some(k=>!near(n[k],0)))fail('DIALOG_BULLET_LAYOUT',n,'Dialog 불릿 영역은 Vertical / Fill·Hug / AUTO / padding0입니다');};
    layout(slot);spacing(slot,spec.slotGap);
    const messages=content.filter(n=>n.name===spec.messageName);
    if(messages.length!==1)fail('DIALOG_BULLET_STRUCTURE',slot,'Slot 안에 Item / TextList Group 하나가 필요합니다');
    const message=messages[0],rows=message?flow(message):[],title=rows[0],group=rows[1];
    if(message){
      dialogBulletMessages.add(message.id);layout(message);spacing(message,spec.messageGap);
      if(message.type!=='FRAME'||rows.length!==2||title?.type!=='INSTANCE'||title.name!=='Item / Slot'||!title.component?.key||title.componentProperties?.variant?.value!==spec.titleVariant||group?.type!=='FRAME'||group.name!=='TextList Group')fail('DIALOG_BULLET_STRUCTURE',message,'Item / Slot(title) → TextList Group의 실제 컴포넌트 구조가 필요합니다');
    }
    if(!group||group.type!=='FRAME'||group.name!=='TextList Group')continue;
    dialogBulletGroups.add(group.id);
    layout(group);spacing(group,spec.groupGap);
    const lists=flow(group);
    if(!lists.length||lists.some(n=>n.type!=='INSTANCE'||n.name!=='TextList / Unordered'))fail('DIALOG_BULLET_STRUCTURE',group,'단일 항목도 실제 TextList Group 안의 TextList / Unordered로 배치합니다');
    const approved=new Set(lists.map(n=>n.id));
    if(desc.some(n=>n.name==='TextList / Unordered'&&!approved.has(n.id)))fail('DIALOG_BULLET_STRUCTURE',slot,'불릿 항목을 TextList Group 밖으로 분리하지 않습니다');
    for(const list of lists){
      if(list.type!=='INSTANCE'||!list.component?.key||list.layoutSizingHorizontal!=='FILL'||list.layoutSizingVertical!=='HUG'||list.layoutPositioning!=='AUTO')fail('DIALOG_BULLET_INSTANCE',list,'실제 TextList / Unordered는 Fill·Hug / AUTO입니다');
      for(const key of ['variant','size','depth'])if(list.componentProperties?.[key]?.value!==spec[key])fail('DIALOG_BULLET_VARIANT',list,`TextList ${key}=${spec[key]} 필요`);
      for(const text of items.filter(n=>n.type==='TEXT'&&visible(n)&&within(n,a=>a.id===list.id))){
        if(text.name==='Text'){
          if(!text.segments?.length)fail('DIALOG_BULLET_TEXT',text,'본문의 실제 스타일 segment 확인 필요');
          for(const segment of text.segments??[])if(!near(segment.fontSize,spec.fontSize)||segment.lineHeight?.unit!=='PIXELS'||!near(segment.lineHeight.value,spec.lineHeight))fail('DIALOG_BULLET_TEXT',text,'본문14px / 행간20px 필요');
        }
        paint(text,spec.color);
      }
    }
    checked.push({kind:'dialog-bullet-list',nodeId:slot.id,groupGap:spec.groupGap,messageGap:spec.messageGap,slotGap:spec.slotGap});
  }
  // This approved semantic title/body pair is not a repeated Text Group.
  const phoneMessageGroups = new Set();
  const isPhoneLabel = n => n.type==='INSTANCE' && n.name==='Title / Element' && items.some(t=>t.type==='TEXT' && /^대표전화(?:\r?\n|$)/.test(t.characters??'') && within(t,a=>a.id===n.id));
  const isPhoneGroup = n => n.name==='Title / Text' && kids(n).some(isPhoneLabel);
  for (const dialog of items.filter(n=>n.type==='INSTANCE' && n.name==='Dialog' && visible(n))) {
    const groups=items.filter(n=>(isPhoneLabel(n)||isPhoneGroup(n)) && within(n,a=>a.id===dialog.id));
    const finalPhone = contract.dialogPattern==='phone-details' || dialog.componentProperties?.variant?.value==='alertAccordion' && groups.length;
    if (!finalPhone) continue;
    const spec=rules.phoneDetails;
    if (dialogAreas.length || dialog.parentId!==root.id) fail('DIALOG_PHONE_AREA',dialog,'최종 대표전화 Dialog는 루트 직계 AUTO이며 Dialog Area·34px 보정을 사용하지 않습니다');
    if(root.layoutMode!=='VERTICAL'||root.layoutSizingHorizontal!=='FIXED'||root.layoutSizingVertical!=='FIXED'||root.primaryAxisAlignItems!=='CENTER'||root.counterAxisAlignItems!=='CENTER'||!near(root.itemSpacing,0)||['paddingTop','paddingBottom'].some(p=>!near(root[p],0))||['paddingLeft','paddingRight'].some(p=>!near(root[p],20))) fail('DIALOG_PHONE_CENTER',root,'루트는 Fixed·Vertical·양 축 CENTER·gap0·상하0/좌우20px입니다');
    for(const name of ['Dimmed','HomeIndicator','StatusBar']) {
      const n=one([name]);
      if(n&&n.layoutPositioning!=='ABSOLUTE')fail('DIALOG_PHONE_OVERLAY',n,'최종 대표전화 Dialog의 안전영역·Dimmed는 Absolute입니다');
    }
    if (!near(dialog.width,spec.width) || dialog.layoutSizingHorizontal!=='FIXED' || dialog.layoutSizingVertical!=='HUG' || dialog.layoutPositioning!=='AUTO') fail('DIALOG_PHONE_SIZE',dialog,'Dialog는 가로 Fixed320 / 세로 Hug / AUTO입니다');
    spacing(dialog,spec.dialogGap);
    for (const [p,v] of Object.entries({paddingTop:24,paddingRight:20,paddingBottom:20,paddingLeft:20})) if (!near(dialog[p],v)) fail('DIALOG_PHONE_PADDING',dialog,`${p}=${v}px 필요`);
    const slot=one(['Slot'],dialog),accordion=one(['Accordion'],dialog),buttons=one(['ButtonGroup'],dialog);
    if (kids(dialog).filter(visible).map(n=>n.name).join('|')!=='Slot|Accordion|ButtonGroup') fail('DIALOG_PHONE_ORDER',dialog,'Slot → Accordion → ButtonGroup 순서를 유지합니다');
    function wrapper(n,gap) {
      if(!n)return;
      if(n.layoutMode!=='VERTICAL'||n.layoutSizingHorizontal!=='FILL'||n.layoutSizingVertical!=='HUG'||n.layoutPositioning!=='AUTO'||['paddingTop','paddingRight','paddingBottom','paddingLeft'].some(p=>!near(n[p],0)))fail('DIALOG_PHONE_GROUP',n,'래퍼는 Vertical / Fill·Hug / AUTO / padding0입니다');
      spacing(n,gap);
    }
    function textStyle(n,expected,color) {
      if(!n)return;
      if(!n.segments?.length||n.segments.some(s=>s.fontName?.family!=='KBFG Text'||s.fontName?.style!==expected.style||!near(s.fontSize,expected.size)||s.lineHeight?.unit!=='PIXELS'||!near(s.lineHeight.value,expected.lineHeight)))fail('DIALOG_PHONE_FONT',n,`KBFG Text ${expected.style}${expected.size} / 행간${expected.lineHeight}px 필요`);
      paint(n,color);
    }
    if (slot) {
      const blocks=kids(slot).filter(visible),[message,phone]=blocks;
      const bulletMessage=message&&dialogBulletMessages.has(message.id);
      wrapper(slot,bulletMessage?rules.dialogBulletList.slotGap:spec.slotGap);
      if(blocks.length!==2||message?.type!=='FRAME'||(message.name!=='Title / Text'&&!bulletMessage)||phone?.type!=='INSTANCE'||phone.name!=='Title / Element')fail('DIALOG_PHONE_SLOT',slot,'Slot에는 상단 메시지 그룹 → 실제 Title / Element를 직계 배치하며 대표전화 래퍼를 추가하지 않습니다');
      if(message && !bulletMessage) {
        wrapper(message,spec.messageGap);
        const content=kids(message).filter(visible);
        if(content.length!==2||content.some(n=>n.type!=='TEXT')||content.map(n=>n.name).join('|')!=='Title|Text')fail('DIALOG_PHONE_MESSAGE',message,'상단 Title / Text에는 실제 Title Text와 본문 Text가 필요합니다');
        else phoneMessageGroups.add(message.id);
        textStyle(content[0],spec.title,rules.colors.primary);
        textStyle(content[1],spec.description,rules.colors.tertiary);
      }
      if(phone) {
        const label=phone;
        if(label.type!=='INSTANCE'||label.name!=='Title / Element'||label.parentId!==slot.id)fail('DIALOG_PHONE_GROUP',phone,'대표전화는 native Slot 직계의 실제 Title / Element이며 Title / Text 래퍼를 금지합니다');
        if(label) {
          for(const prefix of ['tooltip#','optional#','hasSuffix#'])if(Object.entries(label.componentProperties??{}).find(([k])=>k.startsWith(prefix))?.[1]?.value!==false)fail('DIALOG_PHONE_LABEL',label,'대표전화 tooltip·optional·hasSuffix는 false입니다');
          const texts=items.filter(t=>t.type==='TEXT'&&visible(t)&&within(t,a=>a.id===label.id));
          if(texts.length!==1||!/^대표전화\r?\n[^\p{L}]*\d[^\p{L}]*$/u.test(texts[0]?.characters??''))fail('DIALOG_PHONE_TEXT',label,'대표전화 + 줄바꿈 + 번호 목록을 실제 Text 하나에 구성합니다');
          for(const t of texts){
            textStyle(t,spec.phone,rules.colors.primary);
            if(t.hyperlink||(t.textDecoration??'NONE')!=='NONE'||t.segments?.some(s=>s.hyperlink||(s.textDecoration??'NONE')!=='NONE'))fail('DIALOG_PHONE_LINK',t,'대표전화에 임의 밑줄·하이퍼링크를 추가하지 않습니다');
          }
        }
      }
    }
    if (accordion) for (const [key,value] of Object.entries({type:'solid',variant:'standard',size:'small',expanded:'true'})) if (accordion.componentProperties?.[key]?.value!==value) fail('DIALOG_PHONE_ACCORDION',accordion,`자세히보기 Accordion ${key}=${value} 필요`);
    if (buttons && buttons.layoutPositioning==='ABSOLUTE') fail('DIALOG_PHONE_BUTTONS',buttons,'ButtonGroup은 Dialog 내부 일반 흐름입니다');
  }
  // Compare actual boundaries even when title and consent have different
  // Container parents. Do not merge or mutate Containers to satisfy this check.
  for (const body of items.filter(n => n.type === 'FRAME' && n.name === '## BODY' && visible(n))) {
    const flow = [];
    function flatten(n) {
      for (const c of kids(n).filter(c => visible(c) && c.layoutPositioning !== 'ABSOLUTE')) {
        if (c.type === 'FRAME') flatten(c); else flow.push(c);
      }
    }
    flatten(body);
    for (let i=0; i<flow.length-1; i++) {
      const a=flow[i], b=flow[i+1];
      if (a.name !== 'Title / Page' || b.name !== 'ConsentGroup') continue;
      if (a.parentId === b.parentId) spacing(map.get(a.parentId),24);
      else {
        const aa=a.absoluteBoundingBox, bb=b.absoluteBoundingBox;
        if (!aa || !bb) fail('TITLE_CONSENT_MEASURE',b,'분리된 제목/약관의 실제 경계 측정이 필요합니다');
        else if (!near(bb.y-aa.y-aa.height,24)) fail('TITLE_CONSENT_GAP',b,'Title / Page → ConsentGroup 실제 경계는24px입니다');
        checked.push({kind:'title-consent-boundary',nodeId:b.id,expected:24});
      }
    }
  }
  for (const footer of items.filter(n => n.type === 'SLOT' && n.name === 'FooterArea' && visible(n) && within(n,a=>a.type==='INSTANCE'&&a.name==='InputField'))) {
    if (items.some(n => n.type === 'INSTANCE' && /^TextList(?: \/|$)/.test(n.name) && visible(n) && within(n,a=>a.id===footer.id) && !within(n,a=>a.type==='INSTANCE'&&a.name==='Item / Footer'&&a.componentProperties?.variant?.value==='error'))) fail('INPUT_HINT_FOOTER',footer,'별도 설명 TextList는 InputField FooterArea 밖에서12px로 묶습니다');
  }
  if (rules.detachedComponents?.allowed === false) {
    for (const n of items) if (n.type === 'FRAME' && n.detachedInfo != null) fail('DETACHED_COMPONENT', n, 'detach 프레임 재사용 금지: 새 일반 Auto Layout 프레임으로 교체하고 하위 인스턴스·내용·토큰을 보존합니다');
  }
  for (const n of items) {
    if (!visible(n)) continue;
    if (n.type === 'INSTANCE' && !n.component?.key) fail('INSTANCE_KEY', n, '실제 원본 mainComponent key가 없습니다');
    if (n.type !== 'TEXT') continue;
    if (n.hasMissingFont) {
      const spec=rules.nativeStatusBarFontException,segments=n.segments??[];
      const accepted=spec&&segments.length>0&&segments.every(s=>s.fontName?.family===spec.fontFamily&&s.fontName?.style===spec.fontStyle)&&within(n,p=>p.type==='INSTANCE'&&p.name==='StatusBar'&&p.component?.key===spec.componentKey&&p.componentProperties?.variant?.value==='iOS'&&p.componentProperties?.mode?.value==='light');
      if(accepted)checked.push({kind:'accepted-native-status-font',nodeId:n.id,componentKey:spec.componentKey});
      else fail('MISSING_FONT', n, '누락 폰트가 있습니다');
    }
    const parent = map.get(n.parentId);
    if (parent?.name === 'Label' && n.name === '버튼명' && within(parent, p => p.type === 'INSTANCE' && ['BoxButton', 'TextButton'].includes(p.name))) {
      if (n.layoutSizingHorizontal !== 'HUG' || n.textAutoResize !== 'WIDTH_AND_HEIGHT') fail('CTA_HUG', n, 'Label 문구는 원형 가로 Hug / WIDTH_AND_HEIGHT여야 합니다');
    }
    if (within(n, p => p.name === 'StatusBar') || n.name === 'Bullet') continue;
    const value = (n.characters ?? '').trim();
    const numeric = /\d/.test(value) && /^[\d\s.,:;+/()%~−–—-]+$/.test(value);
    const fonts = rules.textLayerFonts;
    const family = value === '더미이미지' || numeric ? fonts.numeric : /\p{L}/u.test(value) ? fonts.withLetters : null;
    if (family) {
      const segments = n.segments ?? [];
      if (!segments.length || segments.some(s => s.fontName?.family !== family)) fail('FONT_FAMILY', n, `${value}: ${family} 필요`);
      if (segments.some(s => !s.textStyleId && !s.boundVariables?.fontFamily)) fail('FONT_BINDING', n, '텍스트 스타일 또는 fontFamily 변수 연결 필요');
    }
    let input = map.get(n.parentId);
    while (input && !(input.type === 'INSTANCE' && input.name === 'Item / Input')) input=map.get(input.parentId);
    if (numeric && input && within(input,a=>a.type==='INSTANCE'&&a.name==='InputField') && rules.inputNumeric?.itemVariants.includes(input.componentProperties?.variant?.value)) {
      const spec=rules.inputNumeric, segments=n.segments??[];
      if (!segments.length || segments.some(s=>styleKeys.get(s.textStyleId)!==spec.styleKey || s.fontName?.family!=='Pretendard' || s.fontName?.style!=='SemiBold')) fail('INPUT_NUMERIC_STYLE',n,'숫자 입력은 최신 Numeric md 스타일의 실제 Pretendard SemiBold와 Text Style 연결을 보존합니다');
      if (!segments.length || segments.some(s=>Object.entries(spec.bindings).some(([field,key])=>token(s.boundVariables?.[field])!==key))) fail('INPUT_NUMERIC_BINDINGS',n,'숫자 입력의 fontFamily·fontWeight·fontSize·lineHeight·letterSpacing 변수 연결이 필요합니다');
    }
  }
  // Page headings use the actual native page label, including its resolved typography mode.
  const pageTitleSpec = rules.pageTitleTypography;
  for (const heading of items.filter(n=>n.type==='INSTANCE'&&n.name==='Title / Page'&&visible(n))) {
    const labels=items.filter(n=>n.type==='INSTANCE'&&n.name==='Item / Label'&&n.componentProperties?.variant?.value==='page'&&visible(n)&&within(n,a=>a.id===heading.id));
    if (!labels.length) fail('PAGE_TITLE_LABEL',heading,'Title / Page에는 노출된 Item / Label (variant: page)이 필요합니다');
    for (const label of labels) {
      const titles=items.filter(n=>n.type==='TEXT'&&n.name==='Title'&&visible(n)&&within(n,a=>a.id===label.id));
      if (!titles.length) fail('PAGE_TITLE_LABEL',label,'page Label의 실제 Title Text가 필요합니다');
      for (const title of titles) {
        const segments=title.segments??[];
        if (!segments.length) fail('PAGE_TITLE_TYPOGRAPHY',title,'실제 Title 텍스트 구간이 필요합니다');
        for (const segment of segments) {
          const sizeVariable=vars.get(segment.boundVariables?.fontSize?.id);
          const modeId=title.resolvedVariableModes?.[sizeVariable?.collectionId];
          const mode=modeId===undefined?'Default':sizeVariable?.modes?.find(m=>m.modeId===modeId)?.name;
          const expected=pageTitleSpec.modes[mode];
          if (!expected||segment.fontName?.family!==pageTitleSpec.fontFamily||segment.fontName?.style!==pageTitleSpec.fontStyle||!near(segment.fontSize,expected.fontSize)||segment.lineHeight?.unit!=='PIXELS'||!near(segment.lineHeight.value,expected.lineHeight)) fail('PAGE_TITLE_TYPOGRAPHY',title,`Title / Page ${mode??'미확인 모드'}: KBFG Text Medium ${expected?.fontSize??24}px / 행간 ${expected?.lineHeight??34}px 필요, 실제 ${segment.fontSize}px`);
          if (styleKeys.get(segment.textStyleId)!==pageTitleSpec.styleKey||Object.entries(pageTitleSpec.bindings).some(([field,key])=>token(segment.boundVariables?.[field])!==key)) fail('PAGE_TITLE_STYLE_BINDINGS',title,'최신 Page 제목 Text Style과 fontFamily·fontSize·fontWeight·lineHeight·letterSpacing 변수 연결을 보존합니다');
        }
        checked.push({kind:'page-title-typography',nodeId:title.id});
      }
    }
  }
  // Approved dummy artwork is portable: its PNG SHA-1 is Figma's imageHash.
  // Real content images without the editable dummy label are outside this rule.
  for (const area of items.filter(n => n.name === 'Image Area' && visible(n))) {
    const labels = items.filter(n => n.type === 'TEXT' && n.characters === '더미이미지' && visible(n) && within(n, a => a.id === area.id));
    if (!labels.length) continue;
    const spec = rules.dummyImage;
    const label = labels[0], image = kids(area).find(n => n.type === 'INSTANCE' && n.name === 'ImageContainer');
    if (!spec) {fail('DUMMY_RULES', area, '최신 더미이미지 독립 명세가 필요합니다'); continue;}
    if (labels.length !== 1 || label.parentId !== area.id || !image || kids(area).length !== 2) fail('DUMMY_STRUCTURE', area, 'Image Area 직계에 native ImageContainer와 편집 가능한 더미이미지 TEXT만 필요합니다');
    if (area.layoutMode !== 'VERTICAL' || area.layoutSizingHorizontal !== 'FILL' || area.layoutSizingVertical !== 'HUG' || area.layoutPositioning === 'ABSOLUTE' || !near(area.itemSpacing,0) || !near(area.paddingTop,40) || !near(area.paddingBottom,40) || !near(area.paddingLeft,0) || !near(area.paddingRight,0) || (area.fills ?? []).length || (area.strokes ?? []).length) fail('DUMMY_AREA', area, 'Image Area는 Vertical Fill/Hug AUTO·padding40/0/40/0·gap0·배경/선 없음입니다');
    for (const field of ['paddingTop','paddingBottom']) if (token(area.boundVariables?.[field]) !== rules.spacing[40]) fail('DUMMY_PADDING_TOKEN', area, 'Image Area 상하40 spacing/6xl 연결 필요');
    if (image) {
      if (image.component?.key !== spec.componentKey || image.componentProperties?.ratio?.value !== '2:1' || image.layoutSizingHorizontal !== 'FILL' || image.layoutSizingVertical !== 'FIXED' || image.layoutPositioning === 'ABSOLUTE' || !near(image.width,area.width) || !near(image.height,image.width/2) || !near(area.height,image.height+80)) fail('DUMMY_IMAGE_LAYOUT', image, '최신 ImageContainer ratio2:1 Fill/Fixed와 Image Area 크기를 보존합니다');
      const p = image.fills?.[0];
      const matrixOk = Array.isArray(p?.imageTransform) && p.imageTransform.length === 2 && p.imageTransform.every((row,i) => row.length === 3 && row.every((v,j) => near(v,spec.imageTransform[i][j])));
      if (image.fills?.length !== 1 || p?.type !== 'IMAGE' || p.imageHash !== spec.imageHash || p.scaleMode !== 'CROP' || p.visible === false || !near(p.opacity ?? 1,1) || !near(p.scalingFactor,0.5) || !matrixOk || Object.values(p.filters ?? {}).some(v => !near(v,0))) fail('DUMMY_IMAGE_PAINT', image, '저장 원본 PNG·CROP·승인 imageTransform/scalingFactor를 보존합니다');
    }
    const segments = label.segments ?? [];
    const familyAlias = label.boundVariables?.fontFamily;
    if (!segments.length || segments.some(s => s.fontName?.family !== 'Pretendard' || s.fontName?.style !== 'SemiBold' || !near(s.fontSize,spec.fontSize) || s.lineHeight?.unit !== 'PERCENT' || !near(s.lineHeight.value,140) || !near(s.letterSpacing?.value,0)) || ![spec.fontFamilyVariableKey,...(spec.compatibleFontFamilyVariableKeys??[])].includes(token(Array.isArray(familyAlias)?familyAlias[0]:familyAlias))) fail('DUMMY_LABEL_FONT', label, '더미 라벨은 Pretendard SemiBold21·행간140%·자간0·원본 fontFamily 변수입니다');
    const f=label.fills?.[0], st=label.strokes?.[0];
    if (label.fills?.length !== 1 || f?.type !== 'SOLID' || f.visible === false || !near(f.opacity,0.4) || !near(f.color?.r,1) || !near(f.color?.g,0) || !near(f.color?.b,0) || label.strokes?.length !== 1 || st?.type !== 'SOLID' || st.visible === false || !near(st.opacity ?? 1,1) || !near(st.color?.r,1) || !near(st.color?.g,1) || !near(st.color?.b,1) || !near(label.strokeWeight,2) || label.strokeAlign !== 'OUTSIDE') fail('DUMMY_LABEL_PAINT', label, '더미 라벨 빨강40% Fill·흰색2px OUTSIDE Stroke 필요');
    if (label.layoutPositioning !== 'ABSOLUTE' || label.constraints?.horizontal !== 'CENTER' || label.constraints?.vertical !== 'CENTER' || label.textAutoResize !== 'WIDTH_AND_HEIGHT' || label.textAlignHorizontal !== 'CENTER' || Math.abs(label.x-(area.width-label.width)/2)>1 || Math.abs(label.y-(area.height-label.height)/2)>1) fail('DUMMY_LABEL_POSITION', label, '편집 가능한 더미 라벨은 ABSOLUTE·CENTER constraints·중앙 배치입니다');
    checked.push({kind:'approved-dummy-image',nodeId:area.id});
  }
  // Check authored groups; leave native component internals intact. Editable
  // Slot content is included, since these frames are assembled by the designer.
  function authored(n) {
    let p = map.get(n.parentId);
    while (p) {
      if (p.type === 'SLOT') return true;
      if (p.type === 'INSTANCE') return false;
      p = map.get(p.parentId);
    }
    return true;
  }
  // Check the rendered control, not its wrapper or an internal icon.
  // Match the KBDS notice box by component key, not a generic Container frame.
  const isNoticeBox = n => n.type==='INSTANCE' && n.component?.key==='0df90d13a00982e2875ae0d9286ac5c531de4351';
  const isCard = n => n.type==='INSTANCE' && /^Card(?: \/ (?:Surface|Basic|Container))?$/.test(n.name);
  for (const n of items.filter(n=>n.type==='INSTANCE' && visible(n))) {
    if (n.name==='AppBar' && !near(n.height,rules.appBarHeight))
      fail('APP_BAR_HEIGHT',n,'AppBar 자체 높이 '+rules.appBarHeight+'px 필요, 실제 '+n.height);
    if (['BoxButton','TextButton'].includes(n.name) && within(n,isCard) &&
        n.componentProperties?.variant?.value!==rules.cardButtonVariant)
      fail('CARD_BUTTON_VARIANT',n,'카드 안 '+n.name+'의 variant는 '+rules.cardButtonVariant+'입니다');
    if (/^TextList(?: \/ |$)/.test(n.name) && authored(n) && !inNotice(n) &&
        !(String(n.componentProperties?.size?.value)==='14' && within(n,isNoticeBox)) &&
        within(n,a=>['## BODY','Body'].includes(a.name)) &&
        !within(n,a=>isCard(a)||/^(Infobox|ConsentGroup|ConsentFinal|Item \/ Consent|Dialog)(?: \/ |$)/.test(a.name)) &&
        String(n.componentProperties?.size?.value)!==rules.bodyTextListSize)
      fail('BODY_TEXTLIST_SIZE',n,'본문 TextList의 size는 '+rules.bodyTextListSize+'입니다');
  }
  // Look through layout wrappers so the Page exception survives a 16px subgroup.
  const afterPageInfo = new Set();
  for (const body of items.filter(n=>n.type==='FRAME' && ['## BODY','Body'].includes(n.name) && visible(n))) {
    const flow=[];
    function collectBlocks(parent) {
      for (const c of kids(parent)) {
        if (!visible(c) || c.layoutPositioning==='ABSOLUTE') continue;
        if (c.type==='FRAME' && c.layoutMode==='VERTICAL' && kids(c).length) collectBlocks(c);
        else flow.push(c);
      }
    }
    collectBlocks(body);
    for (let i=1;i<flow.length;i++) {
      const a=flow[i-1], b=flow[i];
      let expected;
      if (a.name==='Title / Page' && b.name==='Infobox / Card') {
        afterPageInfo.add(b.id);
        expected=rules.pageToInfoboxCardGap;
      } else if (a.name==='Infobox / Card' && b.name==='Title / Section') {
        expected=afterPageInfo.has(a.id)?rules.pageInfoToSectionGap:rules.infoToSectionGap;
      } else continue;
      const aa=a.absoluteBoundingBox, bb=b.absoluteBoundingBox;
      if (aa && bb) {
        const actual=bb.y-aa.y-aa.height;
        if (!near(actual,expected)) fail('INFOBOX_BOUNDARY',b,a.name+' → '+b.name+': 실제 간격 '+actual+'px, 기준 '+expected+'px');
        checked.push({kind:'infobox-boundary',nodeId:b.id,expected,actual});
      } else if (a.parentId!==b.parentId) {
        fail('INFOBOX_BOUNDARY',b,'분리된 제목과 안내 카드의 실제 경계 측정이 필요합니다');
      }
      if (a.parentId!==b.parentId) {
        let owner=map.get(a.parentId);
        while (owner && owner.id!==body.id && !within(b,x=>x.id===owner.id))
          owner=map.get(owner.parentId);
        if (owner?.layoutMode==='VERTICAL') spacing(owner,expected,a.name+' → '+b.name);
      }
    }
  }
  // Only authored placement wrappers are renamed; published native internals stay intact.
  const buttonWrapperNames = new Set(rules.buttonWrappers.components);
  for (const n of items.filter(n => n.type === 'FRAME' && visible(n) && authored(n))) {
    if (n.name.includes(rules.buttonWrappers.deprecatedName)) fail('BUTTON_WRAPPER_NAME', n, '버튼 래퍼와 상위 조합명은 실제 컴포넌트명으로 판정합니다');
    const cs = kids(n).filter(c => visible(c) && c.layoutPositioning !== 'ABSOLUTE');
    if (buttonWrapperNames.has(n.name) && cs.length === 1 && cs[0].type === 'INSTANCE' && buttonWrapperNames.has(cs[0].name)) {
      if (n.name !== cs[0].name) fail('BUTTON_WRAPPER_NAME', n, '단일 버튼 래퍼는 실제 컴포넌트와 동일명이어야 합니다');
      if (!['VERTICAL', 'HORIZONTAL'].includes(n.layoutMode)) fail('BUTTON_WRAPPER_LAYOUT', n, '단일 버튼 래퍼는 Auto Layout이어야 합니다');
      checked.push({kind:'button-wrapper',nodeId:n.id,componentName:cs[0].name});
    }
  }
  // Loading more list entries uses the published Pagination more variant.
  const moreSpec=rules.morePagination,listGroupNames=new Set(['Data Block Group','Card Group','List Group','DataList Group']);
  const flow=n=>kids(n).filter(c=>visible(c)&&c.layoutPositioning!=='ABSOLUTE');
  for(const button of items.filter(n=>n.type==='INSTANCE'&&['BoxButton','TextButton'].includes(n.name)&&visible(n)&&authored(n))){
    if(!items.some(t=>t.type==='TEXT'&&visible(t)&&/^더\s*보기$/.test(t.characters??'')&&within(t,a=>a.id===button.id)))continue;
    let cursor=button;const seen=new Set();
    while(cursor&&!seen.has(cursor.id)){
      seen.add(cursor.id);const parent=map.get(cursor.parentId),siblings=flow(parent),prev=siblings[siblings.findIndex(n=>n.id===cursor.id)-1];
      if(prev&&listGroupNames.has(prev.name)){fail('MORE_COMPONENT',button,'목록 더보기는 BoxButton/TextButton 조합이 아닌 실제 Pagination / Basic의 more variant입니다');break;}
      if(parent?.type!=='FRAME')break;cursor=parent;
    }
  }
  for(const pagination of items.filter(n=>n.name===moreSpec.name&&visible(n)&&(n.componentProperties?.variant?.value===moreSpec.variant||items.some(t=>t.type==='TEXT'&&visible(t)&&/^더\s*보기$/.test(t.characters??'')&&within(t,a=>a.id===n.id))))){
    if(pagination.type!=='INSTANCE'){if(pagination.type==='FRAME'&&!flow(pagination).some(c=>c.type==='INSTANCE'&&c.name===moreSpec.name))fail('MORE_COMPONENT',pagination,'Pagination 이름의 일반 프레임으로 원형을 대신하지 않습니다');continue;}
    if(pagination.component?.key!==moreSpec.componentKey||pagination.componentProperties?.variant?.value!==moreSpec.variant)fail('MORE_COMPONENT',pagination,'실제 Pagination / Basic more 원형을 유지합니다');
    if(pagination.layoutSizingHorizontal!=='HUG'||pagination.layoutSizingVertical!=='HUG'||pagination.layoutPositioning!=='AUTO')fail('MORE_SIZING',pagination,'더보기 인스턴스는 가로·세로 Hug / AUTO입니다');
    const wrap=map.get(pagination.parentId),content=flow(wrap);
    if(wrap?.type!=='FRAME'||wrap.name!==moreSpec.name||wrap.layoutMode!=='VERTICAL'||wrap.layoutSizingHorizontal!=='FILL'||wrap.layoutSizingVertical!=='HUG'||wrap.layoutPositioning!=='AUTO'||wrap.counterAxisAlignItems!=='CENTER'||!near(wrap.itemSpacing,0)||['paddingTop','paddingRight','paddingBottom','paddingLeft'].some(k=>!near(wrap[k],0))||content.length!==1||content[0].id!==pagination.id)fail('MORE_WRAPPER',pagination,'동일명 Pagination / Basic 래퍼는 Vertical·Fill/Hug·중앙 정렬·AUTO·gap0·padding0입니다');
    const parent=map.get(wrap?.parentId),siblings=flow(parent),at=siblings.findIndex(n=>n.id===wrap?.id),list=siblings[at-1];
    if(!list||!listGroupNames.has(list.name)||siblings.length!==2||at!==1||parent?.name!==list.name+' / Pagination'||parent.layoutMode!=='VERTICAL'||parent.layoutSizingHorizontal!=='FILL'||parent.layoutSizingVertical!=='HUG'||parent.layoutPositioning!=='AUTO'||['paddingTop','paddingRight','paddingBottom','paddingLeft'].some(k=>!near(parent[k],0)))fail('MORE_LIST_GROUP',pagination,'목록 Group과 Pagination 래퍼를 실제 목록명 / Pagination으로 묶습니다');
    else{spacing(parent,moreSpec.listGap);if(list.absoluteBoundingBox&&wrap.absoluteBoundingBox&&!near(wrap.absoluteBoundingBox.y-list.absoluteBoundingBox.y-list.absoluteBoundingBox.height,moreSpec.listGap))fail('MORE_BOUNDARY',wrap,'목록 하단과 더보기 래퍼 상단의 실제 간격20px 필요');}
    const buttons=items.filter(n=>n.type==='INSTANCE'&&n.name==='TextButton'&&visible(n)&&within(n,a=>a.id===pagination.id));
    if(buttons.length!==1)fail('MORE_BUTTON',pagination,'원형 내부 TextButton 하나를 보존합니다');
    for(const button of buttons){for(const [key,value]of Object.entries({variant:'primary',size:'small'}))if(button.componentProperties?.[key]?.value!==value)fail('MORE_BUTTON',button,`내부 TextButton ${key}=${value} 필요`);for(const[prefix,value]of Object.entries({hasPrefix:true,hasSuffix:false,underline:false}))if(Object.entries(button.componentProperties??{}).find(([k])=>k.split('#')[0]===prefix)?.[1]?.value!==value)fail('MORE_BUTTON',button,`내부 TextButton ${prefix}=${value} 필요`);}
    const icons=items.filter(n=>n.type==='INSTANCE'&&n.name===moreSpec.iconName&&visible(n)&&within(n,a=>a.id===pagination.id));if(icons.length!==1||icons[0].component?.key!==moreSpec.iconKey)fail('MORE_ICON',pagination,'원형 line-plus 아이콘을 보존합니다');
    const labels=items.filter(n=>n.type==='TEXT'&&visible(n)&&within(n,a=>a.id===pagination.id));if(labels.length!==1||labels[0].characters!==moreSpec.label)fail('MORE_LABEL',pagination,'기본 더보기 문구를 유지합니다');
    for(const label of labels){if(!label.segments?.length||label.segments.some(s=>s.fontName?.family!=='KBFG Text'||s.fontName?.style!=='Medium'||!near(s.fontSize,14)||s.lineHeight?.unit!=='PIXELS'||!near(s.lineHeight.value,20)))fail('MORE_LABEL_STYLE',label,'더보기는 원형 KBFG Text Medium14·행간20입니다');paint(label,moreSpec.labelColor);}
    checked.push({kind:'more-pagination',nodeId:pagination.id});
  }
  for(const n of items.filter(n=>visible(n)&&authored(n))){
    if(rules.boxUi.nativeComponents.includes(n.name)&&n.type!=='INSTANCE')fail('BOX_COMPONENT',n,'native 컴포넌트 이름만 모방한 프레임은 허용하지 않습니다');
    if([rules.boxUi.dataFrame,rules.boxUi.textFrame].includes(n.name)&&n.type!=='FRAME')fail('BOX_FRAME',n,'Data Block·Text Box는 독립 Auto Layout 프레임으로 구성합니다');
  }
  for(const n of items.filter(n=>n.type==='FRAME'&&visible(n)&&authored(n)&&n.layoutMode==='HORIZONTAL')){
    const content=kids(n).filter(c=>visible(c)&&c.layoutPositioning!=='ABSOLUTE');
    if(!content.length)continue;
    if(n.name==='Title / TextButton'&&(n.layoutSizingHorizontal!=='FILL'||n.layoutSizingVertical!=='HUG'))fail('TITLE_BUTTON_SIZING',n,'Title / TextButton은 Horizontal Fill/Hug이며 방향 변경 후 sizing을 재설정합니다');
    if(content.some(c=>typeof c.y==='number'&&typeof c.height==='number'&&(c.y<-.1||c.y+c.height>n.height+.1)))fail('CONTENT_WRAPPER_HEIGHT',n,'콘텐츠 자식이 부모 높이 밖으로 넘칩니다. 초기화용1px Fixed 높이를 남기지 않습니다');
  }
  for(const n of items.filter(n=>n.type==='INSTANCE'&&n.name==='DataList'&&visible(n))){
    let p=map.get(n.parentId),card=null,group=null;
    while(p){if(!group&&p.type==='INSTANCE'&&p.name===rules.cardSlot.dataListGroupComponent)group=p;if(p.type==='INSTANCE'&&p.name==='Card / Surface'){card=p;break;}p=map.get(p.parentId);}
    if(!card||!authored(card))continue;
    if(!group||group.componentProperties?.variant?.value!==rules.cardSlot.dataListVariant||!within(n,a=>a.type==='SLOT'&&map.get(a.parentId)?.id===group.id))fail('CARD_DATALIST_GROUP_C',n,'Card 내부 DataList는 실제 Group-C(variant:dataList)의 Slot 안에 배치합니다');
    checked.push({kind:'card-datalist-group-c',nodeId:n.id,cardId:card.id});
  }
  const baselines=contract.cardSlotBaselines??[];
  if(!Array.isArray(baselines))fail('CONTRACT',root,'cardSlotBaselines는 편집 전 Card Slot 구조 배열입니다');
  function preserveCardChildren(parent,specs){
    if(!Array.isArray(specs)){fail('CONTRACT',parent,'보존 children은 이름·타입·선택적 children 배열입니다');return;}
    const actual=kids(parent);let cursor=0;
    for(const spec of specs){
      if(!spec||typeof spec.name!=='string'||typeof spec.type!=='string'){fail('CONTRACT',parent,'보존 구조의 name·type이 필요합니다');continue;}
      const i=actual.findIndex((n,index)=>index>=cursor&&n.name===spec.name&&n.type===spec.type);
      if(i<0){fail('CARD_SLOT_STRUCTURE',parent,`원형 구조 ${spec.name}(${spec.type}) 삭제·재명명·재부모화·순서 변경: 삭제하지 않고 눈을 끕니다`);continue;}
      cursor=i+1;if(spec.children!==undefined)preserveCardChildren(actual[i],spec.children);
    }
  }
  for(const baseline of Array.isArray(baselines)?baselines:[]){
    if(!baseline||!Array.isArray(baseline.path)||!baseline.path.length||baseline.path.some(p=>typeof p!=='string')){fail('CONTRACT',root,'cardSlotBaselines에는 정확한 Slot path가 필요합니다');continue;}
    const slot=one(baseline.path);if(!slot)continue;
    if(slot.type!=='SLOT'||slot.name!=='Slot'||map.get(slot.parentId)?.type!=='INSTANCE'||map.get(slot.parentId)?.name!=='Card / Surface'){fail('CONTRACT',slot,'보존 기준은 실제 Card / Surface 직계 Slot입니다');continue;}
    preserveCardChildren(slot,baseline.children);checked.push({kind:'card-slot-structure',nodeId:slot.id,includesHidden:true});
  }
  const stem = n => {const name=n.type === 'TEXT' ? 'Text' : n.type === 'INSTANCE' ? n.name.split(' / ')[0] : n.name;return name==='CheckBox'?'Checkbox':name;};
  const repeatable = new Set(['Text', 'TextList', 'InputField', 'DataList', 'Card', 'Data Block', 'Text Box', 'Radio', 'Checkbox', 'List', 'Accordion']);
  const boxUi=n=>n?.type==='INSTANCE'&&(/^(Infobox)(?: \/|$)/.test(n.name)||n.name==='Card / Surface')||n?.type==='FRAME'&&['Infobox Group','Data Block','Data Block Group','Text Box','Text Box Group','Card Group'].includes(n.name);
  // Preserve the data group and box group as whole UI units across Container
  // boundaries. Their native/internal spacing is a separate layer.
  for(const body of items.filter(n=>n.type==='FRAME'&&n.name==='## BODY'&&visible(n))){
    const flow=[];
    function blocks(n){for(const c of kids(n).filter(c=>visible(c)&&c.layoutPositioning!=='ABSOLUTE')){
      if(c.type==='FRAME'&&c.name!=='Title / DataList Group'&&!boxUi(c))blocks(c);else flow.push(c);
    }}
    blocks(body);
    for(let i=0;i<flow.length-1;i++){
      const a=flow[i],b=flow[i+1];if(a.name!=='Title / DataList Group'||!boxUi(b)||a.parentId===b.parentId)continue;
      const aa=a.absoluteBoundingBox,bb=b.absoluteBoundingBox;
      if(!aa||!bb)fail('DATA_BOX_MEASURE',b,'분리된 데이터 그룹/박스의 실제 경계 측정이 필요합니다');
      else if(!near(bb.y-aa.y-aa.height,rules.titleDataListToBoxGap))fail('DATA_BOX_GAP',b,'Title / DataList Group 다음 박스 UI의 실제 간격은32px입니다');
      checked.push({kind:'data-to-box-boundary',nodeId:b.id,expected:rules.titleDataListToBoxGap});
    }
  }
  const selectorName = n => n.type==='INSTANCE' && /^(Tab|Segment|SegmentedControl|Chip)(?: \/ .+)?$/.test(n.name) ? n.name.split(' / ')[0] : null;
  // Bottom-pinned consent is one composite. Detect flattened/renamed versions
  // as well, rather than checking only a group that already has the right name.
  const footers = items.filter(n => n.type === 'FRAME' && ['Footer', '## FOOTER'].includes(n.name));
  for (const footer of footers) {
    const hasConsent = items.some(n => n.type === 'INSTANCE' && ['ConsentFinal', 'ConsentGroup'].includes(n.name) && visible(n) && within(n, a => a.id === footer.id));
    if (hasConsent && kids(footer).filter(n => n.type === 'FRAME' && n.name === 'ConsentFinal / StickyButton' && visible(n)).length !== 1) fail('CONSENT_CTA_GROUP', footer, '하단 약관은 직계 ConsentFinal / StickyButton으로 실제 묶어야 합니다');
  }
  function consentComposite(n) {
    const cs = kids(n), parent = map.get(n.parentId);
    if (parent?.type !== 'FRAME' || !['Footer', '## FOOTER'].includes(parent.name)) fail('CONSENT_CTA_PARENT', n, 'ConsentFinal / StickyButton은 Footer의 직계 자식입니다');
    if (n.layoutMode !== 'VERTICAL' || n.layoutPositioning !== 'AUTO' || n.layoutSizingHorizontal !== 'FILL' || n.layoutSizingVertical !== 'HUG' || ['paddingTop','paddingRight','paddingBottom','paddingLeft'].some(p => !near(n[p],0))) fail('CONSENT_CTA_LAYOUT', n, '약관·CTA 그룹은 Vertical / Fill·Hug / AUTO / padding0입니다');
    if (cs.length !== 2 || cs[0].name !== 'ConsentFinal' || cs[0].type !== 'FRAME' || cs[1].name !== 'StickyButton' || cs[1].type !== 'INSTANCE') {fail('CONSENT_CTA', n, 'ConsentFinal 래퍼 → 실제 StickyButton 인스턴스 순서·구조 필요'); return;}
    spacing(n,24);
    const wrap=cs[0], native=kids(wrap), sticky=cs[1];
    if (wrap.layoutMode !== 'VERTICAL' || wrap.layoutPositioning !== 'AUTO' || wrap.layoutSizingHorizontal !== 'FILL' || wrap.layoutSizingVertical !== 'HUG' || !near(wrap.itemSpacing,0)) fail('CONSENT_CTA_WRAPPER', wrap, 'ConsentFinal 래퍼는 Vertical / Fill·Hug / AUTO / gap0입니다');
    for (const [field,value] of Object.entries({paddingTop:0,paddingRight:20,paddingBottom:0,paddingLeft:20})) {
      if (!near(wrap[field],value) || value && token(wrap.boundVariables?.[field]) !== rules.spacing[value]) fail('CONSENT_CTA_PADDING',wrap,`${field}: ${value}px 및 해당 spacing 토큰 필요`);
    }
    if (native.length !== 1 || native[0].type !== 'INSTANCE' || native[0].name !== 'ConsentFinal') fail('CONSENT_CTA_INSTANCE',wrap,'래퍼 안에 실제 ConsentFinal 인스턴스 1개 필요; ConsentGroup·수동 프레임으로 대체 금지');
    else if (native[0].layoutPositioning !== 'AUTO' || native[0].layoutSizingVertical !== 'HUG') fail('CONSENT_CTA_SIZING',native[0],'약관 인스턴스는 AUTO / 세로 Hug로 긴 문구를 수용합니다');
    if (sticky.layoutPositioning !== 'AUTO' || sticky.layoutSizingHorizontal !== 'FILL' || sticky.layoutSizingVertical !== 'HUG') fail('CONSENT_CTA_SIZING',sticky,'StickyButton은 AUTO / 가로 Fill·세로 Hug입니다');
  }
  for (const n of items) {
    if (n !== root && rules.englishLayerTypes.includes(n.type) && /[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(n.name) && authored(n))
      fail('LAYER_NAME_KO', n, n.name + ' → 실제 자식 구성에 맞는 영문 레이어명 필요');
  }
  for (const n of items.filter(n => n.type === 'FRAME' && authored(n) && visible(n))) {
    const cs = kids(n).filter(c => visible(c) && c.layoutPositioning !== 'ABSOLUTE');
    const queryControls=cs.length===3&&cs.every(c=>c.type==='INSTANCE')&&selectorName(cs[0])==='SegmentedControl'&&cs[1].name==='InputField'&&cs[2].name==='BoxButton';
    if(n.name==='Sorting Group')fail('DEPRECATED_GROUP_NAME',n,'Sorting Group 특례는 폐기됐습니다. 실제 구성으로 복합 부모명을 판정합니다');
    if(queryControls){
      if(n.name!=='SegmentedControl / Contents')fail('CONTENTS_NAME',n,'세 조회 컨트롤의 부모명은 SegmentedControl / Contents입니다');
      spacing(n,12);
    }
    const second=cs[1],nested=second?.type==='FRAME'?kids(second).filter(c=>visible(c)&&c.layoutPositioning!=='ABSOLUTE'):[];
    if(cs.length===2&&cs[0].type==='INSTANCE'&&!submainListGroups.has(second?.id)&&nested.length>=2&&new Set(nested.map(stem)).size>1&&n.name.includes(' / ')){
      const expected=stem(cs[0])+' / Contents';
      if(n.name!==expected)fail('COMPLEX_PARENT_NAME',n,'복합 콘텐츠를 포함하는 상위 부모명은 '+expected+'입니다. 자식 이름을 그대로 이어 붙이지 않습니다');
    }
    for (const selector of cs.filter(c=>selectorName(c)&&selectorName(c)!=='Tab')) {
      const prefix=selectorName(selector);
      if (n.layoutMode!=='VERTICAL'||n.layoutPositioning!=='AUTO'||n.layoutSizingHorizontal!=='FILL'||n.layoutSizingVertical!=='HUG'||!n.name.startsWith(`${prefix} / `)||cs[0]?.id!==selector.id||cs.length<2) fail('SELECTOR_CONTENT_GROUP',selector,'Segment·Chip은 후속 콘텐츠와 실제 Vertical / Fill·Hug / AUTO 복합 그룹으로 묶고 구조에 맞게 명명합니다');
    }
    if (n.name === 'ConsentFinal / StickyButton') consentComposite(n);
    if (!cs.length) continue;
    const hint=cs[1], fieldHint=cs[0]?.type==='INSTANCE'&&cs[0].name==='InputField'&&(hint?.name==='TextList Group'||hint?.type==='INSTANCE'&&stem(hint)==='TextList');
    if (fieldHint) {
      const name=hint.name==='TextList Group'?'InputField / TextList Group':'InputField / TextList';
      if (n.name!==name || cs.length!==2 || n.layoutMode!=='VERTICAL' || n.layoutSizingHorizontal!=='FILL' || n.layoutSizingVertical!=='HUG' || n.layoutPositioning!=='AUTO' || ['paddingTop','paddingRight','paddingBottom','paddingLeft'].some(p=>!near(n[p],0))) fail('INPUT_HINT_GROUP',n,'필드와 설명은 실제 '+name+' Vertical Fill/Hug AUTO padding0 복합 그룹입니다');
      spacing(n,12);
      if (hint.name==='TextList Group') spacing(hint,8);
      if (Object.entries(cs[0].componentProperties??{}).find(([k])=>k.startsWith('hasFooter#'))?.[1]?.value===true) fail('INPUT_HINT_FOOTER',cs[0],'별도 설명과 native FooterArea를 중복하지 않습니다');
    }
    if (n.name.endsWith(' Group') && !n.name.includes(' / ')) {
      const rawBase = n.name.slice(0, -6),base=rawBase==='CheckBox'?'Checkbox':rawBase;
      if (repeatable.has(base) && !(base==='List'&&submainListGroups.has(n.id)) && (cs.length < (dialogBulletGroups.has(n.id)?1:2) || cs.some(c => stem(c) !== base))) fail('GROUP_CONTENTS', n, `${n.name}은 실제 같은 항목의 복수만 포함해야 합니다`);
    }
    for (const base of repeatable) {
      // Native Card section instances are parts of one card, not repeated cards.
      const repeated = cs.filter(c => (c.type === 'TEXT' || c.type === 'INSTANCE' || c.type === 'FRAME') && stem(c) === base && !(base === 'Card' && c.type === 'INSTANCE' && /^Card \/ (Body|Header|Footer)(?: \/|$)/.test(c.name)));
      if (repeated.length > 1 && !((base==='Text'&&phoneMessageGroups.has(n.id))||(base==='List'&&additionalAuthContainers.has(n.id))) && n.name !== `${base} Group` && !(base==='Checkbox'&&n.name==='CheckBox Group') && !(base==='InputField'&&n.name==='InputField / Contents'&&cs.length===3&&stem(cs[0])==='InputField'&&cs[1].type==='INSTANCE'&&cs[1].name==='Divider / Horizontal'&&stem(cs[2])==='InputField')) fail('REPEAT_GROUP', n, `반복 ${base} ${repeated.length}개를 실제 ${base} Group으로 묶어야 합니다`);
    }
    if (cs.some(c => stem(c) === 'Text') && cs.some(c => c.name === 'TextList Group') && n.name !== 'Text / TextList Group') fail('MIXED_GROUP_NAME', n, 'Text와 TextList Group의 부모명은 Text / TextList Group입니다');
    if (n.name === 'Title / TextList Group' && !cs.some(c => c.name === 'TextList Group')) {
      const simplePair = cs.length === 2 && stem(cs[0]) === 'Title' && cs[1].type === 'INSTANCE';
      const expected = simplePair ? 'Title / ' + stem(cs[1]) : '실제 자식 구성에 맞게 부모명 재판정';
      fail('PARENT_NAME', n, n.name + ' → ' + expected);
    }
    if (n.name.startsWith('Title / ') && n.name !== 'Title / Contents' && cs.some(c => c.type === 'FRAME' && c.name === n.name)) fail('PARENT_NAME', n, '같은 Title 복합 그룹을 중첩한 상위 부모는 Title / Contents입니다');
    if (cs.some(c => c.name === 'Title / Section' || c.name === 'Title / Element') && cs.some(c => c.name.includes(' / ') && c.name !== 'Title / Section' && c.name !== 'Title / Element' && c.type === 'FRAME') && n.name.startsWith('Title / ') && n.name !== 'Title / Contents') fail('PARENT_NAME', n, '제목과 복합 콘텐츠의 부모명은 Title / Contents입니다');
    const uniformGap = {'InputField Group': 24, 'InputField / Contents':24};
    if (uniformGap[n.name] !== undefined) spacing(n, uniformGap[n.name]);
    if (['Radio Group','Checkbox Group','CheckBox Group'].includes(n.name)) {
      const g=rules.choiceGroupSpacing;
      const fieldGap=(field,expected)=>{
        if(!near(n[field],expected))fail('CHOICE_GAP',n,`${field}: ${expected}px 필요, 실제 ${n[field]}`);
        if(token(n.boundVariables?.[field])!==rules.spacing[expected])fail('CHOICE_GAP_TOKEN',n,`${field}: ${expected}px spacing 토큰 불일치`);
        checked.push({kind:'choice-gap',nodeId:n.id,field,expected});
      };
      if(n.layoutMode==='GRID'){fieldGap('gridRowGap',g.row);fieldGap('gridColumnGap',g.column);}
      else if(n.layoutMode==='VERTICAL')spacing(n,g.row);
      else if(n.layoutMode==='HORIZONTAL'){spacing(n,g.column);if(n.layoutWrap==='WRAP')fieldGap('counterAxisSpacing',g.row);}
      else fail('CHOICE_LAYOUT',n,'선택 그룹은 실제 Auto Layout/Grid로 배치합니다');
    }
    if (['Checkbox Group','CheckBox Group'].includes(n.name) && n.layoutMode==='HORIZONTAL' && n.layoutWrap==='WRAP' && (n.layoutSizingHorizontal!=='FILL'||n.layoutSizingVertical!=='HUG')) fail('CHECKBOX_WRAP_LAYOUT',n,'줄바꿈 Checkbox Group은 가로 Fill·세로 Hug로 제한 폭 안에 전체 항목을 노출합니다');
    const noticeSections = inNotice(n) && cs.length > 1 && cs.every(c => ['Title / TextList Group', 'Title / TextList'].includes(c.name));
    if (noticeSections) spacing(n, rules.notice.sectionGap);
    else if (cs.length > 1 && cs.every(c => c.name === 'Title / TextList Group')) spacing(n, 24);
    for (let i = 0; i < cs.length - 1; i++) {
      const a = cs[i], b = cs[i + 1]; let gap;
      if (['Title / Section', 'Title / Element'].includes(a.name)) gap = screenType === 'bottom-sheet' && (b.type === 'TEXT' || ['Text', 'Text Group', 'TextList Group'].includes(b.name)) ? 12 : 16;
      if (a.name==='Title / Element' && inNotice(n)) gap=rules.notice.titleElementGap;
      if (a.name==='Title / Element' && ['Radio Group','Checkbox Group','CheckBox Group'].includes(b.name)) gap=rules.choiceGroupSpacing.titleElement;
      if (a.name==='Title / Section' && b.name==='IconButton' && n.name==='Title / IconButton' && n.layoutMode==='HORIZONTAL') gap=8;
      if (a.name==='InputField Group' && (b.name==='TextList Group'||b.type==='INSTANCE'&&stem(b)==='TextList')) gap=24;
      if (a.name === 'Title / Page' && b.name === 'Image Area') gap = 0;
      if (a.name === 'Title / Page' && b.name === 'Infobox / Card') gap = rules.pageToInfoboxCardGap;
      if (['Image Area', 'ImageContainer', 'Infobox / Card'].includes(a.name)) gap = 24;
      if (a.name==='Infobox / Card' && b.name==='Title / Section')
        gap=(afterPageInfo.has(a.id) || cs[i-1]?.name==='Title / Page') ? rules.pageInfoToSectionGap : rules.infoToSectionGap;
      if (a.name === 'Chip / Basic') gap = b.name === 'Feedback' ? 24 : 8;
      if (a.name === 'Tab') {
        let first=b;const seen=new Set();
        while(first?.type==='FRAME'&&!seen.has(first.id)){seen.add(first.id);first=kids(first).find(c=>visible(c)&&c.layoutPositioning!=='ABSOLUTE');}
        gap=first?.type==='INSTANCE'&&first.name==='Infobox / Card'?16:24;
      }
      if (a.name === 'Feedback') gap = 40;
      if (a.name === 'Infobox / Solid' && ['InputField', 'InputField Group', 'Feedback'].includes(b.name)) gap = 24;
      if (a.name === 'Title / DataList Group' && boxUi(b)) gap = rules.titleDataListToBoxGap;
      if (gap !== undefined && ['VERTICAL', 'HORIZONTAL'].includes(n.layoutMode)) spacing(n, gap, `${a.name} → ${b.name}`);
    }
  }
  // Only compare a confirmed planning ID, never infer it from the design.
  if (contract.screenId !== undefined) {
    const id = contract.screenId;
    if (typeof id !== 'string' || !id.trim() || id === '-' || id.trim() !== id) {
      fail('CONTRACT', root, 'screenId에는 기획서에서 확정한 화면 ID만 입력합니다');
    } else if (!root.name.startsWith(id + '_')) {
      fail('SCREEN_ID', root, '기획 화면 ID ' + id + ', 실제 프레임명 ' + root.name);
    } else {
      checked.push({kind:'screen-id', nodeId:root.id, expected:id});
    }
  }
  // A verbatim copy of a planning typo still deserves review on its own.
  for (const n of items) {
    if (n.type !== 'TEXT' || !visible(n) || !n.characters) continue;
    const copy = n.characters;
    const korean = /[가-힣]/.test(copy);
    const suspect = /[ㄱ-ㅎㅏ-ㅣ]+|\uFFFD+|[,，]{2,}/g;
    let match;
    while ((match = suspect.exec(copy)) !== null) {
      const token = match[0];
      if (token[0] !== '\uFFFD' && !korean) continue;
      if (/^[ㄱ-ㅎㅏ-ㅣ]/.test(token) && token.length > 1) continue;
      const start = match.index;
      warnings.push({severity:'warning',code:'COPY_SUSPECT',nodeId:n.id,start,end:suspect.lastIndex,
        message:'문구 확인: '+copy.slice(Math.max(0,start-16),start)+'['+token+']'+copy.slice(suspect.lastIndex,suspect.lastIndex+16)});
    }
  }
  function checkHeaderActions(area, expected) {
    if (!Array.isArray(expected) || !expected.every(e => e && typeof (e.icon ?? e.text) === 'string' &&
        e.states && typeof e.states === 'object' && !Array.isArray(e.states))) {
      fail('CONTRACT', area, '헤더 버튼별 icon 또는 text와 states 필요');
      return;
    }
    const nodes = items.filter(x => visible(x) && within(x, a => a.id === area.id));
    const buttons = nodes.filter(x => x.type === 'INSTANCE' && Object.hasOwn(rules.headerButtons, x.name));
    if (!visible(area) || buttons.length !== expected.length) {
      fail('HEADER_COUNT', area, '헤더 버튼 수: 기획 '+expected.length+'개, 실제 '+buttons.length+'개 (영역 노출 '+visible(area)+')');
      return;
    }
    buttons.forEach((button, i) => {
      const kind = rules.headerButtons[button.name], target = expected[i];
      const parts = nodes.filter(x => x.id !== button.id && within(x, a => a.id === button.id));
      const labels = kind === 'icon' ? parts.filter(x => x.type === 'INSTANCE').map(x => x.name)
        : parts.filter(x => x.type === 'TEXT').map(x => x.characters);
      if (labels.length !== 1 || labels[0] !== target[kind])
        fail('HEADER_ACTION', button, '헤더 '+(i+1)+'번째 버튼 종류·순서 또는 내용 불일치: '+labels.join(', '));
      for (const [key, value] of Object.entries(target.states)) {
        if (button.componentProperties?.[key]?.value !== value)
          fail('HEADER_STATE', button, '헤더 '+(i+1)+'번째 버튼 '+key+' 상태 불일치');
      }
    });
    checked.push({kind:'headerActions',nodeId:area.id,count:buttons.length});
  }
  const requirements = contract.checks ?? [];
  if (!Array.isArray(requirements)) fail('CONTRACT', root, 'checks는 배열이어야 합니다');
  for (const rule of Array.isArray(requirements) ? requirements : []) {
    if (!Array.isArray(rule.path) || !rule.path.length || rule.path.some(p => typeof p !== 'string')) {fail('CONTRACT', root, '각 검사에 정확한 path 배열 필요'); continue;}
    const n = one(rule.path); if (!n) continue;
    if (rule.kind === 'headerActions') checkHeaderActions(n, rule.value);
    else if (rule.kind === 'fill' && typeof rule.tokenKey === 'string') paint(n, rule.tokenKey, rule.visible !== false);
    else if (rule.kind === 'gap' && Number.isFinite(rule.value)) spacing(n, rule.value);
    else if (rule.kind === 'text' && typeof rule.value === 'string') {
      if (n.type !== 'TEXT' || n.characters !== rule.value) fail('COPY', n, '기획 원문과 텍스트 불일치');
    } else if (rule.kind === 'instance' && typeof rule.key === 'string') {
      if (n.type !== 'INSTANCE' || n.component?.key !== rule.key) fail('COMPONENT', n, '선택한 최신 원형 key와 불일치');
    } else if (rule.kind === 'property' && typeof rule.property === 'string' && Object.hasOwn(rule, 'value')) {
      if (n.componentProperties?.[rule.property]?.value !== rule.value) fail('PROPERTY', n, `${rule.property} 공개 옵션 불일치`);
    } else if (rule.kind === 'layout' && typeof rule.field === 'string' && Object.hasOwn(rule, 'value')) {
      if (n[rule.field] !== rule.value) fail('LAYOUT', n, `${rule.field} 불일치`);
    } else if(rule.kind==='children'&&Array.isArray(rule.value)&&rule.value.every(v=>typeof v==='string')){
      const names=kids(n).filter(c=>visible(c)&&c.layoutPositioning!=='ABSOLUTE').map(c=>c.name);
      if(JSON.stringify(names)!==JSON.stringify(rule.value))fail('CHILDREN',n,'승인된 직계 자식의 수·이름·순서와 다릅니다');
    } else fail('CONTRACT', n, '지원하지 않거나 값이 빠진 검사입니다');
  }
  return {status: errors.length ? 'BLOCKED' : 'STRUCTURE_OK_REQUIRES_VISUAL_REVIEW', ruleVersion: rules.version,
    rootId: root.id, screenType, checked, errors, warnings, nodeCount: items.length};
}

function configCheck(config) {
  if (!config?.fileKey || (!config?.pageId && !config?.pageIdFromReceipt)) throw new Error('fileKey 및 pageId 필요');
  if (config.fileKey === '09eGMNTNnkE0CTxPdr7lnk') throw new Error('라이브러리는 제작 대상이 아닙니다');
}

export function screenAuditScript(config, contract = {}) {
  configCheck(config);
  if (!config.rootId || !config.pageId) throw new Error('pageId 및 rootId 필요');
  return `const snapshot = await (${collect.toString()})(figma, ${JSON.stringify({...config, offset: 0, limit: Number.MAX_SAFE_INTEGER})});\nreturn (${auditScreen.toString()})(snapshot, ${JSON.stringify(contract)}, ${JSON.stringify(screenRules)});`;
}

// Dedicated complex builds use this wrapper too. Build + one capture + audit
// execute in the same MCP call, without another round trip per rule or screen.
export function guardBuildScript(code, config, contract = {}) {
  configCheck(config);
  if (typeof code !== 'string' || !code.trim()) throw new Error('제작 스크립트 필요');
  return `async function buildRequestedScreen() {\n${code}\n}\n` +
    `const receipt = await buildRequestedScreen();\n` +
    `if (!receipt || receipt.error || ['PARTIAL_FAILURE','BLOCKED'].includes(receipt.status)) return {status:'BLOCKED', receipt, errors:[{code:'BUILD_FAILED',message:'실패한 제작은 완료할 수 없습니다'}]};\n` +
    `const rootIds = receipt.rootId ? [receipt.rootId] : (receipt.mapping ?? []).map(n => n.id);\n` +
    `if (!rootIds.length || rootIds.some(id => typeof id !== 'string')) return {status:'BLOCKED', receipt, errors:[{code:'ROOT_RECEIPT',message:'제작 반환값에 rootId 또는 mapping[].id 필요'}]};\n` +
    `const audits = [];\nfor (const rootId of [...new Set(rootIds)]) {\n` +
    `const snapshot = await (${collect.toString()})(figma, {...${JSON.stringify(config)}, pageId:${config.pageIdFromReceipt ? 'receipt.pageId' : JSON.stringify(config.pageId)}, rootId, offset:0, limit:Number.MAX_SAFE_INTEGER, skipPageSwitch:true});\n` +
    `audits.push((${auditScreen.toString()})(snapshot, ${JSON.stringify(contract)}, ${JSON.stringify(screenRules)}));\n}\n` +
    `return {status:audits.some(a => a.errors.length) ? 'BLOCKED_REQUIRES_FIX' : 'BUILT_REQUIRES_REVIEW', receipt, audits};`;
}

