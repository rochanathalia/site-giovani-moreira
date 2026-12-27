/* ========================================
   DADOS DO GIOVANI — EDITE AQUI
   Estes dados aparecem em todo o site.
======================================== */
const DADOS = {
    // Só números, com 55 + DDD
    whatsapp: "5541998966884",
    telefone: "(41) 99896-6884",
    cidade: "Florianópolis, São José e Palhoça",
    // Enquanto estiver vazio, o e-mail não aparece no site
    email: "",
    // Salve o PDF na pasta documentos e escreva aqui o caminho.
    // Ex.: "documentos/curriculo-giovani-moreira.pdf"
    // Enquanto estiver vazio, o botão pede o currículo pelo WhatsApp.
    curriculo: "documentos/giovani_marceneiro.pdf"
};

const MENSAGEM_PADRAO = "Olá, Giovani! Vi seu site e gostaria de falar sobre um serviço.";

/* ========================================
   CONTATOS — PREENCHE TEXTOS E LINKS
======================================== */
function linkWhatsapp(texto) {
    return `https://wa.me/${DADOS.whatsapp}?text=${encodeURIComponent(texto)}`;
}

document.querySelectorAll("[data-info]").forEach((item) => {
    item.textContent = DADOS[item.dataset.info];
});
document.querySelectorAll('[data-link="whatsapp"]').forEach((link) => {
    link.href = linkWhatsapp(MENSAGEM_PADRAO);
});
document.querySelectorAll('[data-link="email"]').forEach((link) => {
    link.href = `mailto:${DADOS.email}`;
    link.closest("li").hidden = !DADOS.email;
});

const curriculo = document.getElementById("curriculo");
if (DADOS.curriculo) {
    curriculo.href = DADOS.curriculo;
    curriculo.setAttribute("download", "Curriculo Giovani Moreira.pdf"); // nome que o visitante recebe
} else {
    curriculo.href = linkWhatsapp("Olá, Giovani! Gostaria de receber o seu currículo.");
}

document.getElementById("ano").textContent = new Date().getFullYear();

if (!DADOS.curriculo) {
    console.warn("Falta indicar o arquivo do currículo no início de js/script.js");
}

/* ========================================
   CABEÇALHO — SOBE E FICA TRANSPARENTE AO ROLAR
======================================== */
function atualizarCabecalho() {
    document.querySelector(".cabecalho").classList.toggle("rolando", window.scrollY > 40);
}
window.addEventListener("scroll", atualizarCabecalho, { passive: true });
atualizarCabecalho();

/* ========================================
   ROLAGEM — SEÇÕES APARECEM AOS POUCOS
======================================== */
const aparecer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("visivel");
        aparecer.unobserve(entrada.target);
    });
}, { rootMargin: "0px 0px -10% 0px" });

document.querySelectorAll("[data-aparecer]").forEach((item) => {
    // Cartões de uma mesma lista entram um após o outro
    if (item.matches("li")) {
        const posicao = [...item.parentElement.children].indexOf(item);
        item.style.setProperty("--atraso", `${(posicao % 4) * 0.1}s`);
    }
    aparecer.observe(item);
});

/* ========================================
   ROLAGEM — MOVIMENTO FLUIDO COM O MOUSE
   Celular e touchpad já deslizam sozinhos e não são alterados.
======================================== */
const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
let destino = 0;       // onde a página deve parar
let posicao = 0;       // onde ela está agora
let quadro = 0;        // animação em andamento
let ultimoGiro = 0;
let usandoMouse = false;

function pararRolagem() {
    cancelAnimationFrame(quadro);
    quadro = 0;
}

function deslizar(anterior) {
    quadro = requestAnimationFrame((agora) => {
        // Se um link ou a barra de rolagem mover a página, deixa ela ir
        if (Math.abs(window.scrollY - posicao) > 2) return pararRolagem();
        const tempo = Math.min(agora - anterior, 50);
        posicao += (destino - posicao) * (1 - Math.exp(-tempo / 130));
        if (Math.abs(destino - posicao) < 0.5) posicao = destino;
        window.scrollTo({ top: posicao, behavior: "instant" });
        if (posicao === destino) quadro = 0;
        else deslizar(agora);
    });
}

window.addEventListener("wheel", (evento) => {
    // A roda do mouse gira em passos grandes; o touchpad, em passos pequenos
    const agora = performance.now();
    if (agora - ultimoGiro > 200) usandoMouse = evento.deltaMode !== 0 || Math.abs(evento.deltaY) >= 60;
    ultimoGiro = agora;

    if (!usandoMouse || menosMovimento.matches || evento.ctrlKey || evento.shiftKey || !evento.deltaY) return;
    if (evento.target.closest("dialog, textarea, .menu-aberto .menu")) return;

    evento.preventDefault();
    const tela = window.innerHeight;
    const passo = evento.deltaMode === 1 ? 33 : evento.deltaMode === 2 ? tela : 1;
    if (!quadro) destino = posicao = window.scrollY;
    const fim = document.documentElement.scrollHeight - tela;
    destino = Math.max(0, Math.min(fim, destino + evento.deltaY * passo));
    if (!quadro) deslizar(performance.now());
}, { passive: false });

// Clique, toque ou teclado assumem o controle na hora
["pointerdown", "keydown", "touchstart"].forEach((tipo) => {
    window.addEventListener(tipo, pararRolagem, { passive: true });
});

/* ========================================
   MENU — ABRIR E FECHAR NO CELULAR E TABLET
======================================== */
const cabecalho = document.querySelector(".cabecalho");
const menu = document.getElementById("menu");
const menuBotao = document.querySelector(".menu-botao");

function alternarMenu(abrir) {
    cabecalho.classList.toggle("menu-aberto", abrir);
    menuBotao.setAttribute("aria-expanded", abrir);
    menuBotao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
}

menuBotao.addEventListener("click", () => alternarMenu(!cabecalho.classList.contains("menu-aberto")));
document.addEventListener("click", (evento) => {
    // Fecha ao escolher um link ou tocar fora do menu
    if (evento.target.closest("#menu a") || !evento.target.closest(".cabecalho")) alternarMenu(false);
});
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && cabecalho.classList.contains("menu-aberto")) {
        alternarMenu(false);
        menuBotao.focus();
    }
});

/* ========================================
   MENU — MARCA A SEÇÃO QUE ESTÁ NA TELA
======================================== */
const linksMenu = [...menu.querySelectorAll("a:not(.botao)")];
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        linksMenu.forEach((link) => {
            link.classList.toggle("ativo", link.hash === `#${entrada.target.id}`);
        });
    });
}, { rootMargin: "-45% 0px -50% 0px" });

document.querySelectorAll("main > section[id]").forEach((secao) => observador.observe(secao));

/* ========================================
   PORTFÓLIO — FILTROS
======================================== */
const galeria = document.getElementById("galeria");
const filtros = document.querySelectorAll("[data-filtro]");

filtros.forEach((botao) => {
    botao.addEventListener("click", () => {
        const categoria = botao.dataset.filtro;
        filtros.forEach((outro) => outro.setAttribute("aria-pressed", outro === botao));
        galeria.classList.toggle("filtrada", categoria !== "todos");
        galeria.scrollLeft = 0;
        galeria.querySelectorAll(".trabalho").forEach((trabalho) => {
            trabalho.hidden = categoria !== "todos" && trabalho.dataset.categoria !== categoria;
        });
    });
});

/* ========================================
   PORTFÓLIO — FOTO AMPLIADA
======================================== */
const ampliada = document.getElementById("ampliada");

galeria.addEventListener("click", (evento) => {
    const trabalho = evento.target.closest("button")?.closest(".trabalho");
    if (!trabalho) return;
    const foto = trabalho.querySelector("img");
    ampliada.querySelector("img").src = foto.src;
    ampliada.querySelector("img").alt = foto.alt;
    ampliada.querySelector("p").textContent = trabalho.querySelector("figcaption").textContent;
    ampliada.showModal();
});
document.getElementById("ampliada-fechar").addEventListener("click", () => ampliada.close());
ampliada.addEventListener("click", (evento) => {
    if (evento.target === ampliada) ampliada.close(); // clique fora da foto
});

/* ========================================
   AGENDAMENTO — SERVIÇO JÁ SELECIONADO
======================================== */
const formulario = document.getElementById("form-agendamento");

document.querySelectorAll("[data-servico]").forEach((link) => {
    link.addEventListener("click", () => {
        formulario.elements.servico.value = link.dataset.servico;
    });
});

/* ========================================
   AGENDAMENTO — ENVIO PELO WHATSAPP
======================================== */
// Não permite escolher um dia que já passou
const hoje = new Date();
hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
formulario.elements.data.min = hoje.toISOString().slice(0, 10);

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const pedido = Object.fromEntries(new FormData(formulario));
    const linhas = [
        "Olá, Giovani! Gostaria de solicitar um atendimento.",
        "",
        `Nome: ${pedido.nome.trim()}`,
        `Serviço: ${pedido.servico}`,
        `Melhor dia: ${pedido.data.split("-").reverse().join("/")}`,
        `Período: ${pedido.periodo}`,
        `Local: ${pedido.local.trim()}`
    ];
    if (pedido.mensagem.trim()) linhas.push(`Detalhes: ${pedido.mensagem.trim()}`);
    window.open(linkWhatsapp(linhas.join("\n")), "_blank", "noopener");
});
