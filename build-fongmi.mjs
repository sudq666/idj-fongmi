// 生成 FongMi TV (最新版 QuickJS catvod) 兼容的 JS 爬虫 + 订阅配置
import fs from 'node:fs';
import path from 'node:path';

const OUT = process.argv[2] || './fongmi-out';
const BASE = process.env.SITE_BASE || 'https://RAW_BASE/spiders';
const ALL = process.env.ALL_TYPES === '1';
const plugins = JSON.parse(fs.readFileSync('./plugins.json', 'utf8'));
const shim = fs.readFileSync('./fongmi-shim.js', 'utf8');
const KEEP = process.env.KEEP_FILE || './keep-sites.json';
const keepSet = fs.existsSync(KEEP) ? new Set(JSON.parse(fs.readFileSync(KEEP, 'utf8'))) : null;
const list = plugins.filter(p =>
  (keepSet ? keepSet.has(p.manifest.id) : (ALL || ['video', 'shortdrama'].includes(p.manifest.type)))
);
fs.mkdirSync(path.join(OUT, 'spiders'), { recursive: true });

const HELPER = `
function __card(x, tid, tname) {
  const pic = __coverUrl(
    (x && (x.cover || x.pic)),
    (x && (x.coverTransform || x.posterTransform || x.imageTransform)),
    (x && (x.coverHeaders || x.imageHeaders || x.posterHeaders)),
    __SITE_KEY__
  );
  return {
    vod_id: String(x && x.id != null ? x.id : ''),
    vod_name: String((x && (x.title || x.name)) || '未命名'),
    vod_pic: pic,
    vod_remarks: String((x && (x.remarks || x.subtitle)) || ''),
    type_id: String(tid || ''),
    type_name: String(tname || ''),
  };
}
`;

const CLASS = `
export default class IdjSpider extends Spider {
  constructor() {
    super();
    try { __bindLocal(this.local); } catch (e) {}
  }
  __homeCache = null;
  __homeTime = 0;
  __cache = new Map();
  async __cached(key, ttl, fn) {
    const hit = this.__cache.get(key);
    if (hit && Date.now() - hit.t < ttl) return hit.v;
    const v = await fn();
    this.__cache.set(key, { t: Date.now(), v });
    if (this.__cache.size > 80) {
      const now = Date.now();
      for (const [k, e] of this.__cache) if (now - e.t > ttl) this.__cache.delete(k);
    }
    return v;
  }
  async __getHome() {
    const r = await __PLUGIN__.home();
    return r;
  }
  async homeContent(filter) {
    const r = await this.__getHome();
    const cls = (r && r.categories || []).map(c => ({ type_id: String(c.id), type_name: String(c.name) }));
    return { class: cls.length ? cls : [{ type_id: '__home', type_name: '首页' }] };
  }
  async homeVideoContent() {
    const r = await this.__getHome();
    let items = (r && r.items || []).slice();
    if (items.length < 20) {
      const cats = (r && r.categories || []).slice();
      const seen = new Set(items.map(x => String(x.id)));
      for (let ci = 0; ci < cats.length && items.length < 24; ci++) {
        try {
          const c = await __PLUGIN__.category({ id: cats[ci].id, page: 1 });
          for (const x of (c && c.items || [])) {
            const k = String(x && x.id);
            if (k && !seen.has(k)) { seen.add(k); items.push(x); }
          }
        } catch (e) {}
      }
    }
    return { list: items.slice(0, 60).map(x => __card(x, '__home', '推荐')) };
  }
  async categoryContent(tid, pg, filter, extend) {
    const id = (!tid || tid === '__home' || tid === 'home') ? '__home' : String(tid);
    const page = Number(pg) || 1;
    const r = await __PLUGIN__.category({ id, page });
    const items = (r && r.items || []).map(x => __card(x, id, ''));
    const prev = page > 1 ? this.__cache.get('cat|' + id + '|' + (page - 1)) : null;
    const same = prev && prev.length === items.length && prev.every((x, i) => x.vod_id === items[i].vod_id);
    const hasMore = Boolean(r && r.hasMore) && !same;
    this.__cache.set('cat|' + id + '|' + page, items.map(x => x.vod_id));
    return { page, pagecount: hasMore ? page + 1 : page, limit: items.length || 30, total: hasMore ? 9999 : items.length, list: items };
  }
  async searchContent(key, quick, pg) {
    const page = Number(pg) || 1;
    const kw = String(key || '');
    const r = await __PLUGIN__.search({ keyword: kw, page });
    return { list: (r && r.items || []).map(x => __card(x, '', '')) };
  }
  async detailContent(ids) {
    const id = String(Array.isArray(ids) ? ids[0] : ids);
    const d = await __PLUGIN__.detail({ id });
    const lines = (d && d.lines) || [];
    const from = lines.map(l => String(l.name || '默认').replace(/[\\$#]/g, ' ')).join('$$$');
    const urls = lines.map(l => (l.episodes || []).map(ep => {
      const eid = String(ep.id);
      const token = encodeURIComponent(eid === id ? id : id + '@@' + eid);
      return String(ep.name || '播放').replace(/[\\$#]/g, ' ') + '$' + token;
    }).join('#')).join('$$$');
    const pic = __coverUrl(
      (d && (d.cover || d.pic)),
      (d && (d.coverTransform || d.posterTransform || d.imageTransform)),
      (d && (d.coverHeaders || d.imageHeaders || d.posterHeaders)),
      __SITE_KEY__
    );
    return { list: [{
      vod_id: id,
      vod_name: String((d && d.title) || ''),
      vod_pic: pic,
      vod_content: String((d && d.desc) || ''),
      vod_play_from: from || '默认',
      vod_play_url: urls,
    }] };
  }
  async playerContent(flag, id, vipFlags) {
    const ck = 'play|' + String(flag || '') + '|' + String(id || '');
    const hit = this.__cache.get(ck);
    if (hit && Date.now() - hit.t < 15000) return hit.v;
    let raw = String(id || '');
    try { raw = decodeURIComponent(raw); } catch (e) {}
    let vid = raw, ep = raw;
    const i = raw.indexOf('@@');
    if (i >= 0) { vid = raw.slice(0, i); ep = raw.slice(i + 2); }
    const r = await __PLUGIN__.play({ episodeId: ep, id: vid });
    const streams = (r && r.streams) || (r && r.url ? [{ url: r.url, headers: r.headers }] : []);
    if (!streams.length) return { parse: 0, url: '' };
    let best = streams.find(s => /自动|auto|master/i.test(s.name || ''));
    if (!best) {
      let mx = -2;
      for (const s of streams) {
        const m = /(\\d{3,4})\\s*[pP]/.exec(s.name || '');
        const q = m ? parseInt(m[1], 10) : -1;
        if (q > mx) { mx = q; best = s; }
      }
    }
    if (!best) best = streams[0];
    const res = { parse: 0, url: String(best.url || ''), header: best.headers || {} };
    this.__cache.set(ck, { t: Date.now(), v: res });
    return res;
  }
  async proxy(params) {
    const p = params || {};
    const u = p.idju;
    if (!u) return [404, 'text/plain; charset=utf-8', 'missing image url', {}];
    let headers = {}, tf = null;
    try { headers = JSON.parse(p.idjh || '{}'); } catch (e) {}
    try { tf = JSON.parse(p.idjt || 'null'); } catch (e) {}
    try {
      const r = await this.net.req(u, { headers, buffer: 3, timeout: 15000 });
      if (r.error) return [404, 'text/plain; charset=utf-8', String(r.error), {}];
      let bytes = r.content instanceof ArrayBuffer ? new Uint8Array(r.content) : __u8(r.content == null ? '' : r.content);
      if (tf && tf.type) bytes = await __aesFast(bytes, tf);
      const mime = (tf && tf.type) ? __imageMime(bytes) : (r.contentType || __imageMime(bytes));
      const ab = (bytes.byteOffset === 0 && bytes.byteLength === bytes.buffer.byteLength) ? bytes.buffer : bytes.slice().buffer;
      return [200, mime, ab, { 'Cache-Control': 'public, max-age=86400' }];
    } catch (e) {
      return [404, 'text/plain; charset=utf-8', String(e && e.message || e), {}];
    }
  }
}
`;

let ok = 0;
const sites = [];
for (const p of list) {
  const id = p.manifest.id;
  let code = p.files['main.js'] || '';
  code = code.replace(/export\s+default\s+/, 'const __PLUGIN__ = ');
  const full = `import { Spider, net } from "catvod";\n${shim}\nconst __SITE_KEY__ = ${JSON.stringify(id)};\n${HELPER}\n${code}\n${CLASS}\n`;
  fs.writeFileSync(path.join(OUT, 'spiders', id + '.js'), full);
  sites.push({
    key: id,
    name: p.manifest.name,
    api: `${BASE}/${id}.js`,
    type: 3,
    searchable: 1,
    quickSearch: 1,
    changeable: 0,
  });
  ok++;
}
fs.writeFileSync(path.join(OUT, 'config.json'), JSON.stringify({ sites }, null, 2));
console.log(`generated ${ok} FongMi QuickJS spiders -> ${OUT}, sites=${sites.length}`);
