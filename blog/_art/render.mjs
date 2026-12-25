// Imagem principal de cada post, em tinta. Rodar dentro de blog/:
//   node _art/render.mjs [post ...] [--folha arquivo.png]
// Cada _art/<post>.js é uma cena em 900x675, com os pincéis de assets/ink.js e as cores de styles/light.scss e dark.scss.
// Grava em posts/<post>/: ink.webp e ink-dark.webp (home e abertura do post) e card.png (1200x630, compartilhamento).
// O papel sai transparente no webp: com ele, a compressão mudaria um pouco a cor e o desenho apareceria dentro de um retângulo.
// _art/sobre.js vai para sobre/, com os mesmos arquivos de um post.
// _art/home.js é o compartilhamento da página inicial (assets/card.png) _art/jurema.js, as quatro árvores de jurema/, e _art/404.js, a página não encontrada (assets/404.webp).
// `icone` não é cena: é a marca _brand/mandacaru-app.svg em PNG, para a tela inicial do celular (iPhone 180 px; Android 192 e 512, em assets/site.webmanifest). Precisa de Chrome ou Edge.
import { spawn } from "node:child_process";
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const args = process.argv.slice(2), at = args.indexOf("--folha"), folha = at >= 0 ? args.splice(at, 2)[1] : null;
const nomes = args.length ? args : fs.readdirSync("_art").filter((f) => f.endsWith(".js")).map((f) => f.slice(0, -3)).concat("icone");
const token = (arq, nome) => { const h = fs.readFileSync(`styles/${arq}.scss`, "utf8").match(new RegExp(`\\$${nome}:\\s*#([0-9a-f]{6})`, "i"))[1]; return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const cores = Object.fromEntries([["dia", "light"], ["noite", "dark"]].map(([n, a]) => [n, { papel: token(a, "paper"), tinta: token(a, "ink"), sol: token(a, "sun"), folha: token(a, "leaf") }]));
const chrome = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find((p) => p && fs.existsSync(p));
if (!chrome) { console.error("Chrome ou Edge não encontrado; defina CHROME_PATH."); process.exit(1); }
const perfil = fs.mkdtempSync(path.join(os.tmpdir(), "tinta-")), espera = (t) => new Promise((r) => setTimeout(r, t));
const nav = spawn(chrome, ["--headless=new", "--remote-debugging-port=0", "--no-first-run", "--disable-gpu", "--disable-accelerated-2d-canvas", "--user-data-dir=" + perfil, "about:blank"], { stdio: "ignore" });
let codigo = 0;
try {
  let porta; for (let i = 0; i < 80 && !porta; i++) { try { porta = fs.readFileSync(path.join(perfil, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch { await espera(150); } }
  const alvo = (await (await fetch(`http://127.0.0.1:${porta}/json`)).json()).find((t) => t.type === "page"), ws = new WebSocket(alvo.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let n = 0; const fila = {}; ws.onmessage = (m) => { const d = JSON.parse(m.data); fila[d.id]?.(d); };
  const js = async (expression) => { const d = await new Promise((r) => { fila[++n] = r; ws.send(JSON.stringify({ id: n, method: "Runtime.evaluate", params: { expression, awaitPromise: true, returnByValue: true } })); }), e = d.result?.exceptionDetails; if (e) throw Error(e.exception?.description || e.text); return d.result.result.value; };
  await js(fs.readFileSync("assets/ink.js", "utf8") + `;Object.assign(Tinta.CORES,${JSON.stringify(cores)});globalThis.folha=[];0`);
  const grava = (nome, url) => { fs.writeFileSync(nome, Buffer.from(url.split(",")[1], "base64")); console.log(nome, Math.round(fs.statSync(nome).size / 1024) + " KB"); };
  for (const nome of nomes) {
    if (nome === "icone") {
      const hex = (n) => fs.readFileSync("styles/light.scss", "utf8").match(new RegExp(`\\$${n}:\\s*(#[0-9a-f]{6})`, "i"))[1];
      const svg = fs.readFileSync("_brand/mandacaru-app.svg", "utf8").replace(/var\(--(\w+)\)/g, (_, n) => hex(n === "ground" ? "concrete" : n));
      for (const [arq, n] of [["apple-touch-icon", 180], ["icon-192", 192], ["icon-512", 512]]) grava(`assets/${arq}.png`, await js(`(async()=>{const i=new Image(${n},${n});i.src="data:image/svg+xml,"+encodeURIComponent(${JSON.stringify(svg)});await i.decode();const v=document.createElement("canvas");v.width=v.height=${n};v.getContext("2d",{alpha:false}).drawImage(i,0,0,${n},${n});return v.toDataURL()})()`));
      continue;
    }
    await js(`(()=>{const cena=(f)=>{globalThis.desenho=f};${fs.readFileSync(`_art/${nome}.js`, "utf8")}\n;globalThis.pinta=(noite,w,h,escala,k=1,dx=0,dy=0,tipo="image/png",guarda)=>{const v=document.createElement("canvas");Tinta.desenhar(v,{desenhar(T,W,H){T.g.translate(dx,dy);T.g.scale(k,k);desenho(T,W/k,H/k)}},{noite,escala,tamanho:[w,h]});if(!guarda)return v.toDataURL(tipo);folha.push(v);const u=document.createElement("canvas");u.width=v.width;u.height=v.height;const g=u.getContext("2d"),im=v.getContext("2d").getImageData(0,0,v.width,v.height),d=im.data,p=Tinta.CORES[noite?"noite":"dia"].papel;for(let i=0;i<d.length;i+=4){let m=0;for(let k=0;k<3;k++){const z=d[i+k]-p[k];m=Math.max(m,z>0?z/(255-p[k]):-z/p[k])}if(m<.012){d[i+3]=0;continue}for(let k=0;k<3;k++)d[i+k]=p[k]+(d[i+k]-p[k])/m;d[i+3]=255*m}g.putImageData(im,0,0);return u.toDataURL(tipo,.86)}})();0`);
    if (nome === "home") { grava("assets/card.png", await js(`pinta(false,1200,630,1)`)); continue; }
    if (nome === "jurema") { for (const noite of [false, true]) grava(`jurema/seasons${noite ? "-dark" : ""}.png`, await js(`pinta(${noite},1800,640,1.25)`)); continue; }
    if (nome === "404") { for (const noite of [false, true]) grava(`assets/404${noite ? "-dark" : ""}.webp`, await js(`pinta(${noite},900,510,4/3,1,0,0,"image/webp",true)`)); continue; }
    const pasta = nome === "sobre" ? "sobre/" : `posts/${nome}/`;
    for (const noite of [false, true]) grava(`${pasta}ink${noite ? "-dark" : ""}.webp`, await js(`pinta(${noite},900,675,4/3,1,0,0,"image/webp",true)`));
    grava(`${pasta}card.png`, await js(`pinta(false,1200,630,1,.9,195,11)`));
  }
  if (folha) grava(folha, await js(`(()=>{const w=480,h=360,m=folha.length/2,c=Math.min(5,m),v=document.createElement("canvas"),g=v.getContext("2d");v.width=c*(w+8);v.height=Math.ceil(m/c)*2*(h+8);g.fillStyle="#888";g.fillRect(0,0,v.width,v.height);g.imageSmoothingQuality="high";folha.forEach((i,k)=>{const p=k>>1;g.drawImage(i,(p%c)*(w+8),(Math.floor(p/c)*2+k%2)*(h+8),w,h)});return v.toDataURL()})()`));
} catch (e) { console.error(String(e.message || e)); codigo = 1; }
const fim = new Promise((r) => nav.on("exit", r)); nav.kill(); await Promise.race([fim, espera(3000)]);
try { fs.rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
process.exit(codigo);
