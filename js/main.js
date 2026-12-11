/* =========================================================
   Distribuidora Erick — Gás e Água
   Interações da landing page
   ========================================================= */
(function () {
  "use strict";

  /* ---------- 1. Links de WhatsApp com mensagem pré-preenchida ---------- */
  var MENSAGEM_PADRAO = "Olá! Vim pelo site da Distribuidora Erick e gostaria de fazer um pedido.";

  function montarLinkWhats(numero, mensagem) {
    return "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem);
  }

  document.querySelectorAll("a[data-msg]").forEach(function (link) {
    var href = link.getAttribute("href") || "";
    var match = href.match(/wa\.me\/(\d{10,13})/);
    if (match) {
      link.setAttribute("href", montarLinkWhats(match[1], link.getAttribute("data-msg")));
    }
  });

  /* ---------- 2. Menu compacto (celular) ---------- */
  var botaoMenu = document.querySelector(".menu-botao");
  var menuMobile = document.getElementById("menu-mobile");

  function fecharMenu() {
    if (!botaoMenu || !menuMobile) return;
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu de navegação");
    menuMobile.hidden = true;
  }

  if (botaoMenu && menuMobile) {
    botaoMenu.addEventListener("click", function () {
      var aberto = botaoMenu.getAttribute("aria-expanded") === "true";
      botaoMenu.setAttribute("aria-expanded", String(!aberto));
      botaoMenu.setAttribute("aria-label", aberto ? "Abrir menu de navegação" : "Fechar menu de navegação");
      menuMobile.hidden = aberto;
    });

    menuMobile.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") fecharMenu();
    });

    document.addEventListener("click", function (evento) {
      if (
        menuMobile.hidden === false &&
        !menuMobile.contains(evento.target) &&
        !botaoMenu.contains(evento.target)
      ) {
        fecharMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) fecharMenu();
    });
  }

  /* ---------- 3. Sombra do cabeçalho ao rolar ---------- */
  var cabecalho = document.querySelector(".cabecalho");

  function atualizarCabecalho() {
    if (cabecalho) cabecalho.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  atualizarCabecalho();
  window.addEventListener("scroll", atualizarCabecalho, { passive: true });

  /* ---------- 4. Destaque do link ativo no menu ---------- */
  var secoes = document.querySelectorAll("main section[id]");
  var linksMenu = document.querySelectorAll(".menu__lista a");

  if ("IntersectionObserver" in window && secoes.length && linksMenu.length) {
    var observer = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (!entrada.isIntersecting) return;
          var id = entrada.target.id;
          linksMenu.forEach(function (link) {
            link.classList.toggle("is-ativo", link.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    secoes.forEach(function (secao) { observer.observe(secao); });
  }

  /* ---------- 5. Formulário: monta o pedido e abre o WhatsApp ---------- */
  var form = document.getElementById("form-pedido");

  if (form) {
    var numeroFormulario = "5585991258311"; // WhatsApp 1
    var campos = form.querySelectorAll("input, select");

    campos.forEach(function (campo) {
      campo.addEventListener("input", function () { campo.classList.remove("is-invalid"); });
      campo.addEventListener("change", function () { campo.classList.remove("is-invalid"); });
    });

    form.addEventListener("submit", function (evento) {
      evento.preventDefault();

      var valido = true;
      campos.forEach(function (campo) {
        if (!campo.checkValidity()) {
          campo.classList.add("is-invalid");
          valido = false;
        } else {
          campo.classList.remove("is-invalid");
        }
      });

      if (!valido) {
        var primeiroInvalido = form.querySelector(".is-invalid");
        if (primeiroInvalido) primeiroInvalido.focus();
        return;
      }

      var nome = document.getElementById("campo-nome").value.trim();
      var produto = document.getElementById("campo-produto").value;
      var bairro = document.getElementById("campo-bairro").value.trim();

      var mensagem =
        "Olá! Vim pelo site da Distribuidora Erick e gostaria de fazer um pedido." +
        "\n\n*Nome:* " + nome +
        "\n*Produto:* " + produto +
        "\n*Bairro:* " + bairro;

      var url = montarLinkWhats(numeroFormulario, mensagem);
      var janela = window.open(url, "_blank", "noopener");
      if (!janela) window.location.href = url; // fallback se o pop-up for bloqueado
    });
  }

  /* ---------- 6. Ano atual no rodapé ---------- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
})();
