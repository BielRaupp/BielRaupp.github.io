// Ao atualizar a página, sempre começa do topo.
// 1) o navegador para de lembrar onde a pessoa estava
// 2) tira o "#sobre", "#projetos"... do endereço (senão ele pularia pra seção)
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (location.hash) history.replaceState(null, "", location.pathname + location.search);
window.scrollTo({ top: 0, behavior: "instant" });

// Avisa o CSS que o JavaScript está ativo (libera a animação das seções)
document.documentElement.classList.add("js");

// Tela de abertura: clique ou tecla pula; depois de sumir, sai da página
const intro = document.querySelector(".intro");
if (intro) {
  const pular = () => intro.classList.add("skip");
  intro.addEventListener("click", pular);
  window.addEventListener("keydown", pular, { once: true });
  intro.addEventListener("animationend", (e) => {
    if (e.animationName === "intro-out") intro.remove();
  });
}

// Ano atual no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Cada seção aparece quando o topo dela passa de 85% da altura da tela (uma vez só)
const secoes = document.querySelectorAll(".section");
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0, rootMargin: "0px 0px -15% 0px" }
  );
  secoes.forEach((secao) => observador.observe(secao));
} else {
  secoes.forEach((secao) => secao.classList.add("is-visible"));
}

// Menu: só aparece depois de passar da metade do topo (só roda se o menu existir no HTML)
const hero = document.querySelector(".hero");
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");

if (hero && toggle && links) {
  const onScroll = () =>
    document.body.classList.toggle("past-hero", window.scrollY > hero.offsetHeight * 0.5);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Menu do celular (abrir/fechar)
  const fecharMenu = () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => {
    const aberto = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", aberto);
  });
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", fecharMenu));
  document.addEventListener("keydown", (e) => e.key === "Escape" && fecharMenu());
}
