/* ===== CONFIGURAÇÃO (edite aqui) ===== */
const CONFIG = {
  marca: "Aprenda+",   // nome do seu site
  whatsapp: "",        // ex: "5574999999999" (deixe vazio para esconder o botão)
  porPagina: 12        // quantos cursos aparecem por vez
};

/* ===== CURSOS =====
   Cada curso: [título, nível (0 iniciante, 1 intermediário, 2 avançado), horas, preço, link da Kiwify]
   Sem link = o botão aparece como "Em breve". Para ativar, cole o link no 5º item.
   Exemplo: ["Como Criar Sites do Zero", 0, 12, 97, "https://pay.kiwify.com.br/SEU-LINK"] */
const CATS = [
  ["Saúde e Emagrecimento", "🥗", 160, [
    ["Emagrecimento Saudável do Zero", 0, 8, 67], ["Reeducação Alimentar na Prática", 0, 6, 57],
    ["Dieta Low Carb Descomplicada", 0, 5, 47], ["Jejum Intermitente: Guia Completo", 1, 4, 47]]],
  ["Fitness e Treino", "🏋️", 10, [
    ["Treino em Casa para Iniciantes", 0, 7, 57], ["Hipertrofia: do Básico ao Avançado", 2, 14, 97],
    ["Corrida para Iniciantes", 0, 5, 47], ["Alongamento e Mobilidade", 0, 4, 37]]],
  ["Tecnologia e Sites", "💻", 215, [
    ["Como Criar Sites do Zero", 0, 12, 97], ["Criação de Sites para Clientes", 1, 16, 147],
    ["HTML, CSS e JavaScript Essencial", 1, 20, 127], ["Loja Virtual Completa", 2, 18, 167]]],
  ["Marketing Digital", "📣", 280, [
    ["Instagram para Negócios", 0, 9, 77], ["Tráfego Pago para Iniciantes", 1, 12, 127],
    ["Copywriting que Vende", 1, 8, 97], ["Marketing para Comércio Local", 0, 7, 67]]],
  ["Negócios e Vendas", "💼", 30, [
    ["Como Abrir seu Primeiro Negócio", 0, 8, 87], ["Técnicas de Vendas e Negociação", 1, 10, 97],
    ["Atendimento ao Cliente de Excelência", 0, 5, 57], ["Gestão para Pequenas Empresas", 1, 12, 117]]],
  ["Finanças Pessoais", "💰", 140, [
    ["Educação Financeira Pessoal", 0, 6, 57], ["Sair das Dívidas na Prática", 0, 5, 47],
    ["Investimentos para Iniciantes", 0, 8, 77], ["Planilhas Financeiras no Excel", 1, 7, 67]]],
  ["Beleza e Estética", "💄", 330, [
    ["Design de Sobrancelhas", 0, 8, 97], ["Automaquiagem Profissional", 0, 7, 87],
    ["Cuidados com a Pele", 0, 5, 57], ["Penteados e Cabelos", 1, 9, 87]]],
  ["Culinária e Confeitaria", "🍰", 20, [
    ["Confeitaria para Vender", 0, 10, 87], ["Marmitas Fit Lucrativas", 0, 6, 67],
    ["Salgados e Festas", 0, 7, 67], ["Pães Artesanais", 1, 6, 57]]],
  ["Idiomas", "🌎", 200, [
    ["Inglês do Zero", 0, 30, 147], ["Inglês para Viagens", 0, 10, 77],
    ["Espanhol Essencial", 0, 20, 117], ["Inglês para o Trabalho", 1, 15, 107]]],
  ["Estudos e Concursos", "📚", 245, [
    ["Técnicas de Estudo e Memorização", 0, 6, 57], ["Redação Nota Mil", 1, 12, 97],
    ["Matemática Básica para Concursos", 0, 14, 87], ["Português para Concursos", 1, 16, 97]]],
  ["Desenvolvimento Pessoal", "🧠", 260, [
    ["Inteligência Emocional", 0, 6, 57], ["Produtividade e Gestão do Tempo", 0, 5, 47],
    ["Oratória e Comunicação", 1, 8, 77], ["Hábitos que Transformam", 0, 4, 37]]],
  ["Agro e Campo", "🌱", 110, [
    ["Horta Orgânica em Casa", 0, 7, 57], ["Criação de Galinhas Caipiras", 0, 8, 67],
    ["Agricultura Familiar Rentável", 1, 10, 87], ["Produção de Queijos e Derivados", 1, 8, 77]]],
  ["Artesanato e Costura", "🧵", 350, [
    ["Costura para Iniciantes", 0, 10, 77], ["Crochê do Básico ao Avançado", 1, 14, 87],
    ["Artesanato para Vender", 0, 8, 67], ["Bordado à Mão", 0, 6, 57]]]
];
const NIVEIS = ["Iniciante", "Intermediário", "Avançado"];
const CURSOS = CATS.flatMap((c, ci) => c[3].map(x => ({ t: x[0], n: x[1], h: x[2], p: x[3], l: x[4] || "", c: ci })));

const $ = id => document.getElementById(id);
const brl = n => "R$ " + n.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const f = { q: "", cat: -1, nivel: -1, ord: 0, mostrar: CONFIG.porPagina };

/* ===== Cartão de curso ===== */
function cartao(c) {
  const cat = CATS[c.c];
  const botao = c.l
    ? `<a class="btn" href="${c.l}" target="_blank" rel="noopener">Quero este curso</a>`
    : `<button class="btn" type="button" disabled>Em breve</button>`;
  return `<article class="curso"><div class="capa" style="background:linear-gradient(135deg,hsl(${cat[2]} 45% 36%),hsl(${cat[2]} 50% 24%))" aria-hidden="true">${cat[1]}</div>
  <div class="corpo"><span class="tag">${cat[0]}</span><h3>${c.t}</h3><span class="meta">${NIVEIS[c.n]} · ${c.h} horas</span>
  <div class="preco">${brl(c.p)} <small>à vista</small></div>${botao}</div></article>`;
}

/* ===== Catálogo com filtros ===== */
function lista() {
  const q = norm(f.q.trim());
  let r = CURSOS.filter(c => (f.cat < 0 || c.c === f.cat) && (f.nivel < 0 || c.n === f.nivel) && (!q || norm(c.t + " " + CATS[c.c][0]).includes(q)));
  if (f.ord === 1) r.sort((a, b) => a.p - b.p);
  if (f.ord === 2) r.sort((a, b) => b.p - a.p);
  if (f.ord === 3) r.sort((a, b) => a.t.localeCompare(b.t, "pt-BR"));
  $("lista").innerHTML = r.slice(0, f.mostrar).map(cartao).join("") || '<p class="vazio">Nenhum curso encontrado. Tente outra palavra ou limpe os filtros.</p>';
  $("cont").textContent = r.length ? `Mostrando ${Math.min(f.mostrar, r.length)} de ${r.length} cursos` : "";
  $("mais").hidden = f.mostrar >= r.length;
}
function filtrar(mudanca) { Object.assign(f, mudanca, { mostrar: CONFIG.porPagina }); lista(); }
function irParaCategoria(i) {
  $("fCat").value = i; $("q").value = ""; filtrar({ cat: i, q: "" });
  $("catalogo").scrollIntoView({ behavior: "smooth" });
}

/* ===== Montagem da página ===== */
document.querySelectorAll(".marca").forEach(e => e.textContent = CONFIG.marca);
document.title = CONFIG.marca + " | Cursos online para mudar de vida";
$("ano").textContent = new Date().getFullYear();
$("nCursos").textContent = CURSOS.length; $("nCats").textContent = CATS.length;

$("cats").innerHTML = CATS.map((c, i) => `<button class="cat" type="button" data-i="${i}"><i>${c[1]}</i><span>${c[0]}<small>${c[3].length} cursos</small></span></button>`).join("");
$("heroChips").innerHTML = [0, 2, 5, 6, 7, 8].map(i => `<button class="chip" type="button" data-i="${i}">${CATS[i][1]} ${CATS[i][0]}</button>`).join("");
$("rodCats").innerHTML = CATS.slice(0, 8).map((c, i) => `<li><button type="button" data-i="${i}">${c[0]}</button></li>`).join("");
$("fCat").innerHTML = '<option value="-1">Todas as categorias</option>' + CATS.map((c, i) => `<option value="${i}">${c[0]}</option>`).join("");
$("destaques").innerHTML = CATS.slice(0, 8).map((_, i) => cartao(CURSOS.find(c => c.c === i))).join("");

["cats", "heroChips", "rodCats"].forEach(id => $(id).addEventListener("click", e => {
  const b = e.target.closest("[data-i]"); if (b) irParaCategoria(+b.dataset.i);
}));
$("q").addEventListener("input", e => filtrar({ q: e.target.value }));
$("fCat").addEventListener("change", e => filtrar({ cat: +e.target.value }));
$("fNivel").addEventListener("change", e => filtrar({ nivel: +e.target.value }));
$("fOrd").addEventListener("change", e => filtrar({ ord: +e.target.value }));
$("mais").addEventListener("click", () => { f.mostrar += CONFIG.porPagina; lista(); });
$("heroForm").addEventListener("submit", e => {
  e.preventDefault(); $("q").value = $("heroQ").value; $("fCat").value = -1;
  filtrar({ q: $("heroQ").value, cat: -1 }); $("catalogo").scrollIntoView({ behavior: "smooth" });
});
if (CONFIG.whatsapp) { $("zap").href = "https://wa.me/" + CONFIG.whatsapp; $("zap").hidden = false; }

lista();
