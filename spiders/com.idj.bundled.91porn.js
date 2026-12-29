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

const __SITE_KEY__ = "com.idj.bundled.91porn";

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
 * 91Porn · iDuanJu idj1 视频插件
 *
 * 运行路径：
 *   home()     -> 返回分类和首页视频
 *   category() -> 分类列表及翻页
 *   detail()   -> 标题、封面、简介和播放条目
 *   play()     -> 解析 MP4 地址、请求头及过期时间
 *   accountProfile() -> 供 App 查询当前网页登录状态和用户名
 *   accountLogout()  -> 注销站点会话（App 随后会清理插件 Cookie）
 *
 * 登录说明：
 *   最近 3 天的视频只对登录用户开放。“最近加精”和“当前最热”经常命中这部分内容。
 *   插件声明 permissions.login=true 后，用户可在 App 的插件详情页完成网页登录；
 *   App 会把该插件独立 WebView 中的 Cookie 同步到 host.http.request() 使用的 Cookie 仓库。
 *   导出 accountProfile/accountLogout 后，App 才能在插件列表、账号页中显示“已登录”
 *   并提供退出账号操作。
 *   本脚本不读取、不保存也不输出账号密码或 Cookie 值。
 *
 * 播放地址说明：
 *   1. 详情页同时可能提供普通 <source>、strencode2() 编码地址和页面动态票据。
 *   2. 站点会优先展示 Server H；部分视频在 Server H 上无播放权限。
 *   3. 脚本主动请求 Server A，并优先使用 /vlk.php 返回的短期播放地址。
 *   4. 播放器只请求一次由插件返回的签名地址，避免 CDN 对连续探测限流。
 *
 * 维护提示：
 *   站点 HTML、CSS 类名或票据参数变化时，优先检查：
 *   - parseItems()、detailTitle()、detailPoster()
 *   - extractVideoUrls()、ticketVideo()
 *   - loginLocked() 中的登录提示文案
 */

const SITE = 'https://91porn.com';

// 固定移动端 UA，保证页面结构、资源地址和 App 播放器请求头一致。
const USER_AGENT =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) ' +
  'AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';

// play() 的单次调用内短期缓存。App 随后会再次请求同一条目，复用签名地址可减少 CDN 限流。
const MEDIA_CACHE = {};

// category.id 会原样进入 /v.php?category= 参数；支持“top&m=-1”这类带查询参数的分类。
const CATEGORIES = [
  { id: 'top', name: '本月最热' },
  { id: 'hot', name: '当前最热' },
  { id: 'rf', name: '最近加精' },
  { id: 'tf', name: '本月收藏' },
  { id: 'md', name: '本月讨论' },
  { id: 'top&m=-1', name: '上月最热' },
  { id: 'ori', name: '91原创' },
  { id: 'long', name: '10 分钟以上' },
  { id: 'longer', name: '20 分钟以上' },
  { id: 'hd', name: '高清' },
  { id: 'mf', name: '收藏最多' }
];

// ---------------------------------------------------------------------------
// 基础文本、URL 与 HTTP
// ---------------------------------------------------------------------------

// App 可能把页码传成字符串、0 或空值；统一归一化为从 1 开始的正整数。
function pageNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 1;
}

// HTML 中常有换行、连续空格和零宽控制文本，标题与分类名统一做轻量清理。
function cleanText(value) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
}

// 把页面中的相对地址、协议相对地址、HTML 转义和反斜杠路径统一转成 HTTPS 绝对地址。
// javascript/data/about 链接一律丢弃，防止把非媒体地址交给播放器。
function absoluteUrl(value) {
  let url = cleanText(value).replace(/&amp;/g, '&').replace(/\\\//g, '/');
  if (!url || /^(?:data|javascript|about):/i.test(url)) return '';
  if (url.startsWith('//')) url = 'https:' + url;
  if (/^http:\/\//i.test(url)) url = 'https://' + url.slice(7);
  return host.url.resolve(SITE + '/', url);
}

// HTML 请求头。Referer 通常使用当前列表或详情页，部分 CDN 会校验它的来源路径。
function requestHeaders(referer) {
  return {
    'User-Agent': USER_AGENT,
    'Referer': referer || SITE + '/',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.7'
  };
}

// 媒体请求头。播放器自身不会携带插件的 Cookie，因此关键鉴权信息已包含在签名 URL 中。
function mediaHeaders(referer) {
  return {
    'User-Agent': USER_AGENT,
    'Referer': referer || SITE + '/',
    'Accept': '*/*',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.7'
  };
}

/**
 * 请求 HTML 并交给宿主原生解析器。
 * 返回值中的 url 使用重定向后的最终地址，后续 Referer 和相对链接都以它为准。
 */
async function requestPage(url, referer) {
  const res = await host.http.request({
    url: url,
    headers: requestHeaders(referer),
    timeout: 15000
  });
  if (res.status === 404) throw host.error('E_NOT_FOUND', '页面不存在：' + url);
  if (res.status < 200 || res.status >= 300) {
    throw host.error('E_HTTP', 'HTTP ' + res.status + '：' + url);
  }
  const body = String(res.body == null ? '' : res.body);
  if (!body.trim()) throw host.error('E_PARSE', '页面正文为空：' + url);
  return {
    body: body,
    url: res.url || url,
    doc: host.html.parse(body, res.url || url)
  };
}

// ---------------------------------------------------------------------------
// 视频 ID、列表与搜索地址
// ---------------------------------------------------------------------------

// 从完整 URL 或自定义 id 中提取 viewkey。viewkey 是站内视频的稳定身份。
function viewKey(value) {
  const m = String(value == null ? '' : value).match(/[?&]viewkey=([^&#]+)/i);
  if (!m) return '';
  try {
    return decodeURIComponent(m[1]);
  } catch (_) {
    return m[1];
  }
}

/**
 * 把 App 保存的 seriesId/episodeId 恢复成详情 URL。
 * 列表阶段会保留完整 URL（含 category、page、viewtype），这样详情和取流使用相同 Referer。
 * view_video_hd.php 是旧入口，统一迁移到 view_video.php，避免旧收藏失效。
 */
function detailUrl(value) {
  const raw = String(value == null ? '' : value).trim();
  if (/^https?:\/\//i.test(raw)) {
    return absoluteUrl(raw).replace(/\/view_video_hd\.php([?#]|$)/i, '/view_video.php$1');
  }
  const key = viewKey(raw);
  if (key) return SITE + '/view_video.php?viewkey=' + encodeURIComponent(key);
  if (raw.indexOf('/') >= 0 || raw.indexOf('?') >= 0) {
    return absoluteUrl(raw).replace(/\/view_video_hd\.php([?#]|$)/i, '/view_video.php$1');
  }
  return raw ? SITE + '/view_video.php?viewkey=' + encodeURIComponent(raw) : '';
}

// 在已有查询参数后追加 videoServer=A；保留 fragment，且不去重页面需要的 c/page 等参数。
function serverAUrl(value) {
  const url = String(value == null ? '' : value).trim();
  if (!url) return '';
  const hash = url.indexOf('#');
  const base = hash >= 0 ? url.slice(0, hash) : url;
  const fragment = hash >= 0 ? url.slice(hash) : '';
  return base + (base.indexOf('?') >= 0 ? '&' : '?') + 'videoServer=A' + fragment;
}

// 列表中的 acvqqa 链接是旁路/限制入口，cvqqa 是正常详情入口。
function isVideoLink(href) {
  const value = String(href == null ? '' : href).replace(/&amp;/g, '&');
  return value.indexOf('view_video') >= 0 && !/[?&]c=acvqqa(?:&|$)/i.test(value);
}

// 分类值本身允许带一个等号（如 top&m=-1），逐段编码但不编码分隔符。
function categoryQuery(value) {
  const raw = cleanText(value) || 'top';
  return raw.split('&').map(function (part) {
    return part.split('=').map(function (segment) {
      return encodeURIComponent(segment);
    }).join('=');
  }).join('&');
}

// 首页默认使用“本月最热”作为公开列表；用户可在分类栏切换到“最近加精”和“当前最热”。
function listUrl(category, page) {
  const id = category === '__home' || category === '_home' || !category ? 'top' : category;
  return SITE + '/v.php?category=' + categoryQuery(id) + '&viewtype=basic&page=' + pageNumber(page);
}

// 站点搜索只支持视频标题搜索，参数名为 search_id。
function searchUrl(keyword, page) {
  return SITE + '/search_result.php?search_id=' + encodeURIComponent(cleanText(keyword))
    + '&search_type=search_videos&page=' + pageNumber(page);
}

// ---------------------------------------------------------------------------
// 列表页 DOM 解析
// ---------------------------------------------------------------------------

// 依次尝试多个选择器，兼容站点在新旧移动页之间切换结构。
function firstText(root, selectors) {
  for (const selector of selectors) {
    const node = root.selectFirst(selector);
    const text = node ? cleanText(node.text()) : '';
    if (text) return text;
  }
  return '';
}

// 与 firstText() 相同，但返回值来自指定 HTML 属性。
function firstAttr(root, selectors, name) {
  for (const selector of selectors) {
    const node = root.selectFirst(selector);
    const value = node ? node.attr(name) : '';
    if (value) return value;
  }
  return '';
}

// 过滤懒加载占位图；没有真实封面时不写 cover，由 App 显示默认占位。
function imageUrl(value) {
  const url = absoluteUrl(value);
  if (!url || /(?:loading|spacer|blank|transparent)\.(?:gif|png|svg)(?:\?|$)/i.test(url)) return '';
  return url;
}

// 站点目前主要使用 article.vitem；保留后两个兜底选择器方便站点渐进改版。
function cardItems(doc) {
  let cards = doc.select('article.vitem');
  if (!cards.length) cards = doc.select('.vitem');
  if (!cards.length) cards = doc.select('.well-sm');
  return cards;
}

/**
 * 解析一页视频卡片。
 *
 * 每个 item 的最小契约是 { id, title }：
 * - id 保存完整详情 URL，而不是只保存 viewkey；
 * - title 优先取 <bdi>，没有时回退到链接 title；
 * - coverHeaders 与当前卡片 Referer 一致，避免封面图因防盗链加载失败；
 * - remarks 保存时长，App 会显示在封面右下角。
 */
function parseItems(doc) {
  const items = [];
  const seen = {};
  for (const card of cardItems(doc)) {
    let linkNode = card.selectFirst('a[href*="view_video"]');
    if (!linkNode) linkNode = card.selectFirst('a[href*="view_video_hd"]');
    if (!linkNode) continue;

    const href = linkNode.attr('href');
    if (!isVideoLink(href)) continue;
    const link = absoluteUrl(href);
    const key = viewKey(link) || link;
    if (!link || !key || seen[key]) continue;
    seen[key] = true;

    const title = firstText(card, ['bdi', '.video-title', '.title-truncate'])
      || cleanText(linkNode.attr('title'));
    if (!title) continue;

    const coverRaw = firstAttr(card, ['img.img-responsive', 'img'], 'src')
      || firstAttr(card, ['img.img-responsive', 'img'], 'data-src')
      || firstAttr(card, ['img.img-responsive', 'img'], 'data-original');
    const cover = imageUrl(coverRaw);
    const duration = firstText(card, ['.duration']);
    const tags = [];
    if (card.selectFirst('.hd-text-icon')) tags.push('HD');

    // Keep the exact detail URL (including the list's category/page/view mode) so the media
    // Referer stays identical from detail parsing through playback.
    const item = { id: link, title: title };
    if (cover) {
      item.cover = cover;
      item.coverHeaders = requestHeaders(link);
    }
    if (duration) item.remarks = duration;
    if (tags.length) item.tags = tags;
    items.push(item);
  }
  return items;
}

// 通过 href 中是否存在下一页页码判断 hasMore。页码需要在 query 参数位置，避免误命中文本。
function hasNextPage(doc, page) {
  const next = pageNumber(page) + 1;
  const pattern = new RegExp('(?:[?&])page=' + next + '(?:[&#]|$)');
  return doc.select('a').some(function (node) {
    return pattern.test(String(node.attr('href') == null ? '' : node.attr('href')).replace(/&amp;/g, '&'));
  });
}

// 统一处理列表请求和解析失败。空列表按 E_PARSE 返回，避免 App 误认为该分类永久为空。
async function loadList(url, referer) {
  const page = await requestPage(url, referer || SITE + '/');
  const items = parseItems(page.doc);
  if (!items.length) {
    throw host.error('E_PARSE', '列表页没有可用视频，站点结构可能已变化');
  }
  return { page: page, items: items };
}

// ---------------------------------------------------------------------------
// 播放地址提取
// ---------------------------------------------------------------------------

// strencode2 的参数通常是 URL 编码后的 <source src="..."> 字符串。
function decodeEncodedSource(value) {
  const encoded = String(value == null ? '' : value);
  try {
    return decodeURIComponent(encoded);
  } catch (_) {
    return encoded;
  }
}

// 从纯 URL 或 <source src="..."> 片段中取出可播放的 HTTPS 地址。
// 不对 http:// 做降级播放；站点当前所有可用媒体都支持 HTTPS。
function cleanVideoUrl(value) {
  let url = String(value == null ? '' : value).trim()
    .replace(/\\\//g, '/')
    .replace(/\\u0026/gi, '&')
    .replace(/&amp;/g, '&');
  if (!url) return '';

  const source = url.match(/<source\b[^>]*\bsrc\s*=\s*(["'])(.*?)\1/i);
  if (source) url = source[2];
  if (url.startsWith('//')) url = 'https:' + url;
  if (/^http:\/\//i.test(url)) url = 'https://' + url.slice(7);
  return /^https:\/\//i.test(url) ? url : '';
}

/**
 * 汇总详情页内可能存在的所有视频地址，按可信度从高到低保留：
 *   1. strencode2() 编码的 Server A 地址；
 *   2. #player_one 直接提供的 <source> / video src；
 *   3. 页面脚本中的明文 MP4。
 *
 * 已知注释掉的内容可能是广告或预留模板，因此扫描明文时先移除 HTML 注释。
 */
function extractVideoUrls(body, doc) {
  const urls = [];
  const seen = {};
  function add(value) {
    const url = cleanVideoUrl(value);
    if (!url || seen[url]) return;
    seen[url] = true;
    urls.push(url);
  }

  const encodedPattern = /strencode2\s*\(\s*(["'])([\s\S]*?)\1\s*\)/gi;
  let match;
  while ((match = encodedPattern.exec(body)) !== null) {
    add(decodeEncodedSource(match[2]));
  }

  const domSource = firstAttr(doc, [
    '#player_one source',
    '#player_one video',
    'video#player_one source',
    'video#player_one',
    'video source'
  ], 'src');
  add(domSource);

  const visible = String(body == null ? '' : body).replace(/<!--[\s\S]*?-->/g, '');
  const source = visible.match(/<source\b[^>]*\bsrc\s*=\s*(["'])(.*?)\1/i);
  if (source) add(source[2]);

  const directPattern = /https?:\/\/[^"'<>\\\s]+\.mp4(?:\?[^"'<>\\\s]*)?/gi;
  const directText = visible.replace(/\\\//g, '/');
  while ((match = directPattern.exec(directText)) !== null) add(match[0]);
  return urls;
}

/**
 * 选择最合适的地址：
 * - 358999.mp4 是站点固定占位/演示源，不能播放；
 * - kwai.net 是播放器广告，不属于当前视频；
 * - 优先站点授权过的 CDN，其余保留首个可用地址作为兜底。
 */
function preferredVideo(urls) {
  const placeholder = /^https:\/\/ccm\.91p52\.com\/358999\.mp4(?:[?#]|$)/i;
  const ad = /^https:\/\/[^/]*kwai\.net\//i;
  const usable = urls.filter(function (url) {
    return !placeholder.test(url) && !ad.test(url);
  });
  const trusted = /^https:\/\/(?:[^/]+\.)?(?:btc620\.com|91p52\.com|killcovid2021\.com|rsc\.cdn77\.org)\//i;
  return usable.find(function (url) { return trusted.test(url); }) || usable[0] || urls[0] || '';
}

/**
 * 新版详情页会通过 /vlk.php 下发短期播放票据。
 *
 * 页面提供：
 *   var vbG="...";      // 视频级票据
 *   var vbGT="...";     // 浏览器/会话指纹
 *
 * 这里发送站点前端同结构的轻量 JSON。请求成功时返回 data.u；
 * 请求失败不是致命错误，调用方仍会回退到页面中的 <source> 与 strencode2 地址。
 */
async function ticketVideo(body, referer) {
  const page = String(body == null ? '' : body);
  const token = page.match(/\bvar\s+vbG\s*=\s*(["'])([^"']+)\1/i);
  const fingerprint = page.match(/\bvbGT\s*=\s*(["'])([^"']+)\1/i);
  if (!token || !fingerprint) return '';

  const payload = {
    g: token[2],
    t: fingerprint[2],
    ev: 'touchstart',
    op: 1200,
    mc: 1,
    tc: 1,
    sc: 0,
    kc: 0,
    wd: 0,
    gl: 'Apple GPU',
    sg: 0,
    nc: 0,
    pl: 0,
    lg: 2,
    ow: 390,
    oh: 844,
    sw: 390,
    sh: 844,
    tz: -480
  };
  const headers = requestHeaders(referer);
  headers['Content-Type'] = 'text/plain;charset=UTF-8';
  headers['Accept'] = 'application/json,text/plain,*/*';
  const res = await host.http.request({
    url: SITE + '/vlk.php',
    method: 'POST',
    headers: headers,
    body: JSON.stringify(payload),
    bodyType: 'text',
    timeout: 10000
  });
  if (res.status < 200 || res.status >= 300 || !res.body) return '';

  let data = res.body;
  if (typeof data === 'string') {
    try {
      data = JSON.parse(data);
    } catch (_) {
      return '';
    }
  }
  return data ? cleanVideoUrl(data.u) : '';
}

/**
 * 将站点播放服务器切到 Server A。
 *
 * 部分最近视频在 Server H 返回 VIP 限制，但普通登录账号仍可使用 Server A。
 * 这里只返回切换是否成功；之后会重新请求详情页，不能复用切换前签发的地址。
 */
async function switchToServerA() {
  try {
    const headers = requestHeaders(SITE + '/speed.php');
    const res = await host.http.request({
      url: SITE + '/speed.php',
      method: 'POST',
      headers: headers,
      body: { video_server: 'A', action: 'post', submit: '提交' },
      bodyType: 'form',
      timeout: 10000
    });
    const finalURL = String(res.url || '');
    return res.status >= 200 && res.status < 300 && finalURL.indexOf('/login.php') < 0;
  } catch (_) {
    return false;
  }
}

// ---------------------------------------------------------------------------
// 媒体有效期与调用内缓存
// ---------------------------------------------------------------------------

// 从 e=Unix秒 或 secure=...,Unix秒 中读取签名过期时间，并兼容毫秒时间戳。
function mediaExpirySeconds(url) {
  const text = String(url == null ? '' : url);
  const match = text.match(/[?&]e=(\d+)/i) || text.match(/secure=[^&#]*,(\d{10})(?:&|$)/i);
  if (!match) return 0;
  let expiresAt = Number(match[1]);
  if (!Number.isFinite(expiresAt) || expiresAt <= 0) return 0;
  if (expiresAt > 100000000000) expiresAt = Math.floor(expiresAt / 1000);
  return expiresAt > Math.floor(Date.now() / 1000) ? expiresAt : 0;
}

/**
 * 生成 idj1 播放结果。
 *
 * expiresAt 比媒体真实过期时间提前 30 秒，避免 App 在边界时刻拿着即将失效的地址重试。
 */
function playbackResult(url, referer) {
  const result = {
    streams: [{
      name: 'MP4',
      url: url,
      format: 'mp4',
      headers: mediaHeaders(referer)
    }]
  };
  const expiresAt = mediaExpirySeconds(url);
  if (expiresAt > 0) result.expiresAt = Math.max(1, expiresAt - 30);
  return result;
}

/**
 * 识别登录墙。
 *
 * 仅检查 login_register_header 不够，因为正常视频详情页也使用该样式；
 * 必须同时确认页面没有 #player_one，避免把正常详情误判为登录页。
 */
function loginLocked(body) {
  const page = String(body == null ? '' : body);
  return page.indexOf('最新视频仅限登录用户观看') >= 0
    || page.indexOf('最新視頻僅限登錄用戶觀看') >= 0
    || page.indexOf('login_register_header') >= 0 && page.indexOf('player_one') < 0;
}

/**
 * 从已登录页面头部的个人资料链接读取昵称。
 *
 * 91Porn 登录后会在顶部显示：
 *   <a href="/my_profile.php">用户名</a>
 *   <a href="/logout.php">退出</a>
 * 未登录时则只有 login.php 入口。这里只读取公开显示的昵称，
 * 不会读取 Cookie，也不会请求包含邮箱、密码字段的个人资料页。
 */
function accountNickname(doc) {
  const name = firstText(doc, [
    'a[href*="my_profile.php"]',
    '.pull-right a[href*="my_profile.php"]'
  ]);
  if (!name || /^(?:登录|登入|login|sign in)$/i.test(name)) return '';
  return name;
}

// 读取仍然有效的短期播放地址；过期项主动删除，避免长时间占用插件沙箱内存。
function cachedMedia(key) {
  if (!key) return '';
  const item = MEDIA_CACHE[key];
  if (!item) return '';
  if (item.expiresAt <= Date.now()) {
    delete MEDIA_CACHE[key];
    return '';
  }
  return item;
}

// 保存短期播放地址，最长 120 秒；有签名过期时间时进一步缩短到过期前 10 秒。
function rememberMedia(key, url, referer) {
  if (!key || !url) return;
  let expiresAt = Date.now() + 120000;
  const tokenExpiry = mediaExpirySeconds(url);
  if (tokenExpiry > 0) {
    expiresAt = Math.min(expiresAt, tokenExpiry * 1000 - 10000);
  }
  MEDIA_CACHE[key] = {
    url: url,
    referer: referer || SITE + '/',
    expiresAt: expiresAt
  };
}

// ---------------------------------------------------------------------------
// 详情元数据
// ---------------------------------------------------------------------------

/**
 * 按可靠性从高到低选择封面：
 * 播放器 poster > Open Graph > Twitter Card > 页面图片。
 * 图片地址仍由 App 的插件媒体白名单检查，脚本不会直接下载。
 */
function detailPoster(doc) {
  const candidates = [
    firstAttr(doc, ['#player_one'], 'poster'),
    firstAttr(doc, ['meta[property="og:image"]'], 'content'),
    firstAttr(doc, ['meta[name="twitter:image"]'], 'content'),
    firstAttr(doc, ['#player_one img', '.video-container img', 'img.img-responsive'], 'src')
  ];
  for (const candidate of candidates) {
    const url = imageUrl(candidate);
    if (url) return url;
  }
  return '';
}

// 标题优先使用详情页可见标题，再回退到社交元数据、<title>、viewkey。
function detailTitle(doc, id) {
  return firstText(doc, ['#videodetails h4', '.video-title', 'h1'])
    || cleanText(firstAttr(doc, ['meta[property="og:title"]', 'meta[name="twitter:title"]'], 'content'))
    || cleanText(doc.selectFirst('title') ? doc.selectFirst('title').text() : '')
    || viewKey(id)
    || '91Porn';
}

// ---------------------------------------------------------------------------
// idj1 导出接口
// ---------------------------------------------------------------------------

const __PLUGIN__ = {
  /**
   * 查询当前插件 Cookie 对应的 91Porn 登录状态。
   *
   * App 在用户完成网页登录、打开插件账号页或刷新账号信息时调用此函数。
   * 返回 loggedIn=false 会清除 App 缓存的账号资料；返回昵称后 App 显示“已登录”
   * 并允许退出账号。检测只依赖首页公开 DOM，不读取或返回任何 Cookie 值。
   */
  async accountProfile() {
    // 根路径会重新显示 18+ 年龄确认页；index.php 才复用网页登录后的会话。
    const loaded = await requestPage(SITE + '/index.php', SITE + '/');
    const loggedIn = !!loaded.doc.selectFirst('a[href*="logout.php"]');
    if (!loggedIn) return { loggedIn: false };

    const nickname = accountNickname(loaded.doc) || '91Porn 用户';
    return {
      loggedIn: true,
      id: nickname,
      nickname: nickname,
      subtitle: '登录状态有效，可访问近期视频'
    };
  },

  /**
   * 注销站点会话。
   *
   * 先请求 logout.php 让站点主动失效当前会话；即使请求失败也返回 ok，
   * 因为 App 随后会无条件清理该插件独立 Cookie 仓库和 WebView 数据。
   */
  async accountLogout() {
    try {
      await host.http.request({
        url: SITE + '/logout.php',
        headers: requestHeaders(SITE + '/'),
        timeout: 10000
      });
    } catch (error) {
      host.log('[91Porn] 站点退出请求失败，将由 App 清理本地会话', String(error));
    }
    return { ok: true };
  },

  /**
   * 插件首页。
   * 默认展示“本月最热”，并把完整分类列表返回给 App；分类栏中的“最近加精”
   * 和“当前最热”会通过 category() 单独加载。
   */
  async home() {
    const loaded = await loadList(listUrl('top', 1), SITE + '/');
    return {
      categories: CATEGORIES,
      items: loaded.items,
      hasMore: hasNextPage(loaded.page.doc, 1)
    };
  },

  /**
   * 分类列表。
   * id 来自 CATEGORIES；page 从 1 开始。最近的视频在未登录时仍会显示，
   * 点击播放后由 play() 返回明确的 E_LOGIN_REQUIRED，而不是静默隐藏内容。
   */
  async category({ id, page }) {
    const current = pageNumber(page);
    const url = listUrl(id, current);
    const loaded = await loadList(url, SITE + '/');
    return {
      items: loaded.items,
      page: current,
      hasMore: hasNextPage(loaded.page.doc, current)
    };
  },

  /**
   * 搜索视频。
   * 关键词为空时按首页行为返回默认分类，避免全局搜索在没有输入时产生空结果。
   */
  async search({ keyword, page }) {
    const query = cleanText(keyword);
    if (!query) {
      const loadedHome = await loadList(listUrl('top', 1), SITE + '/');
      return {
        categories: CATEGORIES,
        items: loadedHome.items,
        hasMore: hasNextPage(loadedHome.page.doc, 1)
      };
    }
    const current = pageNumber(page);
    const loaded = await loadList(searchUrl(query, current), SITE + '/');
    return {
      items: loaded.items,
      page: current,
      hasMore: hasNextPage(loaded.page.doc, current)
    };
  },

  /**
   * 获取详情。
   * 即使视频需要登录，也正常返回标题和详情元数据；登录检查延后到 play()，
   * 这样用户仍能看到详情页，并在插件设置中完成登录后再重试播放。
   */
  async detail({ id }) {
    const url = detailUrl(id);
    if (!url) throw host.error('E_NOT_FOUND', '视频 id 无效');
    const loaded = await requestPage(url, SITE + '/');
    const title = detailTitle(loaded.doc, id);
    const cover = detailPoster(loaded.doc);
    const desc = firstText(loaded.doc, ['#v_desc', '#videodetails .description']);
    const result = {
      title: title,
      desc: desc,
      tags: [],
      lines: [{
        name: '91Porn',
        episodes: [{ id: loaded.url, name: title }]
      }]
    };
    if (cover) {
      result.cover = cover;
      result.coverHeaders = requestHeaders(loaded.url);
    }
    return result;
  },

  /**
   * 解析播放地址。
   *
   * 处理顺序：
   *   1. 命中短期缓存则直接复用；
   *   2. 使用 videoServer=A 请求详情；
   *   3. 登录墙返回 E_LOGIN_REQUIRED；
   *   4. 先请求 /vlk.php 票据，再回退到页面内视频地址；
   *   5. 非 Server A 地址时尝试切换线路并重新解析；
   *   6. 返回短期缓存结果。
   *
   * 注意：不要在这里额外请求媒体地址做 HEAD/GET 探测。该 CDN 会限制连续请求，
   * 探测可能耗尽签名地址，导致播放器拿到 403。
   */
  async play({ episodeId, id }) {
    const key = episodeId || id;
    const mediaKey = viewKey(key);
    const cached = cachedMedia(mediaKey);
    if (cached) {
      host.log('[91Porn] 复用刚解析的播放地址', { host: (cached.url.match(/^https:\/\/([^/]+)/i) || [])[1] || 'unknown' });
      return playbackResult(cached.url, cached.referer);
    }
    const url = detailUrl(key);
    if (!url) throw host.error('E_NOT_FOUND', '播放 id 无效');

    // Server H（cdn77）对部分近期视频标记为 VIP-only；普通登录用户应走 Server A。
    let loaded = await requestPage(serverAUrl(url), SITE + '/');
    if (loginLocked(loaded.body)) {
      throw host.error('E_LOGIN_REQUIRED', '请在插件设置页登录 91Porn，完成后再返回重试');
    }

    // 票据地址优先；如果站点没有提供 vbG/vbGT，ticketVideo() 会直接返回空字符串。
    let ticketed = await ticketVideo(loaded.body, loaded.url);
    let video = ticketed || preferredVideo(extractVideoUrls(loaded.body, loaded.doc));

    // 非 btc620 的 CDN 可能仍指向 Server H。切换 Server A 后必须重新请求详情，
    // 因为签名 URL 与当前播放服务器绑定。
    if (video && !/^https:\/\/(?:[^/]+\.)?btc620\.com\//i.test(video)) {
      const switched = await switchToServerA();
      host.log('[91Porn] 尝试切换播放服务器', { switched: switched });
      if (switched) {
        loaded = await requestPage(serverAUrl(url), SITE + '/');
        ticketed = await ticketVideo(loaded.body, loaded.url);
        const switchedVideo = ticketed || preferredVideo(extractVideoUrls(loaded.body, loaded.doc));
        if (switchedVideo) video = switchedVideo;
      }
    }
    if (!video) {
      throw host.error('E_PARSE', '详情页没有找到可播放的视频地址');
    }

    // 日志只记录媒体主机、URL 长度和取流方式，不输出签名 URL，避免日志泄露短期凭证。
    const hostName = (video.match(/^https:\/\/([^/]+)/i) || [])[1] || 'unknown';
    host.log('[91Porn] 播放地址已解析', { host: hostName, urlLength: video.length, ticketed: !!ticketed, serverA: true });
    rememberMedia(mediaKey, video, loaded.url);
    return playbackResult(video, loaded.url);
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

