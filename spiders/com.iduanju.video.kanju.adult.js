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

const __SITE_KEY__ = "com.iduanju.video.kanju.adult";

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

// kanju.ai 午夜剧场（伦理区）iDJ 插件
// 默认全自动注册并持久化会话，也可在插件设置里填自有账号密码；登录 + 18+ 确认后读取动态与历史片单
const SITE = 'kanju.ai';
const BASE = 'https://kanju.ai';
const SIGN_KEY = '557d0e4ae929f438da6bd84412374e6086b8af09b3fed54bf22601d5bf8c54a0';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const CUR_KEY = 'cursor:';
const TITLES_KEY = 'titles:v1';
const PL_CACHE_KEY = 'pl_cache:v1';
const MAX_MATERIALS = 120;
const MAX_TITLE_CACHE = 100;
const MAX_PLAYLIST_CACHE = 5;

/* ---------------- 签名 / 随机 / UUID ---------------- */
function randHex(n) {
  if (host.crypto && typeof host.crypto.randomHex === 'function') {
    return host.crypto.randomHex(n);
  }
  let s = '';
  for (let i = 0; i < n; i++) s += ('0' + Math.floor(Math.random() * 256).toString(16)).slice(-2);
  return s;
}

function hmacHex(key, msg) {
  return host.crypto.hmac('sha256', key, msg, { keyEncoding: 'utf8', in: 'utf8', out: 'hex' });
}

function uuid() {
  // 服务端按 zod .uuid() 校验，必须带 v4 版本位（第 13 位 4、第 17 位 8/9/a/b）
  const hex = randHex(16).toLowerCase();
  const v = ['8', '9', 'a', 'b'][parseInt(hex.charAt(16), 16) & 3];
  return hex.slice(0, 8) + '-' + hex.slice(8, 12) + '-4' + hex.slice(13, 16) + '-' + v + hex.slice(17, 20) + '-' + hex.slice(20, 32);
}

/* ---------------- 请求 ---------------- */
function headersFor(method, pathQuery) {
  const ts = String(Date.now());
  const nonce = randHex(16);
  const sig = hmacHex(SIGN_KEY, method.toUpperCase() + '\n' + pathQuery + '\n' + ts + '\n' + nonce);
  return {
    'X-AI-Movie-Site-Host': SITE,
    'x-ai-movie-timestamp': ts,
    'x-ai-movie-nonce': nonce,
    'x-ai-movie-signature': sig,
    'x-ai-movie-client-name': 'dianyingtiantang-frontend',
    'x-ai-movie-client-version': '1.0.0',
    'x-ai-movie-protocol-version': '2026-07-05.library-v2.playback-v1',
    'accept': 'application/json',
    'origin': BASE,
    'referer': BASE + '/',
    'user-agent': UA
  };
}

// 沙箱无定时器，仅对瞬态网络错误或 503 做一次即时重试；429 交由上层处理
async function call(method, pathQuery, body) {
  let r = null;
  let status = 0;
  for (let i = 0; i < 2; i++) {
    const h = headersFor(method, pathQuery);
    const opt = { url: BASE + pathQuery, method: method, headers: h, timeout: 25000 };
    if (body !== undefined && body !== null) {
      h['content-type'] = 'application/json';
      opt.body = JSON.stringify(body);
    }
    try {
      r = await host.http.request(opt);
    } catch (e) {
      if (i === 1) {
        if (e && e.code && String(e.code).indexOf('E_') === 0) throw e;
        throw host.error('E_NETWORK', '连不上 kanju.ai：' + (e && e.message ? e.message : e));
      }
      continue;
    }
    status = Number(r && r.status ? r.status : 0);
    if (status >= 200 && status < 300) break;
    if (status !== 503) break;
  }
  const text = String(r && r.body != null ? r.body : '');
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch (e) { json = null; }
  return { status: status, body: text, json: json };
}

/* ---------------- 验证码 OCR（纯 JS，无 eval / 无 DOM） ---------------- */
// 验证码是 4 条 <path> 的描边轮廓（M/L/H/V/Q/C/Z），按包围盒 x 排序即视觉顺序。
// 识别：每条 path 独立光栅化到 18×24 网格 → 3×5 区域墨迹占比 + 总量 + 宽高比（17 维）→ 最近邻。
const CAPTCHA_MATCH_LIMIT = 0.55;
const CAPTCHA_TEMPLATES = [
  ['7',0.119,0.096,0.212,0.184,0.328,0.336,0.036,0.215,0.234,0.021,0.454,0.041,0.229,0.254,0,0.186,0.763],
  ['8',0.181,0.273,0.16,0.319,0.361,0.36,0.169,0.374,0.26,0.384,0.108,0.324,0.256,0.509,0.767,0.325,0.674],
  ['9',0.187,0.258,0.164,0.384,0.336,0.361,0.157,0.213,0.468,0.021,0.326,0.331,0.26,0.526,0.001,0.269,0.654],
  ['3',0.174,0.279,0.161,0.484,0.33,0.328,0.007,0.243,0.308,0.179,0.065,0.3,0.258,0.48,0.764,0.294,0.675],
  ['7',0.114,0.067,0.195,0.191,0.359,0.36,0.032,0.2,0.237,0.026,0.41,0.049,0.247,0.246,0,0.185,0.765],
  ['5',0.133,0.11,0.305,0.092,0.6,0.256,0.218,0.345,0.152,0.06,0.061,0.32,0.292,0.498,0.625,0.275,0.701],
  ['6',0,0.068,0.345,0.044,0.369,0.227,0.107,0.385,0.057,0.389,0.172,0.277,0.28,0.495,0.647,0.262,0.649],
  ['9',0.205,0.275,0.181,0.381,0.327,0.368,0.156,0.226,0.473,0.035,0.35,0.347,0.237,0.534,0.002,0.275,0.65],
  ['2',0.109,0.323,0.146,0.319,0.333,0.273,0,0.109,0.33,0.065,0.412,0.079,0.337,0.407,0.416,0.246,0.764],
  ['3',0.186,0.275,0.161,0.475,0.309,0.339,0.007,0.256,0.306,0.182,0.071,0.322,0.256,0.445,0.748,0.293,0.673],
  ['4',0,0.097,0.294,0.015,0.153,0.353,0.083,0.464,0.33,0.331,0.344,0.382,0.018,0.046,0.527,0.233,0.668],
  ['6',0,0.079,0.36,0.045,0.385,0.207,0.091,0.381,0.056,0.373,0.177,0.273,0.278,0.474,0.65,0.26,0.648],
  ['5',0.134,0.118,0.316,0.127,0.611,0.264,0.218,0.346,0.157,0.061,0.061,0.353,0.285,0.466,0.621,0.279,0.698],
  ['5',0.125,0.086,0.327,0.115,0.593,0.268,0.239,0.35,0.162,0.051,0.062,0.346,0.273,0.504,0.622,0.279,0.697],
  ['3',0.2,0.3,0.173,0.465,0.344,0.342,0.006,0.228,0.314,0.184,0.045,0.308,0.26,0.461,0.758,0.296,0.677],
  ['4',0,0.095,0.28,0.023,0.164,0.335,0.102,0.482,0.326,0.375,0.33,0.394,0.026,0.029,0.525,0.237,0.672],
  ['3',0.194,0.269,0.162,0.476,0.357,0.349,0.007,0.257,0.312,0.182,0.068,0.317,0.251,0.474,0.778,0.301,0.676],
  ['3',0.206,0.281,0.17,0.466,0.339,0.332,0.006,0.232,0.311,0.174,0.061,0.309,0.258,0.48,0.759,0.295,0.677],
  ['4',0,0.08,0.289,0.013,0.14,0.349,0.078,0.468,0.338,0.37,0.339,0.374,0.019,0.043,0.53,0.233,0.67],
  ['3',0.173,0.264,0.162,0.459,0.333,0.34,0.01,0.248,0.321,0.167,0.058,0.33,0.253,0.471,0.773,0.294,0.674],
  ['5',0.125,0.093,0.329,0.121,0.601,0.256,0.228,0.342,0.157,0.048,0.057,0.324,0.286,0.492,0.626,0.276,0.702],
  ['8',0.174,0.273,0.166,0.315,0.401,0.361,0.205,0.383,0.252,0.406,0.127,0.325,0.249,0.496,0.764,0.331,0.67],
  ['8',0.169,0.28,0.163,0.331,0.4,0.352,0.195,0.386,0.248,0.376,0.094,0.31,0.239,0.489,0.75,0.324,0.673],
  ['8',0.166,0.277,0.171,0.316,0.393,0.36,0.192,0.378,0.265,0.39,0.117,0.323,0.247,0.495,0.764,0.328,0.674],
  ['6',0,0.067,0.355,0.026,0.365,0.197,0.087,0.386,0.058,0.391,0.161,0.281,0.279,0.505,0.649,0.259,0.651],
  ['4',0,0.055,0.293,0.005,0.126,0.365,0.087,0.49,0.338,0.391,0.333,0.378,0.028,0.05,0.534,0.236,0.67],
  ['3',0.181,0.248,0.156,0.472,0.318,0.321,0.007,0.253,0.313,0.172,0.067,0.314,0.255,0.463,0.754,0.29,0.669],
  ['9',0.21,0.266,0.179,0.375,0.334,0.386,0.155,0.238,0.475,0.023,0.353,0.331,0.225,0.514,0.001,0.273,0.651],
  ['5',0.107,0.096,0.299,0.108,0.607,0.266,0.226,0.345,0.161,0.052,0.065,0.339,0.278,0.493,0.611,0.274,0.701],
  ['6',0,0.058,0.345,0.04,0.397,0.217,0.114,0.385,0.056,0.39,0.171,0.281,0.278,0.492,0.639,0.263,0.652],
  ['8',0.182,0.272,0.168,0.315,0.385,0.381,0.16,0.377,0.271,0.393,0.095,0.321,0.245,0.502,0.766,0.327,0.673],
  ['7',0.12,0.084,0.19,0.184,0.33,0.346,0.025,0.188,0.228,0.023,0.441,0.04,0.224,0.26,0,0.181,0.762],
  ['9',0.214,0.273,0.174,0.372,0.305,0.354,0.154,0.258,0.456,0.029,0.364,0.309,0.232,0.515,0,0.269,0.651],
  ['6',0,0.066,0.343,0.055,0.413,0.201,0.115,0.396,0.057,0.396,0.183,0.267,0.272,0.486,0.633,0.264,0.654],
  ['9',0.16,0.233,0.165,0.386,0.337,0.373,0.155,0.233,0.488,0.025,0.337,0.341,0.262,0.527,0.001,0.272,0.647],
  ['3',0.176,0.275,0.169,0.472,0.338,0.343,0.008,0.231,0.324,0.185,0.075,0.318,0.254,0.449,0.759,0.295,0.672],
  ['7',0.115,0.07,0.203,0.193,0.361,0.37,0.023,0.192,0.233,0.021,0.41,0.046,0.234,0.246,0,0.183,0.759],
  ['8',0.196,0.269,0.166,0.303,0.375,0.375,0.179,0.363,0.269,0.405,0.096,0.319,0.241,0.461,0.776,0.324,0.67],
  ['2',0.105,0.313,0.141,0.327,0.328,0.288,0,0.148,0.328,0.049,0.393,0.066,0.338,0.432,0.419,0.247,0.762],
  ['5',0.113,0.109,0.342,0.13,0.595,0.252,0.241,0.341,0.167,0.061,0.071,0.336,0.279,0.476,0.594,0.277,0.699],
  ['2',0.142,0.296,0.146,0.327,0.312,0.279,0,0.124,0.334,0.059,0.375,0.067,0.335,0.381,0.422,0.242,0.761],
  ['7',0.116,0.091,0.208,0.185,0.345,0.361,0.029,0.202,0.233,0.021,0.416,0.048,0.24,0.246,0,0.185,0.761],
  ['4',0,0.051,0.246,0.013,0.14,0.318,0.056,0.479,0.307,0.329,0.335,0.371,0.032,0.042,0.54,0.222,0.672],
  ['6',0,0.089,0.343,0.043,0.415,0.217,0.091,0.398,0.055,0.367,0.173,0.258,0.269,0.446,0.616,0.257,0.653],
  ['4',0,0.05,0.254,0.014,0.138,0.318,0.06,0.461,0.315,0.37,0.35,0.389,0.02,0.05,0.532,0.226,0.666],
  ['5',0.118,0.086,0.304,0.104,0.582,0.255,0.245,0.351,0.161,0.05,0.078,0.332,0.294,0.514,0.623,0.277,0.696],
  ['2',0.111,0.311,0.142,0.319,0.333,0.281,0,0.137,0.327,0.062,0.391,0.065,0.345,0.373,0.41,0.242,0.763],
  ['7',0.117,0.083,0.187,0.191,0.329,0.366,0.032,0.203,0.245,0.032,0.453,0.039,0.253,0.267,0,0.189,0.763],
  ['5',0.129,0.117,0.333,0.099,0.596,0.25,0.242,0.339,0.149,0.061,0.062,0.332,0.286,0.474,0.598,0.274,0.701],
  ['4',0,0.084,0.292,0.018,0.158,0.355,0.086,0.471,0.326,0.377,0.333,0.381,0.024,0.045,0.522,0.236,0.666],
  ['2',0.119,0.285,0.144,0.327,0.33,0.278,0,0.138,0.355,0.055,0.41,0.072,0.325,0.405,0.42,0.247,0.764],
  ['5',0.1,0.103,0.367,0.1,0.605,0.258,0.252,0.351,0.168,0.068,0.076,0.346,0.297,0.489,0.616,0.283,0.702],
  ['4',0,0.055,0.273,0.012,0.116,0.334,0.071,0.467,0.315,0.34,0.339,0.371,0.026,0.053,0.539,0.225,0.669],
  ['7',0.116,0.098,0.197,0.18,0.342,0.371,0.02,0.213,0.248,0.03,0.432,0.039,0.235,0.253,0,0.187,0.758],
  ['7',0.133,0.079,0.196,0.185,0.343,0.362,0.024,0.214,0.228,0.018,0.443,0.035,0.217,0.263,0,0.185,0.763],
  ['7',0.127,0.076,0.219,0.196,0.366,0.357,0.032,0.23,0.238,0.036,0.447,0.044,0.26,0.261,0,0.195,0.762],
  ['9',0.199,0.275,0.166,0.377,0.328,0.366,0.153,0.22,0.471,0.019,0.314,0.337,0.205,0.525,0.001,0.266,0.651],
  ['3',0.194,0.292,0.159,0.458,0.327,0.338,0.007,0.265,0.333,0.172,0.066,0.33,0.25,0.476,0.761,0.299,0.673],
  ['2',0.114,0.315,0.147,0.317,0.313,0.282,0,0.114,0.339,0.06,0.372,0.072,0.326,0.419,0.424,0.243,0.763],
  ['9',0.199,0.269,0.168,0.371,0.338,0.372,0.152,0.217,0.467,0.021,0.341,0.324,0.254,0.533,0,0.271,0.653],
  ['9',0.221,0.27,0.174,0.375,0.33,0.374,0.158,0.252,0.472,0.026,0.344,0.326,0.242,0.519,0,0.274,0.65],
  ['6',0,0.091,0.343,0.056,0.421,0.204,0.114,0.401,0.058,0.407,0.182,0.274,0.268,0.507,0.619,0.268,0.648],
  ['5',0.145,0.09,0.309,0.112,0.598,0.275,0.239,0.338,0.167,0.053,0.06,0.324,0.296,0.497,0.615,0.278,0.694],
  ['4',0,0.098,0.263,0.014,0.158,0.339,0.067,0.467,0.331,0.372,0.336,0.383,0.026,0.042,0.54,0.234,0.673],
  ['6',0,0.054,0.344,0.048,0.389,0.203,0.099,0.393,0.057,0.365,0.175,0.271,0.273,0.497,0.632,0.258,0.653],
  ['2',0.124,0.325,0.147,0.326,0.303,0.289,0,0.15,0.329,0.048,0.37,0.068,0.354,0.417,0.428,0.247,0.762],
  ['7',0.12,0.078,0.208,0.182,0.354,0.367,0.037,0.211,0.244,0.035,0.441,0.042,0.229,0.261,0,0.189,0.758],
  ['7',0.117,0.061,0.169,0.188,0.346,0.333,0.04,0.189,0.236,0.028,0.436,0.037,0.242,0.259,0,0.181,0.765],
  ['3',0.181,0.256,0.155,0.463,0.329,0.334,0.008,0.263,0.328,0.188,0.082,0.321,0.249,0.461,0.723,0.293,0.675],
  ['8',0.223,0.268,0.163,0.326,0.367,0.377,0.177,0.371,0.255,0.395,0.093,0.318,0.245,0.502,0.766,0.328,0.671],
  ['5',0.115,0.081,0.287,0.112,0.619,0.263,0.232,0.352,0.156,0.041,0.075,0.347,0.271,0.511,0.616,0.277,0.695],
  ['4',0,0.077,0.255,0.02,0.145,0.322,0.098,0.455,0.309,0.337,0.328,0.381,0.015,0.038,0.519,0.225,0.672],
  ['7',0.127,0.08,0.2,0.187,0.33,0.382,0.038,0.204,0.25,0.034,0.457,0.052,0.248,0.272,0,0.193,0.762],
  ['5',0.115,0.097,0.336,0.092,0.63,0.26,0.226,0.352,0.163,0.056,0.082,0.33,0.277,0.475,0.617,0.278,0.703],
  ['5',0.109,0.096,0.316,0.089,0.594,0.271,0.218,0.329,0.157,0.072,0.082,0.326,0.303,0.494,0.598,0.274,0.699],
  ['4',0,0.085,0.272,0.011,0.136,0.333,0.078,0.473,0.31,0.356,0.337,0.383,0.023,0.057,0.522,0.23,0.669],
  ['5',0.137,0.117,0.327,0.113,0.602,0.266,0.24,0.34,0.159,0.045,0.053,0.315,0.283,0.482,0.621,0.277,0.7],
  ['3',0.178,0.27,0.164,0.471,0.321,0.337,0.009,0.232,0.323,0.163,0.07,0.315,0.254,0.463,0.757,0.292,0.677],
  ['3',0.183,0.283,0.163,0.467,0.356,0.344,0.006,0.239,0.326,0.179,0.084,0.311,0.254,0.472,0.769,0.299,0.673],
  ['4',0,0.094,0.29,0.018,0.138,0.347,0.07,0.468,0.326,0.369,0.338,0.395,0.02,0.047,0.523,0.234,0.675],
  ['3',0.184,0.282,0.158,0.476,0.329,0.351,0.007,0.256,0.333,0.172,0.058,0.327,0.256,0.468,0.767,0.299,0.671],
  ['2',0.108,0.321,0.146,0.303,0.327,0.288,0,0.111,0.339,0.047,0.386,0.069,0.328,0.4,0.416,0.241,0.765],
  ['6',0,0.074,0.345,0.03,0.382,0.211,0.096,0.384,0.06,0.374,0.172,0.285,0.275,0.516,0.626,0.26,0.65],
  ['8',0.195,0.255,0.159,0.321,0.391,0.365,0.159,0.373,0.261,0.379,0.092,0.318,0.242,0.473,0.756,0.321,0.674],
  ['5',0.122,0.089,0.289,0.105,0.599,0.273,0.227,0.349,0.163,0.053,0.071,0.318,0.278,0.491,0.62,0.274,0.697],
  ['8',0.185,0.287,0.168,0.325,0.38,0.369,0.161,0.38,0.276,0.395,0.115,0.317,0.246,0.495,0.765,0.329,0.673],
  ['8',0.166,0.244,0.158,0.301,0.378,0.358,0.15,0.385,0.262,0.38,0.117,0.332,0.25,0.492,0.769,0.321,0.673],
  ['7',0.125,0.098,0.209,0.185,0.348,0.359,0.03,0.213,0.248,0.027,0.45,0.039,0.236,0.268,0,0.191,0.761],
  ['3',0.187,0.292,0.161,0.461,0.335,0.332,0.005,0.247,0.325,0.163,0.063,0.305,0.257,0.479,0.757,0.294,0.674],
  ['2',0.133,0.321,0.149,0.325,0.325,0.264,0,0.105,0.321,0.072,0.378,0.073,0.349,0.409,0.427,0.245,0.76],
  ['9',0.19,0.262,0.177,0.383,0.343,0.4,0.156,0.224,0.478,0.018,0.312,0.362,0.24,0.536,0.003,0.275,0.649],
  ['3',0.221,0.264,0.156,0.463,0.328,0.324,0.005,0.231,0.308,0.192,0.059,0.311,0.259,0.458,0.766,0.293,0.676],
  ['9',0.185,0.277,0.178,0.378,0.35,0.358,0.156,0.235,0.468,0.03,0.363,0.318,0.208,0.521,0,0.271,0.648],
  ['5',0.133,0.099,0.308,0.112,0.604,0.26,0.221,0.359,0.163,0.055,0.081,0.351,0.271,0.464,0.617,0.277,0.696],
  ['6',0,0.09,0.314,0.052,0.412,0.196,0.099,0.385,0.059,0.39,0.167,0.285,0.29,0.515,0.628,0.264,0.648],
  ['7',0.113,0.058,0.174,0.188,0.35,0.35,0.032,0.202,0.246,0.039,0.459,0.044,0.23,0.271,0,0.187,0.759],
  ['7',0.115,0.059,0.2,0.188,0.336,0.349,0.032,0.227,0.237,0.032,0.441,0.039,0.23,0.25,0,0.185,0.76],
  ['5',0.129,0.108,0.345,0.108,0.59,0.248,0.237,0.345,0.168,0.061,0.072,0.328,0.287,0.487,0.616,0.279,0.698],
  ['7',0.133,0.09,0.21,0.189,0.342,0.378,0.024,0.218,0.239,0.036,0.441,0.049,0.242,0.266,0,0.192,0.766],
  ['5',0.112,0.126,0.329,0.097,0.598,0.26,0.221,0.336,0.166,0.059,0.067,0.338,0.297,0.489,0.595,0.276,0.696]
];

function parsePath(d) {
  const toks = String(d).match(/[MLHVCQZmlhvcqz]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
  const contours = [];
  let cur = null, x = 0, y = 0, sx = 0, sy = 0, i = 0;
  const num = function () { return parseFloat(toks[i++]); };
  const flush = function () { if (cur && cur.length > 1) contours.push(cur); cur = null; };
  while (i < toks.length) {
    const t = toks[i++];
    if (t === 'M' || t === 'm') {
      flush();
      let nx = num(), ny = num();
      if (t === 'm') { nx += x; ny += y; }
      x = nx; y = ny; sx = x; sy = y; cur = [[x, y]];
    } else if (t === 'L' || t === 'l') {
      let nx = num(), ny = num();
      if (t === 'l') { nx += x; ny += y; }
      x = nx; y = ny;
      if (!cur) cur = [[x, y]]; else cur.push([x, y]);
    } else if (t === 'H' || t === 'h') {
      let nx = num(); if (t === 'h') nx += x; x = nx;
      if (!cur) cur = [[x, y]]; else cur.push([x, y]);
    } else if (t === 'V' || t === 'v') {
      let ny = num(); if (t === 'v') ny += y; y = ny;
      if (!cur) cur = [[x, y]]; else cur.push([x, y]);
    } else if (t === 'Q' || t === 'q') {
      let cx = num(), cy = num(), nx = num(), ny = num();
      if (t === 'q') { cx += x; cy += y; nx += x; ny += y; }
      const x0 = x, y0 = y;
      for (let s = 1; s <= 6; s++) {
        const u = s / 6, mu = 1 - u;
        const px = mu * mu * x0 + 2 * mu * u * cx + u * u * nx;
        const py = mu * mu * y0 + 2 * mu * u * cy + u * u * ny;
        if (!cur) cur = [[px, py]]; else cur.push([px, py]);
      }
      x = nx; y = ny;
    } else if (t === 'C' || t === 'c') {
      let c1x = num(), c1y = num(), c2x = num(), c2y = num(), nx = num(), ny = num();
      if (t === 'c') { c1x += x; c1y += y; c2x += x; c2y += y; nx += x; ny += y; }
      const x0 = x, y0 = y;
      for (let s = 1; s <= 8; s++) {
        const u = s / 8, mu = 1 - u;
        const px = mu*mu*mu*x0 + 3*mu*mu*u*c1x + 3*mu*u*u*c2x + u*u*u*nx;
        const py = mu*mu*mu*y0 + 3*mu*mu*u*c1y + 3*mu*u*u*c2y + u*u*u*ny;
        if (!cur) cur = [[px, py]]; else cur.push([px, py]);
      }
      x = nx; y = ny;
    } else if (t === 'Z' || t === 'z') {
      if (cur) { cur.push([sx, sy]); flush(); }
    }
  }
  flush();
  return contours;
}

function extractPaths(svg) {
  const out = [];
  const re = /<path\b[^>]*\bd="([^"]+)"/g;
  let m;
  while ((m = re.exec(svg)) !== null) out.push(m[1]);
  return out;
}

function rasterizeContours(contours, box, cw, ch) {
  const grid = new Uint8Array(cw * ch);
  const sx = (box[2] - box[0]) / cw;
  const sy = (box[3] - box[1]) / ch;
  if (!(sx > 0) || !(sy > 0)) return grid;
  const polys = contours.map(function (c) {
    return c.map(function (p) { return [(p[0] - box[0]) / sx, (p[1] - box[1]) / sy]; });
  });
  const sub = 4;
  for (let row = 0; row < ch * sub; row++) {
    const yy = (row + 0.5) / sub;
    const xs = [];
    for (let k = 0; k < polys.length; k++) {
      const poly = polys[k];
      for (let j = 0; j < poly.length - 1; j++) {
        const y1 = poly[j][1], y2 = poly[j + 1][1];
        if ((y1 <= yy && y2 > yy) || (y2 <= yy && y1 > yy)) {
          const x1 = poly[j][0], x2 = poly[j + 1][0];
          xs.push(x1 + (yy - y1) / (y2 - y1) * (x2 - x1));
        }
      }
    }
    if (xs.length < 2) continue;
    xs.sort(function (a, b) { return a - b; });
    const outRow = Math.floor(row / sub);
    for (let s = 0; s + 1 < xs.length; s += 2) {
      const xa = Math.max(0, xs[s]), xb = Math.min(cw, xs[s + 1]);
      if (xb <= xa) continue;
      const c0 = Math.floor(xa), c1 = Math.min(cw - 1, Math.floor(xb));
      for (let c = c0; c <= c1; c++) {
        const l = Math.max(xa, c), r = Math.min(xb, c + 1);
        if (r > l) {
          const add = Math.round((r - l) * 255 / sub);
          const idx = outRow * cw + c;
          grid[idx] = Math.min(255, grid[idx] + add);
        }
      }
    }
  }
  return grid;
}

function shapeOfPath(d, W, H) {
  const contours = parsePath(d);
  if (!contours.length) return null;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < contours.length; i++) {
    for (let j = 0; j < contours[i].length; j++) {
      const p = contours[i][j];
      if (p[0] < x0) x0 = p[0];
      if (p[0] > x1) x1 = p[0];
      if (p[1] < y0) y0 = p[1];
      if (p[1] > y1) y1 = p[1];
    }
  }
  if (!(x1 > x0) || !(y1 > y0)) return null;
  return { w: W, h: H, grid: rasterizeContours(contours, [x0, y0, x1, y1], W, H), box: [x0, y0, x1, y1] };
}

function shapeFeatures(shape) {
  const w = shape.w, h = shape.h, grid = shape.grid, f = [];
  const gx = 3, gy = 5;
  for (let r = 0; r < gy; r++) {
    for (let c = 0; c < gx; c++) {
      const y0 = Math.floor(h * r / gy), y1 = Math.floor(h * (r + 1) / gy);
      const x0 = Math.floor(w * c / gx), x1 = Math.floor(w * (c + 1) / gx);
      let sum = 0, n = 0;
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { sum += grid[y * w + x]; n++; }
      f.push(n ? sum / (n * 255) : 0);
    }
  }
  let total = 0;
  for (let i = 0; i < grid.length; i++) total += grid[i];
  f.push(total / (w * h * 255));
  const bw = shape.box[2] - shape.box[0], bh = shape.box[3] - shape.box[1];
  f.push(bh > 0 ? Math.min(3, bw / bh) : 0);
  return f;
}

function recognizeCaptcha(svg) {
  const paths = extractPaths(svg);
  if (paths.length !== 4) return null;
  const shapes = [];
  for (let i = 0; i < paths.length; i++) {
    const s = shapeOfPath(paths[i], 18, 24);
    if (s) shapes.push(s);
  }
  if (shapes.length !== 4) return null;
  shapes.sort(function (a, b) { return a.box[0] - b.box[0]; });

  let ans = '';
  for (let i = 0; i < shapes.length; i++) {
    const f = shapeFeatures(shapes[i]);
    let best = null, bd = Infinity;
    for (let t = 0; t < CAPTCHA_TEMPLATES.length; t++) {
      const tp = CAPTCHA_TEMPLATES[t];
      let d = 0;
      for (let k = 0; k < f.length; k++) { const df = f[k] - tp[k + 1]; d += df * df; }
      d = Math.sqrt(d);
      if (d < bd) { bd = d; best = tp; }
    }
    if (!best || bd > CAPTCHA_MATCH_LIMIT) return null;
    ans += best[0];
  }
  return ans;
}

/* ---------------- 存储与设置 ---------------- */
const AUTO_KEY = 'auto.account';
const AUTO_PWD = 'auto.password';
let sessionReady = false;
let resolvedCreds = null;

function storageGet(k) {
  try {
    const v = host.storage.get(k);
    return v == null ? '' : String(v);
  } catch (e) {
    return '';
  }
}

function storageSet(k, v) {
  try { host.storage.set(k, v); } catch (e) {}
}

function storageGetObj(k) {
  try {
    const v = host.storage.get(k);
    if (v && typeof v === 'object') return v;
    if (typeof v === 'string' && v) return JSON.parse(v);
  } catch (e) {}
  return {};
}

// host.settings 是冻结的普通键值对象（不是 .get() 方法）；
// type="secret" 的密码字段宿主始终返回占位符 @@secret:password@@，因此以 account 是否填写作为是否启用手动账号的判据
function credentials() {
  const st = (host && host.settings && typeof host.settings === 'object') ? host.settings : {};
  const manualAcc = typeof st.account === 'string' ? st.account.trim() : '';
  const manualPwd = typeof st.password === 'string' ? st.password : '';
  if (manualAcc && manualPwd) {
    return { account: manualAcc, password: manualPwd, manual: true };
  }
  const autoAcc = storageGet(AUTO_KEY);
  const autoPwd = storageGet(AUTO_PWD);
  return { account: autoAcc, password: autoPwd, manual: false };
}

function genAccount() {
  const tail = randHex(4);
  const pw = 'Idj' + randHex(5) + '!x9';
  return { account: 'idj_' + tail + '@example.com', password: pw };
}

/* ---------------- 登录 / 全自动注册 + 18+ 确认 ---------------- */
async function autoRegister(tries) {
  const max = tries || 4;
  for (let attempt = 0; attempt < max; attempt++) {
    const anon = await call('POST', '/v1/users/anonymous', { anonymous_id: uuid() });
    // 401 = 当前已持有匿名 session（上一轮留下的），继续用这个 session 取验证码即可
    if (anon.status === 429) return { rateLimited: true };
    if (anon.status !== 201 && anon.status !== 200 && anon.status !== 401) {
      host.log('warn', '匿名开号失败 ' + anon.status);
      continue;
    }
    const cap = await call('POST', '/v1/users/captcha', {});
    if (cap.status === 429) return { rateLimited: true };
    if (cap.status !== 201 && cap.status !== 200) {
      host.log('warn', '取验证码失败 ' + cap.status);
      continue;
    }
    const svg = cap.json && cap.json.image_svg ? String(cap.json.image_svg) : '';
    const answer = svg ? recognizeCaptcha(svg) : null;
    if (!answer) {
      host.log('info', '验证码识别不确定，换一张');
      continue;
    }
    const acct = genAccount();
    const reg = await call('POST', '/v1/users/password/register', {
      authProtocol: 'aimovie.native-auth.v3',
      account: acct.account,
      password: acct.password,
      captcha: { challenge_id: cap.json.challenge_id, answer: answer },
      inviteCode: ''
    });
    if (reg.status === 200 || reg.status === 201) {
      storageSet(AUTO_KEY, acct.account);
      storageSet(AUTO_PWD, acct.password);
      host.log('info', '已自动注册账号 ' + acct.account);
      return { account: acct.account, password: acct.password, manual: false };
    }
    if (reg.status === 429) return { rateLimited: true };
    host.log('info', '注册未通过（答 ' + answer + ' → ' + reg.status + '），重试');
  }
  return null;
}

async function ensureSession() {
  if (sessionReady) return;

  const probe = await call('GET', '/v1/users/me');
  const authed = probe.status === 200 && probe.json && probe.json.authenticated === true;

  if (!authed) {
    let creds = resolvedCreds || credentials();
    if (!creds.account || !creds.password) {
      const made = await autoRegister(4);
      if (made && made.rateLimited) {
        throw host.error('E_RATE_LIMIT', '自动注册触发站点限流，请稍后重试或在插件设置中填已有账号');
      }
      if (!made || !made.account) {
        throw host.error('E_LOGIN_REQUIRED', '自动注册未通过，请稍后重试或在插件设置中手动填写账号密码');
      }
      creds = made;
    }
    resolvedCreds = creds;

    const r = await call('POST', '/v1/users/password/login', {
      authProtocol: 'aimovie.native-auth.v3',
      account: creds.account,
      password: creds.password
    });
    if (r.status === 429) throw host.error('E_RATE_LIMIT', '登录太频繁，稍后再试');
    if (r.status < 200 || r.status >= 300) {
      if (!creds.manual && storageGet(AUTO_KEY) === creds.account) {
        storageSet(AUTO_KEY, '');
        storageSet(AUTO_PWD, '');
        resolvedCreds = null;
      }
      const hint = creds.manual
        ? '账号或密码不正确（请确认在设置中保存了密码，或清空账号改用自动注册）'
        : '自动账号登录失效，请重试';
      throw host.error('E_LOGIN_REQUIRED', '登录失败（' + r.status + '）：' + hint);
    }
  }

  // 18+ 确认是访问午夜剧场的前置条件
  await call('PUT', '/v1/users/me/preferences', { adult_confirmed: true });

  const access = await call('GET', '/v1/midnight-theater/access');
  if (access.status === 401) throw host.error('E_LOGIN_REQUIRED', '需要登录后进入午夜剧场');
  if (access.status === 403) {
    throw host.error('E_LOGIN_REQUIRED', '账号未开通午夜剧场（未完成年龄确认）');
  }
  if (access.status !== 200) {
    throw host.error('E_HTTP', '午夜剧场通道 ' + access.status);
  }
  sessionReady = true;
}

/* ---------------- 数据映射与轻量缓存 ---------------- */
function txt(v) { return typeof v === 'string' && v.trim() ? v.trim() : ''; }
function num(v) { return typeof v === 'number' && isFinite(v) ? v : undefined; }
function absUrl(u) {
  const s = txt(u);
  if (!s) return '';
  if (s.indexOf('//') === 0) return 'https:' + s;
  if (/^https?:\/\//i.test(s)) return s;
  if (s.charAt(0) === '/') return BASE + s;
  return s;
}

const XOR_COVER_TRANSFORM = { type: 'xor', key: '12', keyEncoding: 'hex', maxBytes: 4096, dataUrl: true };
const HTTPS_STD_PORT = /^https:\/\/[^\/:?#]+(?::443)?(?:\/|\?|#|$)/i;
const OFFICIAL_HOST = /ixigua|byteimg|bytetos|onewsvod|toutiaovod|volccdn|bytedance|pstatp|douyinvod|cmecloud|wikjdd/i;
const EP_PAGE = 200;
const EP_MAX_PAGES = 4;
const CAT_PLAY_CACHE = {};
const CAT_PLAY_TTL = 10 * 60 * 1000;
const CAT_PLAY_MAX = 24;

/* 列表与素材封面多为 xor_text_data_url_v1 编码的 .txt（前 4096 字节与 0x12 异或后为 data:image/jpeg;base64,...） */
function coverSpec(raw) {
  if (!raw) return null;
  const url = txt(typeof raw === 'string' ? raw : raw.url);
  if (!url || !/^https?:\/\//i.test(url)) return null;
  const enc = typeof raw === 'string' ? '' : txt(raw.encoding).toLowerCase();
  if (enc.indexOf('xor') >= 0 || /\.txt(\?|$)/i.test(url)) {
    return { url: url, transform: XOR_COVER_TRANSFORM };
  }
  if (/\.(jpg|jpeg|png|webp)(\?|$)/i.test(url)) {
    return { url: url, transform: null };
  }
  return null;
}

function cacheTitles(items) {
  if (!items || !items.length) return;
  const map = storageGetObj(TITLES_KEY);
  for (let i = 0; i < items.length; i++) {
    if (items[i].id && items[i].title) map[items[i].id] = items[i].title;
  }
  const keys = Object.keys(map);
  if (keys.length > MAX_TITLE_CACHE) {
    const trimmed = {};
    for (let i = keys.length - MAX_TITLE_CACHE; i < keys.length; i++) {
      trimmed[keys[i]] = map[keys[i]];
    }
    storageSet(TITLES_KEY, trimmed);
  } else {
    storageSet(TITLES_KEY, map);
  }
}

function cachedTitle(playlistId) {
  const map = storageGetObj(TITLES_KEY);
  return txt(map[playlistId]);
}

function savePlaylistUrls(playlistId, urlMap) {
  const cache = storageGetObj(PL_CACHE_KEY);
  cache[playlistId] = { at: Date.now(), map: urlMap };
  const keys = Object.keys(cache);
  if (keys.length > MAX_PLAYLIST_CACHE) {
    keys.sort(function (a, b) {
      return Number((cache[a] && cache[a].at) || 0) - Number((cache[b] && cache[b].at) || 0);
    });
    while (keys.length > MAX_PLAYLIST_CACHE) {
      delete cache[keys.shift()];
    }
  }
  storageSet(PL_CACHE_KEY, cache);
}

function urlExpirySec(url) {
  const m = /[?&]t=(\d{9,12})(?:&|$)/.exec(String(url || ''));
  return m ? parseInt(m[1], 10) : 0;
}

function readCachedMaterialUrl(playlistId, matKey) {
  const cache = storageGetObj(PL_CACHE_KEY);
  const entry = cache[playlistId];
  if (!entry || !entry.map) return null;
  const url = txt(entry.map[matKey]);
  if (!url || !/^https:\/\//i.test(url)) return null;
  const expSec = urlExpirySec(url);
  if (expSec > 0) {
    if (expSec * 1000 <= Date.now() + 60000) return null;
    return { url: url, expiresAt: expSec };
  }
  if (Date.now() - Number(entry.at || 0) > 30 * 60 * 1000) return null;
  return { url: url, expiresAt: 0 };
}

function playlistToItem(p) {
  if (!p) return null;
  const id = txt(p.id);
  const title = txt(p.title) || '午夜片单';
  if (!id) return null;
  const it = { id: id, title: title, orientation: 'landscape' };
  const cs = coverSpec(p.cover);
  if (cs) {
    it.cover = cs.url;
    if (cs.transform) it.coverTransform = cs.transform;
  }
  const bits = [];
  if (txt(p.author)) bits.push(txt(p.author));
  if (txt(p.created_at)) bits.push(txt(p.created_at).replace('T', ' ').slice(0, 16));
  if (bits.length) it.remarks = bits.join(' · ');
  return it;
}

/* ---------------- 首页 / 分类 / 伦理片库筛选与搜索 ---------------- */
const ETHICS_AREAS = [
  '中国大陆', '中国香港', '中国台湾', '日本', '韩国', '美国', '英国',
  '法国', '德国', '意大利', '西班牙', '泰国', '菲律宾', '印度'
];

function buildEthicsYears() {
  const nowY = Math.max(2026, new Date().getFullYear());
  const out = [];
  for (let y = nowY; y >= 2010; y--) out.push({ id: 'year:' + y, name: y + '年' });
  out.push({ id: 'year:2000-2009', name: '2000-2009' });
  out.push({ id: 'year:1990-1999', name: '90年代' });
  out.push({ id: 'year:1980-1989', name: '80年代' });
  out.push({ id: 'year:before-1980', name: '更早' });
  return out;
}

function categories() {
  return [
    { id: 'watching', name: '动态', isHome: true },
    { id: 'ethics', name: '伦理' },
    { id: 'history', name: '我的历史' }
  ];
}

function catalogCardToItem(c) {
  if (!c || typeof c !== 'object') return null;
  const id = txt(c.id) || txt(c.variant_id);
  const title = txt(c.title);
  if (!id || !title) return null;
  const item = { id: id, title: title, orientation: 'portrait' };
  const cover = absUrl(c.poster_url || c.cover_url || c.backdrop_url);
  if (cover) item.cover = cover;
  const bits = [];
  if (txt(c.remarks)) bits.push(txt(c.remarks));
  else if (num(c.episode_count) && c.episode_count > 0) bits.push('全 ' + c.episode_count + ' 集');
  if (num(c.year)) bits.push(String(c.year));
  if (txt(c.area)) bits.push(txt(c.area));
  if (bits.length) item.remarks = bits.join(' · ');
  const tags = [];
  const gs = Array.isArray(c.genres) ? c.genres : [];
  for (let i = 0; i < gs.length && tags.length < 3; i++) if (txt(gs[i])) tags.push(txt(gs[i]));
  if (tags.length) item.tags = tags;
  return item;
}

function catalogCardsToItems(cards) {
  const out = [];
  if (!Array.isArray(cards)) return out;
  for (let i = 0; i < cards.length; i++) {
    const it = catalogCardToItem(cards[i]);
    if (it) out.push(it);
  }
  return out;
}

async function authedCall(method, pathQuery, body) {
  await ensureSession();
  let r = await call(method, pathQuery, body);
  if (r.status === 401 || r.status === 403) {
    sessionReady = false;
    await ensureSession();
    r = await call(method, pathQuery, body);
  }
  return r;
}

function buildEthicsCatalogPath(opts, page) {
  const q = ['kind=adult', 'surface=midnight'];
  q.push('sort=' + encodeURIComponent(txt(opts.sort) || 'heat_desc'));
  if (txt(opts.q)) q.push('q=' + encodeURIComponent(txt(opts.q)));
  if (txt(opts.area)) q.push('area=' + encodeURIComponent(txt(opts.area)));
  if (txt(opts.year)) q.push('year=' + encodeURIComponent(txt(opts.year)));
  if (txt(opts.yearGte)) q.push('year_gte=' + encodeURIComponent(txt(opts.yearGte)));
  if (txt(opts.yearLte)) q.push('year_lte=' + encodeURIComponent(txt(opts.yearLte)));
  if (opts.anime === 'only') q.push('genre=' + encodeURIComponent('动漫'));
  else if (opts.anime === 'exclude') q.push('exclude_genres=' + encodeURIComponent('动漫'));
  q.push('page=' + page);
  q.push('limit=20');
  return '/v1/browse/catalog?' + q.join('&');
}

async function fetchEthicsCatalog(opts, page) {
  const r = await authedCall('GET', buildEthicsCatalogPath(opts || {}, page));
  if (r.status === 401 || r.status === 403) {
    sessionReady = false;
    throw host.error('E_LOGIN_REQUIRED', '登录态或年龄确认失效，请重试或在插件设置中填写看剧AI账号');
  }
  if (r.status === 429) throw host.error('E_RATE_LIMIT', '请求太频繁，稍后再试');
  if (r.status < 200 || r.status >= 300 || !r.json) {
    throw host.error('E_HTTP', '伦理片库 ' + r.status);
  }
  const items = catalogCardsToItems(r.json.cards);
  const pg = r.json.pagination || {};
  const hasMore = pg.has_more === true || items.length >= 20;
  return { items: items, page: page, hasMore: hasMore };
}

async function filterPanel() {
  return {
    rows: [
      {
        type: 'genre',
        name: '分类',
        selectType: 'single',
        items: [
          { id: 'anime:only', name: '仅看动漫' },
          { id: 'anime:exclude', name: '排除动漫' }
        ]
      },
      {
        type: 'sort',
        name: '排序',
        selectType: 'single',
        items: [
          { id: 'sort:heat_desc', name: '热门' },
          { id: 'sort:updated_desc', name: '最新' }
        ]
      },
      {
        type: 'area',
        name: '地区',
        selectType: 'single',
        items: ETHICS_AREAS.map(function (a) { return { id: 'area:' + a, name: a }; })
      },
      {
        type: 'year',
        name: '年份',
        selectType: 'single',
        items: buildEthicsYears()
      }
    ]
  };
}

function parseEthicsFilters(filterIds) {
  const opts = { sort: 'heat_desc', area: '', year: '', yearGte: '', yearLte: '', anime: 'all' };
  for (let i = 0; i < filterIds.length; i++) {
    const f = txt(filterIds[i]);
    if (!f) continue;
    if (f === 'anime:only') opts.anime = 'only';
    else if (f === 'anime:exclude') opts.anime = 'exclude';
    else if (f.indexOf('sort:') === 0) opts.sort = f.slice(5) || 'heat_desc';
    else if (f.indexOf('area:') === 0) opts.area = f.slice(5);
    else if (f.indexOf('year:') === 0) {
      const yv = f.slice(5);
      if (/^\d{4}$/.test(yv)) opts.year = yv;
      else if (yv === 'before-1980') opts.yearLte = '1979';
      else {
        const m = /^(\d{4})-(\d{4})$/.exec(yv);
        if (m) { opts.yearGte = m[1]; opts.yearLte = m[2]; }
      }
    }
  }
  return opts;
}

async function search(arg) {
  const a = arg || {};
  const kw = txt(a.keyword);
  const page = Math.max(1, Math.floor(Number(a.page) || 1));
  if (!kw) return { items: [], page: page, hasMore: false };
  return await fetchEthicsCatalog({ sort: 'heat_desc', q: kw }, page);
}

async function discovery(listId, cursor, limit) {
  const q = [];
  if (listId === 'history') {
    q.push('history_limit=' + limit);
    if (cursor) q.push('history_cursor=' + encodeURIComponent(cursor));
    q.push('watching_limit=1');
  } else {
    q.push('history_limit=1');
    q.push('watching_limit=' + limit);
    if (cursor) q.push('watching_cursor=' + encodeURIComponent(cursor));
  }
  const r = await call('GET', '/v1/midnight-theater/discovery?' + q.join('&'));
  if (r.status === 401) {
    sessionReady = false;
    throw host.error('E_LOGIN_REQUIRED', '登录态已失效，请重试或在插件设置里填写看剧AI账号');
  }
  if (r.status !== 200 || !r.json) throw host.error('E_HTTP', '发现页 ' + r.status);
  return r.json;
}

function cursorKey(listId, page) { return CUR_KEY + listId + ':' + page; }

function readCursor(listId, page) {
  if (page <= 1) return '';
  return storageGet(cursorKey(listId, page));
}
function saveCursor(listId, page, cursor) {
  storageSet(cursorKey(listId, page), cursor || '');
}

async function home() {
  await ensureSession();
  const j = await discovery('watching', '', 30);
  const items = [];
  const list = Array.isArray(j.watching) ? j.watching : [];
  for (let i = 0; i < list.length; i++) {
    const it = playlistToItem(list[i]);
    if (it) items.push(it);
  }
  cacheTitles(items);
  saveCursor('watching', 2, j.watching_next_cursor);
  return { categories: categories(), items: items };
}

async function category(arg) {
  const a = arg || {};
  const rawId = txt(a.id) || 'watching';
  const page = Math.max(1, Math.floor(Number(a.page) || 1));

  if (rawId === '__filter') {
    const off = Math.max(0, Math.floor(Number(a.offset) || 0));
    const p = off > 0 ? Math.floor(off / 12) + 1 : page;
    const fids = Array.isArray(a.filters) ? a.filters : [];
    const res = await fetchEthicsCatalog(parseEthicsFilters(fids), p);
    return { items: res.items, page: p, hasMore: res.hasMore, nextOffset: p * 12 };
  }

  if (rawId === 'ethics') {
    return await fetchEthicsCatalog({ sort: 'heat_desc' }, page);
  }

  const id = rawId === 'history' ? 'history' : 'watching';
  await ensureSession();

  let cursor = readCursor(id, page);
  if (page > 1 && !cursor) {
    for (let p = 1; p < page && p <= 3; p++) {
      const prev = readCursor(id, p);
      const jj = await discovery(id, prev, 20);
      const nxt = id === 'history' ? jj.history_next_cursor : jj.watching_next_cursor;
      saveCursor(id, p + 1, nxt);
      cursor = nxt || '';
      if (!cursor) break;
    }
  }

  const j = await discovery(id, cursor, 20);
  const list = id === 'history' ? (j.history || []) : (j.watching || []);
  const items = [];
  for (let i = 0; i < list.length; i++) {
    const it = playlistToItem(list[i]);
    if (it) items.push(it);
  }
  cacheTitles(items);
  const next = id === 'history' ? j.history_next_cursor : j.watching_next_cursor;
  const hasMore = id === 'history' ? j.history_has_more === true : j.watching_has_more === true;
  if (next) saveCursor(id, page + 1, next);
  return { items: items, page: page, hasMore: hasMore };
}

/* ---------------- 详情与素材提取 ---------------- */
async function playPlaylist(playlistId) {
  const r = await call('POST', '/v1/midnight-theater/playlists/' + encodeURIComponent(playlistId) + '/play',
    { play_request_id: uuid() });
  if (r.status === 401) {
    sessionReady = false;
    throw host.error('E_LOGIN_REQUIRED', '登录状态失效（401），请重试或检查账号设置');
  }
  if (r.status === 429) {
    const q = (r.json && r.json.error && r.json.error.message) ? r.json.error.message : '词元额度不足或请求太频繁';
    throw host.error('E_RATE_LIMIT', q);
  }
  if (r.status === 402 || (r.status === 403 && r.json && r.json.code && String(r.json.code).indexOf('token') >= 0)) {
    throw host.error('E_RATE_LIMIT', '词元不足，午夜剧场打开新片单会消耗站点词元');
  }
  if (r.status < 200 || r.status >= 300 || !r.json) {
    const msg = r.json && r.json.message ? r.json.message : ('HTTP ' + r.status);
    throw host.error('E_HTTP', '片单打开失败：' + msg);
  }
  return r.json;
}

function extractMaterials(playlistId, j) {
  const mats = (j.materials && Array.isArray(j.materials.items)) ? j.materials.items : [];
  const episodes = [];
  const urlMap = {};
  const seenKey = {};
  const seenUrl = {};

  for (let i = 0; i < mats.length && episodes.length < MAX_MATERIALS; i++) {
    const m = mats[i];
    if (!m) continue;
    const srcs = Array.isArray(m.media_sources) ? m.media_sources : [];
    let url = '';
    let best = 0;
    for (let k = 0; k < srcs.length; k++) {
      const s = srcs[k];
      const u = txt(s && s.url);
      if (!u || !/^https:\/\/[^\/:?#]+(?::443)?(?:\/|\?|#|$)/i.test(u)) continue;
      const px = Number(s.width) || 0;
      if (!url || px > best) { url = u; best = px; }
    }
    if (!url || seenUrl[url]) continue;
    seenUrl[url] = 1;

    let matKey = txt(m.material_id) || txt(m.id) || ('m' + i);
    if (seenKey[matKey]) matKey = matKey + '_' + i;
    seenKey[matKey] = 1;

    urlMap[matKey] = url;
    const title = txt(m.title) || ('片段 ' + (episodes.length + 1));
    // episode.id 仅存稳定标识（playlistId|matKey），不把带签名的 MP4 URL 写进观看历史
    episodes.push({ id: playlistId + '|' + matKey, name: title.slice(0, 60) });
  }
  return { episodes: episodes, urlMap: urlMap };
}

function isCatalogId(id) {
  return id.indexOf('av_') === 0 || id.indexOf('cat:') === 0;
}

function isHlsStream(url, urlKind) {
  const k = txt(urlKind).toLowerCase();
  if (k === 'm3u8' || k === 'hls') return true;
  if (k === 'mp4') return false;
  if (/\.m3u8(\?|#|$)/i.test(url) || /\/doapi\/m3u8\//i.test(url)) return true;
  if (/\.mp4(\?|#|$)/i.test(url) || /[?&]mime_type=video_mp4(?:&|$)/i.test(url)) return false;
  if (OFFICIAL_HOST.test(url)) return false;
  return true;
}

function is4KOption(o) {
  const lbl = txt(o && o.label);
  const pid = txt(o && o.provider_id).toLowerCase();
  return /4k/i.test(lbl) || pid === 'bytevod-lv5' || pid === 'bytevod-cloudflare-4k' || pid.indexOf('4k') >= 0;
}

function ticketOf(o) {
  if (!o || typeof o !== 'object') return '';
  if (txt(o.resolve_ticket)) return txt(o.resolve_ticket);
  const u = txt(o.url);
  return u.indexOf('resolve://') === 0 ? u.slice('resolve://'.length) : '';
}

function ticketPriority(o) {
  const pid = txt(o && o.provider_id).toLowerCase();
  const lbl = txt(o && o.label);
  if (pid === 'bytevod-lv5') return 110;
  if (pid === 'bytevod-cloudflare-4k') return 105;
  if (/4k/i.test(lbl) || pid.indexOf('4k') >= 0) return 100;
  if (pid === 'bytevod-lv2') return 85;
  if (pid === 'bytevod-lv3') return 82;
  if (pid === 'official-v') return 80;
  if (pid === 'bytevod-yun-1080') return 75;
  if (pid === 'dong') return 70;
  if (pid === 'bytevod-cloudflare') return 65;
  if (pid === 'bytedance') return 55;
  return 40;
}

function buildCatalogStream(o, resolvedLine, idx) {
  const src = resolvedLine || o;
  const url = txt(src && src.url);
  if (!url || !HTTPS_STD_PORT.test(url)) return null;
  if (/\.(html?|shtml|php|jsp|aspx)(\?|#|$)/i.test(url)) return null;
  const name = txt(o && o.label) || txt(src && src.label) || txt(o && o.provider_name) || txt(o && o.provider_id) || ('线路' + (idx + 1));
  const hls = isHlsStream(url, (resolvedLine && resolvedLine.url_kind) || (o && o.url_kind));
  const hdrs = { Referer: BASE + '/', 'User-Agent': txt(resolvedLine && resolvedLine.userAgent) || UA };
  if (resolvedLine && resolvedLine.headers && typeof resolvedLine.headers === 'object') {
    const ks = Object.keys(resolvedLine.headers);
    for (let i = 0; i < ks.length; i++) {
      const k = ks[i], v = txt(resolvedLine.headers[k]);
      if (v) hdrs[k] = v;
    }
  }
  return { name: name, url: url, format: hls ? 'hls' : 'mp4', headers: hdrs };
}

async function fetchCatalogEpisodes(variantId, hintTotal) {
  const out = [];
  const seen = {};
  const total = num(hintTotal) || 0;
  const pages = total > EP_PAGE * EP_MAX_PAGES ? EP_MAX_PAGES : Math.max(1, Math.min(EP_MAX_PAGES, Math.ceil((total || EP_PAGE) / EP_PAGE)));
  for (let p = 0; p < pages; p++) {
    const offset = p * EP_PAGE;
    const r = await authedCall('GET', '/v1/catalog/' + encodeURIComponent(variantId) +
      '/episodes?limit=' + EP_PAGE + (offset ? '&offset=' + offset : ''));
    if (r.status < 200 || r.status >= 300 || !r.json) break;
    const eps = Array.isArray(r.json.episodes) ? r.json.episodes : [];
    for (let i = 0; i < eps.length; i++) {
      const e = eps[i];
      const token = txt(e.token) || txt(e.id);
      if (!token || seen[token]) continue;
      seen[token] = 1;
      out.push(e);
    }
    const pg = r.json.episode_pagination || {};
    if (pg.has_more !== true) break;
  }
  return out;
}

async function detailCatalog(variantId) {
  const r = await authedCall('GET', '/v1/catalog/' + encodeURIComponent(variantId));
  if (r.status === 401 || r.status === 403) {
    sessionReady = false;
    throw host.error('E_LOGIN_REQUIRED', '登录态或年龄确认失效，请重试或在插件设置中填写账号');
  }
  if (r.status === 429) throw host.error('E_RATE_LIMIT', '请求太频繁，稍后再试');
  if (r.status < 200 || r.status >= 300 || !r.json) {
    throw host.error('E_HTTP', '影片详情 ' + r.status);
  }
  const j = r.json;
  const title = txt(j.title) || '未知标题';
  const cover = absUrl(j.poster_url || j.backdrop_url || j.carousel_url);
  const descBits = [];
  if (num(j.year)) descBits.push(String(j.year));
  if (txt(j.area)) descBits.push(txt(j.area));
  if (txt(j.language)) descBits.push(txt(j.language));
  if (num(j.episode_count)) descBits.push('共 ' + j.episode_count + ' 集');
  if (txt(j.remarks)) descBits.push(txt(j.remarks));

  const actors = (Array.isArray(j.actors) ? j.actors : []).filter(txt);
  const directors = (Array.isArray(j.directors) ? j.directors : []).filter(txt);
  const genres = (Array.isArray(j.genres) ? j.genres : []).filter(txt);
  const descLines = [];
  if (descBits.length) descLines.push(descBits.join(' · '));
  if (directors.length) descLines.push('导演：' + directors.slice(0, 6).join(' / '));
  if (actors.length) descLines.push('主演：' + actors.slice(0, 12).join(' / '));
  if (genres.length) descLines.push('类型：' + genres.slice(0, 8).join(' / '));
  if (txt(j.description)) descLines.push('', txt(j.description));

  let rawEps = Array.isArray(j.episodes) ? j.episodes : [];
  if (rawEps.length < (num(j.episode_count) || 0)) {
    try {
      const more = await fetchCatalogEpisodes(variantId, j.episode_count);
      if (more.length > rawEps.length) rawEps = more;
    } catch (e) {}
  }

  const episodes = [];
  for (let i = 0; i < rawEps.length; i++) {
    const e = rawEps[i];
    const token = txt(e.token) || txt(e.id);
    if (!token) continue;
    const epNo = num(e.number) || num(e.episode_number);
    const name = txt(e.title) || txt(e.display_name) ||
      (epNo ? '第 ' + epNo + ' 集' : '第 ' + (num(e.sequence_index) != null ? e.sequence_index + 1 : i + 1) + ' 集');
    episodes.push({ id: 'cat:' + variantId + '|' + token, name: name });
  }

  const out = {
    id: variantId,
    title: title,
    desc: descLines.join('\n'),
    lines: episodes.length ? [{ name: '聚合线路（自动展开多源）', episodes: episodes }] : []
  };
  if (cover) out.cover = cover;
  if (actors.length) out.cast = actors.slice(0, 12).map(function (n) { return { name: n }; });
  if (genres.length) out.tags = genres.slice(0, 8);
  return out;
}

async function playCatalog(variantId, epToken) {
  const cached = CAT_PLAY_CACHE[epToken];
  if (cached && Date.now() - cached.at < CAT_PLAY_TTL && cached.streams && cached.streams.length) {
    return { streams: cached.streams };
  }

  if (variantId) {
    const auth = await authedCall('POST', '/v1/playback/adult-access/' + encodeURIComponent(variantId), {});
    if (auth.status === 402) {
      throw host.error('E_RATE_LIMIT', '词元不足，无法解锁该午夜剧场影片');
    }
    if (auth.status === 401 || auth.status === 403) {
      sessionReady = false;
      throw host.error('E_LOGIN_REQUIRED', '午夜剧场播放授权失败，请重试或在插件设置中填写看剧AI账号');
    }
  }

  const pb = await authedCall('GET', '/v1/playback/episodes/' + encodeURIComponent(epToken));
  if (pb.status === 429) throw host.error('E_RATE_LIMIT', '请求太频繁，稍后再试');
  if (pb.status < 200 || pb.status >= 300 || !pb.json) {
    throw host.error('E_HTTP', '播放线路 ' + pb.status);
  }

  const opts = Array.isArray(pb.json.line_options) ? pb.json.line_options : [];
  const fourK = [];
  const official = [];
  const others = [];
  const tickets = [];
  const seenUrl = {};

  function addStream(o, st) {
    if (!st || seenUrl[st.url]) return false;
    seenUrl[st.url] = 1;
    if (is4KOption(o)) fourK.push(st);
    else if (txt(o.resolve_mode) === 'parse' || OFFICIAL_HOST.test(st.url)) official.push(st);
    else others.push(st);
    return true;
  }

  for (let i = 0; i < opts.length; i++) {
    const o = opts[i];
    if (!o || typeof o !== 'object') continue;
    const tk = ticketOf(o);
    if (tk) {
      tickets.push({ opt: o, ticket: tk, idx: i, rank: ticketPriority(o), is4k: is4KOption(o) });
      continue;
    }
    const st = (txt(o.resolve_mode) === 'direct' || o.resolved === true) ? buildCatalogStream(o, null, i) : null;
    if (st) addStream(o, st);
  }

  if (tickets.length) {
    tickets.sort(function (a, b) { return b.rank - a.rank; });
    const picks = [];
    let non4kBudget = Math.max(0, 2 - official.length);
    for (let i = 0; i < tickets.length && picks.length < 4; i++) {
      if (tickets[i].is4k) picks.push(tickets[i]);
      else if (non4kBudget > 0) { picks.push(tickets[i]); non4kBudget--; }
    }
    for (let i = 0; i < picks.length; i++) {
      const r = await authedCall('POST', '/v1/playback/resolve-line?view=compact', { ticket: picks[i].ticket });
      if (r.status === 429 || r.status === 402) break;
      if (r.status >= 200 && r.status < 300 && r.json && r.json.line) {
        const st = buildCatalogStream(picks[i].opt, r.json.line, picks[i].idx);
        if (st) addStream(picks[i].opt, st);
      }
    }
  }

  const streams = fourK.concat(official, others);
  if (!streams.length) throw host.error('E_NOT_FOUND', '该影片暂无可直连播放源');

  const ks = Object.keys(CAT_PLAY_CACHE);
  if (ks.length >= CAT_PLAY_MAX) {
    ks.sort(function (a, b) { return (CAT_PLAY_CACHE[a].at || 0) - (CAT_PLAY_CACHE[b].at || 0); });
    delete CAT_PLAY_CACHE[ks[0]];
  }
  CAT_PLAY_CACHE[epToken] = { at: Date.now(), streams: streams };
  return { streams: streams };
}

async function detail(arg) {
  const a = arg || {};
  const id = txt(a.id);
  if (!id) throw host.error('E_PARSE', '缺少作品 id');

  if (isCatalogId(id)) {
    const cleanId = id.indexOf('cat:') === 0 ? id.slice(4) : id;
    return await detailCatalog(cleanId);
  }

  await ensureSession();

  const j = await playPlaylist(id);
  const parsed = extractMaterials(id, j);
  if (!parsed.episodes.length) throw host.error('E_NOT_FOUND', '这个片单里没有可播放素材');
  savePlaylistUrls(id, parsed.urlMap);

  const segs = (j.timeline && Array.isArray(j.timeline.segments)) ? j.timeline.segments : [];
  const total = (j.timeline && Number(j.timeline.total_duration)) || 0;
  const descBits = ['AI 拼接片单 · 共 ' + parsed.episodes.length + ' 段'];
  if (total) descBits.push('总时长 ' + Math.round(total / 60) + ' 分钟');
  descBits.push('打开他人片单会消耗站点每日词元');

  // 优先取 materials.items[].cover_url（有效的 xor_text_data_url_v1 .txt 封面；timeline.segments[].cover_url 的 frames/*.jpg 已普遍 404）
  let cover = null;
  const mats = (j.materials && Array.isArray(j.materials.items)) ? j.materials.items : [];
  for (let i = 0; i < mats.length; i++) {
    const cs = coverSpec(mats[i] && (mats[i].cover || mats[i].cover_url));
    if (cs) { cover = cs; break; }
  }
  if (!cover) {
    for (let i = 0; i < segs.length; i++) {
      const cs = coverSpec(segs[i] && segs[i].cover_url);
      if (cs) { cover = cs; break; }
    }
  }

  const realTitle = txt(j.title) || cachedTitle(id) || ('午夜剧场 · ' + parsed.episodes.length + ' 段');
  const out = {
    id: id,
    title: realTitle,
    desc: descBits.join('\n'),
    lines: [{ name: '素材直连', episodes: parsed.episodes }]
  };
  if (cover) {
    out.cover = cover.url;
    if (cover.transform) out.coverTransform = cover.transform;
  }
  return out;
}

/* ---------------- 播放 ---------------- */
async function play(arg) {
  const a = arg || {};
  const epId = txt(a.episodeId);
  if (!epId) throw host.error('E_PARSE', '缺少素材 id');

  if (epId.indexOf('cat:') === 0) {
    const rest = epId.slice(4);
    const bar = rest.indexOf('|');
    const variantId = bar > 0 ? rest.slice(0, bar) : txt(a.id);
    const epToken = bar > 0 ? rest.slice(bar + 1) : rest;
    if (!epToken) throw host.error('E_PARSE', '缺少剧集播放标识');
    return await playCatalog(variantId, epToken);
  }
  if (epId.indexOf('av_') === 0) {
    return await playCatalog(txt(a.id), epId);
  }

  let playlistId = txt(a.id);
  let matKey = epId;
  const bar = epId.indexOf('|');
  if (bar > 0) {
    playlistId = epId.slice(0, bar);
    matKey = epId.slice(bar + 1);
  }
  if (!playlistId) throw host.error('E_PARSE', '缺少片单 id，请从详情页重新进入');

  // 优先命中 detail() 刚写入且未过期的签名地址，避免重复扣词元；过期或从历史重播时自动重签
  let hit = readCachedMaterialUrl(playlistId, matKey);
  if (!hit) {
    await ensureSession();
    const j = await playPlaylist(playlistId);
    const parsed = extractMaterials(playlistId, j);
    if (!parsed.episodes.length) throw host.error('E_NOT_FOUND', '片单中没有可播放素材');
    savePlaylistUrls(playlistId, parsed.urlMap);
    const refreshed = txt(parsed.urlMap[matKey]) || txt(parsed.urlMap[Object.keys(parsed.urlMap)[0]]);
    if (!refreshed) throw host.error('E_NOT_FOUND', '未找到对应素材地址');
    hit = { url: refreshed, expiresAt: urlExpirySec(refreshed) };
  }

  const res = {
    streams: [{
      name: '原始画质',
      url: hit.url,
      format: 'mp4',
      headers: { 'User-Agent': UA, Referer: BASE + '/' }
    }]
  };
  if (hit.expiresAt > 0) res.expiresAt = hit.expiresAt;
  return res;
}

const __PLUGIN__ = {
  home: home,
  category: category,
  filterPanel: filterPanel,
  search: search,
  detail: detail,
  play: play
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

