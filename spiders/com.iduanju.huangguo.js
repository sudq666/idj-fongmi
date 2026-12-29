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
      // 只缓存静态 JS/CSS 资源，所有列表/API 请求保持实时
      const cacheKey = method === 'GET' && /\.(?:js|css)(?:\?|$)/i.test(String(p.url || ''))
        ? p.url + '|' + JSON.stringify(p.headers || {}) : null;
      if (cacheKey) {
        const hit = __httpCache.get(cacheKey);
        if (hit && Date.now() - hit.t < 300000) return hit.r;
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
        if (__httpCache.size > 60) { const now = Date.now(); for (const [k, e] of __httpCache) if (now - e.t > 300000) __httpCache.delete(k); }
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

const __SITE_KEY__ = "com.iduanju.huangguo";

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

// 黄果短剧 — three sub-sources ported from the native client:
//   ai     huangguoai.com mirrors (HTML cards + /api JSON + ranks JSON-LD + playback POST)
//   video  huangguo.video (HTML cards, data-hls; Cloudflare handled by the host)
//   legacy cloudfront app API (AES-CBC params + encrypted responses + guest login)
const WEB_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.6 Mobile/15E148 Safari/604.1';

const AI_MIRRORS = [
  'https://huangguoai.io', 'https://thu.agdkczeyx.cc', 'https://ttvoij.ediayikma.cc',
  'https://00b4b.adihsppe.cc', 'https://bsl8m.adihsppe.cc', 'https://brma.adihsppe.cc',
  'https://mzofzp.adihsppe.cc', 'https://rpb7bz.adihsppe.cc', 'https://v2tg.adihsppe.cc',
  'https://huangguoai.com', 'https://hgai12.com', 'https://huangguoai.me',
  'https://huangguoai.ai',
];
const AI_CHANNELS = [
  { slug: 'recommend', name: '精选推荐', kind: 'html' },
  { slug: 'newest', name: '最近上新', kind: 'html' },
  { slug: 'hot', name: '热播榜', kind: 'rank', isRank: true },
  { slug: 'rank-recommend', name: '推荐榜', kind: 'rank', isRank: true },
  { slug: 'potential', name: '潜力榜', kind: 'rank', isRank: true },
  { slug: 'ai-duanju', name: 'AI短剧', kind: 'api' },
  { slug: 'ai-manju', name: 'AI漫剧', kind: 'api' },
  { slug: 'original', name: '黄果原创', kind: 'html' },
];
const VIDEO_BASE = 'https://huangguo.video';
const VIDEO_CHANNELS = [
  { slug: '0', name: '全部' }, { slug: '1', name: 'MV/音乐剧' },
  { slug: '2', name: '短片' }, { slug: '3', name: '连续剧' }, { slug: '4', name: '片段' },
];
const LEGACY_FE = 'https://d2pypzndaqisk.cloudfront.net';
const LEGACY_APIS = ['https://dr6skssi3nxbk.cloudfront.net', 'https://d18ka9rqpfd3lo.cloudfront.net', 'https://d37n0wjehmw08f.cloudfront.net'];
const LEGACY_CDN = 'https://sjljsla.lkkwip.cn';
const LEGACY_IMG = 'https://zzzznnn.lkkwip.cn';
const LEGACY_XUA = 'BuildID=com.abc.Butterfly;SysType=ios;DevID=00000000000000000000000000000000;Ver=1.0.0;DevType=iPhone;DeviceBrand=APPLE;DeviceModel=iPhone;SystemName=iOS;SystemVersion=18.7;Terminal=1;IsH5=1;Sid=00000000000000000000000000000000';
const NON_CONSENT = [];

let AI = { base: '', at: 0 };
let LG = { s: null, loaded: false };

// ---------- text utils ----------
function utf8Bytes(s) {
  const out = [];
  for (let i = 0; i < s.length; i++) {
    let c = s.charCodeAt(i);
    if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
      const lo = s.charCodeAt(i + 1);
      if (lo >= 0xdc00 && lo <= 0xdfff) { c = 0x10000 + ((c - 0xd800) << 10) + (lo - 0xdc00); i++; }
    }
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return out;
}

function urlEncode(s) {
  const bytes = utf8Bytes(String(s));
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    const b = bytes[i];
    const keep = (b >= 65 && b <= 90) || (b >= 97 && b <= 122) || (b >= 48 && b <= 57) ||
      b === 45 || b === 95 || b === 46 || b === 126;
    if (keep) out += String.fromCharCode(b);
    else if (b === 32) out += '+';
    else out += '%' + (b < 16 ? '0' : '') + b.toString(16).toUpperCase();
  }
  return out;
}

function int(v) { const n = parseInt(v, 10); return isFinite(n) ? n : 0; }
function str(v) { return v == null ? '' : String(v); }

// ---------- HTML helpers (mirror the native regex scraper) ----------
const RE_NON_CONTENT = /<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>|<style\b[^>]*>[\s\S]*?<\/style\s*>/gi;

function groups(p, s) {
  const m = new RegExp(p, 'i').exec(s);
  return m ? m : null;
}
function all(p, s) {
  const re = new RegExp(p, 'gi');
  const out = [];
  let m;
  while ((m = re.exec(s)) !== null) {
    out.push(m);
    if (m[0] === '') re.lastIndex++;
  }
  return out;
}
function htmlReplace(p, s, withText) { return s.replace(new RegExp(p, 'gi'), withText); }

function unescapeHtml(s) {
  let t = String(s);
  const map = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&#x27;': "'", '&apos;': "'", '&nbsp;': ' ', '&#x2F;': '/', '&#47;': '/' };
  for (const k in map) t = t.split(k).join(map[k]);
  t = t.replace(/&#(\d+);/g, (m, n) => { try { return String.fromCodePoint(parseInt(n, 10)); } catch (e) { return m; } });
  return t;
}

function cleanText(s) {
  let t = htmlReplace(RE_NON_CONTENT.source, String(s), ' ');
  t = t.replace(/<[^>]+>/g, ' ');
  t = unescapeHtml(t);
  return t.replace(/[\s\u00a0\u3000]+/g, ' ').trim();
}

function attr(block, names) {
  for (let i = 0; i < names.length; i++) {
    const m = groups('\\b' + names[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*=\\s*["\']([^"\']+)["\']', block);
    if (m) return unescapeHtml(m[1]).trim();
  }
  return '';
}

function classText(raw, cls) {
  const c = cls.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = groups('<[^>]+class=["\'][^"\']*\\b' + c + '\\b[^"\']*["\'][^>]*>([\\s\\S]*?)</[a-z0-9]+>', raw);
  return m ? cleanText(m[1]) : '';
}

function pageTitle(h) {
  let m = groups('<h1[^>]*>([\\s\\S]*?)</h1>', h);
  if (m) { const t = cleanText(m[1]); if (t) return t; }
  m = groups('<meta\\b[^>]*property=["\']og:title["\'][^>]*content=["\']([^"\']+)["\'][^>]*>', h);
  if (m) return unescapeHtml(m[1]).trim();
  m = groups('<title[^>]*>([\\s\\S]*?)</title>', h);
  if (m) return cleanText(m[1]);
  return '';
}
function metaDescription(h) {
  const m = groups('<meta\\b[^>]*(?:name|property)=["\'](?:description|og:description)["\'][^>]*content=["\']([^"\']+)["\'][^>]*>', h);
  return m ? unescapeHtml(m[1]) : '';
}
function ogImage(h) {
  const m = groups('<meta\\b[^>]*property=["\']og:image["\'][^>]*content=["\']([^"\']+)["\'][^>]*>', h);
  return m ? m[1].trim() : '';
}
function episodeIndex(s, fallback) {
  const m = groups('(?:第\\s*0*(\\d+)\\s*(?:集|话|期)|(?:更新至|共|全)\\s*0*(\\d+)\\s*(?:集|话|期)|(?:episode|ep)\\s*#?\\s*0*(\\d+))', s);
  if (m) for (let i = 1; i < m.length; i++) if (m[i]) { const n = int(m[i]); if (n > 0) return n; }
  return fallback;
}
function cleanID(s) {
  let t = unescapeHtml(String(s)).replace(/^[ \/\t\r\n"']+|[ \/\t\r\n"']+$/g, '');
  const i = t.search(/[?#]/);
  if (i >= 0) t = t.slice(0, i);
  return t;
}
function detailID(s) {
  const p = pathParts(s);
  for (let i = 0; i < p.length - 1; i++) if (p[i] === 'detail') return cleanID(p[i + 1]);
  return '';
}
function titleNeedsRepair(t, id) {
  const x = String(t || '').trim();
  return !x || x === id || x === '短剧' || x === '搜索' ||
    /(?:\b(?:class|type|title|aria-label)\s*=|(?:data|ata)-search-input|hg-search(?:__|-))/.test(x);
}
function resolveURL(base, rel) {
  const r = unescapeHtml(String(rel || '')).trim().replace(/\\\//g, '/');
  if (!r) return '';
  try { return host.url.resolve(base, r); } catch (e) { return ''; }
}
function pathParts(u) {
  const m = String(u).match(/^[a-z]+:\/\/[^\/]+(\/[^?#]*)?/i);
  const p = m ? (m[1] || '/') : String(u).split(/[?#]/)[0];
  return p.split('/').filter(function (x) { return x.length > 0; });
}
function mediaURL(page, raw) {
  const t = unescapeHtml(String(raw || '')).replace(/^[ \t\r\n"']+|[ \t\r\n"']+$/g, '');
  if (!t) return '';
  const r = resolveURL(page, t);
  const l = r.toLowerCase();
  return (l.indexOf('.m3u8') >= 0 || l.indexOf('.mp4') >= 0) ? r : '';
}

// ---------- HTTP ----------
async function rq(url, opt) {
  opt = opt || {};
  const headers = Object.assign({ 'User-Agent': WEB_UA, 'Accept': opt.accept || 'application/json, text/javascript, */*; q=0.01', 'Accept-Language': 'zh-CN,zh;q=0.9' }, opt.headers || {});
  if (opt.referer) headers['Referer'] = opt.referer;
  const o = { url: url, headers: headers, timeout: opt.timeout || 8000, redirect: 'follow' };
  if (opt.method) o.method = opt.method;
  if (opt.body !== undefined) { o.body = opt.body; if (!o.method) o.method = 'POST'; }
  if (opt.responseType) o.responseType = opt.responseType;
  if (opt.cloudflare) o.cloudflare = opt.cloudflare;
  const r = await host.http.request(o);
  return { status: r.status, url: str(r.url) || url, body: r.body == null ? '' : String(r.body), raw: r.body };
}
async function rqJson(url, opt) {
  const r = await rq(url, opt);
  if (r.status !== 200) throw host.error('E_HTTP', '黄果接口 HTTP ' + r.status);
  try { return JSON.parse(r.body); } catch (e) { throw host.error('E_PARSE', '黄果接口返回非 JSON'); }
}
function hostOf(u) { const m = String(u).match(/^https?:\/\/([^\/]+)/i); return m ? m[1] : ''; }

// ---------- items ----------
function remarksOf(total, finished) {
  if (!total) return finished ? '已完结' : '';
  return finished ? '全' + total + '集' : '更新至' + total + '集';
}
function coverTransformFor(u) {
  const l = String(u || '').toLowerCase();
  if (l.indexOf('drleao.') >= 0 || l.indexOf('qnlycc.') >= 0 || l.indexOf('gwvoos.') >= 0 || l.indexOf('hfdqcn.') >= 0 || (l.indexOf('//pic.') >= 0 && l.indexOf('/upload_01/') >= 0)) {
    return { type: 'aes', mode: 'cbc', key: 'f5d965df75336270', iv: '97b60394abc2fbe1', keyEncoding: 'utf8', padding: 'none' };
  }
  if (l.indexOf('lkkwip.cn') >= 0 || (l.indexOf('/cf') >= 0 && l.indexOf('/image/') >= 0)) {
    return { type: 'xor', key: '2019ysapp7527', maxBytes: 100 };
  }
  return null;
}
function makeItem(id, title, cover, remarks, tags) {
  const it = { id: id, title: title, cover: cover || '', remarks: remarks || '', orientation: 'portrait' };
  const tf = coverTransformFor(cover);
  if (tf) it.coverTransform = tf;
  if (tags && tags.length) it.tags = tags;
  return it;
}
function blocked(title) {
  const t = String(title || '');
  for (let i = 0; i < NON_CONSENT.length; i++) if (t.toLowerCase().indexOf(NON_CONSENT[i].toLowerCase()) >= 0) return true;
  return false;
}

// ================= AI site =================
function aiStoredBase() { try { return str(host.storage.get('ai.base')); } catch (e) { return ''; } }
function aiStoredMirrors() { try { const v = host.storage.get('ai.mirrors'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
function aiSaveBase(base) { try { host.storage.set('ai.base', base); } catch (e) {} }
function aiInvalidate() { AI.base = ''; AI.at = 0; }

async function aiProbe(base) {
  try {
    const r1 = await rq(base + '/', { accept: 'text/html', timeout: 3500 });
    if (r1.status !== 200) return { base: '', err: 'HTTP ' + r1.status };
    const body = r1.body;
    if (body.indexOf('hg-drama-card') < 0 && body.indexOf('videoInitialData') < 0 && body.indexOf('/ai-duanju/') < 0) {
      return { base: '', err: '非目录页' };
    }
    const origin = (r1.url.match(/^(https?:\/\/[^\/]+)/) || [])[1] || base;
    const r2 = await rq(origin + '/api/videos/category/ai-duanju?sort=hot&page=1&size=1', { referer: origin + '/', timeout: 3500 });
    if (r2.status !== 200) return { base: '', err: 'API HTTP ' + r2.status };
    const j = JSON.parse(r2.body);
    if (!j || !j.data || !Array.isArray(j.data.items)) return { base: '', err: 'API 结构不符' };
    const final = (r2.url.match(/^(https?:\/\/[^\/]+)/) || [])[1] || origin;
    return { base: final, err: '' };
  } catch (e) {
    return { base: '', err: e && e.message ? String(e.message) : String(e || '请求失败') };
  }
}

async function aiLearnMirrors(base) {
  let at = 0;
  try { at = int(host.storage.get('ai.mirrorsAt')); } catch (e) {}
  if (at && Date.now() - at < 12 * 3600 * 1000) return;
  try {
    const r = await rq(base + '/go-home/', { accept: 'text/html', referer: base + '/', timeout: 4000 });
    if (r.status !== 200) return;
    const found = [];
    const re = /https:\/\/((?:[a-z0-9-]+\.)?(?:adihsppe\.cc|huangguoai\.(?:com|io|me|ai)|hgai\d*\.com))(?=[\/"'\s<])/gi;
    let m;
    while ((m = re.exec(r.body)) !== null) {
      const o = 'https://' + m[1];
      if (found.indexOf(o) < 0) found.push(o);
    }
    if (found.length) host.storage.set('ai.mirrors', found.slice(0, 24));
    host.storage.set('ai.mirrorsAt', Date.now());
  } catch (e) {}
}

async function ensureAIBase() {
  if (AI.base && Date.now() - AI.at < 10 * 60 * 1000) return AI.base;
  const cands = [];
  function add(x) { if (x && cands.indexOf(x) < 0) cands.push(x); }
  add(aiStoredBase());
  AI_MIRRORS.forEach(add);
  aiStoredMirrors().forEach(add);
  const started = Date.now();
  let tried = 0;
  let lastErr = '';
  for (let i = 0; i < cands.length; i++) {
    if (tried >= 4 && Date.now() - started > 12000) break;
    tried++;
    const res = await aiProbe(cands[i]);
    if (res.base) {
      AI.base = res.base; AI.at = Date.now(); aiSaveBase(res.base);
      aiLearnMirrors(res.base);
      host.log && host.log('[黄果] AI 站镜像 ' + res.base);
      return res.base;
    }
    if (res.err) {
      lastErr = cands[i] + ': ' + res.err;
      host.log && host.log('[黄果] 跳过镜像 ' + cands[i] + ' · ' + res.err);
    }
  }
  const detail = lastErr ? '（已试 ' + tried + ' 个；' + lastErr + '）' : '（已试 ' + tried + ' 个）';
  throw host.error('E_NETWORK', '黄果 AI 站镜像均不可用' + detail);
}

function aiJSONCards(root, base) {
  const out = [];
  const seen = {};
  function walk(v) {
    if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) walk(v[i]); return; }
    if (!v || typeof v !== 'object') return;
    if (v.id != null) {
      let id = cleanID(str(v.id) || str(v.videoId) || str(v.slug));
      const d = detailID(id); if (d) id = d;
      const title = str(v.title) || str(v.name) || str(v.videoTitle);
      if (id && !titleNeedsRepair(title, id) && !seen[id]) {
        seen[id] = 1;
        const cover = str(v.cover) || str(v.coverUrl) || str(v.cover_url) || str(v.coverImage) || str(v.image) || str(v.thumbnail) || str(v.poster);
        const eps = int(v.episode_count || v.episodeCount || v.total_episodes || v.totalEpisodes || (typeof v.episodes === 'number' ? v.episodes : 0));
        const fin = v.is_finished === true || int(v.is_finished) === 1;
        out.push(makeItem(id, title, resolveURL(base + '/', cover), remarksOf(eps, fin), []));
      }
      return;
    }
    for (const k in v) walk(v[k]);
  }
  walk(root);
  return out;
}

function aiCardsHTML(html, pageURL) {
  const markup = htmlReplace(RE_NON_CONTENT.source, html, '');
  const out = [];
  const seen = {};
  function add(it) { if (it && !seen[it.id]) { seen[it.id] = 1; out.push(it); } }
  const starts = all('<div\\b[^>]*class=["\'][^"\']*\\bhg-drama-card\\b[^"\']*["\'][^>]*>', markup);
  for (let i = 0; i < starts.length; i++) {
    const st = starts[i].index;
    const end = i + 1 < starts.length ? starts[i + 1].index : markup.length;
    const block = markup.slice(st, end);
    let id = cleanID(attr(block, ['data-track-id']));
    if (!id) { const m = groups('href=["\']([^"\']*?/(?:video|detail)/([^"\'\/?#]+)[^"\']*)["\']', block); if (m) id = cleanID(m[2]); }
    if (!id) continue;
    let title = attr(block, ['data-track-title']);
    if (titleNeedsRepair(title, id)) title = classText(block, 'hg-drama-card__title');
    if (titleNeedsRepair(title, id)) title = attr(block, ['alt', 'title']);
    if (titleNeedsRepair(title, id)) continue;
    let cover = resolveURL(pageURL, attr(block, ['data-src', 'data-original', 'src']));
    if (cover.indexOf('cover-placeholder') >= 0) cover = '';
    const epText = classText(block, 'hg-drama-card__episode');
    const eps = int(attr(block, ['data-ep-base'])) || episodeIndex(epText, 0);
    const tags = [];
    const tms = all('<a\\b[^>]*class=["\'][^"\']*\\bhg-tag\\b[^"\']*["\'][^>]*>([\\s\\S]*?)</a>', block);
    for (let k = 0; k < tms.length; k++) { const t = cleanText(tms[k][1]); if (t) tags.push(t); }
    add(makeItem(id, title, cover, epText || remarksOf(eps, false), tags));
  }
  if (!out.length) {
    const links = all('<a\\b[^>]*href=["\']([^"\']*?/(?:video|detail)/([^"\'\/?#]+)[^"\']*)["\'][^>]*>([\\s\\S]*?)</a>', markup);
    for (let i = 0; i < links.length; i++) {
      const id = cleanID(links[i][2]);
      let t = attr(links[i][0], ['title', 'alt', 'aria-label']);
      if (titleNeedsRepair(t, id)) t = cleanText(links[i][3]);
      if (titleNeedsRepair(t, id)) continue;
      add(makeItem(id, t, resolveURL(pageURL, attr(links[i][0], ['data-src', 'data-original', 'src'])), '', []));
    }
  }
  return out;
}

function aiRank(html, slug, base) {
  const covers = {};
  const hrefs = all('href=["\']([^"\']*/video/(\\d+)[^"\']*)["\']', html);
  for (let i = 0; i < hrefs.length; i++) {
    const id = hrefs[i][2];
    if (covers[id]) continue;
    const windowText = html.slice(hrefs[i].index, hrefs[i].index + 1200);
    const c = groups('(https://pic\\.(?:drleao\\.cn|qnlycc\\.cn|gwvoos\\.com|hfdqcn\\.cn)/[^"\'\\s<>]+|https://pic\\.[a-z0-9.-]+/upload_01/[^"\'\\s<>]+)', windowText);
    if (c) covers[id] = c[1];
  }
  const scripts = all('<script[^>]*ld\\+json[^>]*>([\\s\\S]*?)</script>', html);
  for (let i = 0; i < scripts.length; i++) {
    let o;
    try { o = JSON.parse(unescapeHtml(scripts[i][1])); } catch (e) { continue; }
    const graph = o && Array.isArray(o['@graph']) ? o['@graph'] : [];
    for (let g = 0; g < graph.length; g++) {
      const node = graph[g];
      if (!node || node['@type'] !== 'ItemList' || str(node['@id']).indexOf('/ranks/' + slug + '/#itemlist') < 0) continue;
      const els = Array.isArray(node.itemListElement) ? node.itemListElement : [];
      const out = [];
      for (let e = 0; e < els.length; e++) {
        const el = els[e] || {};
        const id = cleanID(str(el.url).replace(/^\/*/, '').indexOf('/video/') >= 0 ? pathParts(str(el.url)).slice(-1)[0] : '');
        const name = str(el.name);
        if (!id || !name) continue;
        out.push(makeItem(id, name, covers[id] || '', '', []));
        out[out.length - 1].rank = int(el.position) || 0;
      }
      return out;
    }
  }
  return [];
}

async function aiList(slug, page) {
  const ch = AI_CHANNELS.filter(function (c) { return c.slug === slug; })[0];
  const base = await ensureAIBase();
  try {
    if (ch && ch.kind === 'rank') {
      if (page > 1) return { items: [], hasMore: false };
      const r = await rq(base + '/ranks/' + slug.replace('rank-', '') + '/', { accept: 'text/html', referer: base + '/', timeout: 10000 });
      if (r.status !== 200) throw host.error('E_HTTP', '黄果榜单 HTTP ' + r.status);
      return { items: aiRank(r.body, slug.replace('rank-', ''), base), hasMore: false };
    }
    if (ch && ch.kind === 'api') {
      const u = base + '/api/videos/category/' + slug + '?sort=hot&page=' + page + '&size=24';
      try {
        const j = await rqJson(u, { referer: base + '/' + slug + '/', timeout: 10000 });
        const items = aiJSONCards(j, base);
        if (items.length) return { items: items, hasMore: items.length >= 24 };
      } catch (e) {
        if (page > 1) throw e;
      }
      if (page > 1) return { items: [], hasMore: false };
      const r = await rq(base + '/' + slug + '/', { accept: 'text/html', referer: base + '/', timeout: 10000 });
      if (r.status !== 200) throw host.error('E_HTTP', '黄果频道 HTTP ' + r.status);
      return { items: aiCardsHTML(r.body, base + '/' + slug + '/'), hasMore: false };
    }
    const u = base + '/' + slug + '/' + page + '/';
    const r = await rq(u, { accept: 'text/html', referer: base + '/', timeout: 10000 });
    if (r.status !== 200) throw host.error('E_HTTP', '黄果频道 HTTP ' + r.status);
    const items = aiCardsHTML(r.body, u);
    return { items: items, hasMore: items.length > 0 };
  } catch (e) {
    aiInvalidate();
    throw e;
  }
}

async function aiDetail(id) {
  const base = await ensureAIBase();
  let title = '', cover = '', desc = '', tags = [], eps = [];
  if (/^\d{1,20}$/.test(id)) {
    try {
      const j = await rqJson(base + '/api/videos/' + id, { referer: base + '/video/' + id + '/', timeout: 10000 });
      const d = j && j.data ? j.data : {};
      title = str(d.title);
      cover = resolveURL(base + '/', str(d.cover) || str(d.cover_url));
      desc = str(d.description);
      const raw = Array.isArray(d.episodes) ? d.episodes : [];
      for (let i = 0; i < raw.length; i++) {
        const e = raw[i] || {};
        const n = int(e.ep_num);
        if (n > 0) eps.push({ id: String(n), name: '第' + n + '集', duration: int(e.duration) });
      }
    } catch (e) {}
  }
  if (!eps.length || !title) {
    const page = base + '/video/' + id + '/';
    const r = await rq(page, { accept: 'text/html', referer: base + '/', timeout: 10000 });
    if (r.status !== 200) throw host.error('E_HTTP', '黄果详情 HTTP ' + r.status);
    const h = r.body;
    if (!title) title = pageTitle(h) || '';
    if (!cover) {
      for (const key of ['coverSrc', 'posterSrc', 'cover_src', 'poster', 'cover']) {
        const m = groups('"' + key + '"\\s*:\\s*"([^"]+)"', h);
        if (m) { const c = resolveURL(page, unescapeHtml(m[1].replace(/\\\//g, '/')).trim()); if (c && c.indexOf('eisees.com') < 0) { cover = c; break; } }
      }
    }
    if (!cover) { const c = groups('(https://pic\\.(?:drleao\\.cn|qnlycc\\.cn|gwvoos\\.com|hfdqcn\\.cn)/[^"\'\\s<>]+|https://pic\\.[a-z0-9.-]+/upload_01/[^"\'\\s<>]+)', h); if (c) cover = c[1]; }
    if (!cover) { const og = resolveURL(page, ogImage(h)); if (og && og.indexOf('eisees.com') < 0) cover = og; }
    if (!desc) desc = metaDescription(h);
    if (!eps.length) eps = aiEpisodesHTML(h, page, id);
  }
  if (!eps.length) throw host.error('E_NOT_FOUND', '黄果详情没有可播放分集');
  const det = {
    title: title || ('黄果 ' + id), cover: cover, desc: desc, tags: tags, actors: [],
    lines: [{ name: '黄果短剧', episodes: eps }],
  };
  const tf = coverTransformFor(cover);
  if (tf) det.coverTransform = tf;
  return det;
}

function aiEpisodesHTML(html, pageURL, sourceID) {
  const markup = htmlReplace(RE_NON_CONTENT.source, html, '');
  const links = all('<a\\b[^>]*href=["\']([^"\']*/video/[^"\']+)["\'][^>]*>([\\s\\S]*?)</a>', markup);
  function linkOf(href) {
    const full = resolveURL(pageURL, href);
    const parts = pathParts(full);
    if (parts.length < 2 || parts.length > 3 || parts[0] !== 'video' || parts[1] !== sourceID) return null;
    return { full: full, key: parts.length === 3 ? cleanID(parts[2]) : '1' };
  }
  function isControl(tag) {
    if (attr(tag, ['data-ep-id'])) return true;
    const cls = attr(tag, ['class']);
    return (' ' + cls + ' ').indexOf(' hg-web-play__ep ') >= 0;
  }
  let marked = false;
  for (let i = 0; i < links.length; i++) { if (linkOf(links[i][1]) && isControl(links[i][0])) { marked = true; break; } }
  const seen = {};
  const used = {};
  const eps = [];
  for (let i = 0; i < links.length; i++) {
    const l = linkOf(links[i][1]);
    if (!l || (marked && !isControl(links[i][0])) || seen[l.key] || seen[l.full]) continue;
    seen[l.key] = 1; seen[l.full] = 1;
    let title = attr(links[i][0], ['title', 'aria-label']) || cleanText(links[i][2]);
    let idx = int(attr(links[i][0], ['data-ep-id']));
    if (idx <= 0) { const m = groups('/ep-(\\d+)(?:/|$)', l.full); if (m) idx = int(m[1]); }
    if (idx <= 0 && l.key === '1') idx = 1;
    if (idx <= 0) idx = episodeIndex(title, eps.length + 1);
    while (used[idx]) idx++;
    used[idx] = 1;
    const generic = !title || /^\d+$/.test(title) || ['立即播放', '播放', '选集', '正片', '在线观看'].indexOf(title) >= 0;
    eps.push({ id: String(idx), name: generic ? '第' + idx + '集' : title, duration: 0 });
  }
  eps.sort(function (a, b) { return int(a.id) - int(b.id); });
  return eps;
}

async function aiPlay(id, ep) {
  if (!/^\d{1,20}$/.test(id) || ep <= 0) throw host.error('E_NOT_FOUND', '黄果分集参数无效');
  const base = await ensureAIBase();
  const page = base + '/video/' + id + '/';
  const headers = {};
  const referer = base + '/video/' + id + '/ep-' + ep + '/';
  const body = {};
  try {
    const env = await rqJson(base + '/api/videos/' + id + '/episodes/' + ep + '/playback', {
      method: 'POST', body: body, accept: 'application/json, text/javascript, */*; q=0.01', referer: page, timeout: 10000,
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest', 'Origin': base },
    });
    if (!(int(env.status) === 1 || int(env.code) === 200)) throw host.error('E_UPSTREAM', str(env.msg) || '黄果取流失败');
    const data = env.data || {};
    const streams = data.streams || {};
    const main = str(streams.main);
    const hevc = str(streams.hevc);
    const cdn = data.cdn || {};
    const ck = str(cdn.authKey), cv = str(cdn.authValue), app = str(cdn.app);
    const cdnOn = cdn.m3u8Enabled === true || cdn.otherEnabled === true;
    if (cdnOn && ck.toLowerCase() === 'x-cdn-auth' && cv && app && cv.length <= 2048 && app.length <= 64 && !/[\u0000-\u0020\u007f]/.test(cv + app)) {
      headers['x-cdn-auth'] = cv; headers['x-cdn-app'] = app;
    }
    const out = [];
    if (main.indexOf('https://') === 0) out.push({ url: main, format: main.toLowerCase().indexOf('.m3u8') >= 0 ? 'hls' : 'mp4', name: '高清', headers: headers });
    if (hevc.indexOf('https://') === 0) out.push({ url: hevc, format: hevc.toLowerCase().indexOf('.m3u8') >= 0 ? 'hls' : 'mp4', name: 'HEVC', headers: headers });
    if (out.length) return { streams: out };
  } catch (e) {}
  const r = await rq(page, { accept: 'text/html', referer: base + '/', timeout: 10000 });
  if (r.status !== 200) throw host.error('E_UPSTREAM', '黄果取流失败');
  const media = aiVideoURL(r.body, page);
  if (!media) throw host.error('E_UNSUPPORTED', '黄果未返回播放地址');
  return { streams: [{ url: media, format: media.toLowerCase().indexOf('.m3u8') >= 0 ? 'hls' : 'mp4', name: '高清', headers: { 'Referer': page, 'Origin': base } }] };
}

function aiVideoURL(h, pageURL) {
  const m = groups('<script\\b[^>]*id=["\']videoInitialData["\'][^>]*>([\\s\\S]*?)</script>', h);
  if (m) {
    let o = null;
    try { o = JSON.parse(unescapeHtml(m[1])); } catch (e) {}
    if (o) {
      let u = mediaURL(pageURL, str(o.videoSrc) || str(o.videoUrl) || str(o.playUrl));
      if (u) return u;
      const eps = o.epPlaySrcs || {};
      let pref = str(o.ep) || str(o.episode);
      const e = groups('/ep-(\\d+)(?:/|$)', pageURL);
      if (e) pref = e[1];
      if (pref && eps[pref]) { u = mediaURL(pageURL, str(eps[pref])); if (u) return u; }
      const keys = Object.keys(eps);
      for (let i = 0; i < keys.length; i++) { u = mediaURL(pageURL, str(eps[keys[i]])); if (u) return u; }
    }
  }
  const d = groups('data-play-src=["\']([^"\']+)["\']', h);
  if (d) { const u = mediaURL(pageURL, d[1]); if (u) return u; }
  const vs = all('["\']?(?:videoSrc|videoUrl|playUrl)["\']?\\s*[:=]\\s*["\']([^"\']+\\.(?:m3u8|mp4)(?:[^"\']*)?)["\']', h);
  for (let i = 0; i < vs.length; i++) { const u = mediaURL(pageURL, vs[i][1]); if (u) return u; }
  return '';
}

// ================= 视频站 =================
function videoCardBlocks(html) {
  const arts = all('<article\\b[^>]*class=["\'][^"\']*\\bvideo-card\\b[^"\']*["\'][^>]*>[\\s\\S]*?</article>', html);
  if (arts.length) return arts.map(function (m) { return m[0]; });
  return all('<a\\b[^>]*href=["\']([^"\']*/(?:series|video)/[^"\'/?#]+[^"\']*)["\'][^>]*>[\\s\\S]*?</a>', html).map(function (m) { return m[0]; });
}
function videoRef(href) {
  const parts = pathParts(unescapeHtml(href));
  for (let i = 0; i < parts.length - 1; i++) {
    if (parts[i] === 'series' || parts[i] === 'video') {
      const c = cleanID(parts[i + 1]);
      return c ? { kind: parts[i], sid: parts[i] + '/' + c } : null;
    }
  }
  return null;
}
function videoCards(html, pageURL) {
  const blocks = videoCardBlocks(html);
  const out = [];
  const seen = {};
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const l = groups('<a\\b[^>]*href=["\']([^"\']*/(?:series|video)/[^"\'/?#]+[^"\']*)["\']', b);
    if (!l) continue;
    const ref = videoRef(l[1]);
    if (!ref || seen[ref.sid]) continue;
    seen[ref.sid] = 1;
    let title = attr(b, ['title', 'alt', 'aria-label']);
    if (!title) title = cleanText(b);
    if (!title) continue;
    out.push(makeItem('v:' + ref.sid, title, resolveURL(pageURL, attr(b, ['data-src', 'data-original', 'src'])), classText(b, 'text-gold-dim'), []));
  }
  return out;
}
function videoEpisodes(html, pageURL) {
  const blocks = videoCardBlocks(html);
  const out = [];
  const seen = {};
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const l = groups('<a\\b[^>]*href=["\']([^"\']*/(?:series|video)/[^"\'/?#]+[^"\']*)["\']', b);
    if (!l) continue;
    const ref = videoRef(l[1]);
    if (!ref || ref.kind !== 'video') continue;
    const key = ref.sid.slice('video/'.length);
    if (seen[key]) continue;
    seen[key] = 1;
    const page = resolveURL(pageURL, l[1]);
    const media = dataHLS(b, pageURL);
    let title = attr(b, ['title']) || attr(b, ['alt']) || cleanText(b);
    const ep = episodeIndex(title, i + 1);
    out.push({ id: 'v1|' + key + '|' + (media || page), name: title || ('第' + ep + '集'), duration: 0, _ep: ep });
  }
  out.sort(function (a, b) { return a._ep - b._ep; });
  return out.map(function (e) { return { id: e.id, name: e.name, duration: e.duration }; });
}
function dataHLS(block, pageURL) {
  const m = groups('data-hls=["\']([^"\']+)["\']', block);
  return m ? mediaURL(pageURL, m[1]) : '';
}

async function videoList(slug, page) {
  let q = [];
  if (slug !== '0') q.push('category=' + slug);
  if (page > 1) q.push('page=' + page);
  const u = VIDEO_BASE + '/videos' + (q.length ? '?' + q.join('&') : '');
  const r = await rq(u, { accept: 'text/html', referer: VIDEO_BASE + '/', timeout: 12000 });
  if (r.status !== 200) throw host.error('E_HTTP', '黄果视频站 HTTP ' + r.status);
  const items = videoCards(r.body, u);
  return { items: items, hasMore: items.length > 0 };
}

async function videoSearch(q, opt) {
  opt = opt || {};
  const u = VIDEO_BASE + '/search?q=' + urlEncode(q);
  const r = await rq(u, { accept: 'text/html', referer: VIDEO_BASE + '/', timeout: 7000, cloudflare: opt.cloudflare });
  if (r.status !== 200) throw host.error('E_HTTP', '黄果视频站 HTTP ' + r.status);
  let body = r.body;
  const a = body.indexOf('id="search-content"');
  if (a >= 0) body = body.slice(a);
  const b = body.indexOf('</section>');
  if (b >= 0) body = body.slice(0, b);
  return videoCards(body, u);
}

async function videoDetail(sidRaw) {
  const sid = sidRaw.indexOf('series/') === 0 || sidRaw.indexOf('video/') === 0 ? sidRaw : 'series/' + sidRaw;
  const page = VIDEO_BASE + '/' + sid;
  const r = await rq(page, { accept: 'text/html', referer: VIDEO_BASE + '/', timeout: 12000 });
  if (r.status !== 200) throw host.error('E_HTTP', '黄果视频站 HTTP ' + r.status);
  const h = r.body;
  let eps = sid.indexOf('video/') === 0 ? [] : videoEpisodes(h, page);
  if (!eps.length) {
    const m = dataHLS(h, page);
    if (m) eps = [{ id: 'v1||' + m, name: '第1集', duration: 0 }];
  }
  if (!eps.length) throw host.error('E_NOT_FOUND', '黄果视频站没有可播放分集');
  const cover = resolveURL(page, ogImage(h)) || '';
  return {
    title: pageTitle(h) || sid, cover: cover, desc: metaDescription(h), tags: [], actors: [],
    lines: [{ name: '视频站', episodes: eps }],
  };
}

async function videoPlay(episodeId) {
  const p = episodeId.split('|');
  let target = p.length >= 3 ? p.slice(2).join('|') : '';
  if (!target) throw host.error('E_NOT_FOUND', '黄果视频站分集无效');
  if (target.toLowerCase().indexOf('.m3u8') < 0 && target.toLowerCase().indexOf('.mp4') < 0) {
    const r = await rq(target, { accept: 'text/html', referer: VIDEO_BASE + '/', timeout: 12000 });
    if (r.status !== 200) throw host.error('E_HTTP', '黄果视频站 HTTP ' + r.status);
    target = dataHLS(r.body, target) || '';
  }
  if (!target) throw host.error('E_UNSUPPORTED', '黄果视频站未返回播放地址');
  const headers = { 'Referer': VIDEO_BASE + '/', 'Origin': VIDEO_BASE };
  if (target.toLowerCase().indexOf('.mp4') >= 0) return { streams: [{ url: target, format: 'mp4', name: '高清', headers: headers }] };
  return { streams: [await resolveHLS(target, headers)] };
}

async function resolveHLS(url, headers) {
  try {
    const plURL = url;
    const text = (await rq(url, { accept: '*/*', referer: headers['Referer'], timeout: 6000 })).body;
    if (/^#EXT-X-STREAM-INF/m.test(text)) {
      const lines = text.split(/\r?\n/);
      let best = '', bestScore = -1, pending = null;
      for (let i = 0; i < lines.length; i++) {
        const t = lines[i].trim();
        if (!t) continue;
        if (t.indexOf('#EXT-X-STREAM-INF:') === 0) {
          const h = groups('RESOLUTION\\s*=\\s*(\\d+)x(\\d+)', t);
          const bw = groups('(?:AVERAGE-)?BANDWIDTH\\s*=\\s*(\\d+)', t);
          pending = (h ? int(h[2]) * 100000 : 0) + (bw ? int(bw[1]) : 0);
          continue;
        }
        if (t.charAt(0) === '#') continue;
        if (pending != null && pending > bestScore) { bestScore = pending; best = resolveURL(plURL, t); }
        pending = null;
      }
      if (best) return { url: best, key: '', format: 'hls', name: '高清', headers: headers };
    }
  } catch (e) {}
  return { url: url, key: '', format: 'hls', name: '高清', headers: headers };
}

// ================= App 源 (legacy cloudfront) =================
function lgLoad() {
  if (LG.loaded) return LG.s;
  LG.loaded = true;
  try {
    const v = host.storage.get('lg.session');
    LG.s = v && typeof v === 'object' ? v : null;
    if (LG.s && (!LG.s.img || LG.s.img === LEGACY_CDN)) LG.s.img = LEGACY_IMG;
  } catch (e) { LG.s = null; }
  return LG.s;
}
function lgSave() { try { if (LG.s) host.storage.set('lg.session', LG.s); } catch (e) {} }
function lgXUA(dev) { return LEGACY_XUA.replace('DevID=00000000000000000000000000000000', 'DevID=' + dev); }

async function lgFrontend() {
  const page = await rq(LEGACY_FE + '/', { accept: 'text/html', referer: LEGACY_FE + '/', timeout: 6000 });
  if (page.status !== 200) throw host.error('E_NETWORK', '黄果官网不可用');
  const scripts = all('<script\\b[^>]*\\bsrc=["\']([^"\']+)["\']', page.body);
  for (let i = 0; i < scripts.length; i++) {
    const s = scripts[i][1];
    if (s.indexOf('/main-') >= 0 && s.slice(-3) === '.js') {
      const u = resolveURL(LEGACY_FE + '/', s);
      if (hostOf(u) !== hostOf(LEGACY_FE)) continue;
      const js = await rq(u, { accept: '*/*', referer: LEGACY_FE + '/', timeout: 8000 });
      if (js.status === 200) return js.body;
    }
  }
  throw host.error('E_NETWORK', '黄果官网未提供可识别的接口脚本');
}

function lgKeyFromScript(js, name) {
  const m = groups('["\']' + name + '["\']\\s*[:,]\\s*["\']([^"\'\\\\\\r\\n]+)["\']', js);
  return m ? m[1] : '';
}

async function lgApiBase() {
  const s = lgLoad();
  if (s && s.api) return s.api;
  for (let i = 0; i < LEGACY_APIS.length; i++) {
    try {
      const r = await rqJson(LEGACY_APIS[i] + '/api/app/ping/check', { referer: LEGACY_FE + '/', timeout: 4000 });
      if (int(r.code) === 200) { if (s) { s.api = LEGACY_APIS[i]; lgSave(); } return LEGACY_APIS[i]; }
    } catch (e) {}
  }
  const js = await lgFrontend();
  const hosts = [];
  const re = /https:\/\/[a-z0-9]+\.cloudfront\.net/gi;
  let m;
  while ((m = re.exec(js)) !== null) if (m[0] !== LEGACY_FE && hosts.indexOf(m[0]) < 0) hosts.push(m[0]);
  for (let i = 0; i < hosts.length && i < 6; i++) {
    try {
      const r = await rqJson(hosts[i] + '/api/app/ping/check', { referer: LEGACY_FE + '/', timeout: 4000 });
      if (int(r.code) === 200) { if (s) { s.api = hosts[i]; lgSave(); } return hosts[i]; }
    } catch (e) {}
  }
  throw host.error('E_NETWORK', '黄果旧 API 候选域名均不可用');
}

function lgAES(op, data, keyText, ivText, input, output) {
  return host.crypto.aes({
    op: op, mode: 'cbc', padding: 'pkcs7',
    key: keyText, keyEncoding: 'utf8', iv: ivText, ivEncoding: 'utf8',
    data: data, in: input, out: output,
  });
}

async function lgLogin() {
  const s = lgLoad() || { ik: '', pk: '', piv: '', token: '', dev: '', api: '', img: LEGACY_IMG };
  if (!s.pk || utf8Bytes(s.pk).length !== 16 || !s.piv || utf8Bytes(s.piv).length !== 16) {
    const js = await lgFrontend();
    s.ik = lgKeyFromScript(js, 'interfaceKey');
    s.pk = lgKeyFromScript(js, 'parameterKey');
    s.piv = lgKeyFromScript(js, 'parameterIv');
  }
  if (!s.ik || utf8Bytes(s.pk).length !== 16 || utf8Bytes(s.piv).length !== 16) throw host.error('E_UNSUPPORTED', '黄果官网协议已变化，无法识别接口参数');
  if (!s.dev) s.dev = host.crypto.randomHex(8).toUpperCase() + String(Date.now());
  LG.s = s;
  lgSave();
  const enc = lgAES('encrypt', JSON.stringify({ devID: s.dev, isAppStore: false, sysType: 'ios' }), s.pk, s.piv, 'utf8', 'base64');
  const base = await lgApiBase();
  host.log && host.log('[黄果] App 源 API ' + base);
  const r = await rq(base + '/api/app/mine/login/h5', {
    method: 'POST', body: { data: enc }, referer: LEGACY_FE + '/', timeout: 6000,
    headers: { 'Content-Type': 'application/json', 'temp': 'test', 'X-User-Agent': lgXUA(s.dev), 'Origin': LEGACY_FE },
  });
  const env = JSON.parse(r.body);
  if (int(env.code) === 4007 || str(env.msg).indexOf('frequent') >= 0) throw host.error('E_RATE_LIMIT', '黄果登录过于频繁，请稍后重试');
  const data = lgUnpack(env, s);
  const tok = str(data && data.token);
  if (!tok || tok.indexOf(' ') >= 0) throw host.error('E_UPSTREAM', '黄果访客登录未返回有效令牌');
  s.token = tok;
  s.at = Date.now();
  LG.s = s;
  lgSave();
  return s;
}

function lgMask(msg, s) {
  const t = s && s.token;
  return t && t.length >= 8 ? String(msg).split(t).join('[已隐藏]') : String(msg);
}

function lgUnpack(env, s) {
  const code = str(env.code);
  if (code && code !== '200' && code !== '0') {
    throw host.error('E_UPSTREAM', code + ' ' + lgMask(env.msg, s));
  }
  let data = env.data;
  const hash = env.hash;
  const hashOn = hash === true || (typeof hash === 'string' && ['', 'false', '0', 'null'].indexOf(hash.toLowerCase()) < 0) ||
    (hash != null && typeof hash !== 'boolean' && typeof hash !== 'string');
  if (hashOn && typeof data === 'string') {
    const rawHex = host.codec.hexEncode(data.trim(), { from: 'base64' });
    if (rawHex.length < 24) throw host.error('E_PARSE', '黄果加密响应过短');
    const rHex = host.codec.hexEncode(str(s.ik), { from: 'utf8' }) + rawHex.slice(0, 24);
    const l2 = rHex.length >> 1;
    const sh = host.crypto.sha256(rHex, { in: 'hex', out: 'hex' }).slice(16, 48);
    const d = host.crypto.sha256(sh + rHex.slice(0, l2), { in: 'hex', out: 'hex' });
    const f = host.crypto.sha256(rHex.slice(l2) + sh, { in: 'hex', out: 'hex' });
    const key = d.slice(0, 16) + f.slice(16, 48) + d.slice(48);
    const iv = f.slice(0, 8) + d.slice(24, 40) + f.slice(56);
    const plain = host.crypto.aes({
      op: 'decrypt', mode: 'cbc', padding: 'pkcs7',
      key: key, keyEncoding: 'hex', iv: iv, ivEncoding: 'hex',
      data: rawHex.slice(24), in: 'hex', out: 'utf8',
    });
    try { data = JSON.parse(plain); } catch (e) { throw host.error('E_PARSE', '黄果响应解密失败'); }
  }
  if (data == null) throw host.error('E_UPSTREAM', '黄果旧 API 未返回数据');
  return data;
}

async function lgSession() {
  const s = lgLoad();
  if (s && s.token) return s;
  return await lgLogin();
}

async function lgRequest(path, params) {
  const s = await lgSession();
  const base = await lgApiBase();
  let full = path;
  let body;
  const headers = {
    'User-Agent': WEB_UA, 'Accept': 'application/json', 'temp': 'test',
    'X-User-Agent': lgXUA(s.dev), 'Origin': LEGACY_FE, 'Referer': LEGACY_FE + '/',
  };
  if (s.token) headers['Authorization'] = s.token;
  if (params) {
    const enc = lgAES('encrypt', sortedJSON(params), s.pk, s.piv, 'utf8', 'base64');
    full += (full.indexOf('?') >= 0 ? '&' : '?') + 'data=' + urlEncode(enc);
  }
  const r = await rq(base + full, { headers: headers, referer: LEGACY_FE + '/', timeout: 8000 });
  if (r.status < 200 || r.status >= 300) { if (r.status >= 500 && s) { s.api = ''; lgSave(); } throw host.error('E_HTTP', '黄果旧 API HTTP ' + r.status); }
  let env;
  try { env = JSON.parse(r.body); } catch (e) { throw host.error('E_PARSE', '黄果旧 API 返回非 JSON'); }
  const code = str(env.code);
  if (code && code !== '200' && code !== '0') {
    if (code === '5005' || code.indexOf('5005') === 0) {
      if (s) { s.token = ''; s.at = 0; lgSave(); }
      const s2 = await lgLogin();
      const headers2 = Object.assign({}, headers, { 'Authorization': s2.token });
      const r2 = await rq(base + full, { headers: headers2, referer: LEGACY_FE + '/', timeout: 8000 });
      let env2;
      try { env2 = JSON.parse(r2.body); } catch (e) { throw host.error('E_PARSE', '黄果旧 API 返回非 JSON'); }
      return lgUnpack(env2, s2);
    }
    throw host.error('E_UPSTREAM', code + ' ' + lgMask(env.msg, s));
  }
  return lgUnpack(env, s);
}

function sortedJSON(o) {
  const keys = Object.keys(o).sort();
  const parts = [];
  for (let i = 0; i < keys.length; i++) parts.push(JSON.stringify(keys[i]) + ':' + JSON.stringify(o[keys[i]]));
  return '{' + parts.join(',') + '}';
}

function lgRows(v) { return Array.isArray(v) ? v : (v && Array.isArray(v.list) ? v.list : []); }

async function lgTabs() {
  const s = lgLoad();
  if (s && Array.isArray(s.tabs) && s.tabsAt && Date.now() - s.tabsAt < 30 * 60 * 1000) return s.tabs;
  const data = await lgRequest('/api/app/playlet-tab/all', null);
  const rows = lgRows(data);
  const tabs = [];
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i] || {};
    const id = cleanID(str(r.id));
    if (id) tabs.push({ id: id, name: str(r.name) || id });
  }
  const cur = lgLoad();
  if (cur) { cur.tabs = tabs; cur.tabsAt = Date.now(); lgSave(); }
  return tabs;
}

async function lgImageCdn() {
  const s = lgLoad();
  if (s && s.img && s.imgAt && Date.now() - s.imgAt < 6 * 3600 * 1000) return s.img;
  try {
    const data = await lgRequest('/api/app/ping/domain/h5', null);
    const rows = data && Array.isArray(data.sourceList) ? data.sourceList : [];
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i] || {};
      if (str(row.type).toUpperCase() !== 'IMAGE') continue;
      const doms = Array.isArray(row.domain) ? row.domain : [];
      let pick = '';
      for (let k = 0; k < doms.length; k++) if (int(doms[k] && doms[k].status) === 0) { pick = str(doms[k].url); break; }
      if (!pick && doms.length) pick = str(doms[0].url);
      if (pick) {
        const cur = lgLoad(); if (cur) { cur.img = pick.replace(/\/+$/, ''); cur.imgAt = Date.now(); lgSave(); }
        return pick.replace(/\/+$/, '');
      }
    }
  } catch (e) {}
  return (s && s.img) || LEGACY_IMG;
}

function absCover(raw, base) {
  const t = str(raw).trim();
  if (!t) return '';
  if (t.indexOf('http://') === 0) return 'https://' + t.slice(7);
  if (t.indexOf('https://') === 0) return t;
  if (t.indexOf('//') === 0) return 'https:' + t;
  return base.replace(/\/+$/, '') + '/' + t.replace(/^\/+/, '');
}

async function lgList(tabId, page, skipImg) {
  const data = await lgRequest('/api/app/playlet/home/tab/' + tabId, { pageNumber: String(page), pageSize: '20', tabSortType: '1' });
  const rows = lgRows(data);
  const s = lgLoad();
  const img = skipImg ? ((s && s.img) || LEGACY_IMG) : await lgImageCdn();
  const items = [];
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i] || {};
    const id = cleanID(str(r.id) || str(r.dramaId) || str(r.playletId));
    if (!id) continue;
    const title = str(r.title) || str(r.name) || str(r.dramaName) || id;
    items.push(makeItem('l:' + id, title, absCover(str(r.cover) || str(r.coverUrl) || str(r.image) || str(r.imageUrl) || str(r.img) || str(r.poster), img), str(r.remark) || str(r.statusText), []));
  }
  return { items: items, hasMore: rows.length >= 20 };
}

async function lgDetail(id) {
  const raw = (await lgRequest('/api/app/playlet/detail/' + id, null)) || {};
  let chapters = Array.isArray(raw.chapters) ? raw.chapters : [];
  if (!chapters.length) {
    try { chapters = lgRows(await lgRequest('/api/app/playlet-chapter/list/' + id, null)); } catch (e) {}
  }
  const eps = [];
  const seen = {};
  for (let i = 0; i < chapters.length; i++) {
    const c = chapters[i] || {};
    const media = str(c.videoUrl) || str(c.video_url) || str(c.url) || str(c.playUrl);
    if (!media) continue;
    const key = cleanID(str(c.id)) || cleanID(media);
    if (!key || seen[key]) continue;
    seen[key] = 1;
    const title = str(c.title) || str(c.name);
    let idx = episodeIndex(title, 0) || int(c.currentEpisode) || (i + 1);
    const label = title && !/^\d+$/.test(title) ? title : '第' + idx + '集';
    eps.push({ id: 'l1|' + key + '|' + media, name: label, duration: int(c.mediaTime), _ep: idx });
  }
  eps.sort(function (a, b) { return a._ep - b._ep; });
  if (!eps.length) throw host.error('E_NOT_FOUND', 'App 源没有可播放分集');
  const img = await lgImageCdn();
  const lCover = absCover(str(raw.cover) || str(raw.coverUrl), img);
  const det = {
    title: str(raw.title) || str(raw.name) || ('黄果 ' + id),
    cover: lCover,
    desc: str(raw.desc) || str(raw.intro) || str(raw.description),
    tags: [], actors: [],
    lines: [{ name: 'App 源', episodes: eps.map(function (e) { return { id: e.id, name: e.name, duration: e.duration }; }) }],
  };
  const tf = coverTransformFor(lCover);
  if (tf) det.coverTransform = tf;
  return det;
}

async function lgPlay(episodeId) {
  const p = episodeId.split('|');
  const media = p.length >= 3 ? p.slice(2).join('|') : '';
  if (!media) throw host.error('E_NOT_FOUND', 'App 源分集无效');
  const s = await lgSession();
  const base = await lgApiBase();
  const path = media.charAt(0) === '/' ? media.slice(1) : media;
  const url = base + '/api/app/vid/h5/m3u8/' + path + '?token=' + urlEncode(s.token) + '&c=' + urlEncode(LEGACY_CDN);
  return { streams: [{ url: url, format: 'hls', name: '高清', key: '', headers: { 'Referer': LEGACY_FE + '/', 'Origin': LEGACY_FE, 'X-User-Agent': lgXUA(s.dev) } }] };
}

// ================= routing =================
function splitSid(raw) {
  const id = str(raw);
  if (id.indexOf('v:') === 0) return { sub: 'video', ref: id.slice(2) };
  if (id.indexOf('l:') === 0) return { sub: 'legacy', ref: id.slice(2) };
  if (id.indexOf('ai:') === 0) return { sub: 'ai', ref: id.slice(3) };
  return { sub: 'ai', ref: id };
}

async function categories() {
  const cats = [];
  for (let i = 0; i < AI_CHANNELS.length; i++) {
    const c = { id: 'ai|' + AI_CHANNELS[i].slug, name: AI_CHANNELS[i].name, group: 'AI 站' };
    if (AI_CHANNELS[i].isRank) c.isRank = true;
    cats.push(c);
  }
  for (let i = 0; i < VIDEO_CHANNELS.length; i++) cats.push({ id: 'video|' + VIDEO_CHANNELS[i].slug, name: VIDEO_CHANNELS[i].name, group: '视频站' });
  let tabs = [];
  const s = lgLoad();
  if (s && Array.isArray(s.tabs) && s.tabs.length) {
    tabs = s.tabs;
  } else {
    try { tabs = await lgTabs(); } catch (e) {}
  }
  if (tabs.length) {
    for (let i = 0; i < tabs.length; i++) cats.push({ id: 'legacy|' + tabs[i].id, name: tabs[i].name, group: 'App 源' });
  } else {
    cats.push({ id: 'legacy|', name: 'App 源', group: 'App 源' });
  }
  return cats;
}

async function category(arg) {
  const id = str(arg && arg.id);
  const page = Math.max(1, int(arg && arg.page) || 1);
  const parts = id.split('|');
  if (parts[0] === 'ai' && parts[1]) return await aiList(parts[1], page);
  if (parts[0] === 'video' && parts[1] != null) return await videoList(parts[1], page);
  if (parts[0] === 'legacy') {
    let tab = parts[1] || '';
    if (!tab) {
      const tabs = await lgTabs();
      tab = tabs.length ? tabs[0].id : '';
    }
    if (!tab) throw host.error('E_NOT_FOUND', 'App 源没有栏目');
    return await lgList(tab, page);
  }
  if (id.indexOf('cat:') === 0) {
    const old = id.split(':');
    return await aiList(old[1], page);
  }
  throw host.error('E_NOT_FOUND', '分类不存在');
}

async function home() {
  const cats = await categories();
  let items = [];
  try {
    const base = await ensureAIBase();
    const r = await rq(base + '/recommend/1/', { accept: 'text/html', referer: base + '/', timeout: 8000 });
    if (r.status === 200) items = aiCardsHTML(r.body, base + '/recommend/1/').slice(0, 30);
  } catch (e) {
    aiInvalidate();
    host.log && host.log('[黄果] 首页推荐失败：' + (e && e.message ? e.message : e));
  }
  return { categories: cats, items: items };
}

async function search(arg) {
  const q = str(arg && arg.keyword).trim();
  const page = Math.max(1, int(arg && arg.page) || 1);
  if (!q) return { items: [], page: page, hasMore: false };
  const groupsOut = [];
  let firstErr = null;
  let aiHasMore = false;
  const base = await ensureAIBase().catch(function (e) { if (!firstErr) firstErr = e; return ''; });
  if (base) {
    try {
      const j = await rqJson(base + '/api/search?q=' + urlEncode(q) + '&page=' + page + '&size=24', { referer: base + '/', timeout: 5000 });
      const aiItems = aiJSONCards(j, base);
      groupsOut.push(aiItems);
      const pg = j && j.data && j.data.pagination ? j.data.pagination : null;
      const totalPages = pg ? int(pg.pages || pg.total_pages || pg.totalPages) : 0;
      aiHasMore = totalPages > 0 ? (page < totalPages && aiItems.length > 0) : (aiItems.length >= 24);
    } catch (e) { if (!firstErr) firstErr = e; }
  }
  if (page === 1) {
    try { groupsOut.push(await videoSearch(q, { cloudflare: 'off' })); } catch (e) { if (!firstErr) firstErr = e; }
    try {
      let tabs = [];
      const s = lgLoad();
      if (s && Array.isArray(s.tabs) && s.tabs.length) tabs = s.tabs;
      else { try { tabs = await lgTabs(); } catch (e) {} }
      if (tabs.length) {
        const needle = q.toLowerCase();
        const scans = tabs.slice(0, 4);
        for (let i = 0; i < scans.length; i++) {
          try {
            const pg = await lgList(scans[i].id, 1, true);
            groupsOut.push(pg.items.filter(function (it) { return it.title.toLowerCase().indexOf(needle) >= 0; }));
          } catch (e) {}
        }
      }
    } catch (e) {}
  }
  const merged = [];
  const seen = {};
  for (let i = 0; i < groupsOut.length; i++) {
    const g = groupsOut[i];
    for (let k = 0; k < g.length; k++) {
      const it = g[k];
      if (!it || seen[it.id] || blocked(it.title)) continue;
      seen[it.id] = 1;
      merged.push(it);
    }
  }
  if (page === 1 && !merged.length) {
    try {
      const vHits = await videoSearch(q);
      for (let k = 0; k < vHits.length; k++) {
        const it = vHits[k];
        if (!it || seen[it.id] || blocked(it.title)) continue;
        seen[it.id] = 1;
        merged.push(it);
      }
    } catch (e) { if (!firstErr) firstErr = e; }
  }
  if (!merged.length && !groupsOut.length && firstErr) throw firstErr;
  return { items: merged, page: page, hasMore: aiHasMore };
}

async function detail(arg) {
  const sid = splitSid(arg && arg.id);
  if (sid.sub === 'video') return await videoDetail(sid.ref);
  if (sid.sub === 'legacy') return await lgDetail(sid.ref);
  return await aiDetail(sid.ref);
}

async function play(arg) {
  const sid = splitSid(arg && arg.id);
  const eid = str(arg && arg.episodeId);
  if (sid.sub === 'video') return await videoPlay(eid);
  if (sid.sub === 'legacy') return await lgPlay(eid);
  return await aiPlay(sid.ref, int(eid));
}

const __PLUGIN__ = {
  home: home,
  category: category,
  search: search,
  detail: detail,
  play: play,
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

