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

const __SITE_KEY__ = "com.iduanju.video.kanju";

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

// kanju.ai（看剧AI）iDJ 插件
// 数据来自 kanju.ai /v1 接口；播放直链取自 playback line_options；弹幕走 danmuku 分片清单
const SITE = 'kanju.ai';
const BASE = 'https://kanju.ai';
const SIGN_KEY = '557d0e4ae929f438da6bd84412374e6086b8af09b3fed54bf22601d5bf8c54a0';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const EP_PAGE = 200;      // 服务端 episodes limit 硬上限
const EP_MAX_PAGES = 6;   // 最多拉 6 页（1200 集），超长剧截断
const DM_MAX = 12000;
const KIND_LABEL = {
  movie: '电影', series: '电视剧', short_drama: '短剧', anime: '动漫',
  variety: '综艺', documentary: '纪录片', sports: '体育'
};

/* ---------------- 签名与请求 ---------------- */
function randHex(n) {
  if (host.crypto && typeof host.crypto.randomHex === 'function') {
    return host.crypto.randomHex(n);
  }
  let s = '';
  for (let i = 0; i < n; i++) s += ('0' + Math.floor(Math.random() * 256).toString(16)).slice(-2);
  return s;
}

function uuid() {
  const hex = randHex(16).toLowerCase();
  const v = ['8', '9', 'a', 'b'][parseInt(hex.charAt(16), 16) & 3];
  return hex.slice(0, 8) + '-' + hex.slice(8, 12) + '-4' + hex.slice(13, 16) + '-' + v + hex.slice(17, 20) + '-' + hex.slice(20, 32);
}

function hmacSha256Hex(key, msg) {
  return host.crypto.hmac('sha256', key, msg, { keyEncoding: 'utf8', in: 'utf8', out: 'hex' });
}

function signedHeaders(method, pathQuery) {
  const ts = String(Date.now());
  const nonce = randHex(16);
  const sig = hmacSha256Hex(SIGN_KEY, method.toUpperCase() + '\n' + pathQuery + '\n' + ts + '\n' + nonce);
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

async function apiCall(method, pathQuery, body) {
  let r = null;
  let status = 0;
  for (let attempt = 0; attempt < 2; attempt++) {
    const h = signedHeaders(method, pathQuery);
    const opt = { url: BASE + pathQuery, method: method, headers: h, timeout: 20000 };
    if (body !== undefined && body !== null) {
      h['content-type'] = 'application/json';
      opt.body = JSON.stringify(body);
    }
    try {
      r = await host.http.request(opt);
    } catch (e) {
      if (attempt === 1) {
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

// 沙箱无定时器，仅对瞬态网络错误或 503 做一次即时重试；429 直接报 E_RATE_LIMIT 避免继续撞限流
async function api(pathQuery) {
  const res = await apiCall('GET', pathQuery);
  if (res.status === 429) throw host.error('E_RATE_LIMIT', '请求太频繁，稍后再试');
  if (res.status < 200 || res.status >= 300) throw host.error('E_HTTP', 'kanju API ' + res.status);
  if (!res.json) throw host.error('E_PARSE', 'kanju API 返回非 JSON');
  return res.json;
}

/* ---------------- 播放解析会话（匿名或用户自填账号） ---------------- */
let playbackSessionReady = false;

function manualCredentials() {
  const st = (host && host.settings && typeof host.settings === 'object') ? host.settings : {};
  const account = typeof st.account === 'string' ? st.account.trim() : '';
  const password = typeof st.password === 'string' ? st.password : '';
  return (account && password) ? { account: account, password: password } : null;
}

async function ensurePlaybackSession(forceRefresh) {
  if (playbackSessionReady && !forceRefresh) return true;
  const creds = manualCredentials();
  if (!forceRefresh) {
    try {
      const me = await apiCall('GET', '/v1/users/me');
      if (me.status === 200 && me.json && txt(me.json.id)) {
        if (!creds || me.json.authenticated === true) {
          playbackSessionReady = true;
          return true;
        }
      }
    } catch (e) {}
  }
  if (creds) {
    try {
      const login = await apiCall('POST', '/v1/users/password/login', {
        authProtocol: 'aimovie.native-auth.v3',
        account: creds.account,
        password: creds.password
      });
      if (login.status >= 200 && login.status < 300) {
        playbackSessionReady = true;
        return true;
      }
      host.log('warn', 'kanju 账号登录失败 ' + login.status + '，回退匿名会话');
    } catch (e) {
      host.log('warn', 'kanju 账号登录异常，回退匿名会话：' + (e && e.message ? e.message : e));
    }
  }
  try {
    const anon = await apiCall('POST', '/v1/users/anonymous', { anonymous_id: uuid() });
    if (anon.status === 200 || anon.status === 201 || anon.status === 401) {
      playbackSessionReady = true;
      return true;
    }
    host.log('warn', 'kanju 匿名会话建立失败 ' + anon.status);
  } catch (e) {
    host.log('warn', 'kanju 匿名会话建立异常：' + (e && e.message ? e.message : e));
  }
  return false;
}

/* ---------------- 工具 ---------------- */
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
function resolveAgainst(baseUrl, rel) {
  if (/^https?:\/\//i.test(rel)) return rel;
  if (host.url && typeof host.url.resolve === 'function') {
    return host.url.resolve(baseUrl, rel);
  }
  const parts = baseUrl.split('?')[0].split('/');
  parts.pop();
  const stack = parts;
  const segs = rel.split('/');
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i];
    if (s === '..') stack.pop();
    else if (s !== '.' && s !== '') stack.push(s);
  }
  const protocol = stack[0];
  return protocol + '//' + stack.slice(2).join('/');
}

/* kanju 卡片 → iDJ item */
function cardToItem(c) {
  if (!c || typeof c !== 'object') return null;
  const id = txt(c.id) || txt(c.variant_id);
  const title = txt(c.title);
  if (!id || !title) return null;
  const item = { id: id, title: title };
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

function cardsToItems(cards) {
  const out = [];
  if (!Array.isArray(cards)) return out;
  for (let i = 0; i < cards.length; i++) {
    const it = cardToItem(cards[i]);
    if (it) out.push(it);
  }
  return out;
}

/* ---------------- 首页 ---------------- */
async function home() {
  const categories = [
    { id: 'feed', name: '推荐', isHome: true },
    { id: 'series', name: '电视剧' },
    { id: 'movie', name: '电影' },
    { id: 'short_drama', name: '短剧' },
    { id: 'anime', name: '动漫' },
    { id: 'variety', name: '综艺' },
    { id: 'documentary', name: '纪录片' },
    { id: 'sports', name: '体育' }
  ];
  let items = [];
  try {
    const j = await api('/v1/feed/home');
    const sections = Array.isArray(j.sections) ? j.sections : [];
    for (let i = 0; i < sections.length && items.length < 36; i++) {
      const cards = Array.isArray(sections[i].cards) ? sections[i].cards : [];
      const got = cardsToItems(cards);
      for (let k = 0; k < got.length && items.length < 36; k++) items.push(got[k]);
    }
  } catch (e) {
    // 首页拿不到也把分类交出去，用户仍能点进分类页
    host.log('warn', 'feed/home 失败：' + (e && e.message ? e.message : e));
  }
  return { categories: categories, items: items };
}

/* ---------------- 筛选面板与分类 ---------------- */
const FILTER_KINDS = [
  { id: 'movie', name: '电影' },
  { id: 'series', name: '电视剧' },
  { id: 'short_drama', name: '短剧' },
  { id: 'anime', name: '动漫' },
  { id: 'variety', name: '综艺' },
  { id: 'documentary', name: '纪录片' },
  { id: 'sports', name: '体育' }
];

const SUBGENRES_BY_KIND = {
  '': ['喜剧', '爱情', '动作', '犯罪', '科幻', '悬疑', '古装', '都市', '奇幻', '剧情', '恐怖', '动画', '逆袭', '重生'],
  movie: ['喜剧', '爱情', '动作', '犯罪', '科幻', '奇幻', '冒险', '灾难', '恐怖', '惊悚', '剧情', '战争', '歌舞', '经典', '悬疑', '动画', '同性', '网络电影'],
  series: ['偶像', '爱情', '言情', '古装', '历史', '玄幻', '谍战', '历险', '都市', '科幻', '军旅', '喜剧', '武侠', '江湖', '罪案', '青春', '家庭', '战争', '悬疑', '穿越', '宫廷', '神话', '商战', '警匪', '动作', '惊悚', '剧情', '奇幻'],
  anime: ['热血', '格斗', '机战', '少女', '竞技', '科幻', '魔幻', '爆笑', '推理', '冒险', '恋爱', '校园', '治愈', '泡面', '穿越', '灵异', '耽美', '剧场版'],
  variety: ['真人秀', '选秀', '网综', '脱口秀', '搞笑', '竞技', '情感', '访谈', '演唱会', '晚会'],
  short_drama: [
    { id: 'excl:AI漫剧', name: '真人剧' },
    { id: 'sub:AI漫剧', name: '漫剧' },
    '逆袭', '古装', '都市', '爱情', '偶像', '言情', '悬疑', '穿越', '重生', '战神', '赘婿',
    '萌宝', '系统', '无敌', '喜剧', '奇幻', '仙侠', '宫斗', '家庭', '职场', '民国', '反转', '年代', '伦理'
  ]
};

const FILTER_AREAS = [
  { id: 'area:中国大陆', name: '大陆' },
  { id: 'area:中国香港', name: '香港' },
  { id: 'area:中国台湾', name: '台湾' },
  { id: 'area:日本', name: '日本' },
  { id: 'area:韩国', name: '韩国' },
  { id: 'area:欧美', name: '欧美' },
  { id: 'area:英国', name: '英国' },
  { id: 'area:泰国', name: '泰国' }
];

const FILTER_LANGS = ['国语', '粤语', '英语', '韩语', '日语', '西班牙语', '法语', '德语', '意大利语', '泰国语']
  .map(function (l) { return { id: 'lang:' + l, name: l }; });

function buildYearItems() {
  const nowY = Math.max(2026, new Date().getFullYear());
  const out = [];
  for (let y = nowY; y >= 2016; y--) out.push({ id: 'year:' + y, name: String(y) });
  out.push({ id: 'year:2010-2015', name: '2010-2015' });
  out.push({ id: 'year:2000-2009', name: '2000-2009' });
  out.push({ id: 'year:1990-1999', name: '90年代' });
  out.push({ id: 'year:1980-1989', name: '80年代' });
  out.push({ id: 'year:before-1980', name: '1980年以前' });
  return out;
}

const FILTER_SORTS = [
  { id: 'sort:heat_desc', name: '最热' },
  { id: 'sort:updated_desc', name: '最新' }
];

async function filterPanel(arg) {
  const a = arg || {};
  const g = KIND_LABEL[txt(a.genre)] ? txt(a.genre) : '';
  const rows = [
    { type: 'genre', name: '频道', selectType: 'single', items: FILTER_KINDS }
  ];
  const rawSubs = SUBGENRES_BY_KIND[g];
  if (Array.isArray(rawSubs) && rawSubs.length) {
    rows.push({
      type: 'subgenre',
      name: '分类',
      selectType: 'single',
      items: rawSubs.map(function (x) {
        return typeof x === 'string' ? { id: 'sub:' + x, name: x } : x;
      })
    });
  }
  rows.push({ type: 'area', name: '地区', selectType: 'single', items: FILTER_AREAS });
  rows.push({ type: 'language', name: '语言', selectType: 'single', items: FILTER_LANGS });
  rows.push({ type: 'year', name: '年份', selectType: 'single', items: buildYearItems() });
  rows.push({ type: 'sort', name: '排序', selectType: 'single', items: FILTER_SORTS });
  return { rows: rows };
}

function buildFilteredQuery(filterIds, page) {
  let kind = '';
  let genre = '';
  let excludeGenres = '';
  let area = '';
  let language = '';
  let year = '';
  let yearGte = '';
  let yearLte = '';
  let sort = 'heat_desc';

  for (let i = 0; i < filterIds.length; i++) {
    const f = txt(filterIds[i]);
    if (!f) continue;
    if (KIND_LABEL[f]) { kind = f; continue; }
    if (f.indexOf('sub:') === 0) { genre = f.slice(4); continue; }
    if (f.indexOf('excl:') === 0) { excludeGenres = f.slice(5); continue; }
    if (f.indexOf('area:') === 0) { area = f.slice(5); continue; }
    if (f.indexOf('lang:') === 0) { language = f.slice(5); continue; }
    if (f.indexOf('sort:') === 0) { sort = f.slice(5) || 'heat_desc'; continue; }
    if (f.indexOf('year:') === 0) {
      const yv = f.slice(5);
      if (/^\d{4}$/.test(yv)) { year = yv; }
      else if (yv === 'before-1980') { yearLte = '1979'; }
      else {
        const m = /^(\d{4})-(\d{4})$/.exec(yv);
        if (m) { yearGte = m[1]; yearLte = m[2]; }
      }
    }
  }

  const q = [];
  if (kind) q.push('kind=' + encodeURIComponent(kind));
  if (genre) q.push('genre=' + encodeURIComponent(genre));
  if (excludeGenres) q.push('exclude_genres=' + encodeURIComponent(excludeGenres));
  if (area) q.push('area=' + encodeURIComponent(area));
  if (language) q.push('language=' + encodeURIComponent(language));
  if (year) q.push('year=' + encodeURIComponent(year));
  if (yearGte) q.push('year_gte=' + encodeURIComponent(yearGte));
  if (yearLte) q.push('year_lte=' + encodeURIComponent(yearLte));
  q.push('sort=' + encodeURIComponent(sort));
  q.push('page=' + page);
  q.push('limit=20');
  return '/v1/browse/catalog?' + q.join('&');
}

async function category(arg) {
  const a = arg || {};
  const id = txt(a.id) || 'feed';
  const page = Math.max(1, Math.floor(Number(a.page) || 1));
  if (id === '__filter') {
    const off = Math.max(0, Math.floor(Number(a.offset) || 0));
    const p = off > 0 ? Math.floor(off / 12) + 1 : page;
    const fids = Array.isArray(a.filters) ? a.filters : [];
    const j = await api(buildFilteredQuery(fids, p));
    const items = cardsToItems(j.cards);
    const hasMore = (j.pagination && j.pagination.has_more === true) || items.length >= 20;
    return { items: items, page: p, hasMore: hasMore, nextOffset: p * 12 };
  }
  if (id === 'feed') {
    const j = await api('/v1/feed/home');
    const sections = Array.isArray(j.sections) ? j.sections : [];
    const items = [];
    for (let i = 0; i < sections.length; i++) {
      const cards = Array.isArray(sections[i].cards) ? sections[i].cards : [];
      const got = cardsToItems(cards);
      for (let k = 0; k < got.length; k++) items.push(got[k]);
    }
    return { items: items, page: page, hasMore: false };
  }
  const kind = KIND_LABEL[id] ? id : 'series';
  const j = await api('/v1/browse/catalog?kind=' + kind + '&sort=heat_desc&page=' + page + '&limit=20');
  const items = cardsToItems(j.cards);
  const hasMore = (j.pagination && j.pagination.has_more === true) || items.length >= 20;
  return { items: items, page: page, hasMore: hasMore };
}

/* ---------------- 搜索 ---------------- */
async function search(arg) {
  const a = arg || {};
  const kw = txt(a.keyword);
  const page = Math.max(1, Math.floor(Number(a.page) || 1));
  if (!kw) return { items: [], page: page, hasMore: false };
  const q = '/v1/browse/catalog?q=' + encodeURIComponent(kw) +
            '&intent=catalog_search&page=' + page + '&limit=20';
  const j = await api(q);
  const items = cardsToItems(j.cards);
  return { items: items, page: page, hasMore: items.length >= 20 };
}

// 联想词条前缀：点进去走 detail 的列表模式（kanju 的 suggest 只给词，不给作品 id）
const SUGGEST_PREFIX = 'q:';

async function suggestions(arg) {
  const a = arg || {};
  const kw = txt(a.keyword);
  if (!kw) return { items: [] };
  const limit = Math.min(20, Math.max(1, Math.floor(Number(a.limit) || 8)));
  let j;
  try { j = await api('/v1/suggest?q=' + encodeURIComponent(kw)); }
  catch (e) { return { items: [] }; }   // suggest 偶发 503，静默降级
  const raw = Array.isArray(j.suggestions) ? j.suggestions
    : Array.isArray(j.items) ? j.items
    : Array.isArray(j.data) ? j.data : [];
  const out = [];
  const seen = {};
  for (let i = 0; i < raw.length && out.length < limit; i++) {
    const s = raw[i];
    if (typeof s === 'string') {
      const t = txt(s);
      if (t && !seen[t]) { seen[t] = 1; out.push({ id: SUGGEST_PREFIX + t, title: t }); }
      continue;
    }
    if (!s || typeof s !== 'object') continue;
    const label = txt(s.label) || txt(s.title) || txt(s.keyword) || txt(s.name);
    if (!label || seen[label]) continue;
    seen[label] = 1;
    const it = { id: SUGGEST_PREFIX + label, title: label };
    const sub = txt(s.subtitle);
    if (sub) it.remarks = sub;
    const cover = absUrl(s.poster_url || s.cover);
    if (cover) it.cover = cover;
    out.push(it);
  }
  return { items: out };
}

/* ---------------- 详情 ---------------- */
async function fetchAllEpisodes(variantId, hintTotal) {
  const out = [];
  const seen = {};
  const total = num(hintTotal) || 0;
  const pages = total > EP_PAGE * EP_MAX_PAGES ? EP_MAX_PAGES : Math.max(1, Math.min(EP_MAX_PAGES, Math.ceil((total || EP_PAGE) / EP_PAGE)));
  for (let p = 0; p < pages; p++) {
    const offset = p * EP_PAGE;
    const j = await api('/v1/catalog/' + encodeURIComponent(variantId) +
                        '/episodes?limit=' + EP_PAGE + (offset ? '&offset=' + offset : ''));
    const eps = Array.isArray(j.episodes) ? j.episodes : [];
    for (let i = 0; i < eps.length; i++) {
      const e = eps[i];
      const token = txt(e.token) || txt(e.id);
      if (!token || seen[token]) continue;
      seen[token] = 1;
      out.push(e);
    }
    const pg = j.episode_pagination || {};
    if (pg.has_more !== true) break;
  }
  return out;
}

async function detail(arg) {
  const a = arg || {};
  const id = txt(a.id);
  if (!id) throw host.error('E_PARSE', '缺少作品 id');

  // 联想词条：id 形如 q:<关键词>，走二级列表
  if (id.indexOf(SUGGEST_PREFIX) === 0) {
    const kw = id.slice(SUGGEST_PREFIX.length);
    const r = await search({ keyword: kw, page: 1 });
    if (!r.items.length) throw host.error('E_NOT_FOUND', '没有搜到「' + kw + '」');
    return { title: '「' + kw + '」的搜索结果', mode: 'list', items: r.items };
  }

  const j = await api('/v1/catalog/' + encodeURIComponent(id));

  const title = txt(j.title) || '未知标题';
  const cover = absUrl(j.poster_url || j.backdrop_url || j.carousel_url);
  const descBits = [];
  if (num(j.year)) descBits.push(String(j.year));
  if (txt(j.area)) descBits.push(txt(j.area));
  if (txt(j.language)) descBits.push(txt(j.language));
  if (num(j.episode_count)) descBits.push('共 ' + j.episode_count + ' 集');
  if (txt(j.remarks)) descBits.push(txt(j.remarks));
  const meta = descBits.join(' · ');

  const actors = (Array.isArray(j.actors) ? j.actors : []).filter(txt);
  const directors = (Array.isArray(j.directors) ? j.directors : []).filter(txt);
  const genres = (Array.isArray(j.genres) ? j.genres : []).filter(txt);
  const descLines = [];
  if (meta) descLines.push(meta);
  if (directors.length) descLines.push('导演：' + directors.slice(0, 6).join(' / '));
  if (actors.length) descLines.push('主演：' + actors.slice(0, 12).join(' / '));
  if (genres.length) descLines.push('类型：' + genres.slice(0, 8).join(' / '));
  if (txt(j.description)) descLines.push('', txt(j.description));

  // 集数：先看详情里内嵌的，再按需分页补齐
  let rawEps = Array.isArray(j.episodes) ? j.episodes : [];
  if (rawEps.length < (num(j.episode_count) || 0)) {
    try {
      const more = await fetchAllEpisodes(id, j.episode_count);
      if (more.length > rawEps.length) rawEps = more;
    } catch (e) {
      host.log('warn', '补拉集数失败：' + (e && e.message ? e.message : e));
    }
  }

  const episodes = [];
  for (let i = 0; i < rawEps.length; i++) {
    const e = rawEps[i];
    const token = txt(e.token) || txt(e.id);
    if (!token) continue;
    const epNo = num(e.number) || num(e.episode_number);
    const name = txt(e.title) || txt(e.display_name) ||
                 (epNo ? '第 ' + epNo + ' 集'
                       : '第 ' + (num(e.sequence_index) != null ? e.sequence_index + 1 : i + 1) + ' 集');
    episodes.push({ id: token, name: name });
  }

  // 线路：真实线路在 play 时由 playback 接口动态下发，这里给一个聚合入口
  const lines = episodes.length
    ? [{ name: '聚合线路（自动展开多源）', episodes: episodes }]
    : [];

  const out = {
    id: id,
    title: title,
    desc: descLines.join('\n'),
    lines: lines
  };
  if (cover) out.cover = cover;
  if (actors.length) out.cast = actors.slice(0, 12).map(function (n) { return { name: n }; });
  if (genres.length) out.tags = genres.slice(0, 8);
  return out;
}

/* ---------------- 播放（含 4K / 官方线路 resolve-line 票据解析） ---------------- */
const HTTPS_STD_PORT = /^https:\/\/[^\/:?#]+(?::443)?(?:\/|\?|#|$)/i;
const OFFICIAL_HOST = /ixigua|byteimg|bytetos|onewsvod|toutiaovod|volccdn|bytedance|pstatp|douyinvod|cmecloud|wikjdd/i;
const PLAY_CACHE = {};
const PLAY_CACHE_TTL = 10 * 60 * 1000;
const PLAY_CACHE_MAX = 30;
const MAX_RESOLVE_CALLS = 4;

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
  if (/1080p/i.test(lbl)) return 60;
  return 40;
}

function buildStream(o, resolvedLine, fallbackIdx) {
  const src = resolvedLine || o;
  const url = txt(src && src.url);
  if (!url || !HTTPS_STD_PORT.test(url)) return null;
  if (/\.(html?|shtml|php|jsp|aspx)(\?|#|$)/i.test(url)) return null;
  const name = txt(o && o.label) || txt(src && src.label) || txt(o && o.provider_name) || txt(o && o.provider_id) || ('线路' + (fallbackIdx + 1));
  const hls = isHlsStream(url, (resolvedLine && resolvedLine.url_kind) || (o && o.url_kind));
  const hdrs = { Referer: BASE + '/', 'User-Agent': txt(resolvedLine && resolvedLine.userAgent) || UA };
  if (resolvedLine && resolvedLine.headers && typeof resolvedLine.headers === 'object') {
    const ks = Object.keys(resolvedLine.headers);
    for (let i = 0; i < ks.length; i++) {
      const k = ks[i];
      const v = txt(resolvedLine.headers[k]);
      if (v) hdrs[k] = v;
    }
  }
  return {
    name: name,
    url: url,
    format: hls ? 'hls' : 'mp4',
    headers: hdrs
  };
}

async function resolveTicketLine(ticket) {
  let r = await apiCall('POST', '/v1/playback/resolve-line?view=compact', { ticket: ticket });
  if (r.status === 401) {
    playbackSessionReady = false;
    if (await ensurePlaybackSession(true)) {
      r = await apiCall('POST', '/v1/playback/resolve-line?view=compact', { ticket: ticket });
    }
  }
  return r;
}

function cachePlayResult(epId, streams) {
  const keys = Object.keys(PLAY_CACHE);
  if (keys.length >= PLAY_CACHE_MAX) {
    keys.sort(function (a, b) { return (PLAY_CACHE[a].at || 0) - (PLAY_CACHE[b].at || 0); });
    delete PLAY_CACHE[keys[0]];
  }
  PLAY_CACHE[epId] = { at: Date.now(), streams: streams };
}

async function play(arg) {
  const a = arg || {};
  const epId = txt(a.episodeId) || txt(a.id);
  if (!epId) throw host.error('E_PARSE', '缺少剧集 id');

  const cached = PLAY_CACHE[epId];
  if (cached && Date.now() - cached.at < PLAY_CACHE_TTL && cached.streams && cached.streams.length) {
    return { streams: cached.streams };
  }

  const j = await api('/v1/playback/episodes/' + encodeURIComponent(epId));
  const opts = Array.isArray(j.line_options) ? j.line_options.slice() : [];

  const fourKStreams = [];
  const officialStreams = [];
  const otherStreams = [];
  const unresolvedTickets = [];
  const skipped = [];
  const seenUrl = {};

  function pushStream(o, st) {
    if (!st || seenUrl[st.url]) return false;
    seenUrl[st.url] = 1;
    if (is4KOption(o)) fourKStreams.push(st);
    else if (txt(o.resolve_mode) === 'parse' || OFFICIAL_HOST.test(st.url)) officialStreams.push(st);
    else otherStreams.push(st);
    return true;
  }

  for (let i = 0; i < opts.length; i++) {
    const o = opts[i];
    if (!o || typeof o !== 'object') continue;
    const tk = ticketOf(o);
    if (tk) {
      unresolvedTickets.push({ opt: o, ticket: tk, idx: i, rank: ticketPriority(o), is4k: is4KOption(o) });
      continue;
    }
    const isDirect = txt(o.resolve_mode) === 'direct';
    const isResolved = o.resolved === true;
    const st = (isDirect || isResolved) ? buildStream(o, null, i) : null;
    if (st) pushStream(o, st);
    else skipped.push(txt(o.label) || txt(o.provider_id) || '未命名');
  }

  // 解析高优先级票据：所有 4K 线路优先，其次按需补足 1080P 官方线路（总量上限 4 条避免触发 429 与浪费词元）
  if (unresolvedTickets.length) {
    unresolvedTickets.sort(function (a, b) { return b.rank - a.rank; });
    const toResolve = [];
    let non4kBudget = Math.max(0, 2 - officialStreams.length);
    for (let i = 0; i < unresolvedTickets.length && toResolve.length < MAX_RESOLVE_CALLS; i++) {
      const item = unresolvedTickets[i];
      if (item.is4k) {
        toResolve.push(item);
      } else if (non4kBudget > 0) {
        toResolve.push(item);
        non4kBudget--;
      }
    }
    if (toResolve.length && await ensurePlaybackSession(false)) {
      let resolvedCount = 0;
      for (let i = 0; i < toResolve.length; i++) {
        const item = toResolve[i];
        try {
          const r = await resolveTicketLine(item.ticket);
          if (r.status === 429 || r.status === 402) {
            host.log('warn', 'kanju resolve-line 受限（' + r.status + '），保留已解析线路');
            break;
          }
          if (r.status >= 200 && r.status < 300 && r.json && r.json.line) {
            const st = buildStream(item.opt, r.json.line, item.idx);
            if (st && pushStream(item.opt, st)) resolvedCount++;
          } else {
            skipped.push(txt(item.opt.label) || txt(item.opt.provider_id) || '票据线路');
          }
        } catch (e) {
          host.log('warn', 'kanju 解析线路 ' + txt(item.opt.label) + ' 失败：' + (e && e.message ? e.message : e));
        }
      }
      if (resolvedCount) host.log('info', 'kanju 票据解析成功 ' + resolvedCount + ' 条（4K ' + fourKStreams.length + '）');
    }
  }

  // 4K 放最前，其次官方 1080P/高清，最后直连 m3u8，避免被宿主 12 条线路上限截断
  const streams = fourKStreams.concat(officialStreams, otherStreams);
  if (!streams.length) {
    const hint = skipped.length ? '（' + skipped.length + ' 条线路暂不可直连）' : '';
    throw host.error('E_NOT_FOUND', '该集没有可直连的播放源' + hint);
  }

  cachePlayResult(epId, streams);
  host.log('info', 'kanju 线路 ' + streams.length + ' 条（4K ' + fourKStreams.length + '，官方 ' + officialStreams.length + '）' +
           (skipped.length ? '，跳过 ' + skipped.length + ' 条' : ''));
  return { streams: streams };
}

/* ---------------- 弹幕 ---------------- */
function dmColor(v) {
  if (typeof v === 'number' && isFinite(v) && v >= 0) {
    let h = Math.floor(v).toString(16).toUpperCase();
    while (h.length < 6) h = '0' + h;
    return '#' + h.slice(-6);
  }
  if (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)) return v.toUpperCase();
  return '#FFFFFF';
}

function dmMode(v) {
  const n = Number(v);
  if (n === 4) return 'bottom';
  if (n === 5) return 'top';
  if (n === 1) return 'scroll';
  const s = String(v || '').toLowerCase();
  if (s === 'top' || s === '2') return 'top';
  if (s === 'bottom' || s === '3') return 'bottom';
  return 'scroll';
}

async function fetchJsonish(url) {
  let r;
  try {
    r = await host.http.request({ url: url, method: 'GET', headers: { 'user-agent': UA }, timeout: 15000 });
  } catch (e) {
    return null;
  }
  if (!r || Number(r.status) < 200 || Number(r.status) >= 300) return null;
  const text = typeof r.body === 'string' ? r.body.trim() : '';
  if (text && (text.charAt(0) === '{' || text.charAt(0) === '[')) {
    try { return JSON.parse(text); } catch (e) {}
  }
  // 服务端若返回未自动解压的原始 gzip 字节流，按 base64 重新拉取并交由宿主 gunzip
  try {
    const rb = await host.http.request({
      url: url,
      method: 'GET',
      headers: { 'user-agent': UA },
      responseType: 'base64',
      timeout: 15000
    });
    if (!rb || Number(rb.status) < 200 || Number(rb.status) >= 300 || typeof rb.body !== 'string') return null;
    const unzipped = host.codec.gunzip(rb.body);
    return JSON.parse(unzipped);
  } catch (e) {
    return null;
  }
}

async function danmakuOf(epId) {
  let src;
  try { src = await api('/v1/danmuku/episodes/' + encodeURIComponent(epId) + '/source'); }
  catch (e) { return { items: [] }; }
  if (!src || src.status !== 'ready' || !txt(src.manifestUrl)) return { items: [] };

  const manifestUrl = txt(src.manifestUrl);
  const manifest = await fetchJsonish(manifestUrl);
  if (!manifest || !Array.isArray(manifest.segments)) return { items: [] };

  const timebaseMs = txt(manifest.timebase) === 'milliseconds';
  const items = [];
  let truncated = false;
  const segs = manifest.segments;

  for (let i = 0; i < segs.length; i++) {
    const seg = segs[i];
    if (!seg || !txt(seg.url)) continue;
    const count = num(seg.count);
    if (count === 0) continue;
    const segUrl = resolveAgainst(manifestUrl, txt(seg.url));
    const data = await fetchJsonish(segUrl);
    if (!data || !Array.isArray(data.items)) continue;
    for (let k = 0; k < data.items.length; k++) {
      const row = data.items[k];
      if (!Array.isArray(row) || row.length < 5) continue;
      const t = Number(row[0]);
      if (!isFinite(t)) continue;
      const seconds = timebaseMs ? t / 1000 : t;
      const text = txt(String(row[4] == null ? '' : row[4]));
      if (!text) continue;
      const it = {
        time: Math.max(0, seconds),
        text: text.slice(0, 200),
        mode: dmMode(row[1])
      };
      const color = dmColor(row[2]);
      if (color && color !== '#FFFFFF') it.color = color;
      items.push(it);
      if (items.length >= DM_MAX) { truncated = true; break; }
    }
    if (truncated) break;
  }

  items.sort(function (x, y) { return x.time - y.time; });
  const out = { items: items };
  if (truncated) out.truncated = true;
  return out;
}

async function danmaku(arg) {
  const a = arg || {};
  const epId = txt(a.episodeKey) || txt(a.episodeId);
  if (!epId) return { items: [] };
  return await danmakuOf(epId);
}

/* ---------------- 导出 ---------------- */
const __PLUGIN__ = {
  home: home,
  category: category,
  filterPanel: filterPanel,
  search: search,
  suggestions: suggestions,
  detail: detail,
  play: play,
  danmaku: danmaku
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

