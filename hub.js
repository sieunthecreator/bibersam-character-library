/* 비바토피아 에셋 허브 — 한 화면 레이아웃 (2026-12-16) */
(() => {
  'use strict';
  const CFG = window.HUB_CONFIG || {};
  const CAT = window.TIO_CATALOG || { assets: [] };
  const PR = window.TIO_PROMPTS || {};
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ic = {
    grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
    person: '<circle cx="12" cy="5" r="2"/><path d="M12 7v7m0 0-3 6m3-6 3 6M7 10h10"/>',
    face: '<circle cx="12" cy="12" r="8.5"/><path d="M9 10h.01M15 10h.01M8.5 14.5c1.8 2 5.2 2 7 0"/>',
    smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c1.8 2.2 5.2 2.2 7 0M9 9.5v1M15 9.5v1"/>',
    folder: '<path d="M3 7V5h7l2 3h9v12H3V7Z"/>',
    prompt: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4M13 6l-2 12"/>',
    upload: '<path d="M12 16V4m0 0-5 5m5-5 5 5M4 20h16"/>',
    left: '<path d="m15 6-6 6 6 6"/>', right: '<path d="m9 6 6 6-6 6"/>',
    download: '<path d="M12 4v12m0 0-5-5m5 5 5-5M4 20h16"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4-4"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  };
  const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ic[n] || ic.image}</svg>`;

  /* ── 페이지 정의 ── */
  const LIB_CATS = [
    { id: 'original', label: '기준 시트 (맨몸)', icon: 'grid' },
    { id: 'teacher', label: '선생 의상', icon: 'person' },
    { id: 'student', label: '학생 의상', icon: 'face' },
    { id: 'npc', label: 'NPC 블렌더용', icon: 'person' },
    { id: 'expression', label: '표정', icon: 'smile' },
    { id: 'placeelement', label: '소품 (Props)', icon: 'grid' },
    { id: 'droneshow', label: '드론쇼', icon: 'grid' },
  ];
  const PAGES = [
    { id: 'library', label: '캐릭터 라이브러리' },
    { id: 'places', label: '어드벤처 놀이기구', groups: ['R01 프리즘 윙', 'R02 옥스 스프린트', 'R03 오로라 스핀', 'R04 크루즈 웨이크', 'R05 스타라이트 드롭', 'R06 볼트 이스케이프', 'R07 솔라 코스터', 'R08 타임 대시', 'R09 클라우드 바이킹', 'R10 라군 웨이브 러시', 'R11 스타라이트 곤돌라', 'R12 비바 디저트 스윙', 'R13 클라우드 집라인', 'R14 베리 버터플라이', 'R15 뮤직박스 레드 익스프레스'], kind: 'image', desc: '어드벤처 V2 개정시안: 서비스마다 비버샘이 타는 놀이기구 15종 (대표·정면·옆·뒤·위, 3D 모델)' },
    { id: 'storyboard', label: '스토리보드', groups: ['시퀀스 1', '시퀀스 2', '시퀀스 3', '시퀀스 4', '통합'], kind: 'board', desc: '4개 시퀀스와 통합본을 한 화면에서' },
    { id: 'service', label: '서비스 녹화', groups: ['1 종합 소개', '2 샘퀴즈', '3 샘보드', '4 샘포트', '5 차시 수업창', '6 문제은행', '7 실감형 과학관', '8 VR 역사 답사', '9 비바클래스'], kind: 'video', desc: '실제 비바샘 화면 녹화본' },
    { id: 'audio', label: '음악·효과음', groups: ['배경음악', '효과음', '내레이션'], kind: 'audio', desc: '영상에 쓸 음악과 효과음' },
    { id: 'logo', label: '로고·심벌', util: true },
    { id: 'oldworld', label: '이전 버전 (장소 중심)', groups: ['장소 확정 시안 (라이브러리)', '세계관 · 전체 조감도', '세계관 · 구역 배치', '세계관 · 세계관 카드뉴스', '세부 장소 · A V메인탑', '세부 장소 · B 차시 수업창', '세부 장소 · C 비바클래스', '세부 장소 · D 문제은행', '세부 장소 · E 샘보드', '세부 장소 · G 샘퀴즈', '세부 장소 · H 샘포트 출발 항구', '세부 장소 · I 과학관', '세부 장소 · J 역사', '세부 장소 · K 샘포트 휴양지', '세부 장소 · L 트램', '세부 장소 · 볼거리·배경', '장소별 캐릭터 · 1편 종합', '장소별 캐릭터 · 2편 샘퀴즈', '장소별 캐릭터 · 3편 샘보드', '장소별 캐릭터 · 4편 샘포트', '장소별 캐릭터 · 5편 차시 수업창', '장소별 캐릭터 · 6편 문제은행', '장소별 캐릭터 · 7편 과학관', '장소별 캐릭터 · 8편 역사', '장소별 캐릭터 · 9편 비바클래스', '장소별 캐릭터 · 비바연구소', '장소별 캐릭터 · 비바연수원타워', '장소별 캐릭터 · 레스토랑', '세부 장소 · 레스토랑 비바 코스요리'], kind: 'image', desc: '12/22 어드벤처 개정 전 장소 중심 시안 보관 (조감도·구역·장소별 캐릭터)' },
  ];

  /* ── 데이터 ── */
  const libAssets = (CAT.assets || []).map(a => ({ ...a, tags: a.tags || [], metadata: a.metadata || {} }));
  let archive = { items: [] };

  const st = {
    page: (location.hash.slice(1) || 'library'),
    cat: 'original', sub: 'all', q: '', pageNo: 1, sel: null, group: 'all', promptView: false,
  };
  if (!PAGES.some(p => p.id === st.page)) st.page = 'library';

  /* ── 공통 ── */
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 1800); };
  const copy = async text => { try { await navigator.clipboard.writeText(text); toast('복사했어요'); } catch { toast('복사하지 못했어요'); } };
  const appPrompt = a => { const k = a.promptKey || a.id; const v = (PR.applications || {})[k]; return typeof v === 'string' ? v : v?.text || ''; };
  const masterText = () => PR.master?.english || PR.master?.text || '';
  const lockText = () => PR.negative?.text || '';
  const fullPrompt = a => [appPrompt(a), lockText()].filter(Boolean).join('\n\n');
  const itemsOf = pid => archive.items.filter(i => i.page === pid);

  /* ── 상단 메뉴 ── */
  function renderTop() {
    $('#topnav').innerHTML = PAGES.map(p => {
      const n = p.id === 'library' ? libAssets.filter(a => LIB_CATS.some(c => c.id === a.category)).length : p.util ? '' : itemsOf(p.id).length;
      return `${p.id === 'logo' ? '<span class="divider" aria-hidden="true"></span>' : ''}<button type="button" data-page="${p.id}" ${st.page === p.id ? 'aria-current="page"' : ''}>${esc(p.label)}${n !== '' ? `<span class="n">${n}</span>` : ''}</button>`;
    }).join('');
    $('#topMeta').textContent = `업데이트 ${CAT.updatedAt || ''}`;
  }

  /* ── 라이브러리 ── */
  function libFiltered() {
    const q = st.q.trim().toLowerCase();
    return libAssets.filter(a => a.category === st.cat && (st.sub === 'all' || a.subcategory === st.sub) &&
      (!q || [a.title, a.description, a.subcategory, ...a.tags].join(' ').toLowerCase().includes(q)));
  }
  function renderLibSide() {
    const cnt = id => libAssets.filter(a => a.category === id).length;
    let h = '<p class="side-label">LIBRARY</p>';
    for (const c of LIB_CATS) {
      h += `<button type="button" class="side-item" data-cat="${c.id}" aria-current="${!st.promptView && st.cat === c.id}">${icon(c.icon)}<span>${c.label}</span><span class="n">${cnt(c.id)}</span></button>`;
      if (!st.promptView && st.cat === c.id) {
        const subs = [...new Set(libAssets.filter(a => a.category === c.id).map(a => a.subcategory).filter(Boolean))];
        if (subs.length > 1) h += [`<button type="button" class="side-sub" data-sub="all" aria-current="${st.sub === 'all'}">전체</button>`, ...subs.map(s => `<button type="button" class="side-sub" data-sub="${esc(s)}" aria-current="${st.sub === s}">${esc(s)}</button>`)].join('');
      }
    }
    h += `<hr><button type="button" class="side-item" data-prompt-view="1" aria-current="${st.promptView}">${icon('prompt')}<span>마스터 프롬프트</span></button>`;
    h += '<div class="side-foot"><strong>기준 시트가 기준이에요</strong>모든 의상·표정은 맨몸 기준 시트(선생 44% · 학생 50%)와 3D보송 확정 얼굴을 따라요.</div>';
    $('#side').innerHTML = h;
  }
  function cardsPerPage(box) {
    const w = box.clientWidth, h = box.clientHeight;
    const cols = Math.max(2, Math.floor((w + 14) / 250));
    const cardH = (w - 14 * (cols - 1)) / cols * 0.5625 + 52;
    const rows = Math.max(1, Math.floor((h + 14) / (cardH + 14)));
    return { cols, rows, per: cols * rows, cardH };
  }
  function renderGrid(list, mapCard, titleHtml) {
    $('#center').innerHTML = `${titleHtml}<div class="grid-wrap" id="gw"></div><div class="pager" id="pager"></div>`;
    const box = $('#gw');
    if (!list.length) { box.innerHTML = emptyHtml(); return; }
    const { cols, per, cardH } = cardsPerPage(box);
    const pages = Math.max(1, Math.ceil(list.length / per));
    st.pageNo = Math.min(st.pageNo, pages);
    const slice = list.slice((st.pageNo - 1) * per, st.pageNo * per);
    box.innerHTML = `<div class="grid" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-auto-rows:${cardH}px">${slice.map(mapCard).join('')}</div>`;
    $('#pager').innerHTML = `<span>${list.length}개 중 ${(st.pageNo - 1) * per + 1}–${Math.min(st.pageNo * per, list.length)}</span><span class="pg"><button type="button" data-pg="-1" aria-label="이전" ${st.pageNo <= 1 ? 'disabled' : ''}>${icon('left')}</button><span>${st.pageNo} / ${pages}</span><button type="button" data-pg="1" aria-label="다음" ${st.pageNo >= pages ? 'disabled' : ''}>${icon('right')}</button></span>`;
  }
  const libCard = a => `<button type="button" class="card" data-sel="${esc(a.id)}" aria-pressed="${st.sel === a.id}"><span class="thumb"><img src="${esc(a.thumbnail || a.src)}" alt="" loading="lazy"><span class="badge">${a.tags.includes('업스케일') ? 'X4 업스케일' : (a.src || '').split('.').pop().toUpperCase()}</span></span><span class="cap"><strong>${esc(a.title)}</strong><small>${esc(a.subcategory || '')}</small></span></button>`;
  function renderLibrary() {
    renderLibSide();
    $('#stage').classList.remove('no-detail');
    if (st.promptView) return renderMasterPrompt();
    const list = libFiltered();
    const cat = LIB_CATS.find(c => c.id === st.cat);
    if (!list.some(a => a.id === st.sel)) st.sel = list[0]?.id || null;
    renderGrid(list, libCard, `<div class="center-head"><div><h1>${esc(cat?.label || '')}</h1><p>${st.sub === 'all' ? '카드를 누르면 오른쪽에 영어 고정 프롬프트와 시드가 나와요' : esc(st.sub)}</p></div><label class="search">${icon('search')}<input id="q" type="search" placeholder="이름·태그 검색" value="${esc(st.q)}"></label></div>`);
    renderLibDetail();
  }
  function renderLibDetail() {
    const a = libAssets.find(x => x.id === st.sel);
    if (!a) { $('#detail').innerHTML = '<div class="d-empty">왼쪽에서 자료를 골라 주세요</div>'; return; }
    const m = a.metadata, p = appPrompt(a);
    const dl = (a.downloads || [{ label: '이미지 받기', href: a.src, filename: '' }]).map(d => `<a class="btn btn-dark" href="${esc(d.href)}" download="${esc(d.filename || '')}">${icon('download')}${esc(d.label)}</a>`).join('');
    $('#detail').innerHTML = `<div class="detail-scroll">
      <div class="preview" data-zoom="${esc(a.src)}"><img src="${esc(a.thumbnail || a.src)}" alt="${esc(a.title)}"></div>
      <div><h2 class="d-title">${esc(a.title)}</h2><p class="d-cat">${esc(LIB_CATS.find(c => c.id === a.category)?.label || '')} · ${esc(a.subcategory || '')}</p></div>
      ${a.description ? `<p class="d-desc">${esc(a.description)}</p>` : ''}
      <div class="row">${dl}</div>
      ${p ? `<section class="prompt-card"><div class="ph"><strong>고정 프롬프트 · EN</strong>${m.workingSeed != null ? `<button type="button" class="seed" data-copy="${esc(m.workingSeed)}" title="시드 복사">SEED ${esc(m.workingSeed)}</button>` : ''}</div><pre>${esc(p)}</pre><div class="row"><button type="button" class="btn btn-accent" data-copy-full="${esc(a.id)}">${icon('copy')}프롬프트 + 외형 고정 복사</button></div></section>` : '<p class="d-desc">이 자료는 참고용이라 고정 프롬프트가 없어요.</p>'}
      <dl class="meta"><dt>작업용 시드</dt><dd>${esc(m.workingSeed ?? '—')}</dd><dt>원본 생성 시드</dt><dd>${esc(m.seed ?? '힉스필드 NB3는 공개하지 않음')}</dd><dt>생성</dt><dd>${esc(m.model || '—')}</dd><dt>서비스</dt><dd>${esc(m.provider || '—')}</dd><dt>크기</dt><dd>${a.width && a.height ? `${a.width} × ${a.height}` : '—'}</dd><dt>날짜</dt><dd>${esc(m.createdAt || '—')}</dd><dt>내부 ID</dt><dd>${esc(m.internalId || a.id)}</dd></dl>
    </div>`;
  }
  function renderMasterPrompt() {
    $('#stage').classList.add('no-detail');
    $('#center').innerHTML = `<div class="center-head"><div><h1>마스터 프롬프트</h1><p>비버샘 외형을 고정하는 영어 프롬프트예요. 기준 시트 이미지와 함께 넣어 주세요.</p></div></div>
      <div style="flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:14px">
        <section class="prompt-card" style="min-height:0"><div class="ph"><strong>Master (EN)</strong>${CAT.workingSeed ? `<button type="button" class="seed" data-copy="${esc(CAT.workingSeed)}">SEED ${esc(CAT.workingSeed)}</button>` : ''}</div><pre style="max-height:none;flex:1">${esc(masterText())}</pre><div class="row"><button type="button" class="btn btn-accent" data-copy-text="master">${icon('copy')}마스터 복사</button></div></section>
        <section class="prompt-card" style="min-height:0"><div class="ph"><strong>Appearance lock (EN)</strong></div><pre style="max-height:none;flex:1">${esc(lockText())}</pre><div class="row"><button type="button" class="btn btn-line" data-copy-text="lock">${icon('copy')}외형 고정 복사</button></div></section>
      </div>`;
  }

  /* ── 에셋 아카이브 페이지 ── */
  function emptyHtml(groupLabel) {
    return `<div class="empty">${icon('folder')}<div><strong style="color:var(--ink)">${groupLabel ? esc(groupLabel) + ' — ' : ''}아직 올라온 자료가 없어요</strong>${CFG.uploadEndpoint ? '<br>아래 <b>자료 업로드</b>에서 입장코드를 넣고 올려 주세요.</div><button type="button" data-open-upload="1">자료 업로드 열기</button>' : '</div>'}</div>`;
  }
  function renderAssetSide(p) {
    const its = itemsOf(p.id);
    let h = `<p class="side-label">${esc(p.label)} 폴더</p>`;
    h += `<button type="button" class="side-item" data-group="all" aria-current="${st.group === 'all'}">${icon('folder')}<span>전체</span><span class="n">${its.length}</span></button>`;
    const groups = [...new Set([...p.groups, ...its.map(i => i.group).filter(Boolean)])];
    h += groups.map(g => `<button type="button" class="side-item" data-group="${esc(g)}" aria-current="${st.group === g}">${icon(p.kind === 'audio' ? 'music' : p.kind === 'video' ? 'video' : 'image')}<span>${esc(g)}</span><span class="n">${its.filter(i => i.group === g).length}</span></button>`).join('');
    h += `<div class="side-foot"><strong>함께 쓰는 자료실</strong>세 사람이 올린 자료가 모두 여기 모여요. 올린 사람과 날짜가 카드마다 붙어요.</div>`;
    $('#side').innerHTML = h;
  }
  const thumbOf = i => i.thumb || (i.type === 'image' ? i.file : '');
  const itemCard = i => `<button type="button" class="card" data-item="${esc(i.id)}" aria-pressed="${st.sel === i.id}"><span class="thumb">${thumbOf(i) ? `<img src="${esc(thumbOf(i))}" alt="" loading="lazy">` : icon(i.type === 'video' ? 'video' : i.type === 'audio' ? 'music' : 'link')}<span class="badge">${esc(i.group || '')}</span></span><span class="cap"><strong>${esc(i.title)}</strong><small>${esc(i.userName || '')} · ${esc(i.date || '')}</small></span></button>`;
  function renderAssetPage(p) {
    renderAssetSide(p);
    $('#stage').classList.remove('no-detail');
    const all = itemsOf(p.id);
    const list = st.group === 'all' ? all : all.filter(i => i.group === st.group);
    if (!list.some(i => i.id === st.sel)) st.sel = list[0]?.id || null;
    const head = `<div class="center-head"><div><h1>${esc(p.label)}${st.group !== 'all' ? ` · ${esc(st.group)}` : ''}</h1><p>${esc(p.desc)}</p></div></div>`;
    if (p.kind === 'board') {
      $('#center').innerHTML = `${head}<div class="board">${p.groups.map(g => {
        const its = all.filter(i => i.group === g);
        return `<section class="lane ${g === '통합' ? 'total' : ''}"><div class="lane-head"><strong>${esc(g)}</strong><small>${its.length}컷</small></div><div class="lane-body">${its.length ? its.map(i => `<button type="button" class="frame" data-item="${esc(i.id)}" aria-pressed="${st.sel === i.id}">${thumbOf(i) ? `<img src="${esc(thumbOf(i))}" alt="" loading="lazy">` : ''}<span>${esc(i.title)}</span></button>`).join('') : '<p class="lane-empty">아직 컷이 없어요</p>'}</div></section>`;
      }).join('')}</div>`;
    } else if (p.kind === 'audio') {
      $('#center').innerHTML = `${head}<div class="grid-wrap">${list.length ? `<div class="tracks">${list.map(i => `<button type="button" class="track" data-item="${esc(i.id)}" aria-pressed="${st.sel === i.id}"><span class="ic">${icon('music')}</span><span><strong>${esc(i.title)}</strong><small>${esc(i.group)} · ${esc(i.userName || '')} · ${esc(i.date || '')}</small></span><span class="chips"><span>${esc((i.file || '').split('.').pop().toUpperCase() || '링크')}</span></span></button>`).join('')}</div>` : emptyHtml(st.group !== 'all' ? st.group : '')}</div>`;
    } else {
      renderGrid(list, itemCard, head);
      if (!list.length) $('#gw').innerHTML = emptyHtml(st.group !== 'all' ? st.group : '');
    }
    renderItemDetail();
  }
  function renderItemDetail() {
    const i = archive.items.find(x => x.id === st.sel);
    if (!i) { $('#detail').innerHTML = '<div class="d-empty">자료를 고르면 여기에서 크게 보고 받을 수 있어요</div>'; return; }
    const media = i.type === 'video' && i.file ? `<video src="${esc(i.file)}" controls preload="metadata"></video>`
      : i.type === 'audio' && i.file ? `<audio src="${esc(i.file)}" controls preload="metadata"></audio>`
      : thumbOf(i) ? `<img src="${esc(thumbOf(i))}" alt="">` : icon('link');
    $('#detail').innerHTML = `<div class="detail-scroll">
      <div class="preview" ${i.type === 'image' && i.file ? `data-zoom="${esc(i.file)}"` : ''}>${media}</div>
      <div><h2 class="d-title">${esc(i.title)}</h2><p class="d-cat">${esc(PAGES.find(p => p.id === i.page)?.label || '')} · ${esc(i.group || '')}</p></div>
      ${i.note ? `<p class="d-desc">${esc(i.note)}</p>` : ''}
      <div class="row">${i.file ? `<a class="btn btn-dark" href="${esc(i.file)}" download>${icon('download')}파일 받기</a>` : ''}${i.link ? `<a class="btn btn-line" href="${esc(i.link)}" target="_blank" rel="noopener">${icon('link')}링크 열기</a>` : ''}</div>
      ${i.prompt ? `<section class="prompt-card"><div class="ph"><strong>고정 프롬프트 · EN</strong>${i.seed ? `<button type="button" class="seed" data-copy="${esc(i.seed)}">SEED ${esc(i.seed)}</button>` : ''}</div><pre>${esc(i.prompt)}</pre><div class="row"><button type="button" class="btn btn-accent" data-copy="${esc(i.prompt)}">${icon('copy')}프롬프트 복사</button></div></section>` : ''}
      <dl class="meta"><dt>올린 사람</dt><dd>${esc(i.userName || '—')}</dd><dt>날짜</dt><dd>${esc(i.date || '—')}</dd><dt>시드</dt><dd>${esc(i.seed || '—')}</dd><dt>도구</dt><dd>${esc(i.tool || '—')}</dd></dl>
    </div>`;
  }

  /* ── 로고·심벌 ── */
  function renderLogo() {
    $('#stage').classList.add('no-detail');
    const B = './assets/brand/';
    const dl = (f, l) => `<a class="btn btn-line" href="${B}${f}" download>${icon('download')}${l}</a>`;
    $('#side').innerHTML = `<p class="side-label">BRAND</p><button type="button" class="side-item" aria-current="true">${icon('grid')}<span>로고·심벌</span></button><div class="side-foot"><strong>비바샘 신규 BI (12/18)</strong>비상교육 강가연 CP님이 보내 주신 신규 로고예요. 이전 로고는 쓰지 않아요. 로고는 모양·색·비율을 바꾸지 말고 원본 그대로 써 주세요.</div>`;
    $('#center').innerHTML = `<div class="center-head"><div><h1>로고·심벌</h1><p>비바샘 신규 BI · 원본 파일 그대로 사용</p></div></div>
      <div style="display:grid;grid-template-columns:minmax(0,1fr);gap:24px;max-width:1100px;min-width:0">
        <div style="background:#fff;border:1px solid var(--line,#E5E7EB);border-radius:12px;padding:48px"><img src="${B}vivasam_BI_RGB.png" alt="비바샘 신규 BI" style="width:100%;height:auto;display:block"></div>
        <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
          <span style="display:inline-flex;align-items:center;gap:8px"><i style="width:28px;height:28px;border-radius:6px;background:#0017BC;display:inline-block"></i>남색 #0017BC</span>
          <span style="display:inline-flex;align-items:center;gap:8px"><i style="width:28px;height:28px;border-radius:6px;background:#0088FF;display:inline-block"></i>하늘색 #0088FF</span>
          <span style="color:var(--muted,#6B7280)">(PNG에서 뽑은 색이에요. 정확한 값은 PDF·AI 원본 기준)</span>
        </div>
        <div class="row" style="display:flex;gap:8px;flex-wrap:wrap">${dl('vivasam_BI_RGB.png','PNG (RGB)')}${dl('vivasam_BI_RGB.pdf','PDF (RGB)')}${dl('vivasam_BI_CMYK.pdf','PDF (CMYK·인쇄)')}${dl('vivasam_wordmark_RGB.ai','AI (RGB)')}${dl('vivasam_wordmark_CMYK.ai','AI (CMYK)')}</div>
      </div>`;
  }

  /* ── 업로드 시트 ── */
  let session = null; // { code, name }
  function renderUpload() {
    const box = $('#sheetInner');
    if (!session) {
      box.innerHTML = `<div class="sheet-head"><div><h2>자료 업로드</h2><p>팀 입장코드를 넣으면 업로드 화면이 열려요. 올린 자료는 메인 사이트와 내 작업 브랜치에 함께 저장되어 세 사람이 같이 봐요.</p></div><button type="button" class="btn btn-line" data-close-upload="1">닫기</button></div>
        <form id="codeForm" class="code-row"><label class="field" style="flex:1">입장코드<input id="code" type="password" autocomplete="off" placeholder="팀 입장코드" required></label><button class="btn btn-dark" style="align-self:flex-end">입장</button></form><p class="err" id="codeErr"></p>`;
      $('#code').focus();
      return;
    }
    const opts = PAGES.filter(p => !p.util && p.id !== 'library');
    const cur = opts.find(p => p.id === st.page) || opts[0];
    box.innerHTML = `<div class="sheet-head"><div><h2>자료 업로드 <span class="who">${esc(session.name)} 님</span></h2><p>파일은 25MB까지 바로 올릴 수 있어요. 더 큰 영상은 구글 드라이브 링크로 올려 주세요.</p></div><div class="row" style="flex:none"><button type="button" class="btn btn-line" data-logout="1">나가기</button><button type="button" class="btn btn-line" data-close-upload="1">닫기</button></div></div>
      ${CFG.uploadEndpoint ? '' : '<p class="notice" style="margin-bottom:14px">업로드 서버를 연결하는 중이에요. 연결되기 전에는 저장 버튼이 꺼져 있어요. (개발자 연결 대기)</p>'}
      <form id="upForm" class="form-grid">
        <label class="field">페이지<select id="upPage">${opts.map(p => `<option value="${p.id}" ${p.id === cur.id ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}</select></label>
        <label class="field">폴더<select id="upGroup"></select></label>
        <label class="field full">제목<input id="upTitle" required maxlength="80" placeholder="예: 시퀀스 2 · 샘퀴즈 경기장 입장 컷"></label>
        <label class="field full">메모<textarea id="upNote" rows="2" maxlength="400" placeholder="무엇인지, 어디에 쓰는지 짧게"></textarea></label>
        <label class="field">영어 고정 프롬프트 (있으면)<textarea id="upPrompt" rows="3" maxlength="6000"></textarea></label>
        <div class="form-grid" style="grid-template-columns:1fr;gap:14px"><label class="field">시드 (있으면)<input id="upSeed" maxlength="40"></label><label class="field">만든 도구<input id="upTool" maxlength="60" placeholder="예: 힉스필드 나노바나나 3"></label></div>
        <div class="field full"><span>파일 또는 링크</span><div class="drop" id="drop">여기에 파일을 끌어다 놓거나 <button type="button" class="btn btn-line" style="min-height:30px" data-pick="1">파일 고르기</button><input id="upFile" type="file" hidden accept=".png,.jpg,.jpeg,.webp,.gif,.avif,.heic,.bmp,.mp4,.mov,.webm,.m4v,.mp3,.wav,.m4a,.aac,.ogg,.flac,.pdf"><div id="fileName" style="margin-top:8px;font-weight:700;color:var(--ink)"></div></div><input id="upLink" type="url" placeholder="또는 링크 (구글 드라이브 등)" style="margin-top:8px;border:1px solid var(--line);border-radius:8px;padding:10px 12px"></div>
        <p class="err full" id="upErr"></p>
        <div class="full row"><button class="btn btn-accent" id="upSend" ${CFG.uploadEndpoint ? '' : 'disabled'}>${icon('upload')}올리기</button></div>
      </form>`;
    const fillGroups = () => { const p = PAGES.find(x => x.id === $('#upPage').value); $('#upGroup').innerHTML = p.groups.map(g => `<option>${esc(g)}</option>`).join(''); if (st.group !== 'all' && p.groups.includes(st.group)) $('#upGroup').value = st.group; };
    fillGroups(); $('#upPage').onchange = fillGroups;
    const drop = $('#drop'), fi = $('#upFile');
    const showName = () => { $('#fileName').textContent = fi.files[0] ? `${fi.files[0].name} · ${(fi.files[0].size / 1048576).toFixed(1)}MB` : ''; };
    fi.onchange = showName;
    drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); };
    drop.ondragleave = () => drop.classList.remove('over');
    drop.ondrop = e => { e.preventDefault(); drop.classList.remove('over'); if (e.dataTransfer.files[0]) { const dt = new DataTransfer(); dt.items.add(e.dataTransfer.files[0]); fi.files = dt.files; showName(); } };
  }
  // 업로드 서버(hub-config.js의 uploadEndpoint)가 연결되면 업로드 버튼이 다시 보여요
  if (CFG.uploadEndpoint) $('#uploadTab').style.display = '';
  function openUpload(open) {
    const sh = $('#uploadSheet'); sh.hidden = !open; $('#uploadTab').setAttribute('aria-expanded', String(open));
    if (open) renderUpload();
  }
  async function enter(code) {
    code = code.trim().toLowerCase();
    if (CFG.uploadEndpoint) {
      try {
        const r = await fetch(CFG.uploadEndpoint.replace(/\/$/, '') + '/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code }) });
        const j = await r.json();
        if (!r.ok) throw new Error(j.error || '입장코드를 다시 확인해 주세요');
        session = { code, name: j.name }; renderUpload(); return;
      } catch (e) { $('#codeErr').textContent = e.message; return; }
    }
    // 업로드 서버 연결 전: 입장코드는 서버에서만 확인해요(코드는 공개 페이지에 두지 않음)
    $('#codeErr').textContent = '업로드 서버 연결 전이에요. 연결되면 입장코드로 바로 들어올 수 있어요.';
  }
  const toB64 = f => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(f); });
  async function send() {
    const f = $('#upFile').files[0], link = $('#upLink').value.trim();
    const err = $('#upErr'); err.textContent = '';
    if (!f && !link) { err.textContent = '파일이나 링크 중 하나는 넣어 주세요'; return; }
    if (f && f.size > 25 * 1048576) { err.textContent = '25MB가 넘어요. 구글 드라이브 링크로 올려 주세요'; return; }
    const btn = $('#upSend'); btn.disabled = true; btn.textContent = '올리는 중…';
    try {
      const body = { code: session.code, page: $('#upPage').value, group: $('#upGroup').value, title: $('#upTitle').value.trim(), note: $('#upNote').value.trim(), prompt: $('#upPrompt').value.trim(), seed: $('#upSeed').value.trim(), tool: $('#upTool').value.trim(), link };
      if (f) { body.fileName = f.name; body.fileType = f.type; body.fileData = await toB64(f); }
      const r = await fetch(CFG.uploadEndpoint.replace(/\/$/, '') + '/upload', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || '올리지 못했어요');
      archive.items.unshift(j.item); toast('올렸어요. 1분 안에 모두에게 보여요');
      openUpload(false); st.page = body.page; st.group = body.group; st.sel = j.item.id; render();
    } catch (e) { err.textContent = e.message; btn.disabled = false; btn.innerHTML = `${icon('upload')}올리기`; }
  }

  /* ── 렌더 ── */
  function render() {
    renderTop();
    const p = PAGES.find(x => x.id === st.page);
    if (p.id === 'library') renderLibrary();
    else if (p.id === 'logo') renderLogo();
    else renderAssetPage(p);
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('button,[data-zoom]');
    if (!t) return;
    const d = t.dataset;
    if (d.page) { st.page = d.page; st.sel = null; st.group = 'all'; st.pageNo = 1; history.replaceState(null, '', '#' + d.page); render(); }
    else if (d.cat) { st.cat = d.cat; st.sub = 'all'; st.promptView = false; st.pageNo = 1; st.sel = null; render(); }
    else if (d.sub) { st.sub = d.sub; st.pageNo = 1; st.sel = null; render(); }
    else if (d.promptView) { st.promptView = true; render(); }
    else if (d.group) { st.group = d.group; st.pageNo = 1; st.sel = null; render(); }
    else if (d.pg) { st.pageNo += Number(d.pg); render(); }
    else if (d.sel) { st.sel = d.sel; document.querySelectorAll('[data-sel]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sel === st.sel))); renderLibDetail(); }
    else if (d.item) { st.sel = d.item; document.querySelectorAll('[data-item]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.item === st.sel))); renderItemDetail(); }
    else if (d.copyFull) copy(fullPrompt(libAssets.find(a => a.id === d.copyFull)));
    else if (d.copyText) copy(d.copyText === 'master' ? masterText() : lockText());
    else if (d.copy) copy(d.copy);
    else if (d.zoom) { const lb = document.createElement('div'); lb.className = 'lightbox'; lb.innerHTML = `<img src="${esc(d.zoom)}" alt="">`; lb.onclick = () => lb.remove(); document.body.appendChild(lb); }
    else if (d.openUpload) openUpload(true);
    else if (d.closeUpload) openUpload(false);
    else if (d.logout) { session = null; renderUpload(); }
    else if (d.pick) $('#upFile').click();
    else if (t.id === 'uploadTab') openUpload($('#uploadSheet').hidden);
  });
  document.addEventListener('submit', e => {
    e.preventDefault();
    if (e.target.id === 'codeForm') enter($('#code').value);
    if (e.target.id === 'upForm') send();
  });
  document.addEventListener('input', e => { if (e.target.id === 'q') { st.q = e.target.value; st.pageNo = 1; const pos = e.target.selectionStart; renderLibrary(); const q = $('#q'); q.focus(); q.setSelectionRange(pos, pos); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { document.querySelector('.lightbox')?.remove(); if (!$('#uploadSheet').hidden) openUpload(false); } });
  window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (PAGES.some(p => p.id === h) && h !== st.page) { st.page = h; st.sel = null; st.group = 'all'; st.pageNo = 1; render(); } });
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(render, 120); });

  render();
  fetch('./archive/index.json?t=' + Date.now()).then(r => r.ok ? r.json() : { items: [] }).then(j => { archive = j; render(); }).catch(() => {});
})();
