/**
 * 비바토피아 에셋 허브 업로드 워커 (Cloudflare Workers)
 * - POST /auth   { code }                       → { name }
 * - POST /upload { code, page, group, title, note, prompt, seed, tool, link, fileName, fileType, fileData(base64) }
 *   1) main 브랜치에 파일 + archive/index.json 을 한 커밋으로 저장 (모두에게 공유)
 *   2) 올린 사람 브랜치 uploads/<이름> 을 main 으로 맞춤 (사람별 작업 기록)
 * 비밀값(환경변수, 저장소에 넣지 않음):
 *   GITHUB_TOKEN  : 이 저장소 contents:write 권한만 있는 fine-grained 토큰
 *   TEAM_CODES    : {"입장코드":"이름",...} JSON
 *   REPO          : "sieunthecreator/bibersam-character-library"
 *   ALLOWED_ORIGIN: "https://sieunthecreator.github.io"
 *   RATE_LIMITER  : (선택) Rate Limiting 바인딩. 있으면 IP·주소별 분당 횟수를 제한
 */
const PAGES = ['world', 'places', 'placechars', 'storyboard', 'service', 'audio'];
const MAX = 25 * 1024 * 1024;
// 받는 파일: 이미지·영상·음성·PDF. 스크립트가 실행될 수 있는 html·svg 등은 받지 않음
const TYPES = {
  image: ['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif', 'heic', 'bmp'],
  video: ['mp4', 'mov', 'webm', 'm4v'],
  audio: ['mp3', 'wav', 'm4a', 'aac', 'ogg', 'flac'],
  file: ['pdf'],
};
const SLUG = { '김햇살': 'haessal', '김홍완': 'hongwan', '최시은': 'sieun' };

export default {
  async fetch(req, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors } });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return json({ error: 'POST만 받아요' }, 405);
    const path = new URL(req.url).pathname.replace(/\/$/, '');
    if (env.RATE_LIMITER) { // 입장코드 확인보다 먼저: 코드 대입 시도도 막음
      const { success } = await env.RATE_LIMITER.limit({ key: `${path}:${req.headers.get('CF-Connecting-IP') || ''}` });
      if (!success) return json({ error: '잠시 뒤에 다시 시도해 주세요 (1분에 10번까지)' }, 429);
    }
    let body;
    try { body = Object(await req.json()); } catch { return json({ error: '요청 형식이 잘못됐어요' }, 400); }
    const codes = JSON.parse(env.TEAM_CODES || '{}');
    const code = String(body.code || '').trim().toLowerCase();
    const name = Object.hasOwn(codes, code) ? codes[code] : ''; // 'constructor' 같은 기본 속성 이름이 통과하지 않게
    if (!name) return json({ error: '입장코드를 다시 확인해 주세요' }, 401);
    if (path.endsWith('/auth')) return json({ name });
    if (!path.endsWith('/upload')) return json({ error: '없는 주소예요' }, 404);

    if (!PAGES.includes(body.page)) return json({ error: '페이지를 골라 주세요' }, 400);
    const title = String(body.title || '').trim().slice(0, 80);
    if (!title) return json({ error: '제목을 넣어 주세요' }, 400);
    if (!body.fileData && !body.link) return json({ error: '파일이나 링크를 넣어 주세요' }, 400);
    if (body.link && !/^https:\/\//.test(body.link)) return json({ error: '링크는 https 주소만 돼요' }, 400);

    const gh = (p, init = {}) => fetch(`https://api.github.com/repos/${env.REPO}${p}`, {
      ...init,
      headers: { Authorization: `Bearer ${env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'User-Agent': 'vivatopia-hub-uploader', 'Content-Type': 'application/json', ...(init.headers || {}) },
    }).then(async r => { const t = await r.text(); const j = t ? JSON.parse(t) : {}; if (!r.ok) { const e = new Error(j.message || r.status); e.status = r.status; throw e; } return j; });

    const now = new Date(Date.now() + 9 * 3600e3); // KST
    const date = now.toISOString().slice(0, 10);
    const id = `${body.page}-${now.toISOString().replace(/\D/g, '').slice(0, 14)}-${Math.random().toString(36).slice(2, 6)}`;
    let filePath = '', type = 'link';
    if (body.fileData) {
      if (typeof body.fileData !== 'string') return json({ error: '요청 형식이 잘못됐어요' }, 400);
      const size = Math.floor(body.fileData.length * 3 / 4);
      if (size > MAX) return json({ error: '25MB가 넘어요. 링크로 올려 주세요' }, 413);
      const ext = (String(body.fileName || '').match(/\.([a-z0-9]{2,5})$/i) || [, 'bin'])[1].toLowerCase();
      type = Object.keys(TYPES).find(t => TYPES[t].includes(ext));
      if (!type) return json({ error: '이미지·영상·음성·PDF만 올릴 수 있어요' }, 415);
      filePath = `archive/files/${body.page}/${id}.${ext}`;
    }
    const item = {
      id, page: body.page, group: String(body.group || '').slice(0, 40), title,
      note: String(body.note || '').slice(0, 400), prompt: String(body.prompt || '').slice(0, 6000),
      seed: String(body.seed || '').slice(0, 40), tool: String(body.tool || '').slice(0, 60),
      user: SLUG[name] || 'member', userName: name, date, type,
      file: filePath || '', link: body.link || '',
    };

    // main 에 한 커밋으로 저장 (동시에 올리면 3번까지 다시 시도)
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const ref = await gh('/git/ref/heads/main');
        const head = ref.object.sha;
        const commit = await gh(`/git/commits/${head}`);
        let index = { updatedAt: date, items: [] };
        try {
          const cur = await gh(`/contents/archive/index.json?ref=${head}`);
          index = JSON.parse(decodeURIComponent(escape(atob(cur.content.replace(/\n/g, '')))));
        } catch (e) { if (e.status !== 404) throw e; }
        index.items = [item, ...(index.items || [])];
        index.updatedAt = date;
        const tree = [];
        if (filePath) {
          const blob = await gh('/git/blobs', { method: 'POST', body: JSON.stringify({ content: body.fileData, encoding: 'base64' }) });
          tree.push({ path: filePath, mode: '100644', type: 'blob', sha: blob.sha });
        }
        tree.push({ path: 'archive/index.json', mode: '100644', type: 'blob', content: JSON.stringify(index, null, 2) + '\n' });
        const t = await gh('/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: commit.tree.sha, tree }) });
        const c = await gh('/git/commits', { method: 'POST', body: JSON.stringify({ message: `업로드: ${name} · ${body.page} · ${title}`, tree: t.sha, parents: [head] }) });
        await gh('/git/refs/heads/main', { method: 'PATCH', body: JSON.stringify({ sha: c.sha, force: false }) });
        // 사람별 브랜치 맞추기
        const br = `uploads/${SLUG[name] || 'member'}`;
        try { await gh(`/git/refs/heads/${br}`, { method: 'PATCH', body: JSON.stringify({ sha: c.sha, force: true }) }); }
        catch (e) { if (e.status === 422 || e.status === 404) await gh('/git/refs', { method: 'POST', body: JSON.stringify({ ref: `refs/heads/${br}`, sha: c.sha }) }); else throw e; }
        return json({ ok: true, item });
      } catch (e) {
        if (e.status === 422 && attempt < 2) continue; // main 이 그새 바뀜 → 다시
        return json({ error: '저장하지 못했어요: ' + e.message }, 502);
      }
    }
    return json({ error: '저장하지 못했어요' }, 502);
  },
};
