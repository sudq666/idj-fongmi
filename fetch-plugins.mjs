// 下载 i短剧订阅及其 .idjplugin 插件包，合并成 plugins.json
import fs from 'node:fs/promises';

const SUB_URL = process.env.SUB_URL ||
  'https://raw.githubusercontent.com/StudyOnway/idj-sources/main/subscription.json';
const BASE = process.env.PLUGIN_BASE ||
  'https://raw.githubusercontent.com/StudyOnway/idj-sources/main/';
const OUT = new URL('./plugins.json', import.meta.url).pathname;

const sub = await (await fetch(SUB_URL)).json();
console.log('订阅:', sub.name, '插件数:', sub.plugins.length);

const plugins = [];
let ok = 0, fail = 0;
for (const item of sub.plugins) {
  try {
    const r = await fetch(BASE + item.manifest);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const pkg = await r.json();
    pkg.subscription = item;
    plugins.push(pkg);
    ok++;
  } catch (e) {
    console.log('跳过', item.id, e.message);
    fail++;
  }
}
await fs.writeFile(OUT, JSON.stringify(plugins));
console.log(`已保存 ${ok} 个插件，失败 ${fail} 个 -> ${OUT}`);
