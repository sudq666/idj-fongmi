import { Spider, net } from "catvod";
// ==== idj1 host runtime shim for FongMi QuickJS (catvod) ====
const __idjStore = {};
const __idjCookie = {};
const __B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function __u8(s) { if (s instanceof Uint8Array) return s; if (s instanceof ArrayBuffer) return new Uint8Array(s); return new TextEncoder().encode(String(s == null ? '' : s)); }
function __str(u) { return new TextDecoder().decode(u); }
function __b64enc(u) {
  let out = '';
  for (let i = 0; i < u.length; i += 3) {
    const a = u[i], b = i + 1 < u.length ? u[i + 1] : 0, c = i + 2 < u.length ? u[i + 2] : 0;
    out += __B64[a >> 2] + __B64[((a & 3) << 4) | (b >> 4)] + (i + 1 < u.length ? __B64[((b & 15) << 2) | (c >> 6)] : '=') + (i + 2 < u.length ? __B64[c & 63] : '=');
  }
  return out;
}
function __b64dec(s) {
  const t = String(s == null ? '' : s).replace(/[\s-]/g, '').replace(/_/g, '/');
  const clean = t.replace(/[^A-Za-z0-9+/]/g, '');
  const out = new Uint8Array((clean.length * 3) >> 2);
  let p = 0;
  for (let i = 0; i < clean.length; i += 4) {
    const n = (clean.charCodeAt(i) < 128 ? __B64.indexOf(clean[i]) : 0) << 18 |
      (i + 1 < clean.length ? __B64.indexOf(clean[i + 1]) << 12 : 0) |
      (i + 2 < clean.length ? __B64.indexOf(clean[i + 2]) << 6 : 0) |
      (i + 3 < clean.length ? __B64.indexOf(clean[i + 3]) : 0);
    if (p < out.length) out[p++] = (n >> 16) & 255;
    if (p < out.length) out[p++] = (n >> 8) & 255;
    if (p < out.length) out[p++] = n & 255;
  }
  return out;
}
function __hexenc(u) { let s = ''; for (let i = 0; i < u.length; i++) s += (u[i] < 16 ? '0' : '') + u[i].toString(16); return s; }
function __hexdec(s) { const t = String(s || '').replace(/[^0-9a-fA-F]/g, ''); const u = new Uint8Array(t.length >> 1); for (let i = 0; i < u.length; i++) u[i] = parseInt(t.substr(i * 2, 2), 16); return u; }
function __bytes(x, enc) {
  if (x instanceof Uint8Array) return x;
  if (x instanceof ArrayBuffer) return new Uint8Array(x);
  const e = String(enc || 'utf8').toLowerCase();
  if (e === 'base64' || e === 'b64') return __b64dec(x);
  if (e === 'hex') return __hexdec(x);
  return __u8(x);
}
function __enc(u, enc) {
  const e = String(enc || 'utf8').toLowerCase();
  if (e === 'base64' || e === 'b64') return __b64enc(u);
  if (e === 'hex') return __hexenc(u);
  return __str(u);
}
if (typeof globalThis.atob === 'undefined') globalThis.atob = (s) => __str(__b64dec(s));
if (typeof globalThis.btoa === 'undefined') globalThis.btoa = (s) => __b64enc(__u8(s));

// ---- MD5 (pure JS) ----
function __md5(s) {
  const src = __u8(s), len = src.length, pad = ((len + 8 + 63) & ~63);
  const buf = new Uint8Array(pad); buf.set(src); buf[len] = 0x80;
  const bits = len * 8;
  buf[pad - 8] = bits & 255; buf[pad - 7] = (bits >>> 8) & 255; buf[pad - 6] = (bits >>> 16) & 255; buf[pad - 5] = (bits >>> 24) & 255;
  const K = new Uint32Array(64);
  for (let i = 0; i < 64; i++) K[i] = (Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0;
  const S = [7,12,17,22, 5,9,14,20, 4,11,16,23, 6,10,15,21];
  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  const rot = (x, n) => ((x << n) | (x >>> (32 - n))) >>> 0;
  for (let off = 0; off < pad; off += 64) {
    const M = new Uint32Array(16);
    for (let i = 0; i < 16; i++) M[i] = buf[off + i * 4] | (buf[off + i * 4 + 1] << 8) | (buf[off + i * 4 + 2] << 16) | (buf[off + i * 4 + 3] << 24);
    let A = a0, B = b0, C = c0, D = d0, a = a0, b = b0, c = c0, d = d0;
    for (let i = 0; i < 64; i++) {
      let F, g;
      if (i < 16) { F = (b & c) | (~b & d); g = i; }
      else if (i < 32) { F = (d & b) | (~d & c); g = (5 * i + 1) % 16; }
      else if (i < 48) { F = b ^ c ^ d; g = (3 * i + 5) % 16; }
      else { F = c ^ (b | ~d); g = (7 * i) % 16; }
      const t = (F + a + K[i] + M[g]) >>> 0;
      a = d; d = c; c = b; b = (b + rot(t, S[4 * (i >> 4) + (i % 4)])) >>> 0;
    }
    a0 = (a0 + a) >>> 0; b0 = (b0 + b) >>> 0; c0 = (c0 + c) >>> 0; d0 = (d0 + d) >>> 0;
  }
  const out = new Uint8Array(16);
  const w = [a0, b0, c0, d0];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) out[i * 4 + j] = (w[i] >>> (j * 8)) & 255;
  return __hexenc(out);
}

// ---- SHA-1 / SHA-256 / SHA-512 (pure JS) ----
function __sha1(s) {
  const src = __u8(s), len = src.length, pad = ((len + 9 + 63) & ~63);
  const b = new Uint8Array(pad); b.set(src); b[len] = 0x80;
  const bits = len * 8;
  for (let j = 0; j < 4; j++) b[pad - 8 + j] = (Math.floor(bits / 0x100000000) >>> (24 - 8 * j)) & 255;
  for (let j = 0; j < 4; j++) b[pad - 4 + j] = (bits >>> (24 - 8 * j)) & 255;
  let h = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0];
  const rot = (x, n) => ((x << n) | (x >>> (32 - n))) >>> 0;
  for (let off = 0; off < pad; off += 64) {
    const W = new Uint32Array(80);
    for (let i = 0; i < 16; i++) W[i] = (b[off + i * 4] << 24) | (b[off + i * 4 + 1] << 16) | (b[off + i * 4 + 2] << 8) | b[off + i * 4 + 3];
    for (let i = 16; i < 80; i++) W[i] = rot(W[i - 3] ^ W[i - 8] ^ W[i - 14] ^ W[i - 16], 1);
    let [a, bb, c, d, e] = h;
    for (let i = 0; i < 80; i++) {
      let f, k;
      if (i < 20) { f = (bb & c) | (~bb & d); k = 0x5a827999; }
      else if (i < 40) { f = bb ^ c ^ d; k = 0x6ed9eba1; }
      else if (i < 60) { f = (bb & c) | (bb & d) | (c & d); k = 0x8f1bbcdc; }
      else { f = bb ^ c ^ d; k = 0xca62c1d6; }
      const t = (rot(a, 5) + f + e + k + W[i]) >>> 0;
      e = d; d = c; c = rot(bb, 30); bb = a; a = t;
    }
    h = [(h[0] + a) >>> 0, (h[1] + bb) >>> 0, (h[2] + c) >>> 0, (h[3] + d) >>> 0, (h[4] + e) >>> 0];
  }
  return h.map(x => ('00000000' + x.toString(16)).slice(-8)).join('');
}
const __K256 = new Uint32Array([
  0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
  0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
  0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
  0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
  0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
  0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
  0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
  0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
]);
function __sha256(s) {
  const src = __u8(s), len = src.length, pad = ((len + 9 + 63) & ~63);
  const b = new Uint8Array(pad); b.set(src); b[len] = 0x80;
  const bits = len * 8;
  for (let j = 0; j < 4; j++) b[pad - 8 + j] = (Math.floor(bits / 0x100000000) >>> (24 - 8 * j)) & 255;
  for (let j = 0; j < 4; j++) b[pad - 4 + j] = (bits >>> (24 - 8 * j)) & 255;
  let h = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rr = (x, n) => (x >>> n) | (x << (32 - n));
  const W = new Uint32Array(64);
  for (let off = 0; off < pad; off += 64) {
    for (let i = 0; i < 16; i++) W[i] = (b[off + i * 4] << 24) | (b[off + i * 4 + 1] << 16) | (b[off + i * 4 + 2] << 8) | b[off + i * 4 + 3];
    for (let i = 16; i < 64; i++) W[i] = ((rr(W[i - 2], 17) ^ rr(W[i - 2], 19) ^ (W[i - 2] >>> 10)) + W[i - 7] + (rr(W[i - 15], 7) ^ rr(W[i - 15], 18) ^ (W[i - 15] >>> 3)) + W[i - 16]) >>> 0;
    let [a, bb, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (hh + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & f) ^ (~e & g)) + __K256[i] + W[i]) >>> 0;
      const t2 = ((rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) >>> 0;
      hh = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = bb; bb = a; a = (t1 + t2) >>> 0;
    }
    h = [(h[0]+a)>>>0,(h[1]+bb)>>>0,(h[2]+c)>>>0,(h[3]+d)>>>0,(h[4]+e)>>>0,(h[5]+f)>>>0,(h[6]+g)>>>0,(h[7]+hh)>>>0];
  }
  return h.map(x => ('00000000' + x.toString(16)).slice(-8)).join('');
}
function __sha512(s) {
  const MASK = (1n << 64n) - 1n;
  const src = __u8(s), len = src.length;
  const pad = Math.floor((len + 17 + 127) / 128) * 128;
  const b = new Uint8Array(pad); b.set(src); b[len] = 0x80;
  const bits = BigInt(len) * 8n;
  for (let i = 0; i < 8; i++) b[pad - 8 + i] = Number((bits >> BigInt(56 - 8 * i)) & 255n);
  const K = [
    0x428a2f98d728ae22n,0x7137449123ef65cdn,0xb5c0fbcfec4d3b2fn,0xe9b5dba58189dbbcn,0x3956c25bf348b538n,0x59f111f1b605d019n,0x923f82a4af194f9bn,0xab1c5ed5da6d8118n,0xd807aa98a3030242n,0x12835b0145706fben,0x243185be4ee4b28cn,0x550c7dc3d5ffb4e2n,0x72be5d74f27b896fn,0x80deb1fe3b1696b1n,0x9bdc06a725c71235n,0xc19bf174cf692694n,0xe49b69c19ef14ad2n,0xefbe4786384f25e3n,0xfc19dc68b8cd5b5n,0x240ca1cc77ac9c65n,0x2de92c6f592b0275n,0x4a7484aa6ea6e483n,0x5cb0a9dcbd41fbd4n,0x76f988da831153b5n,0x983e5152ee66dfabn,0xa831c66d2db43210n,0xb00327c898fb213fn,0xbf597fc7beef0ee4n,0xc6e00bf33da88fc2n,0xd5a79147930aa725n,0x6ca6351e003826fn,0x142929670a0e6e70n,0x27b70a8546d22ffcn,0x2e1b21385c26c926n,0x4d2c6dfc5ac42aedn,0x53380d139d95b3dfn,0x650a73548baf63den,0x766a0abb3c77b2a8n,0x81c2c92e47edaee6n,0x92722c851482353bn,0xa2bfe8a14cf10364n,0xa81a664bbc423001n,0xc24b8b70d0f89791n,0xc76c51a30654be30n,0xd192e819d6ef5218n,0xd69906245565a910n,0xf40e35855771202an,0x106aa07032bbd1b8n,0x19a4c116b8d2d0c8n,0x1e376c085141ab53n,0x2748774cdf8eeb99n,0x34b0bcb5e19b48a8n,0x391c0cb3c5c95a63n,0x4ed8aa4ae3418acbn,0x5b9cca4f7763e373n,0x682e6ff3d6b2b8a3n,0x748f82ee5defb2fcn,0x78a5636f43172f60n,0x84c87814a1f0ab72n,0x8cc702081a6439ecn,0x90befffa23631e28n,0xa4506cebde82bde9n,0xbef9a3f7b2c67915n,0xc67178f2e372532bn,0xca273eceea26619cn,0xd186b8c721c0c207n,0xeada7dd6cde0eb1en,0xf57d4f7fee6ed178n,0x6f067aa72176fban,0xa637dc5a2c898a6n,0x113f9804bef90daen,0x1b710b35131c471bn,0x28db77f523047d84n,0x32caab7b40c72493n,0x3c9ebe0a15c9bebcn,0x431d67c49c100d4cn,0x4cc5d4becb3e42b6n,0x597f299cfc657e2an,0x5fcb6fab3ad6faecn,0x6c44198c4a475817n
  ];
  let h = [0x6a09e667f3bcc908n,0xbb67ae8584caa73bn,0x3c6ef372fe94f82bn,0xa54ff53a5f1d36f1n,0x510e527fade682d1n,0x9b05688c2b3e6c1fn,0x1f83d9abfb41bd6bn,0x5be0cd19137e2179n];
  const rotr = (x, n) => ((x >> BigInt(n)) | (x << BigInt(64 - n))) & MASK;
  for (let off = 0; off < pad; off += 128) {
    const W = new Array(80);
    for (let i = 0; i < 16; i++) {
      let w = 0n;
      for (let j = 0; j < 8; j++) w = (w << 8n) | BigInt(b[off + i * 8 + j]);
      W[i] = w;
    }
    for (let i = 16; i < 80; i++) W[i] = (rotr(W[i-2],19) ^ rotr(W[i-2],61) ^ (W[i-2] >> 6n)) + W[i-7] + (rotr(W[i-15],1) ^ rotr(W[i-15],8) ^ (W[i-15] >> 7n)) + W[i-16] & MASK;
    let [a,bb,c,d,e,f,g,hh] = h;
    for (let i = 0; i < 80; i++) {
      const t1 = (hh + (rotr(e,14) ^ rotr(e,18) ^ rotr(e,41)) + ((e & f) ^ (~e & g)) + K[i] + W[i]) & MASK;
      const t2 = ((rotr(a,28) ^ rotr(a,34) ^ rotr(a,39)) + ((a & bb) ^ (a & c) ^ (bb & c))) & MASK;
      hh=g;g=f;f=e;e=(d+t1)&MASK;d=c;c=bb;bb=a;a=(t1+t2)&MASK;
    }
    h = [(h[0]+a)&MASK,(h[1]+bb)&MASK,(h[2]+c)&MASK,(h[3]+d)&MASK,(h[4]+e)&MASK,(h[5]+f)&MASK,(h[6]+g)&MASK,(h[7]+hh)&MASK];
  }
  return h.map(x => ("0000000000000000" + x.toString(16)).slice(-16)).join("");
}
function __hmac(alg, key, msg) {
  const blocks = alg === 'sha512' ? 128 : 64;
  const h = alg === 'sha1' ? __sha1 : alg === 'sha512' ? __sha512 : alg === 'md5' ? __md5 : __sha256;
  let k = __u8(key);
  if (k.length > blocks) k = __hexdec(h(String(key)));
  const pad = new Uint8Array(blocks); pad.set(k);
  const o = new Uint8Array(blocks), i = new Uint8Array(blocks);
  for (let j = 0; j < blocks; j++) { o[j] = pad[j] ^ 0x5c; i[j] = pad[j] ^ 0x36; }
  return h(__concat(o, __hexdec(h(__concat(i, __u8(msg))))));
}

// ---- AES (ECB/CBC, 128/192/256, PKCS7/none) ----
const __SBOX = __hexdec("637c777bf26b6fc53001672bfed7ab76ca82c97dfa5947f0add4a2af9ca472c0b7fd9326363ff7cc34a5e5f171d8311504c723c31896059a071280e2eb27b27509832c1a1b6e5aa0523bd6b329e32f8453d100ed20fcb15b6acbbe394a4c58cfd0efaafb434d338545f9027f503c9fa851a3408f929d38f5bcb6da2110fff3d2cd0c13ec5f974417c4a77e3d645d197360814fdc222a908846eeb814de5e0bdbe0323a0a4906245cc2d3ac629195e479e7c8376d8dd54ea96c56f4ea657aae08ba78252e1ca6b4c6e8dd741f4bbd8b8a703eb5664803f60e613557b986c11d9ee1f8981169d98e949b1e87e9ce5528df8ca1890dbfe6426841992d0fb054bb16");
const __INV = new Uint8Array(256); for (let i = 0; i < 256; i++) __INV[__SBOX[i]] = i;
const __RCON = [0x01,0x02,0x04,0x08,0x10,0x20,0x40,0x80,0x1b,0x36,0x6c,0xd8,0xab,0x4d];
function __xt(a) { return ((a << 1) ^ (a & 0x80 ? 0x1b : 0)) & 0xff; }
function __aesKey(key, nk) {
  const nr = nk + 6, rk = new Uint32Array(4 * (nr + 1));
  for (let i = 0; i < key.length; i += 4) rk[i >> 2] = (key[i] << 24) | (key[i + 1] << 16) | (key[i + 2] << 8) | key[i + 3];
  for (let i = nk; i < 4 * (nr + 1); i++) {
    let t = rk[i - 1];
    if (i % nk === 0) t = ((__SBOX[(t >>> 16) & 255] << 24) ^ (__RCON[i / nk - 1] << 24)) | (__SBOX[(t >>> 8) & 255] << 16) | (__SBOX[t & 255] << 8) | __SBOX[(t >>> 24) & 255];
    else if (nk > 6 && i % nk === 4) t = (__SBOX[(t >>> 24) & 255] << 24) | (__SBOX[(t >>> 16) & 255] << 16) | (__SBOX[(t >>> 8) & 255] << 8) | __SBOX[t & 255];
    rk[i] = (rk[i - nk] ^ t) >>> 0;
  }
  return { rk, nr };
}
function __aesKeyDec(key, nk) {
  const { rk, nr } = __aesKey(key, nk);
  const drk = new Uint32Array(rk.length);
  const gf = (x, y) => { let r = 0; for (let i = 0; i < 8; i++) { if (y & 1) r ^= x; x = __xt(x); y >>= 1; } return r; };
  const invWord = (w) => {
    const a = (w >>> 24) & 255, b = (w >>> 16) & 255, c = (w >>> 8) & 255, d = w & 255;
    return ((gf(a,14) ^ gf(b,11) ^ gf(c,13) ^ gf(d,9)) << 24) |
           ((gf(a,9) ^ gf(b,14) ^ gf(c,11) ^ gf(d,13)) << 16) |
           ((gf(a,13) ^ gf(b,9) ^ gf(c,14) ^ gf(d,11)) << 8) |
           (gf(a,11) ^ gf(b,13) ^ gf(c,9) ^ gf(d,14));
  };
  drk.set(rk);
  for (let r = 1; r < nr; r++) for (let c = 0; c < 4; c++) drk[r * 4 + c] = invWord(rk[r * 4 + c]);
  return { rk: drk, nr };
}
const __TD = new Uint32Array(1024);
(function(){
  const xt = (a) => ((a << 1) ^ (a & 0x80 ? 0x1b : 0)) & 255;
  const mul = (a, b) => { let r = 0; for (let i = 0; i < 8; i++) { if (b & 1) r ^= a; a = xt(a); b >>= 1; } return r; };
  for (let x = 0; x < 256; x++) {
    const y = __INV[x];
    const a = mul(y, 14), b = mul(y, 9), c = mul(y, 13), d = mul(y, 11);
    __TD[x * 4]     = (a << 24) | (b << 16) | (c << 8) | d;
    __TD[x * 4 + 1] = (d << 24) | (a << 16) | (b << 8) | c;
    __TD[x * 4 + 2] = (c << 24) | (d << 16) | (a << 8) | b;
    __TD[x * 4 + 3] = (b << 24) | (c << 16) | (d << 8) | a;
  }
})();
// 原地解密 16 字节块（列主序 4 个 32 位字），CBC 需外部异或前一块
function __aesDecBlock(data, off, rk, nr) {
  let s0 = (data[off] << 24) | (data[off + 1] << 16) | (data[off + 2] << 8) | data[off + 3];
  let s1 = (data[off + 4] << 24) | (data[off + 5] << 16) | (data[off + 6] << 8) | data[off + 7];
  let s2 = (data[off + 8] << 24) | (data[off + 9] << 16) | (data[off + 10] << 8) | data[off + 11];
  let s3 = (data[off + 12] << 24) | (data[off + 13] << 16) | (data[off + 14] << 8) | data[off + 15];
  s0 ^= rk[nr * 4]; s1 ^= rk[nr * 4 + 1]; s2 ^= rk[nr * 4 + 2]; s3 ^= rk[nr * 4 + 3];
  for (let r = nr - 1; r >= 1; r--) {
    const t0 = __TD[(s0 >>> 24) * 4] ^ __TD[((s3 >>> 16) & 255) * 4 + 1] ^ __TD[((s2 >>> 8) & 255) * 4 + 2] ^ __TD[(s1 & 255) * 4 + 3] ^ rk[r * 4];
    const t1 = __TD[(s1 >>> 24) * 4] ^ __TD[((s0 >>> 16) & 255) * 4 + 1] ^ __TD[((s3 >>> 8) & 255) * 4 + 2] ^ __TD[(s2 & 255) * 4 + 3] ^ rk[r * 4 + 1];
    const t2 = __TD[(s2 >>> 24) * 4] ^ __TD[((s1 >>> 16) & 255) * 4 + 1] ^ __TD[((s0 >>> 8) & 255) * 4 + 2] ^ __TD[(s3 & 255) * 4 + 3] ^ rk[r * 4 + 2];
    const t3 = __TD[(s3 >>> 24) * 4] ^ __TD[((s2 >>> 16) & 255) * 4 + 1] ^ __TD[((s1 >>> 8) & 255) * 4 + 2] ^ __TD[(s0 & 255) * 4 + 3] ^ rk[r * 4 + 3];
    s0 = t0; s1 = t1; s2 = t2; s3 = t3;
  }
  const p0 = (__INV[(s0 >>> 24) & 255] << 24) | (__INV[(s3 >>> 16) & 255] << 16) | (__INV[(s2 >>> 8) & 255] << 8) | __INV[s1 & 255];
  const p1 = (__INV[(s1 >>> 24) & 255] << 24) | (__INV[(s0 >>> 16) & 255] << 16) | (__INV[(s3 >>> 8) & 255] << 8) | __INV[s2 & 255];
  const p2 = (__INV[(s2 >>> 24) & 255] << 24) | (__INV[(s1 >>> 16) & 255] << 16) | (__INV[(s0 >>> 8) & 255] << 8) | __INV[s3 & 255];
  const p3 = (__INV[(s3 >>> 24) & 255] << 24) | (__INV[(s2 >>> 16) & 255] << 16) | (__INV[(s1 >>> 8) & 255] << 8) | __INV[s0 & 255];
  data[off] = (p0 ^ rk[0]) >>> 24; data[off + 1] = (p0 ^ rk[0]) >>> 16 & 255; data[off + 2] = (p0 ^ rk[0]) >>> 8 & 255; data[off + 3] = (p0 ^ rk[0]) & 255;
  data[off + 4] = (p1 ^ rk[1]) >>> 24; data[off + 5] = (p1 ^ rk[1]) >>> 16 & 255; data[off + 6] = (p1 ^ rk[1]) >>> 8 & 255; data[off + 7] = (p1 ^ rk[1]) & 255;
  data[off + 8] = (p2 ^ rk[2]) >>> 24; data[off + 9] = (p2 ^ rk[2]) >>> 16 & 255; data[off + 10] = (p2 ^ rk[2]) >>> 8 & 255; data[off + 11] = (p2 ^ rk[2]) & 255;
  data[off + 12] = (p3 ^ rk[3]) >>> 24; data[off + 13] = (p3 ^ rk[3]) >>> 16 & 255; data[off + 14] = (p3 ^ rk[3]) >>> 8 & 255; data[off + 15] = (p3 ^ rk[3]) & 255;
}
const __TE = new Uint32Array(1024);
(function(){
  const xt = (x) => ((x << 1) ^ (x & 0x80 ? 0x1b : 0)) & 255;
  const mul = (a, b) => { let r = 0; for (let i = 0; i < 8; i++) { if (b & 1) r ^= a; a = xt(a); b >>= 1; } return r; };
  for (let x = 0; x < 256; x++) {
    const y = __SBOX[x], a2 = mul(y, 2), a3 = mul(y, 3);
    __TE[x * 4]     = (a2 << 24) | (y << 16) | (y << 8) | a3;
    __TE[x * 4 + 1] = (a3 << 24) | (a2 << 16) | (y << 8) | y;
    __TE[x * 4 + 2] = (y << 24) | (a3 << 16) | (a2 << 8) | y;
    __TE[x * 4 + 3] = (y << 24) | (y << 16) | (a3 << 8) | a2;
  }
})();
function __aesEncBlock(data, off, rk, nr) {
  let s0 = (data[off] << 24) | (data[off + 1] << 16) | (data[off + 2] << 8) | data[off + 3];
  let s1 = (data[off + 4] << 24) | (data[off + 5] << 16) | (data[off + 6] << 8) | data[off + 7];
  let s2 = (data[off + 8] << 24) | (data[off + 9] << 16) | (data[off + 10] << 8) | data[off + 11];
  let s3 = (data[off + 12] << 24) | (data[off + 13] << 16) | (data[off + 14] << 8) | data[off + 15];
  s0 ^= rk[0]; s1 ^= rk[1]; s2 ^= rk[2]; s3 ^= rk[3];
  for (let r = 1; r < nr; r++) {
    const t0 = __TE[(s0 >>> 24) * 4] ^ __TE[((s1 >>> 16) & 255) * 4 + 1] ^ __TE[((s2 >>> 8) & 255) * 4 + 2] ^ __TE[(s3 & 255) * 4 + 3] ^ rk[r * 4];
    const t1 = __TE[(s1 >>> 24) * 4] ^ __TE[((s2 >>> 16) & 255) * 4 + 1] ^ __TE[((s3 >>> 8) & 255) * 4 + 2] ^ __TE[(s0 & 255) * 4 + 3] ^ rk[r * 4 + 1];
    const t2 = __TE[(s2 >>> 24) * 4] ^ __TE[((s3 >>> 16) & 255) * 4 + 1] ^ __TE[((s0 >>> 8) & 255) * 4 + 2] ^ __TE[(s1 & 255) * 4 + 3] ^ rk[r * 4 + 2];
    const t3 = __TE[(s3 >>> 24) * 4] ^ __TE[((s0 >>> 16) & 255) * 4 + 1] ^ __TE[((s1 >>> 8) & 255) * 4 + 2] ^ __TE[(s2 & 255) * 4 + 3] ^ rk[r * 4 + 3];
    s0 = t0; s1 = t1; s2 = t2; s3 = t3;
  }
  const o0 = (__SBOX[(s0 >>> 24) & 255] << 24) | (__SBOX[(s1 >>> 16) & 255] << 16) | (__SBOX[(s2 >>> 8) & 255] << 8) | __SBOX[s3 & 255];
  const o1 = (__SBOX[(s1 >>> 24) & 255] << 24) | (__SBOX[(s2 >>> 16) & 255] << 16) | (__SBOX[(s3 >>> 8) & 255] << 8) | __SBOX[s0 & 255];
  const o2 = (__SBOX[(s2 >>> 24) & 255] << 24) | (__SBOX[(s3 >>> 16) & 255] << 16) | (__SBOX[(s0 >>> 8) & 255] << 8) | __SBOX[s1 & 255];
  const o3 = (__SBOX[(s3 >>> 24) & 255] << 24) | (__SBOX[(s0 >>> 16) & 255] << 16) | (__SBOX[(s1 >>> 8) & 255] << 8) | __SBOX[s2 & 255];
  const r = nr * 4, v = [o0 ^ rk[r], o1 ^ rk[r + 1], o2 ^ rk[r + 2], o3 ^ rk[r + 3]];
  for (let i = 0; i < 4; i++) { data[off + i * 4] = v[i] >>> 24; data[off + i * 4 + 1] = (v[i] >>> 16) & 255; data[off + i * 4 + 2] = (v[i] >>> 8) & 255; data[off + i * 4 + 3] = v[i] & 255; }
}
function __aes(o) {
  const p = o || {}, dec = String(p.op || "decrypt") === "decrypt";
  const mode = String(p.mode || "cbc").toLowerCase();
  const key = __bytes(p.key, p.keyEncoding === "hex" ? "hex" : "utf8");
  const nk = key.length / 4; if (nk !== 4 && nk !== 6 && nk !== 8) throw new Error("bad aes key");
  const { rk, nr } = dec ? __aesKeyDec(key, nk) : __aesKey(key, nk);
  let data = __bytes(p.data, p.in);
  let iv = p.iv ? __bytes(p.iv, p.ivEncoding === "hex" ? "hex" : "utf8") : new Uint8Array(16);
  if (iv.length < 16) { const t = new Uint8Array(16); t.set(iv); iv = t; }
  const full = new Uint8Array(Math.floor(data.length / 16) * 16), out = new Uint8Array(full.length);
  full.set(data.subarray(0, full.length));
  if (mode === "ecb") {
    for (let off = 0; off < full.length; off += 16) {
      out.set(full.subarray(off, off + 16), off);
      if (dec) __aesDecBlock(out, off, rk, nr); else __aesEncBlock(out, off, rk, nr);
    }
  } else {
    let prev = iv.slice(0, 16);
    for (let off = 0; off < full.length; off += 16) {
      if (dec) {
        out.set(full.subarray(off, off + 16), off);
        __aesDecBlock(out, off, rk, nr);
        for (let i = 0; i < 16; i++) out[off + i] ^= prev[i];
        prev = full.subarray(off, off + 16);
      } else {
        const blk = new Uint8Array(16);
        for (let i = 0; i < 16; i++) blk[i] = full[off + i] ^ prev[i];
        __aesEncBlock(blk, 0, rk, nr);
        out.set(blk, off); prev = blk;
      }
    }
  }
  if (dec && String(p.padding || "pkcs7") !== "none" && out.length) {
    const pad = out[out.length - 1];
    if (pad > 0 && pad <= 16) return __enc(out.subarray(0, out.length - pad), p.out || "utf8");
  } else if (!dec && String(p.padding || "pkcs7") !== "none") {
    const pad = 16 - (out.length % 16), t = new Uint8Array(out.length + pad);
    t.set(out); for (let i = out.length; i < t.length; i++) t[i] = pad;
    return __enc(t, p.out || "base64");
  }
  return __enc(out, p.out || (dec ? "utf8" : "base64"));
}
function __concat(a, b) { const n = new Uint8Array(a.length + b.length); n.set(a); n.set(b, a.length); return n; }

// ---- minimal HTML DOM + CSS selector ----
const __VOID = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
function __parseDOM(html) {
  const s = String(html == null ? '' : html);
  const root = { tag: '#root', attrs: {}, children: [], parent: null, text: '' };
  const stack = [root];
  let i = 0;
  while (i < s.length) {
    const lt = s.indexOf('<', i);
    if (lt < 0) { stack[stack.length - 1].text += s.slice(i); break; }
    if (lt > i) stack[stack.length - 1].text += s.slice(i, lt);
    if (s.startsWith('<!--', lt)) { const e = s.indexOf('-->', lt + 4); i = e < 0 ? s.length : e + 3; continue; }
    if (s.startsWith('<![CDATA[', lt)) { const e = s.indexOf(']]>', lt + 9); stack[stack.length - 1].text += s.slice(lt + 9, e < 0 ? s.length : e); i = e < 0 ? s.length : e + 3; continue; }
    const m = /^<\s*(\/)?\s*([a-zA-Z][a-zA-Z0-9:-]*)([\s\S]*?)(\/)?\s*>/.exec(s.slice(lt));
    if (!m) { stack[stack.length - 1].text += '<'; i = lt + 1; continue; }
    const closing = !!m[1], tag = m[2].toLowerCase(), rest = m[3] || '', self = !!m[4];
    i = lt + m[0].length;
    if (closing) {
      for (let k = stack.length - 1; k > 0; k--) { if (stack[k].tag === tag) { stack.length = k; break; } }
      continue;
    }
    const attrs = {};
    const re = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
    let am;
    while ((am = re.exec(rest)) !== null) attrs[am[1].toLowerCase()] = am[2] != null ? am[2] : am[3] != null ? am[3] : am[4] != null ? am[4] : '';
    const node = { tag, attrs, children: [], parent: stack[stack.length - 1], text: '' };
    stack[stack.length - 1].children.push(node);
    if (!self && !__VOID.has(tag) && tag !== 'script' && tag !== 'style') stack.push(node);
    else if (tag === 'script' || tag === 'style') {
      const end = new RegExp('</' + tag + '\\s*>', 'i').exec(s.slice(i));
      const body = end ? s.slice(i, i + end.index) : s.slice(i);
      node.text = body; i += end ? end.index + end[0].length : body.length;
    }
  }
  return root;
}
function __serialize(n, inner) {
  if (n.tag === '#text') return n.text;
  if (n.tag === '#root') return n.children.map(c => __serialize(c, false)).join('');
  let s = '<' + n.tag;
  for (const k in n.attrs) s += ' ' + k + '="' + String(n.attrs[k]).replace(/"/g, '&quot;') + '"';
  s += '>';
  if (__VOID.has(n.tag)) return s;
  if (!inner) return s + n.text + n.children.map(c => __serialize(c, false)).join('') + '</' + n.tag + '>';
  return n.text + n.children.map(c => __serialize(c, false)).join('');
}
function __nodeText(n) {
  if (n.tag === '#text') return n.text;
  return n.text + n.children.map(__nodeText).join('');
}
function __matchSimple(n, part) {
  const m = /^([a-zA-Z0-9_*-]*)((?:[.#][\w-]+|\[[^\]]+\])*)$/.exec(part.replace(/\s+/g, ''));
  if (!m) return false;
  const tag = m[1].toLowerCase(), rest = m[2] || '';
  if (tag && tag !== '*' && n.tag !== tag) return false;
  const re = /([.#])([\w-]+)|\[([^\]]+)\]/g;
  let a;
  while ((a = re.exec(rest)) !== null) {
    if (a[1] === '.') { if (!String(n.attrs.class || '').split(/\s+/).includes(a[2])) return false; }
    else if (a[1] === '#') { if (n.attrs.id !== a[2]) return false; }
    else {
      const sm = /^\s*([a-zA-Z_:][\w:.-]*)\s*(?:([~|^$*]?=)\s*(?:"([^"]*)"|'([^']*)'|([^\]]+)))?\s*$/.exec(a[3]);
      if (!sm) continue;
      const key = sm[1].toLowerCase(), val = sm[3] != null ? sm[3] : sm[4] != null ? sm[4] : sm[5] != null ? sm[5].trim() : null;
      const got = n.attrs[key];
      if (got === undefined) return false;
      if (val !== null) {
        const op = sm[2] || '=';
        if (op === '=' && got !== val) return false;
        if (op === '*=' && got.indexOf(val) < 0) return false;
        if (op === '^=' && got.indexOf(val) !== 0) return false;
        if (op === '$=' && got.slice(-val.length) !== val) return false;
        if (op === '~=' && !got.split(/\s+/).includes(val)) return false;
        if (op === '|=' && got !== val && got.indexOf(val + '-') !== 0) return false;
      }
    }
  }
  return true;
}
function __splitSelector(sel) {
  const out = [], cur = []; let depth = 0, q = null;
  for (let i = 0; i < sel.length; i++) {
    const c = sel[i];
    if (q) { cur.push(c); if (c === q) q = null; continue; }
    if (c === '"' || c === "'") { q = c; cur.push(c); continue; }
    if (c === '[') depth++;
    if (c === ']') depth--;
    if (c === ',' && depth === 0) { out.push(cur.join('').trim()); cur.length = 0; continue; }
    cur.push(c);
  }
  if (cur.length) out.push(cur.join('').trim());
  return out.filter(Boolean);
}
function __selectNodes(root, sel) {
  const all = [];
  const walk = (n) => { for (const c of n.children) { all.push(c); walk(c); } };
  walk(root);
  const result = [];
  for (const group of __splitSelector(String(sel || ""))) {
    const tokens = [];
    let cur = "";
    for (let ci = 0; ci < group.length; ci++) {
      const ch = group[ci];
      if (ch === ">") { if (cur.trim()) tokens.push(cur.trim()); cur = ""; tokens.push(">"); continue; }
      if (/\s/.test(ch)) { if (cur.trim()) tokens.push(cur.trim()); cur = ""; continue; }
      cur += ch;
    }
    if (cur.trim()) tokens.push(cur.trim());
    const parts = [], comb = [];
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i] === ">") { if (parts.length) comb.push(">"); }
      else { if (parts.length && !comb.length) comb.push(" "); parts.push(tokens[i]); }
    }
    if (!parts.length) continue;
    let cand = all.filter(n => __matchSimple(n, parts[parts.length - 1]));
    for (let pi = parts.length - 2; pi >= 0; pi--) {
      const direct = comb[pi] === ">";
      const next = [];
      for (const n of cand) {
        let p = n.parent;
        if (direct) { if (p && p.tag !== "#root" && __matchSimple(p, parts[pi])) next.push(n); }
        else {
          while (p && p.tag !== "#root") { if (__matchSimple(p, parts[pi])) { next.push(n); break; } p = p.parent; }
        }
      }
      cand = next;
    }
    for (const n of cand) if (!result.includes(n)) result.push(n);
  }
  return result;
}
function __wrap(nodes) { return __wrapCore(nodes, true); }
function __wrapCore(nodes, indexed) {
  const list = Array.isArray(nodes) ? nodes : [nodes];
  const first = () => list[0];
  const w = {
    length: list.length,
    select: (s) => __wrap(__selectNodes(list.length ? list[0] : { children: [] }, s)),
    selectFirst: (s) => __wrapCore(__selectNodes(list.length ? list[0] : { children: [] }, s).slice(0, 1), false),
    find: (s) => __wrap(__selectNodes(list.length ? list[0] : { children: [] }, s)),
    attr: (k) => (first() && k ? first().attrs[String(k).toLowerCase()] : undefined),
    text: () => list.map(__nodeText).join(''),
    html: () => list.map(n => __serialize(n, true)).join(''),
    outerHtml: () => list.map(n => __serialize(n, false)).join(''),
    outerHTML: () => list.map(n => __serialize(n, false)).join(''),
    eq: (i) => __wrap(list[i] ? [list[i]] : []),
    first: () => __wrap(list[0] ? [list[0]] : []),
    get: (i) => i == null ? list : (list[i] ? __wrap([list[i]]) : __wrap([])),
    toArray: () => list,
  };
  w.map = (fn) => list.map((n, i) => fn(__wrapCore([n], false), i));
  w.forEach = (fn) => { list.forEach((n, i) => fn(__wrapCore([n], false), i)); };
  w.filter = (fn) => __wrapCore(list.filter((n, i) => fn(__wrapCore([n], false), i)), indexed);
  w.slice = (a, b) => __wrapCore(list.slice(a, b), indexed);
  w[Symbol.iterator] = function* () { for (const n of list) yield __wrapCore([n], false); };
  if (indexed) for (let i = 0; i < list.length; i++) w[i] = __wrapCore([list[i]], false);
  return w;
}

// ---- host object ----
const __httpCache = new Map();
let __localStore = null;
function __bindLocal(local) { if (local && typeof local.get === 'function' && typeof local.set === 'function') __localStore = local; }
const host = {
  http: {
    allowed: () => true,
    async request(o) {
      const p = o || {};
      const method = (p.method || 'GET').toUpperCase();
      const cacheKey = method === 'GET' && !/playback|auth|token|m3u8|\.ts(\?|$)|nonce|timestamp|time=|code=|verify|random/i.test(String(p.url || ''))
        ? p.url + '|' + JSON.stringify(p.headers || {}) : null;
      if (cacheKey) {
        const hit = __httpCache.get(cacheKey);
        if (hit && Date.now() - hit.t < 30000) return hit.r;
      }
      const opt = { headers: p.headers || {}, method: method, timeout: Number(p.timeout || 15000), redirect: p.redirect === false ? 0 : 1 };
      if (p.body != null) {
        if (typeof p.body === 'object' && !(p.body instanceof Uint8Array) && !(p.body instanceof ArrayBuffer)) opt.body = JSON.stringify(p.body);
        else opt.body = p.body;
      }
      if (p.responseType === 'arraybuffer' || p.buffer === 3) opt.buffer = 3;
      const r = await net.req(p.url, opt);
      if (r.error) throw new Error(String(r.error));
      let content = r.content;
      let ab = content instanceof ArrayBuffer ? content : __u8(content == null ? '' : content).buffer;
      let text = typeof content === 'string' ? content : __str(new Uint8Array(ab));
      const result = { status: Number(r.code) || 0, code: Number(r.code) || 0, ok: (Number(r.code) || 0) >= 200 && (Number(r.code) || 0) < 300,
        body: text, text, content: text, url: p.url, headers: r.headers || {},
        arrayBuffer: async () => ab, buffer: ab };
      if (cacheKey && result.status === 200 && text.length < 2000000) {
        __httpCache.set(cacheKey, { t: Date.now(), r: result });
        if (__httpCache.size > 60) { const now = Date.now(); for (const [k, e] of __httpCache) if (now - e.t > 30000) __httpCache.delete(k); }
      }
      return result;
    },
    get(url, o) { return host.http.request(Object.assign({ url, method: 'GET' }, o || {})); },
    post(url, o) { return host.http.request(Object.assign({ url, method: 'POST' }, o || {})); },
  },
  html: { parse: (html) => __wrap([__parseDOM(html)]) },
  codec: {
    base64Decode: (s) => __str(__b64dec(s)),
    base64Encode: (s) => __b64enc(__u8(s)),
    hexEncode: (s) => __hexenc(__bytes(s, 'utf8')),
    hexDecode: (s) => __str(__hexdec(s)),
    convert: (data, from, to) => __enc(__bytes(data, from), to),
    gunzip: (data) => { try { const u = __b64dec(data); return __str(u); } catch (e) { return String(data || ''); } },
    gzip: (s) => __b64enc(__u8(s)),
  },
  crypto: {
    md5: (s) => __md5(s),
    sha1: (s) => __sha1(s),
    sha256: (s) => __sha256(s),
    sha512: (s) => __sha512(s),
    hmac: (alg, key, s) => __hmac(alg, key, s),
    randomHex: (n) => { const u = new Uint8Array(Number(n || 16)); for (let i = 0; i < u.length; i++) u[i] = Math.floor(Math.random() * 256); return __hexenc(u); },
    aes: (o) => __aes(o),
  },
  cookie: { get: (k) => __idjCookie[k], set: (k, v) => { __idjCookie[k] = v; }, remove: (k) => { delete __idjCookie[k]; } },
  storage: {
    get: (k) => { try { if (__localStore) { const v = __localStore.get(k); if (v !== null && v !== undefined) return v; } } catch (e) {} return __idjStore[k]; },
    set: (k, v) => { __idjStore[k] = v; try { if (__localStore) __localStore.set(k, v); } catch (e) {} },
    remove: (k) => { delete __idjStore[k]; try { if (__localStore) __localStore.delete(k); } catch (e) {} },
  },
  settings: { mirror: () => ({}), get: () => ({}) },
  url: { resolve: (base, rel) => { try { return new URL(String(rel || ''), String(base || 'https://example.com')).toString(); } catch (e) { return String(rel || ''); } } },
  error: (code, msg) => Object.assign(new Error(String(msg || code)), { code }),
  log: (...a) => { try { print('[idj]', a.join(' ')); } catch (e) {} },
};

// ---- 封面解密 / 请求头代理（i短剧 coverTransform / coverHeaders） ----
function __coverUrl(u, tf, headers, siteKey) {
  const url = String(u || '');
  if (!/^https?:/i.test(url)) return url;
  const t = (tf && tf.type) ? JSON.stringify(tf) : '';
  const h = (headers && typeof headers === 'object' && Object.keys(headers).length) ? JSON.stringify(headers) : '';
  if (!t && !h) return url;
  return 'proxy://siteKey=' + encodeURIComponent(siteKey || '') +
    '&idju=' + encodeURIComponent(url) +
    '&idjt=' + encodeURIComponent(t) +
    '&idjh=' + encodeURIComponent(h);
}
function __stripPad(bytes) {
  if (!bytes.length) return bytes;
  const pad = bytes[bytes.length - 1];
  if (pad > 0 && pad <= 16 && bytes.length >= pad) {
    let ok = true;
    for (let i = bytes.length - pad; i < bytes.length; i++) if (bytes[i] !== pad) { ok = false; break; }
    if (ok) return bytes.subarray(0, bytes.length - pad);
  }
  return bytes;
}
function __transformImage(bytes, tf) {
  try {
    if (!tf || !tf.type) return bytes;
    if (tf.type === 'xor') {
      const key = __u8(tf.key || ''), limit = Math.min(bytes.length, Number(tf.maxBytes || 100));
      const out = bytes.slice();
      for (let i = 0; i < limit; i++) out[i] ^= key[i % key.length];
      return out;
    }
    if (tf.type === "aes") {
      const mode = String(tf.mode || "cbc").toLowerCase();
      const key = __bytes(tf.key, tf.keyEncoding === "hex" ? "hex" : "utf8");
      const nk = key.length / 4;
      if (nk !== 4 && nk !== 6 && nk !== 8) return bytes;
      const { rk, nr } = __aesKeyDec(key, nk);
      const iv = __bytes(tf.iv || "0000000000000000", tf.ivEncoding === "hex" ? "hex" : "utf8");
      let prev = iv.slice(0, 16);
      if (prev.length < 16) { const t = new Uint8Array(16); t.set(prev); prev = t; }
      const out = new Uint8Array(bytes.slice(0, Math.floor(bytes.length / 16) * 16));
      if (mode === "ecb") {
        for (let off = 0; off < out.length; off += 16) { out.set(bytes.subarray(off, off + 16), off); __aesDecBlock(out, off, rk, nr); }
      } else {
        for (let off = 0; off < out.length; off += 16) {
          out.set(bytes.subarray(off, off + 16), off);
          __aesDecBlock(out, off, rk, nr);
          for (let i = 0; i < 16; i++) out[off + i] ^= prev[i];
          prev = bytes.subarray(off, off + 16);
        }
      }
      return String(tf.padding || "none") === "none" ? out : __stripPad(out);
    }
  } catch (e) {}
  return bytes;
}
function __imageMime(bytes) {
  if (bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
  if (bytes.length > 4 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'image/png';
  if (bytes.length > 3 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) return 'image/gif';
  if (bytes.length > 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return 'image/webp';
  return 'image/jpeg';
}

// 优先使用 QuickJS 原生 Web Crypto 解密 AES-CBC（比纯 JS 快一个数量级），失败回退 T-table
async function __aesFast(bytes, tf) {
  if (tf && tf.type === 'aes' && String(tf.mode || 'cbc').toLowerCase() === 'cbc' &&
      typeof globalThis.crypto !== 'undefined' && crypto.subtle) {
    try {
      const key = __bytes(tf.key, tf.keyEncoding === 'hex' ? 'hex' : 'utf8');
      const iv = __bytes(tf.iv || '0000000000000000', tf.ivEncoding === 'hex' ? 'hex' : 'utf8');
      const full = new Uint8Array(Math.floor(bytes.length / 16) * 16);
      full.set(bytes.subarray(0, full.length));
      const ck = await crypto.subtle.importKey('raw', key, { name: 'AES-CBC' }, false, ['decrypt']);
      const dec = await crypto.subtle.decrypt({ name: 'AES-CBC', iv }, ck, full);
      return new Uint8Array(dec);
    } catch (e) {}
  }
  return __transformImage(bytes, tf);
}

const __SITE_KEY__ = "com.idj.911bl";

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

/**
 * 911爆料 · iDuanJu idj1 video plugin
 *
 * Site sections:
 * - 首页: /
 * - 今日大瓜: /category/jrgb/
 *
 * The article DOM mixes text, encrypted images and one or more DPlayer instances in a single
 * `.post-content` tree. `detail()` converts that tree into an ordered `blocks` array. The host
 * renders each block in-place, shows video cards as posters, and launches its normal player only
 * after the user taps a card.
 *
 * Maintenance map:
 * - listUrl()/searchUrl(): page paths and pagination
 * - parseItems(): article cards; ads use `article.post-list-ad` and are deliberately ignored
 * - parseArticle(): title, cover, body blocks and video episodes
 * - parseVideo(): `.dplayer[data-config]` JSON, including fallback lines in `video.urls`
 * - IMAGE_TRANSFORM: AES-128-CBC parameters used by the site's image loader
 */

// The release page is stable while its bet.* routes rotate. Resolve it periodically and prefer the
// current route when authorized. Newly discovered routes prompt for permission; authorized but
// unavailable routes fall back to the fixed, declared entries.
const DOMAIN_RELEASE_URL = 'https://911bla.com/';
const FALLBACK_SITE = 'https://blw66.com';
const STABLE_SITE = 'https://d9altmxkp5q0i.cloudfront.net';
const SITE_REFRESH_MS = 2 * 60 * 60 * 1000;
const SITE_STATE = {
  base: FALLBACK_SITE,
  checkedAt: 0,
  promise: null,
  hosts: {}
};
const SITE_DOMAIN = /(^|\.)(?:lhgyonrx\.cc|nietkirs\.cc|ggikcnch\.cc|bdpxnamv\.cc|fvbxhiqw\.cc|pvopgbrm\.cc|wbntinmk\.cc|exfnpdyv\.cc|alwrwmoz\.cc|911bla\.com|911bb9\.com|blw66\.com|911bl\.com|911blw\.com|911blapp\.com|hlj\.fun|hlj01\.net|ocdjlxow\.cc|d9altmxkp5q0i\.cloudfront\.net)$/i;
const USER_AGENT =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) ' +
  'AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';

// Mirrors /usr/plugins/tbxw/js/zzz.js on the site. The plugin never decrypts in JavaScript:
// it supplies the transform and the App performs the bounded native image decode.
const IMAGE_TRANSFORM = {
  type: 'aes',
  key: 'f5d965df75336270',
  iv: '97b60394abc2fbe1',
  keyEncoding: 'utf8',
  ivEncoding: 'utf8',
  mode: 'cbc',
  padding: 'pkcs7'
};

const ENCRYPTED_IMAGE_PATH = /\/(?:xiao|upload|upload_01|uploads|hc237|upload-images)\//i;
const ENCRYPTED_IMAGE_HOST = /(^|\.)(?:vojggi\.cn|biacea\.cn)$/i;
const PROMO_TEXT = /(?:最新吃瓜地址|永久回家地址|永久网站地址|回家邮箱|911爆料官方app)/i;
const AD_TITLE = /(?:广告|推广|赞助|商务合作|新葡京|威尼斯人|澳门博彩|棋牌|彩票|娱乐城|首存|注册送|充值优惠|最新地址|永久地址|回家地址|备用网址|官方app|官方直营|app直播|章鱼导航|官方QQ群|AI换脸|立即下载)/i;
const AD_CARD_CLASS = /(?:post-list-ad|post-card-ads|ad-item|ad-slot|advert|promotion|promo(?:tion)?[-_]?|pgx-card|sponsor)/i;
const AD_MARKER_SELECTOR = [
  '.post-card-ads',
  '.ad-item',
  '.post-list-ad',
  '.pgx-card',
  '[data-ad-id]',
  '[data-ad-slot-key]',
  '[data-creative-id]',
  'a[rel~="sponsored"]'
].join(',');
const GENERIC_TITLE_PREFIX = /^(?:\d|最新|今日|热点|爆料|视频|高清|原创|网友|抖音|快手)/i;

function siteBase() {
  return SITE_STATE.base;
}

// Fallback only when the visible top navigation cannot be parsed. Keep this in the same order
// as the site's primary navbar; dynamically parsed links always take precedence.
const FALLBACK_CATEGORIES = [
  ['jrgb', '今日大瓜'],
  ['aidj', 'AI短剧'],
  ['shijiebei', '优先投放区'],
  ['mrds', '每日大赛'],
  ['ssdbl', '热点吃瓜'],
  ['blqw', '猎奇吃瓜'],
  ['hjsq', '海角社区'],
  ['crfys', '午夜剧场'],
  ['thjx', '探花经典'],
  ['fljq', '福利视频'],
  ['dmhv', '动漫天堂'],
  ['crlz', '网黄专辑'],
  ['bgzq', '反差爆料'],
  ['tksm', '偷窥泄密'],
  ['rmgb', '911独家爆料'],
  ['xyss', '校园吃瓜'],
  ['whbl', '网红黑料'],
  ['zksr', 'SM专区'],
  ['slec', '影视床戏'],
  ['sgpjs', '水果派解说'],
  ['rlph', '黑料排行'],
  ['mxhl', '明星吃瓜'],
  ['kpzj', '看片专辑'],
  ['ntll', '男男女女']
];

function cleanText(value) {
  return String(value == null ? '' : value)
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t\r\n]+/g, ' ')
    .trim();
}

function pageNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 1;
}

function absoluteUrl(value, base) {
  let url = cleanText(value)
    .replace(/&amp;/g, '&')
    .replace(/\\\//g, '/');
  if (!url || /^(?:data|javascript|about):/i.test(url)) return '';
  if (url.indexOf('//') === 0) url = 'https:' + url;
  return host.url.resolve(base || siteBase() + '/', url);
}

function requestHeaders(referer) {
  return {
    'User-Agent': USER_AGENT,
    'Referer': referer || siteBase() + '/',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.6'
  };
}

function mediaHeaders(pageUrl) {
  return {
    'User-Agent': USER_AGENT,
    'Referer': pageUrl || siteBase() + '/',
    'Accept': '*/*',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.6'
  };
}

async function requestPage(url, referer) {
  const target = absoluteUrl(url, referer || siteBase() + '/');
  if (!target) throw host.error('E_PARSE', '页面地址为空');
  const res = await host.http.request({
    url: target,
    headers: requestHeaders(referer),
    timeout: 20000
  });
  if (res.status === 404) throw host.error('E_NOT_FOUND', '页面不存在：' + target);
  if (res.status < 200 || res.status >= 300) {
    throw host.error('E_HTTP', 'HTTP ' + res.status + '：' + target);
  }
  const body = String(res.body == null ? '' : res.body);
  if (!body.trim()) throw host.error('E_PARSE', '页面正文为空：' + target);
  const finalUrl = res.url || target;
  rememberSiteUrl(finalUrl);
  return {
    body: body,
    url: finalUrl,
    doc: host.html.parse(body, finalUrl)
  };
}

function listUrl(category, page) {
  const id = cleanText(category) || 'home';
  const p = pageNumber(page);
  if (id === 'home') return siteBase() + '/' + (p > 1 ? 'page/' + p + '/' : '');
  return siteBase() + '/category/' + encodeURIComponent(id) + '/' + (p > 1 ? p + '/' : '');
}

function searchUrl(keyword, page) {
  const q = cleanText(keyword);
  const p = pageNumber(page);
  return siteBase() + '/search/' + encodeURIComponent(q) + '/' + (p > 1 ? p + '/' : '');
}

function hostFromUrl(value) {
  const m = String(value == null ? '' : value).match(/^https?:\/\/([^/?#]+)/i);
  return m ? m[1].toLowerCase() : '';
}

function rememberSiteUrl(value) {
  const host = hostFromUrl(value);
  if (host) SITE_STATE.hosts[host] = true;
}

function siteHost() {
  return hostFromUrl(siteBase());
}

function isSiteHost(value) {
  const host = String(value == null ? '' : value).toLowerCase();
  return !!host && (host === siteHost() || SITE_STATE.hosts[host] === true || SITE_DOMAIN.test(host));
}

function isPermissionError(error) {
  return String(error && (error.code || error.message) || error || '')
    .match(/E_PERMISSION|未授权|未声明|白名单|域名/i);
}

function releaseCandidateBases(body) {
  const encoded = String(body == null ? '' : body)
    .match(/Base64\.decode\(['"]([^'"]+)['"]\)/i);
  if (!encoded || !host.codec || typeof host.codec.base64Decode !== 'function') {
    return [];
  }

  let decoded;
  try {
    decoded = String(host.codec.base64Decode(encoded[1]) || '');
  } catch (_) {
    return [];
  }
  const normalized = decoded.replace(/\\\//g, '/');
  const roots = [];
  const seenRoots = {};
  const rootPattern = /words\.random\(\)\s*\+\s*['"]\.([a-z0-9.-]+)['"]/gi;
  let match;
  while ((match = rootPattern.exec(normalized)) !== null) {
    const root = String(match[1] || '').toLowerCase().replace(/^\.+|\.+$/g, '');
    if (!root || !/^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/i.test(root)
        || root.indexOf('.') < 0 || !/[a-z]/i.test(root) || seenRoots[root]) continue;
    seenRoots[root] = true;
    roots.push(root);
  }

  const candidates = roots.map(function (root) {
    return 'https://bet.' + root;
  });
  const stablePattern = /https:\/\/[a-z0-9.-]+\.cloudfront\.net/i;
  const stable = normalized.match(stablePattern);
  if (stable) candidates.push(stable[0].replace(/\/+$/, ''));
  for (const candidate of candidates) rememberSiteUrl(candidate);
  return candidates;
}

async function probeSite(base) {
  const root = String(base || '').replace(/\/+$/, '');
  if (!/^https:\/\//i.test(root)) return false;
  const res = await host.http.request({
    url: root + '/',
    headers: {
      'User-Agent': USER_AGENT,
      'Referer': root + '/',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.6'
    },
    timeout: 10000
  });
  const body = String(res.body == null ? '' : res.body);
  const valid = res.status >= 200 && res.status < 300 && body.length > 500
    && /(?:post-card|post-list|id=["']navbar|archives\/)/i.test(body);
  if (valid) rememberSiteUrl(res.url || root + '/');
  return valid;
}

async function refreshSite() {
  let discovered = [];
  try {
    const release = await host.http.request({
      url: DOMAIN_RELEASE_URL,
      headers: requestHeaders(DOMAIN_RELEASE_URL),
      timeout: 10000
    });
    if (release.status >= 200 && release.status < 300) {
      discovered = releaseCandidateBases(release.body);
    }
  } catch (_) {
    // Falling back to fixed sites is expected when the release page is unavailable.
  }

  const candidates = [];
  const seen = {};
  const discoveredHosts = {};
  for (const candidate of discovered) {
    const base = String(candidate || '').replace(/\/+$/, '');
    if (base && base !== STABLE_SITE && base !== FALLBACK_SITE) discoveredHosts[base] = true;
  }
  for (const candidate of discovered.concat([STABLE_SITE, FALLBACK_SITE])) {
    const base = String(candidate || '').replace(/\/+$/, '');
    if (!base || seen[base]) continue;
    seen[base] = true;
    candidates.push(base);
  }
  let skipRemainingDiscovered = false;
  for (const candidate of candidates) {
    if (skipRemainingDiscovered && discoveredHosts[candidate]) continue;
    try {
      if (await probeSite(candidate)) {
        SITE_STATE.base = candidate;
        rememberSiteUrl(candidate);
        host.log('[911bl] 使用站点入口 ' + candidate);
        return candidate;
      }
    } catch (error) {
      const message = String(error && error.message || error || '');
      host.log('[911bl] 线路不可用 ' + candidate + (message ? '：' + message : ''));
      if (isPermissionError(error) && discoveredHosts[candidate]) skipRemainingDiscovered = true;
    }
  }
  return FALLBACK_SITE;
}

async function ensureSite() {
  // Node unit tests and older hosts without codec keep the deterministic fallback. The real App
  // always provides host.codec, which is required to unpack the release page.
  if (!host.codec || typeof host.codec.base64Decode !== 'function') {
    SITE_STATE.base = FALLBACK_SITE;
    return SITE_STATE.base;
  }
  if (SITE_STATE.checkedAt && Date.now() - SITE_STATE.checkedAt < SITE_REFRESH_MS) {
    return SITE_STATE.base;
  }
  if (!SITE_STATE.promise) {
    const refresh = refreshSite().then(function (base) {
      SITE_STATE.base = base;
      SITE_STATE.checkedAt = Date.now();
      return base;
    }).catch(function () {
      SITE_STATE.base = FALLBACK_SITE;
      SITE_STATE.checkedAt = Date.now();
      return FALLBACK_SITE;
    });
    SITE_STATE.promise = refresh.then(function (base) {
      SITE_STATE.promise = null;
      return base;
    });
  }
  return SITE_STATE.promise;
}

function hasMore(doc) {
  return !!(doc.selectFirst('li.next a') || doc.selectFirst('link[rel="next"]'));
}

/**
 * Read the site's primary horizontal navigation rather than maintaining a stale copy of the
 * category list. Dropdown items and the older sidebar menu are deliberately excluded.
 *
 * Keep these categories flat. The host treats any non-empty `group` as an editorial section and
 * switches to a hero/poster-shelf layout; omitting it preserves the same single-feed list layout
 * used by the 91Porn plugin.
 */
function parseCategories(doc) {
  const out = [{ id: 'home', name: '首页', isHome: true }];
  const seen = { home: true };
  const links = doc.select('#navbar .navbar-nav.mr-auto > li.nav-item > a.nav-link');
  for (const link of links) {
    const href = cleanText(link.attr('href'));
    const m = href.match(/^\/category\/([^/?#]+)\/?(?:[?#].*)?$/i);
    if (!m) continue;
    let id = m[1];
    try {
      id = decodeURIComponent(id);
    } catch (_) {
      // Keep the raw path segment when the site publishes a malformed escape sequence.
    }
    const name = cleanText(link.text());
    if (!id || !name || seen[id]) continue;
    seen[id] = true;
    out.push({ id: id, name: name });
  }
  if (out.length > 1) return out;

  for (const row of FALLBACK_CATEGORIES) {
    out.push({ id: row[0], name: row[1] });
  }
  return out;
}

function imageUrl(node, base) {
  const raw = node.attr('data-xkrkllgl')
    || node.attr('data-original')
    || node.attr('data-src')
    || node.attr('src');
  return absoluteUrl(raw, base);
}

function imageNeedsDecrypt(url) {
  // QuickJS intentionally has no browser `URL` global. The host supplies host.url.resolve,
  // which is enough for relative links; this small parser is only for hostname/path tests.
  const m = String(url || '').match(/^https?:\/\/([^/?#]+)([^?#]*)/i);
  if (!m || !ENCRYPTED_IMAGE_HOST.test(m[1])) return false;
  return ENCRYPTED_IMAGE_PATH.test(m[2] || '');
}

function imageCaption(node) {
  const alt = cleanText(node.attr('alt'));
  const title = cleanText(node.attr('title'));
  const generic = /^(?:封面副本|图片|正文图片|zw|\d+\s+\d+W\d+px|img[-_ ]?\d+)$/i;
  if (alt && !generic.test(alt)) return alt;
  if (title && !generic.test(title)) return title;
  return '';
}

function archiveUrl(value, base) {
  const url = absoluteUrl(value, base || siteBase() + '/');
  const m = String(url).match(/^https:\/\/([^/]+)\/archives\/([^/?#]+)\/?/i);
  if (!m) return '';
  const host = m[1].toLowerCase();
  return isSiteHost(host) ? siteBase() + '/archives/' + m[2] + '/' : '';
}

function archivePathUrl(value, base) {
  const url = absoluteUrl(value, base || siteBase() + '/');
  const m = String(url).match(/^https:\/\/[^/]+\/archives\/([^/?#]+)\/?/i);
  return m ? siteBase() + '/archives/' + m[1] + '/' : '';
}

function isAdTitle(value) {
  return AD_TITLE.test(cleanText(value));
}

function isAdCard(card) {
  const cls = String(card.attr('class') || '').toLowerCase();
  if (AD_CARD_CLASS.test(cls) || card.attr('data-ad-id') || card.attr('data-creative-id')
      || card.attr('data-ad-slot-key')) return true;
  return !!card.selectFirst(AD_MARKER_SELECTOR);
}

/**
 * The card thumbnail is not an <img>; the theme writes it into an inline
 * loadBannerDirect('...') call. Parse that first and only then use generic image fallbacks.
 */
function cardCover(card, base) {
  const script = card.selectFirst('script');
  if (script) {
    const m = String(script.html() || '').match(/loadBannerDirect\(\s*['"]([^'"]+)/i);
    if (m) return absoluteUrl(m[1], base);
  }
  const img = card.selectFirst('img[data-xkrkllgl], img[data-original], img[data-src], img');
  return img ? imageUrl(img, base) : '';
}

function parseItems(doc, pageUrl) {
  const items = [];
  const seen = {};
  const seenTitles = {};
  const seenTopics = {};
  const cards = doc.select('article[itemtype*="BlogPosting"]');
  for (const card of cards) {
    if (isAdCard(card)) continue;

    const linkNode = card.selectFirst('a[href*="/archives/"]');
    if (!linkNode) continue;
    const rel = String(linkNode.attr('rel') || '').toLowerCase();
    if (/\b(?:sponsored|advertisement)\b/.test(rel)) continue;
    const id = archiveUrl(linkNode.attr('href'), pageUrl || siteBase() + '/');
    const title = cleanText(card.selectFirst('h2.post-card-title')?.text())
      .replace(/\s*热搜\s*HOT\s*$/i, '')
      || cleanText(card.selectFirst('[itemprop="headline"]')?.text());
    const titleKey = title.toLowerCase().replace(/[\s·•,，:：\-_|/]+/g, '');
    const published = card.selectFirst('[itemprop="datePublished"]');
    const date = cleanText(published?.attr('content') || published?.text()).slice(0, 10);
    const titleCompact = title.toLowerCase()
      .replace(/[\s·•,，。.!！?？:：;；\-_/|（）()【】\[\]「」'"“”]+/g, '');
    const topicKey = date && titleCompact.length >= 12 && !GENERIC_TITLE_PREFIX.test(titleCompact)
      ? titleCompact.slice(0, 7) + '@' + date
      : '';
    const cardText = cleanText(card.text());
    if (!id || !title || isAdTitle(title) || PROMO_TEXT.test(cardText)
        || seen[id] || seenTitles[titleKey] || (topicKey && seenTopics[topicKey])) continue;

    const info = cleanText(card.selectFirst('.post-card-info')?.text());
    // Ad slots that accidentally carry BlogPosting markup normally lack both publication
    // metadata and the site's category line. Do not promote such incomplete cards to content.
    if (!date && !info && !/\/search\//i.test(String(pageUrl || ''))) continue;

    seen[id] = true;
    seenTitles[titleKey] = true;
    if (topicKey) seenTopics[topicKey] = true;
    const item = { id: id, title: title };
    const cover = cardCover(card, pageUrl || siteBase() + '/');
    if (cover) {
      item.cover = cover;
      item.coverHeaders = mediaHeaders(pageUrl || siteBase() + '/');
      if (imageNeedsDecrypt(cover)) item.coverTransform = IMAGE_TRANSFORM;
    }

    if (date) item.remarks = date;

    const categories = info
      .split(/[•,，]/)
      .map(cleanText)
      .filter(function (s) { return s && s.indexOf('20') !== 0; })
      .slice(0, 4);
    if (categories.length) item.tags = categories;
    items.push(item);
  }
  return items;
}

async function loadList(url, referer) {
  const page = await requestPage(url, referer);
  return {
    page: page,
    items: parseItems(page.doc, page.url),
    hasMore: hasMore(page.doc)
  };
}

function parseJsonAttribute(node, name) {
  const raw = node.attr(name);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (_) {
    return null;
  }
}

function uniqueVideoUrls(config, pageUrl) {
  const urls = [];
  const seen = {};
  const video = config && config.video ? config.video : {};
  const add = function (raw) {
    const url = absoluteUrl(raw, pageUrl);
    if (!url || seen[url]) return;
    seen[url] = true;
    urls.push(url);
  };
  add(video.url);
  if (Array.isArray(video.urls)) {
    for (const row of video.urls) add(row && row.url);
  }
  return urls;
}

function parseVideo(node, pageUrl, index) {
  const config = parseJsonAttribute(node, 'data-config');
  if (!config) return null;
  const urls = uniqueVideoUrls(config, pageUrl);
  if (!urls.length) return null;
  const video = config.video || {};
  const title = cleanText(node.attr('data-video_title'))
    || cleanText(video.title)
    || '正文视频 ' + (index + 1);
  const poster = absoluteUrl(video.pic, pageUrl);
  return {
    index: index,
    config: config,
    urls: urls,
    title: title,
    poster: poster
  };
}

function parseBody(doc, pageUrl) {
  const root = doc.selectFirst('.post-content[itemprop="articleBody"]')
    || doc.selectFirst('.post-content');
  if (!root) throw host.error('E_PARSE', '详情页没有正文区域');

  // Collect actual heading strings first. The host DOM wrapper intentionally exposes a small,
  // security-focused API without tagName, so matching text lets us preserve heading styling
  // while still iterating one ordered selector.
  const headingTexts = {};
  for (const h of root.select('h1, h2, h3, h4')) {
    const text = cleanText(h.text());
    if (text) headingTexts[text] = true;
  }

  const nodes = root.select('h1, h2, h3, h4, p, blockquote, .dplayer');
  const blocks = [];
  const videos = [];
  const seenImages = {};
  const seenVideos = {};

  for (const node of nodes) {
    const cls = String(node.attr('class') || '').toLowerCase();
    const isPlayer = cls.split(/\s+/).indexOf('dplayer') >= 0;
    if (isPlayer) {
      const configRaw = node.attr('data-config');
      if (!configRaw || seenVideos[configRaw]) continue;
      const video = parseVideo(node, pageUrl, videos.length);
      if (!video) continue;
      seenVideos[configRaw] = true;
      videos.push(video);
      blocks.push({
        type: 'video',
        url: video.urls[0],
        format: 'hls',
        poster: video.poster,
        posterHeaders: mediaHeaders(pageUrl),
        posterTransform: video.poster && imageNeedsDecrypt(video.poster) ? IMAGE_TRANSFORM : undefined,
        headers: mediaHeaders(pageUrl),
        caption: video.title
      });
      continue;
    }

    // DPlayer markup on this theme can be wrapped in a <p>. Its textContent contains all
    // controls and ad labels, so skip that paragraph and let the nested .dplayer block above
    // describe the video.
    const nestedPlayer = node.selectFirst('.dplayer');
    const text = cleanText(node.text());
    if (text && !nestedPlayer) {
      if (text.indexOf('关键词：') === 0 || text === '热门爆料') break;
      if (!PROMO_TEXT.test(text)) {
        blocks.push({
          type: 'text',
          text: text,
          style: headingTexts[text] ? 'heading' : undefined
        });
      }
    }

    const images = node.select('img[data-xkrkllgl], img[data-original], img[data-src]');
    for (const image of images) {
      const url = imageUrl(image, pageUrl);
      if (!url || seenImages[url]) continue;
      seenImages[url] = true;
      blocks.push({
        type: 'image',
        url: url,
        caption: imageCaption(image),
        headers: mediaHeaders(pageUrl),
        transform: imageNeedsDecrypt(url) ? IMAGE_TRANSFORM : undefined
      });
    }
  }

  return { blocks: blocks, videos: videos, headingTexts: headingTexts };
}

/**
 * Some archive cards are curated second-level list pages. They contain no player, but expose
 * several primary `.btn-primary` links to child archive articles. Convert those into a nested
 * list instead of pretending the parent archive is a normal detail page.
 */
function parseNestedArchiveList(root, pageUrl, videoCount, headingTexts) {
  if (videoCount > 0) return null;
  const nodes = root.select('h2, h3, p, a[href*="/archives/"]');
  const items = [];
  const seen = {};
  let pendingTitle = '';
  let pendingCover = '';
  let pendingCaption = '';

  for (const node of nodes) {
    const cls = String(node.attr('class') || '').toLowerCase();
    const href = node.attr('href');
    if (href) {
      const isPrimaryButton = cls.split(/\s+/).indexOf('btn-primary') >= 0;
      // Article-sidebar "热门推荐" links also point at /archives/ but have no thumbnail. Only the
      // article's primary collection buttons belong to the nested list.
      if (!isPrimaryButton) {
        pendingCover = '';
        pendingCaption = '';
        continue;
      }
      const id = archiveUrl(href, pageUrl);
      const rel = String(node.attr('rel') || '').toLowerCase();
      const linkTitle = cleanText(node.text())
        .replace(/^[-–—\s]+/, '')
        .replace(/^\d{1,2}\s+/, '')
        .replace(/\s*点击观看\s*$/i, '');
      const title = cleanText(pendingTitle) || linkTitle;
      if (!id || !title || id === pageUrl || seen[id] || isAdTitle(title)
          || /\b(?:sponsored|advertisement)\b/.test(rel)) {
        pendingCover = '';
        pendingCaption = '';
        continue;
      }
      seen[id] = true;
      const item = { id: id, title: title };
      if (pendingCover) {
        item.cover = pendingCover;
        item.coverHeaders = mediaHeaders(pageUrl);
        if (imageNeedsDecrypt(pendingCover)) item.coverTransform = IMAGE_TRANSFORM;
      }
      if (pendingCaption) item.remarks = pendingCaption;
      items.push(item);
      pendingCover = '';
      pendingCaption = '';
      continue;
    }

    const text = cleanText(node.text());
    if (text && headingTexts[text]) pendingTitle = text;
    const image = node.selectFirst('img[data-xkrkllgl], img[data-original], img[data-src]');
    if (image) {
      pendingCover = imageUrl(image, pageUrl);
      pendingCaption = imageCaption(image);
    }
  }

  if (items.length < 2) return null;
  return {
    mode: 'list',
    items: items.slice(0, 120),
    hasMore: false
  };
}

function parseDetail(doc, pageUrl) {
  const title = cleanText(doc.selectFirst('h1.post-title')?.text())
    || cleanText(doc.selectFirst('meta[property="og:title"]')?.attr('content'));
  if (!title) throw host.error('E_PARSE', '详情页没有标题');

  const body = parseBody(doc, pageUrl);
  if (!body.blocks.length) throw host.error('E_PARSE', '正文没有可展示内容');

  const root = doc.selectFirst('.post-content[itemprop="articleBody"]')
    || doc.selectFirst('.post-content');
  const nested = root ? parseNestedArchiveList(root, pageUrl, body.videos.length, body.headingTexts) : null;
  if (nested) {
    const first = nested.items.find(function (item) { return item.cover; });
    return {
      title: title,
      cover: first ? first.cover : '',
      coverHeaders: mediaHeaders(pageUrl),
      coverTransform: first && first.coverTransform ? first.coverTransform : undefined,
      desc: cleanText(doc.selectFirst('meta[property="og:description"]')?.attr('content')),
      mode: nested.mode,
      items: nested.items,
      hasMore: nested.hasMore,
      tags: cleanText(doc.selectFirst('meta[name="keywords"]')?.attr('content'))
        .split(',').map(cleanText).filter(Boolean).slice(0, 12)
    };
  }

  const firstImage = body.blocks.find(function (b) {
    return b.type === 'image' && b.url;
  });
  const desc = cleanText(doc.selectFirst('meta[property="og:description"]')?.attr('content'))
    || cleanText(body.blocks.find(function (b) { return b.type === 'text'; })?.text)
    || '';

  const episodes = body.videos.map(function (v, i) {
    return {
      id: 'video:' + i,
      name: body.videos.length > 1 ? '视频 ' + (i + 1) : '正文视频'
    };
  });

  const item = {
    title: title,
    desc: desc,
    episodes: episodes,
    totalEps: episodes.length,
    episodeLabel: episodes.length > 1 ? '共 ' + episodes.length + ' 段视频' : '长视频',
    lines: episodes.length ? [{ name: '正文视频', episodes: episodes }] : [],
    blocks: body.blocks
  };
  if (firstImage) {
    item.cover = firstImage.url;
    item.coverHeaders = firstImage.headers;
    if (firstImage.transform) item.coverTransform = firstImage.transform;
  }
  const keywords = cleanText(doc.selectFirst('meta[name="keywords"]')?.attr('content'));
  if (keywords) item.tags = keywords.split(',').map(cleanText).filter(Boolean).slice(0, 12);
  return item;
}

function detailUrl(value) {
  const raw = cleanText(value);
  if (!raw) throw host.error('E_PARSE', '详情 ID 为空');
  return archivePathUrl(raw, siteBase() + '/')
    || absoluteUrl(raw, siteBase() + '/');
}

const __PLUGIN__ = {
  async init() {
    await ensureSite();
  },

  async home() {
    await ensureSite();
    const page = await requestPage(listUrl('home', 1), siteBase() + '/');
    const loaded = {
      items: parseItems(page.doc, page.url),
      hasMore: hasMore(page.doc)
    };
    const categories = parseCategories(page.doc);
    if (!loaded.items.length) throw host.error('E_PARSE', '首页没有可用内容');
    return { categories: categories, items: loaded.items };
  },

  async category({ id, page }) {
    await ensureSite();
    const category = cleanText(id) || 'home';
    const p = pageNumber(page);
    const loaded = await loadList(listUrl(category, p), siteBase() + '/');
    return {
      items: loaded.items,
      page: p,
      hasMore: loaded.hasMore && loaded.items.length > 0
    };
  },

  async search({ keyword, page }) {
    await ensureSite();
    const q = cleanText(keyword);
    if (!q) return { items: [], page: 1, hasMore: false };
    const p = pageNumber(page);
    const loaded = await loadList(searchUrl(q, p), siteBase() + '/');
    return {
      items: loaded.items,
      page: p,
      hasMore: loaded.hasMore && loaded.items.length > 0
    };
  },

  async detail({ id }) {
    await ensureSite();
    const url = detailUrl(id);
    const page = await requestPage(url, siteBase() + '/');
    return parseDetail(page.doc, page.url);
  },

  async play({ id, episodeId }) {
    await ensureSite();
    const url = detailUrl(id);
    const page = await requestPage(url, siteBase() + '/');
    const body = parseBody(page.doc, page.url);
    const m = String(episodeId || '').match(/^video:(\d+)$/);
    const index = m ? Number(m[1]) : 0;
    const video = body.videos[index] || body.videos[0];
    if (!video) throw host.error('E_PARSE', '正文中没有可用视频');

    const streams = video.urls.slice(0, 8).map(function (streamUrl, i) {
      return {
        name: i === 0 ? '默认线路' : '备用线路 ' + (i + 1),
        url: streamUrl,
        format: 'hls',
        headers: mediaHeaders(page.url)
      };
    });
    return {
      streams: streams,
      expiresAt: Math.floor(Date.now() / 1000) + 300
    };
  }
};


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
    if (this.__homeCache && Date.now() - this.__homeTime < 60000) return this.__homeCache;
    const r = await __PLUGIN__.home();
    this.__homeCache = r;
    this.__homeTime = Date.now();
    return r;
  }
  async homeContent(filter) {
    const r = await this.__getHome();
    const cls = (r && r.categories || []).map(c => ({ type_id: String(c.id), type_name: String(c.name) }));
    return { class: cls.length ? cls : [{ type_id: '__home', type_name: '首页' }] };
  }
  async homeVideoContent() {
    const r = await this.__getHome();
    return { list: (r && r.items || []).map(x => __card(x, '__home', '推荐')) };
  }
  async categoryContent(tid, pg, filter, extend) {
    const id = (!tid || tid === '__home' || tid === 'home') ? '__home' : String(tid);
    const page = Number(pg) || 1;
    const r = await this.__cached('cat|' + id + '|' + page, 60000, () => __PLUGIN__.category({ id, page }));
    const items = (r && r.items || []).map(x => __card(x, id, ''));
    return { page, pagecount: r && r.hasMore ? page + 1 : page, limit: items.length || 30, total: r && r.hasMore ? 9999 : items.length, list: items };
  }
  async searchContent(key, quick, pg) {
    const page = Number(pg) || 1;
    const kw = String(key || '');
    const r = await this.__cached('search|' + kw + '|' + page, 120000, () => __PLUGIN__.search({ keyword: kw, page }));
    return { list: (r && r.items || []).map(x => __card(x, '', '')) };
  }
  async detailContent(ids) {
    const id = String(Array.isArray(ids) ? ids[0] : ids);
    const d = await this.__cached('detail|' + id, 300000, () => __PLUGIN__.detail({ id }));
    const lines = (d && d.lines) || [];
    const from = lines.map(l => String(l.name || '默认').replace(/[\$#]/g, ' ')).join('$$$');
    const urls = lines.map(l => (l.episodes || []).map(ep => {
      const eid = String(ep.id);
      const token = encodeURIComponent(eid === id ? id : id + '@@' + eid);
      return String(ep.name || '播放').replace(/[\$#]/g, ' ') + '$' + token;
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
    if (hit && Date.now() - hit.t < 45000) return hit.v;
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
        const m = /(\d{3,4})\s*[pP]/.exec(s.name || '');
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

