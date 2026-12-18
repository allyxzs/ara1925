export const pageHTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1925 — Beer Styles Explorer</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 10% -10%,#34d39933,transparent),radial-gradient(820px 520px at 112% 112%,#f59e0b2b,transparent),#080a10;color:#f2f5f9}
.wrap{max-width:1160px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.brand{font-weight:800;letter-spacing:.14em;color:#34d399}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#dbe7f3;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#34d399,#f59e0b);color:#0a0e16}
h1{font-size:clamp(30px,5vw,54px);margin:18px 0 4px;line-height:1.08}.sub{color:#a9bccd;max-width:780px;line-height:1.55}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35);min-width:0;margin-top:18px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-top:18px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:16px;min-width:0}
.kpi b{font-size:32px;display:block;overflow-wrap:anywhere;color:#34d399}.kpi span{color:#a9bccd;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.hero-title{font-size:13px;text-transform:uppercase;letter-spacing:.12em;color:#a9bccd;margin-bottom:12px}
.verdict{font-size:clamp(20px,3vw,28px);font-weight:800;line-height:1.3}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:12px 16px;border-radius:16px;background:rgba(255,255,255,.06);margin-top:10px;border-left:6px solid #34d399}
.row small{color:#a9bccd;display:block}
textarea{width:100%;min-height:170px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:#050a12;color:#eef4fb;padding:14px;font-family:ui-monospace,monospace}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:800;background:linear-gradient(90deg,#34d399,#f59e0b);color:#0a0e16;cursor:pointer;margin-top:12px}
.note{color:#93a7ba;font-size:14px;line-height:1.55;margin-top:18px}
.hero{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-end;min-height:190px}
.unit{position:relative;flex:1 1 90px;max-width:150px;height:180px;border:2px solid rgba(255,255,255,.35);border-top-width:5px;border-radius:8px 8px 22px 22px;overflow:hidden;background:rgba(255,255,255,.05)}
.unit .fill{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(180deg,#fde68a,#d97706 55%,#92400e)}
.unit .fill:before{content:"";position:absolute;top:-9px;left:0;right:0;height:16px;border-radius:50%;background:#fff7e0}
.unit span{position:absolute;left:0;right:0;bottom:8px;text-align:center;font-weight:800;color:#10131a;text-shadow:0 1px 0 rgba(255,255,255,.5)}
@media(max-width:640px){.wrap{padding:14px}.card{padding:16px}}
</style></head><body><div class="wrap">
<header><div class="brand">ARA 1925</div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<section class="card"><div class="hero-title" data-i18n="hero"></div><div id="hero" class="hero"></div>
<div class="kpis"><div class="kpi"><b id="k1v">–</b><span data-i18n="k1"></span></div><div class="kpi"><b id="k2v">–</b><span data-i18n="k2"></span></div><div class="kpi"><b id="k3v">–</b><span data-i18n="k3"></span></div></div>
<p class="verdict" id="verdict"></p></section>
<section class="card"><div class="hero-title" data-i18n="items"></div><div id="rows"></div></section>
<section class="card"><div class="hero-title" data-i18n="try"></div><p class="sub" data-i18n="tryhint"></p>
<textarea id="input" spellcheck="false">{
 "dish": "grilled sausage",
 "maxIbu": 45,
 "maxAbv": 6.5
}</textarea>
<button class="btn" id="run" data-i18n="run"></button><p class="note" id="status"></p></section>
<p class="note" data-i18n="limits"></p>
</div><script>
const I18N={"en":{"title":"Beer Styles Explorer","subtitle":"Explore classic beer styles by bitterness (IBU), strength (ABV), color (SRM) and the dish on your table — a spectrum of glasses, scored locally.","hero":"Bitterness spectrum · IBU per style","k1":"Top match","k2":"IBU of top match","k3":"Styles considered","items":"Highlights","try":"Try it with your own JSON","tryhint":"Edit the example and run it locally. Nothing leaves this machine.","run":"Run analysis","ok":"Done — result updated below.","err":"Could not parse that JSON. Check commas and quotes.","result":"Result","score":"Score","limits":"Honest limits: this tool is about beer, an alcoholic drink. It is for adults of legal drinking age only — drink responsibly, never drive after drinking, and know that style ranges are typical values, not a lab analysis of any specific bottle. Pairing scores are a starting point for your own palate, not a rule.","v_pairing":"A classic pairing leads the spectrum — start there and taste sideways.","v_gentle":"Your limits point to gentle, sessionable styles.","v_bold":"You asked for bold: bitterness and strength up front.","v_none":"No style fits those limits — loosen maxIbu or maxAbv and try again."},"pt":{"title":"Beer Styles Explorer","subtitle":"Explore estilos clássicos de cerveja por amargor (IBU), teor (ABV), cor (SRM) e o prato na mesa — um espectro de copos, pontuado localmente.","hero":"Espectro de amargor · IBU por estilo","k1":"Melhor combinação","k2":"IBU da melhor","k3":"Estilos considerados","items":"Destaques","try":"Teste com seu próprio JSON","tryhint":"Edite o exemplo e rode localmente. Nada sai desta máquina.","run":"Executar análise","ok":"Pronto — resultado atualizado abaixo.","err":"Não consegui ler esse JSON. Confira vírgulas e aspas.","result":"Resultado","score":"Pontuação","limits":"Limites honestos: esta ferramenta trata de cerveja, uma bebida alcoólica. É só para adultos em idade legal para beber — beba com responsabilidade, nunca dirija depois de beber e saiba que as faixas dos estilos são valores típicos, não análise de laboratório de uma garrafa específica. As pontuações de harmonização são um ponto de partida para o seu paladar, não uma regra.","v_pairing":"Uma harmonização clássica lidera o espectro — comece por ela e prove os vizinhos.","v_gentle":"Seus limites apontam para estilos suaves e sessionáveis.","v_bold":"Você pediu intensidade: amargor e força em primeiro plano.","v_none":"Nenhum estilo cabe nesses limites — afrouxe maxIbu ou maxAbv e tente de novo."},"es":{"title":"Beer Styles Explorer","subtitle":"Explora estilos clásicos de cerveza por amargor (IBU), graduación (ABV), color (SRM) y el plato en tu mesa — un espectro de vasos, puntuado localmente.","hero":"Espectro de amargor · IBU por estilo","k1":"Mejor combinación","k2":"IBU de la mejor","k3":"Estilos considerados","items":"Destacados","try":"Pruébalo con tu propio JSON","tryhint":"Edita el ejemplo y ejecútalo localmente. Nada sale de esta máquina.","run":"Ejecutar análisis","ok":"Listo — resultado actualizado abajo.","err":"No pude leer ese JSON. Revisa comas y comillas.","result":"Resultado","score":"Puntuación","limits":"Límites honestos: esta herramienta trata de cerveza, una bebida alcohólica. Es solo para adultos en edad legal para beber — bebe con responsabilidad, nunca conduzcas después de beber y ten en cuenta que los rangos de estilos son valores típicos, no un análisis de laboratorio de una botella concreta. Las puntuaciones de maridaje son un punto de partida para tu paladar, no una regla.","v_pairing":"Un maridaje clásico lidera el espectro — empieza ahí y prueba los vecinos.","v_gentle":"Tus límites apuntan a estilos suaves y de sesión.","v_bold":"Pediste intensidad: amargor y fuerza en primer plano.","v_none":"Ningún estilo encaja en esos límites — afloja maxIbu o maxAbv e inténtalo otra vez."}};
let lang=localStorage.getItem("ara1925-lang")||"en";if(!I18N[lang])lang="en";
let current=null;
function t(k){return I18N[lang][k]||k}
function render(d){current=d;document.getElementById("k1v").textContent=d.kpis[0];document.getElementById("k2v").textContent=d.kpis[1];document.getElementById("k3v").textContent=d.kpis[2];
document.getElementById("verdict").textContent=t("v_"+d.verdict);
const hero=document.getElementById("hero");hero.innerHTML="";
d.items.forEach(function(it,i){const u=document.createElement("div");u.className="unit";u.title=it.label;
const fill=document.createElement("div");fill.className="fill";fill.style.height=Math.max(4,Math.min(100,it.level))+"%";u.appendChild(fill);
const cap=document.createElement("span");cap.textContent=it.value;u.appendChild(cap);
if(it.x!==undefined&&it.x!==null){u.style.left=it.x+"%";u.style.top=it.y+"%"}
hero.appendChild(u)});
const rows=document.getElementById("rows");rows.innerHTML="";
d.items.forEach(function(it){const r=document.createElement("div");r.className="row";
const left=document.createElement("div");left.innerHTML="<b></b><small></small>";left.querySelector("b").textContent=it.label;left.querySelector("small").textContent=it.sub;
const right=document.createElement("b");right.textContent=it.value;r.appendChild(left);r.appendChild(right);rows.appendChild(r)})}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.getAttribute("data-i18n"))});
document.querySelectorAll("[data-lang]").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-lang")===lang)});
if(current)render(current)}
document.querySelectorAll("[data-lang]").forEach(function(b){b.addEventListener("click",function(){lang=b.getAttribute("data-lang");localStorage.setItem("ara1925-lang",lang);apply()})});
document.getElementById("run").addEventListener("click",function(){
let body;try{body=JSON.parse(document.getElementById("input").value)}catch(e){document.getElementById("status").textContent=t("err");return}
fetch("/api/explore",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)})
.then(function(r){return r.json()}).then(function(d){if(d.error){document.getElementById("status").textContent=t("err");return}
render(d);document.getElementById("status").textContent=t("ok")})
.catch(function(){document.getElementById("status").textContent=t("err")})});
apply();
fetch("/api/demo").then(function(r){return r.json()}).then(render);
</script></body></html>
`;
