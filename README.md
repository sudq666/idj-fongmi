# idj-fongmi

把 i短剧 `idj1` 插件订阅自动转换成了 **最新版 FongMi TV / 影视TV（QuickJS `catvod` 规范）** 可直接加载的 JS 爬虫。

## 订阅地址（FongMi TV → 设置 → 点播 → 配置订阅）

- 国内网络推荐（gh-proxy 镜像）：
  `https://raw.githubusercontent.com/sudq666/idj-fongmi/main/config-ghproxy.json`
- 直连 GitHub：
  `https://raw.githubusercontent.com/sudq666/idj-fongmi/main/config.json`

导入后即出现 52 个视频/短剧站点，可在 App 内直接搜索、选集、播放，无需手机常开、无需额外服务端。

## 原理

`fongmi-shim.js` 在 FongMi QuickJS 沙箱里实现了 i短剧 的 `host` 运行时（`host.http.request` 基于 `catvod.net.req`，另含纯 JS 的 HTML DOM/CSS 选择器、MD5/SHA-1/SHA-256/SHA-512/HMAC/AES-ECB/CBC、codec、storage、cookie），`build-fongmi.mjs` 把每个 `.idjplugin` 的 `main.js` 嵌进一个 `export default class extends Spider`，映射 `homeContent / homeVideoContent / categoryContent / searchContent / detailContent / playerContent`。

## 更新源

```sh
node fetch-plugins.mjs
SITE_BASE='https://raw.githubusercontent.com/sudq666/idj-fongmi/main/spiders' node build-fongmi.mjs .
# 再按需生成 config-ghproxy.json 并推送
```

## 说明

- 仅转换 `video` / `shortdrama` 两类插件（52 个）。
- 加密封面（`coverTransform`：AES-CBC / XOR）与需要 Referer 的封面（`coverHeaders` / `imageHeaders`）由爬虫 `proxy()` 本地解密后经 FongMi 本地代理输出，不依赖 i短剧 App。
- 个别站点依赖 Cloudflare 验证或登录态，受 FongMi 内置 OkHttp 环境限制可能不可用；纯 API 与常规网页解析的站点可正常运行。
- 本仓库只含转换程序与爬虫代码，不内置任何影视内容。
