var MENU=[["기관소개",[["greeting","원장님 말씀"],["about","시설소개"]]],
["알림마당",[["notice","공지사항"],["announce","시설공고"],["newsletter","소식지"],["archive","기타자료"]]],
["생활·교육",[["program","프로그램"],["meal","급식소식"],["nutrition","영양교육"],["gallery","갤러리"]]],
["소통마당",[["free","자유게시판"],["suggest","건의게시판"],["qna","질문게시판"]]],
["후원",[["donate","후원안내"]]]];
var T={};MENU.forEach(function(g){g[1].forEach(function(m){T[m[0]]=m[1]})});
function P(a){return a.map(function(x,i){return {t:x[0],w:x[1],d:x[2],b:x[3]||"내용 예시입니다. 실제 내용으로 교체해 주세요."}})}
var B={
notice:{d:"애육원의 주요 소식을 안내합니다.",p:P([["[공지] 겨울철 생활 안전 수칙 안내","관리자","2026-11-28"],["[공지] 12월 후원 물품 접수 안내","관리자","2026-11-20"],["[공지] 2026년 하반기 운영 안내","관리자","2026-11-05"]])},
announce:{d:"입찰·채용·운영 관련 시설 공고입니다.",p:P([["[공고] 2027년 급식 식자재 납품업체 모집","관리자","2026-11-25"],["[공고] 생활교사 채용 공고","관리자","2026-11-10"]])},
newsletter:{d:"분기별 소식지를 확인하세요.",p:P([["2026년 가을호 소식지","관리자","2026-10-15","PDF 첨부 예시"],["2026년 여름호 소식지","관리자","2026-07-15","PDF 첨부 예시"]])},
archive:{d:"서식·규정·운영 자료 모음입니다.",p:P([["정보공개 서식 모음","관리자","2026-09-01"],["후원금 사용 내역 안내","관리자","2026-08-12"]])},
nutrition:{d:"아이들의 건강한 식습관을 위한 영양교육 자료입니다.",p:P([["편식 줄이는 우리 아이 식사 습관","영양사","2026-11-18"],["겨울철 면역력 높이는 제철 식품","영양사","2026-11-02"]])},
free:{d:"자유롭게 이야기를 나누는 공간입니다.",w:1,p:P([["애육원 선생님들께 감사합니다","방문자","2026-11-27"],["봉사활동 후기 남깁니다","자원봉사자","2026-11-15"]])},
suggest:{d:"더 나은 애육원을 위한 건의를 남겨 주세요.",w:1,p:P([["주차 공간 관련 건의","방문자","2026-11-22"]])},
qna:{d:"궁금한 점을 질문해 주세요.",w:1,p:P([["후원 영수증은 어떻게 받나요?","후원자","2026-11-24","후원 영수증은 신청 시 안내해 드립니다. (답변 예시)"],["봉사활동 신청은 어떻게 하나요?","방문자","2026-11-09","전화 또는 게시판으로 문의해 주세요. (답변 예시)"]])}};
function E(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function buildNav(){document.getElementById("nav").innerHTML=MENU.map(function(g){return '<div class="g"><button>'+g[0]+'</button><div class="dd">'+g[1].map(function(m){return '<a href="#'+m[0]+'">'+m[1]+'</a>'}).join("")+'</div></div>'}).join("")}
function shell(k,body){return '<div class="pg"><h1>'+T[k]+'</h1><div class="d">'+(k in B?B[k].d:"")+'</div>'+body+'</div>'}
function board(k,open){var b=B[k],h="";
if(open!=null){var p=b.p[open];return shell(k,'<div class="box"><h3>'+E(p.t)+'</h3><div class="sub">'+E(p.w)+' · '+p.d+'</div><p>'+E(p.b)+'</p><a class="btn s" href="#'+k+'">목록으로</a></div>')}
h+='<div class="wrap"><table><tr><th>번호</th><th>제목</th><th>작성자</th><th>날짜</th></tr>'+b.p.map(function(p,i){return '<tr class="r" onclick="show(\''+k+'\','+i+')"><td>'+(b.p.length-i)+'</td><td>'+E(p.t)+'</td><td>'+E(p.w)+'</td><td>'+p.d+'</td></tr>'}).join("")+'</table></div>';
if(b.w)h+='<div class="box" style="margin-top:20px"><h3>글쓰기</h3><label>작성자</label><input id="wn"><label>제목</label><input id="wt"><label>내용</label><textarea id="wb" rows="4"></textarea><button class="btn s" onclick="addPost(\''+k+'\')">등록</button><div class="note">데모 화면입니다. 실제 저장은 되지 않으며 새로고침하면 사라집니다. 실제 운영에는 서버와 데이터베이스 연결이 필요합니다.</div></div>';
return shell(k,h)}
function show(k,i){document.getElementById("app").innerHTML=board(k,i);window.scrollTo(0,0)}
function addPost(k){var t=document.getElementById("wt").value.trim();if(!t)return;var n=document.getElementById("wn").value.trim()||"익명";B[k].p.unshift({t:t,w:n,d:new Date().toISOString().slice(0,10),b:document.getElementById("wb").value});route()}
function home(){return '<section class="hero"><h1>아이들의 내일을 함께 키우는<br>논산애육원</h1><p>따뜻한 보호와 건강한 성장을 위해 사회복지법인 논산애육원이 함께합니다.</p><a class="btn" href="#donate">후원하기</a><a class="btn o" href="#about">시설소개</a></section>'+
'<div class="stats"><div class="stat"><b>1958년</b>설립</div><div class="stat"><b>아동양육시설</b>시설종별</div><div class="stat"><b>041-735-5309</b>대표전화</div><div class="stat"><b>강산동</b>논산시 득안대로</div></div>'+
'<h2 class="t">바로가기</h2><p class="sub">자주 찾는 메뉴입니다.</p><div class="grid">'+
[["greeting","💬","원장님 말씀","애육원의 인사말"],["about","🏠","시설소개","시설과 연혁 안내"],["program","🎨","프로그램","아이들의 성장 활동"],["meal","🍚","급식소식","이번 주 식단"],["gallery","📷","갤러리","따뜻한 일상의 순간"],["donate","💚","후원안내","함께하는 마음"]].map(function(c){return '<a class="card" href="#'+c[0]+'"><div class="i">'+c[1]+'</div><h3>'+c[2]+'</h3><p>'+c[3]+'</p></a>'}).join("")+'</div>'+
'<div class="two"><div><h2 class="t">공지사항</h2>'+list("notice")+'</div><div><h2 class="t">시설공고</h2>'+list("announce")+'</div></div>'}
function list(k){return '<div class="wrap"><table>'+B[k].p.slice(0,4).map(function(p,i){return '<tr class="r" onclick="show(\''+k+'\','+i+')"><td>'+E(p.t)+'</td><td>'+p.d+'</td></tr>'}).join("")+'</table></div>'}
var V={
home:home,
greeting:function(){return shell("greeting",'<div class="box"><h3>안녕하세요, 논산애육원을 찾아 주셔서 감사합니다.</h3><p>이 곳에 원장님의 인사말을 입력해 주세요. 아이들이 사랑 속에서 건강하게 자라도록 최선을 다하겠다는 약속과 후원자·지역사회에 대한 감사의 마음을 담을 수 있습니다.</p><p style="text-align:right"><b>사회복지법인 논산애육원 원장</b></p></div>')},
about:function(){return shell("about",'<div class="grid"><div class="card"><div class="i">🎯</div><h3>설립 목적</h3><p>보호가 필요한 아동의 안정적인 양육과 자립 지원</p></div><div class="card"><div class="i">🏫</div><h3>시설 현황</h3><p>생활관, 학습실, 급식실, 놀이공간 (예시)</p></div><div class="card"><div class="i">📍</div><h3>오시는 길</h3><p>충청남도 논산시 득안대로 1363 (강산동 62-7)<br>전화 041-735-5309 · 팩스 041-735-9030</p></div></div><h2 class="t">연혁</h2><div class="wrap"><table><tr><th>연도</th><th>내용</th></tr><tr><td>1958</td><td>논산애육원 설립</td></tr><tr><td>2026</td><td>홈페이지 개설</td></tr></table></div>')},
program:function(){return shell("program",'<div class="grid">'+[["📚","학습 지원","방과후 학습과 독서 활동"],["🎵","예체능","음악, 미술, 체육 활동"],["🌱","자립 준비","진로 상담과 직업 체험"],["🧸","정서 지원","심리 상담과 가족 연계"],["🚌","문화 체험","현장 학습과 지역 연계 행사"],["🤝","자원봉사","지역 봉사자 멘토링"]].map(function(c){return '<div class="card"><div class="i">'+c[0]+'</div><h3>'+c[1]+'</h3><p>'+c[2]+' (예시)</p></div>'}).join("")+'</div>')},
meal:function(){var m=[["월","잡곡밥 · 된장국 · 불고기 · 시금치나물"],["화","쌀밥 · 미역국 · 생선구이 · 깍두기"],["수","카레라이스 · 계란국 · 샐러드"],["목","보리밥 · 김치찌개 · 달걀말이"],["금","비빔밥 · 콩나물국 · 과일"]];return shell("meal",'<div class="wrap"><table><tr><th>요일</th><th>점심 식단 (예시)</th></tr>'+m.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join("")+'</table></div><div class="note">식단은 영양사가 매주 업데이트합니다.</div>')},
gallery:function(){var c=["#cfe8d8","#fbe3b8","#d7e3f7","#f6d5d5","#e4dcf4","#d9efe9"],e=["🎈","🌸","⚽","🎨","🎄","🚌"];return shell("gallery",'<div class="grid">'+e.map(function(x,i){return '<div class="card"><div class="tile" style="background:'+c[i]+'">'+x+'</div><h3>활동 사진 '+(i+1)+'</h3><p>2026-11-0'+(i+1)+'</p></div>'}).join("")+'</div><div class="note">실제 사진 업로드 기능은 서버 연결 후 추가할 수 있습니다.</div>')},
donate:function(){return shell("donate",
'<div class="donation-guide"><section class="box donation-section"><h2>자원봉사</h2><p>여러분이 지니고 있는 기술과 재능으로 아동들을 지원합니다.</p><ul><li><b>노력봉사</b> : 시설 내 청소, 환경미화 등의 봉사</li><li><b>학습봉사</b> : 아동의 특기나 학습 능력 향상을 위한 학습프로그램 지원</li><li><b>기타봉사</b> : 아동의 여가시간 활용을 위한 체육활동, 음악활동 등의 지원</li></ul><a href="#volunteer" class="donation-link">봉사 신청 안내 보기 →</a></section>'+
'<section class="box donation-section"><h2>결연후원</h2><p>개인이나 단체가 아동을 정기적으로 지원합니다.</p></section>'+
'<section class="box donation-section"><h2>시설후원</h2><p>논산애육원 내에서 행해지는 프로그램과 시설 재정을 지원합니다.</p></section></div>'+
'<section class="box donation-accounts" id="donation-accounts"><h2>후원계좌</h2><dl><div><dt>농협</dt><dd>461011-51-006574</dd></div><div><dt>국민</dt><dd>453-01-0336-422</dd></div><div><dt>우리</dt><dd>1005-302-459241</dd></div></dl><p>입금 전 계좌 정보를 기관에 확인해 주세요. 문의: 041-735-5309</p><p>후원금품의 연말정산 및 세금공제에 관해서는 기관에 문의해 주세요. 개인정보 제공 및 이용 동의가 필요할 수 있습니다.</p></section>'+
'<section class="box donation-form"><h2>후원 신청</h2><p class="note">데모 화면으로 실제 접수되지 않으며 입력 내용은 저장되지 않습니다. 온라인 결제 및 자동이체는 연결되지 않았습니다. 후원 신청은 전화 041-735-5309로 문의해 주세요.</p><div class="two"><div><label for="dn">이름</label><input id="dn"></div><div><label for="dp">연락처</label><input id="dp" inputmode="tel"></div></div><label for="dt">후원 유형</label><select id="dt"><option>결연후원</option><option>시설후원</option></select><label for="dm">남기실 말씀</label><textarea id="dm" rows="3"></textarea><button class="btn s" type="button" onclick="donate()">신청하기</button><div id="dr" role="status"></div></section>')}};
function donate(){var n=document.getElementById("dn").value.trim();document.getElementById("dr").textContent=n?n+"님, 데모 화면으로 실제 접수되지 않습니다. 후원 신청은 041-735-5309로 문의해 주세요.":"이름을 입력해 주세요."}
function route(){var k=(location.hash||"#home").slice(1);if(!(k in V)&&!(k in B))k="home";document.getElementById("app").innerHTML=(k in V)?V[k]():board(k);document.querySelector("nav").classList.remove("on");window.scrollTo(0,0)}
buildNav();window.addEventListener("hashchange",function(){route()});route();
