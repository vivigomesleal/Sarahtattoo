(() => {
  "use strict";

  // 01 — Menu e navegação
  const body = document.body;
  const menu = document.querySelector("[data-menu]");
  const openButton = document.querySelector("[data-menu-open]");
  const closeButton = document.querySelector("[data-menu-close]");
  const backdrop = document.querySelector("[data-menu-backdrop]");
  const firstMenuLink = document.querySelector("[data-menu-link]");

  const setMenu = (open) => {
    if (!menu || !openButton) return;
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    openButton.setAttribute("aria-expanded", String(open));
    body.classList.toggle("menu-open", open);
    if (open && firstMenuLink) firstMenuLink.focus();
    if (!open) openButton.focus();
  };

  openButton?.addEventListener("click", () => setMenu(true));
  closeButton?.addEventListener("click", () => setMenu(false));
  backdrop?.addEventListener("click", () => setMenu(false));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu?.classList.contains("is-open")) {
      setMenu(false);
    }
  });

  document.querySelectorAll("[data-menu-link]").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  // 02 — Animações e ano do rodapé
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Current year
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Demo form: replace with your backend / WhatsApp / Formspree / API.
  document.querySelectorAll("[data-contact-form]").forEach((form) => {
    if (form.id === "tattoo-contact-form") return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector("[data-form-status]");
      if (status) {
        status.textContent = form.dataset.successMessage || "Mensagem enviada. Obrigado!";
        status.setAttribute("role", "status");
      }
      form.reset();
    });
  });
})();

/* =====================================================
   03 — GALERIA: CATEGORIAS, BUSCA E MARCA D’ÁGUA
===================================================== */
/* =====================================================
   03 — GALERIA DE TATUAGENS
   Categorias, busca, carregamento e marca d'água
===================================================== */

(() => {

  "use strict";

  const gallery = document.getElementById("tattoo-gallery");

  if (!gallery) return;

  const root = gallery.closest("main") || document;

  /* ELEMENTOS */

  const cards = [
    ...gallery.querySelectorAll(".tattoo-card")
  ];

  const filters = [
    ...root.querySelectorAll(".tattoo-filter")
  ];

  const toggle = root.querySelector(".tattoo-search-toggle");
  const panel = root.querySelector(".tattoo-search-panel");
  const input = root.querySelector("#tattoo-search");
  const status = root.querySelector(".tattoo-results");

  const loadButton =
    document.getElementById("tattoo-load-button");

  const loadInfo =
    document.getElementById("tattoo-load-info");


  /* CONFIGURAÇÕES */

  const PAGE_SIZE = 30;

  let visibleLimit = PAGE_SIZE;
  let active = "all";


  /* IDIOMA */

  const language = document.documentElement.lang
    .toLowerCase()
    .split("-")[0];

  const translations = {

    pt: {
      singular: "tatuagem",
      plural: "tatuagens",
      empty: "Nenhuma tatuagem encontrada.",
      showing: "Exibindo",
      of: "de",
      more: "Carregar mais tatuagens"
    },

    en: {
      singular: "tattoo",
      plural: "tattoos",
      empty: "No tattoos found.",
      showing: "Showing",
      of: "of",
      more: "Load more tattoos"
    },

    es: {
      singular: "tatuaje",
      plural: "tatuajes",
      empty: "No se encontraron tatuajes.",
      showing: "Mostrando",
      of: "de",
      more: "Cargar más tatuajes"
    }

  };

  const lang = translations[language] || translations.pt;

  if (loadButton) {
    loadButton.textContent = lang.more;
  }


  /* NORMALIZAÇÃO DA BUSCA */

  function normalize(value) {

    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();

  }


  /* ÍNDICE DE TODAS AS 621 IMAGENS */

  const index = cards.map(card => {

    const image = card.querySelector("img");

    return {

      card,

      image,

      categories: (card.dataset.category || "")
        .split(/\s+/),

      text: normalize([

        card.dataset.category,
        card.dataset.theme,
        card.dataset.type,
        card.dataset.title,
        card.dataset.style,
        card.dataset.searchLabels,
        image?.alt,
        image?.dataset.src,
        image?.getAttribute("src")

      ].join(" "))

    };

  });


  /* CARREGAR UMA IMAGEM */

  function loadImage(image) {

    if (!image) return;

    const source = image.dataset.src;

    if (source && !image.getAttribute("src")) {

      image.setAttribute("loading", "lazy");
      image.setAttribute("decoding", "async");
      image.setAttribute("draggable", "false");

      image.src = source;

    }

  }


  /* ATUALIZAR GALERIA */

  function render() {

    const terms = normalize(input?.value)
      .split(" ")
      .filter(Boolean);


    /* Atualizar categoria selecionada */

    filters.forEach(button => {

      const selected =
        button.dataset.filter === active;

      button.classList.toggle("is-active", selected);

      button.setAttribute(
        "aria-pressed",
        String(selected)
      );

    });


    /* Filtrar todos os registros */

    const matches = index.filter(item => {

      const categoryMatch =
        active === "all" ||
        item.categories.includes(active);

      const searchMatch = terms.every(term =>
        item.text.includes(term)
      );

      return categoryMatch && searchMatch;

    });


    /* Selecionar somente as imagens permitidas */

    const visibleItems = matches.slice(0, visibleLimit);

    const visibleCards = new Set(
      visibleItems.map(item => item.card)
    );


    /* Exibir ou ocultar os cards */

    index.forEach(item => {

      const shouldShow = visibleCards.has(item.card);

      item.card.hidden = !shouldShow;

      if (shouldShow) {
        loadImage(item.image);
      }

    });


    /* Contador de resultados */

    const total = matches.length;
    const visible = visibleItems.length;

    const noun =
      total === 1 ? lang.singular : lang.plural;

    if (status) {

      status.textContent = total
        ? `${total} ${noun}`
        : lang.empty;

    }


    /* Contador do carregamento */

    if (loadInfo) {

      loadInfo.textContent = total
        ? `${lang.showing} ${visible} ${lang.of} ${total} ${noun}`
        : "";

    }


    /* Ocultar botão quando não houver mais imagens */

    if (loadButton) {

      loadButton.hidden = visible >= total;

    }

  }


  /* BOTÃO CARREGAR MAIS */

  loadButton?.addEventListener("click", () => {

    visibleLimit += PAGE_SIZE;

    render();

  });


  /* FILTROS DE CATEGORIAS */

  filters.forEach(button => {

    button.addEventListener("click", () => {

      active = button.dataset.filter;

      visibleLimit = PAGE_SIZE;

      if (input) {
        input.value = "";
      }

      render();

    });

  });


  /* ABRIR E FECHAR A BUSCA */

  toggle?.addEventListener("click", () => {

    if (!panel) return;

    panel.hidden = !panel.hidden;

    toggle.setAttribute(
      "aria-expanded",
      String(!panel.hidden)
    );

    if (!panel.hidden) {

      input?.focus();

    } else {

      if (input) {
        input.value = "";
      }

      visibleLimit = PAGE_SIZE;

      render();

    }

  });


  /* PESQUISA EM TODAS AS IMAGENS */

  input?.addEventListener("input", () => {

    active = "all";

    visibleLimit = PAGE_SIZE;

    render();

  });


  /* ENVIO DA BUSCA */

  panel?.addEventListener("submit", event => {

    event.preventDefault();

    active = "all";

    visibleLimit = PAGE_SIZE;

    render();

  });


  /* LIMPAR BUSCA */

  root.querySelector("[data-search-clear]")
    ?.addEventListener("click", () => {

      if (input) {

        input.value = "";
        input.focus();

      }

      active = "all";

      visibleLimit = PAGE_SIZE;

      render();

    });


  /* MARCA D'ÁGUA AO CLICAR */

  gallery.addEventListener("click", event => {

    const photo = event.target.closest(".tattoo-photo");

    if (!photo) return;

    const marked =
      photo.classList.toggle("is-marked");

    photo.setAttribute(
      "aria-pressed",
      String(marked)
    );

  });


  /* PROTEÇÃO DAS FOTOGRAFIAS */

  gallery.addEventListener("contextmenu", event => {

    event.preventDefault();

  });

  gallery.addEventListener("dragstart", event => {

    event.preventDefault();

  });


  /* CATEGORIA RECEBIDA DA PÁGINA INICIAL */

  const requested = new URLSearchParams(
    window.location.search
  ).get("categoria");

  if (
    filters.some(button =>
      button.dataset.filter === requested
    )
  ) {

    active = requested;

  }


  /* INICIAR GALERIA */

  render();

})();
/* =====================================================
   FORMULÁRIO DE TATUAGEM → WHATSAPP
===================================================== */

(() => {

  "use strict";

  const form = document.getElementById("tattoo-contact-form");

  if (!form) return;

  const phoneNumber = "5521988873448";

  const formStatus = document.getElementById("form-status");

  const lang = (document.documentElement.lang || "pt")
    .toLowerCase()
    .split("-")[0];


  /* =====================================================
     TRADUÇÕES
  ===================================================== */

  const translations = {

    pt: {
      required: "Confira os campos obrigatórios.",
      phone: "Informe um número de WhatsApp válido.",
      email: "Informe um e-mail válido.",
      ready: "Abrindo o WhatsApp. Confira e envie sua mensagem.",
      error: "Não foi possível abrir o WhatsApp. Tente novamente.",
      language: "Português"
    },

    en: {
      required: "Please check the required fields.",
      phone: "Please enter a valid WhatsApp number.",
      email: "Please enter a valid email address.",
      ready: "Opening WhatsApp. Review and send your message.",
      error: "Unable to open WhatsApp. Please try again.",
      language: "Inglês"
    },

    es: {
      required: "Revisa los campos obligatorios.",
      phone: "Introduce un número de WhatsApp válido.",
      email: "Introduce un correo electrónico válido.",
      ready: "Abriendo WhatsApp. Revisa y envía tu mensaje.",
      error: "No se pudo abrir WhatsApp. Inténtalo de nuevo.",
      language: "Espanhol"
    }

  };

  const t = translations[lang] || translations.pt;


  /* =====================================================
     FUNÇÕES AUXILIARES
  ===================================================== */

  const getField = id => form.querySelector("#" + id);

  const value = id => {
    return getField(id)?.value.trim() || "";
  };

  const selectedValues = name => {

    return Array.from(
      form.querySelectorAll(
        `input[name="${name}"]:checked`
      )
    )
      .map(input => input.value)
      .join(", ");

  };

  function announce(text) {

    if (formStatus) {
      formStatus.textContent = text;
    }

  }

  function markError(field, invalid) {

    if (!field) return;

    field.closest(".field")?.classList.toggle(
      "has-error",
      invalid
    );

    if (invalid) {

      field.setAttribute("aria-invalid", "true");

    } else {

      field.removeAttribute("aria-invalid");

    }

  }


  /* =====================================================
     SELECIONAR TODOS OS DIAS
  ===================================================== */

  const anyDay = getField("any-day");

  const dayCheckboxes = Array.from(
    form.querySelectorAll('input[name="preferred-day"]')
  );

  if (anyDay && dayCheckboxes.length) {

    anyDay.checked = dayCheckboxes.every(
      checkbox => checkbox.checked
    );

    anyDay.addEventListener("change", () => {

      dayCheckboxes.forEach(checkbox => {

        checkbox.checked = anyDay.checked;

      });

    });

    dayCheckboxes.forEach(checkbox => {

      checkbox.addEventListener("change", () => {

        anyDay.checked = dayCheckboxes.every(
          day => day.checked
        );

      });

    });

  }


  /* =====================================================
     ENVIO DO FORMULÁRIO
  ===================================================== */

  form.addEventListener("submit", event => {

    event.preventDefault();

    let firstInvalid = null;

    const requiredFields = [
      "name",
      "phone",
      "tattoo-theme",
      "placement",
      "size",
      "message"
    ];


    /* LIMPAR ERROS ANTERIORES */

    form.querySelectorAll("input, select, textarea")
      .forEach(field => markError(field, false));


    /* VALIDAR CAMPOS OBRIGATÓRIOS */

    for (const id of requiredFields) {

      const field = getField(id);

      if (!field) {

        console.error("Campo obrigatório não encontrado:", id);

        announce(t.error);

        return;

      }

      const invalid =
        !value(id) || !field.validity.valid;

      markError(field, invalid);

      if (invalid && !firstInvalid) {

        firstInvalid = field;

      }

    }

    if (firstInvalid) {

      announce(t.required);

      firstInvalid.focus();

      return;

    }


    /* VALIDAR WHATSAPP */

    const phone = value("phone");

    const digits = phone.replace(/\D/g, "");

    const validPhone =
      /^[+\d\s().-]+$/.test(phone) &&
      digits.length >= 7 &&
      digits.length <= 15;

    if (!validPhone) {

      markError(getField("phone"), true);

      announce(t.phone);

      getField("phone")?.focus();

      return;

    }


    /* VALIDAR E-MAIL */

    const email = getField("email");

    if (email && value("email") && !email.validity.valid) {

      markError(email, true);

      announce(t.email);

      email.focus();

      return;

    }


    /* =====================================================
       DISPONIBILIDADE DO CLIENTE
    ===================================================== */

    const days = anyDay?.checked
      ? "Qualquer dia"
      : selectedValues("preferred-day") || "A combinar";

    const periods =
      selectedValues("preferred-period") || "A combinar";

    const times =
      value("preferred-time") || "A combinar";


    /* =====================================================
       MONTAR MENSAGEM DO WHATSAPP
    ===================================================== */

    const lines = [

      "Olá, Sarah! Gostaria de solicitar um orçamento de tatuagem.",

      "",

      "*NOVO PEDIDO DE ORÇAMENTO*",

      "",

      "*DADOS DO CLIENTE*",

      "",

      `Nome: ${value("name")}`,

      `WhatsApp: ${phone}`,

      value("email")
        ? `E-mail: ${value("email")}`
        : null,

      "",

      "*PROJETO DE TATUAGEM*",

      "",

      `Tema: ${value("tattoo-theme")}`,

      `Estilo: ${value("style") || "A definir"}`,

      `Local do corpo: ${value("placement")}`,

      `Tamanho: ${value("size")}`,

      "",

      "*Ideia / descrição:*",

      value("message"),

      "",

      "*DISPONIBILIDADE PARA AGENDAMENTO*",

      "",

      `Dias disponíveis: ${days}`,

      `Períodos de preferência: ${periods}`,

      `Horários disponíveis: ${times}`,

      `Local: ${value("location") || "A combinar"}`,

      "",

      "*REFERÊNCIAS*",

      "",

      value("reference") || "Não informada",

      "",

      `Idioma do site: ${t.language}`,

      "Origem: sarahtattoo.art"

    ];


    const whatsappMessage = lines
      .filter(line => line !== null)
      .join("\n");


    /* =====================================================
       ABRIR WHATSAPP
    ===================================================== */

    const whatsappURL =
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    announce(t.ready);

    try {

      window.location.href = whatsappURL;

    } catch (error) {

      console.error("Erro ao abrir WhatsApp:", error);

      announce(t.error);

    }

  });


  /* REMOVER DESTAQUE DE ERRO AO EDITAR */

  form.addEventListener("input", event => {

    const field = event.target;

    if (
      field.matches("input, select, textarea") &&
      field.value.trim() &&
      field.validity.valid
    ) {

      markError(field, false);

    }

  });

})();

/* =====================================================
   PRIVACIDADE, TERMOS DE USO E COOKIES
   PORTUGUÊS / INGLÊS / ESPANHOL
===================================================== */

(() => {

  "use strict";

  /* CRIAR ESTRUTURA AUTOMATICAMENTE */

  if (!document.getElementById("legal-modal")) {

    document.body.insertAdjacentHTML("beforeend", `

      <dialog
        class="legal-modal"
        id="legal-modal"
        aria-labelledby="legal-title">

        <div class="legal-content">

          <button
            class="legal-close"
            id="legal-close"
            type="button"
            aria-label="Fechar">
            &times;
          </button>

          <h2 id="legal-title"></h2>

          <div id="legal-body"></div>

        </div>

      </dialog>

    `);

  }

  if (!document.getElementById("cookie-banner")) {

    document.body.insertAdjacentHTML("beforeend", `

      <aside
        class="cookie-banner"
        id="cookie-banner"
        aria-label="Cookies"
        hidden>

        <div class="cookie-content">

          <h3 id="cookie-title"></h3>

          <p id="cookie-text"></p>

          <button
            type="button"
            class="legal-link"
            data-legal="privacy">
            Política de Privacidade
          </button>

          <div class="cookie-actions">

            <button
              type="button"
              class="cookie-button"
              id="cookie-accept">
              Aceitar todos
            </button>

            <button
              type="button"
              class="cookie-button"
              id="cookie-reject">
              Somente necessários
            </button>

            <button
              type="button"
              class="cookie-manage"
              data-legal="cookies">
              Gerenciar
            </button>

          </div>

        </div>

      </aside>

    `);

  }

  if (!document.getElementById("cookie-floating")) {

    document.body.insertAdjacentHTML("beforeend", `

      <button
        class="cookie-floating"
        id="cookie-floating"
        data-legal="cookies"
        type="button"
        aria-label="Preferências de cookies"
        hidden>

        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true">

          <path d="M12 3a9 9 0 1 0 9 9
                   5 5 0 0 1-6-6
                   3 3 0 0 1-3-3z"/>

          <circle cx="8" cy="9" r=".8"/>
          <circle cx="8" cy="15" r=".8"/>
          <circle cx="14" cy="16" r=".8"/>
          <circle cx="12" cy="12" r=".8"/>

        </svg>

      </button>

    `);

  }


  const modal = document.getElementById("legal-modal");
  const title = document.getElementById("legal-title");
  const body = document.getElementById("legal-body");

  const banner = document.getElementById("cookie-banner");
  const floating = document.getElementById("cookie-floating");

  if (!modal || !banner || !title || !body) return;

  const language = document.documentElement.lang
    .toLowerCase()
    .split("-")[0];

  const STORAGE_KEY = "sarah-cookie-preferences-v1";
  const EXPIRATION = 180 * 24 * 60 * 60 * 1000;

  let lastTrigger = null;


  /* =====================================================
     TRADUÇÕES E DOCUMENTOS
  ===================================================== */

  const translations = {

    /* PORTUGUÊS */

    pt: {

      privacy: "Política de Privacidade",
      terms: "Termos de Uso",
      cookies: "Preferências de cookies",
      close: "Fechar",
      cookieTitle: "Sua privacidade importa",
      cookieText: "Utilizamos armazenamento local para lembrar suas preferências. Cookies opcionais dependem da sua autorização.",
      accept: "Aceitar todos",
      reject: "Somente necessários",
      manage: "Gerenciar",
      necessary: "Armazenamento necessário",
      optional: "Cookies opcionais",
      save: "Salvar preferências",
      settingsText: "Você pode alterar suas preferências a qualquer momento. A recusa de cookies opcionais não impede a navegação pelo portfólio.",
      optionalText: "Cookies opcionais somente poderão ser ativados após sua autorização, caso sejam utilizados pelo site.",

      privacyContent: `

        <p>Última atualização: 06 de dezembro de 2026.</p>

        <h3>1. Sobre esta política</h3>

        <p>
          Esta Política de Privacidade descreve como os dados
          pessoais dos visitantes do site profissional de
          Sarah Monteiro são tratados, observando a Lei Geral
          de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018).
        </p>

        <h3>2. Dados pessoais</h3>

        <p>
          Ao solicitar um orçamento ou entrar em contato,
          você poderá fornecer informações como nome,
          telefone, e-mail, referências e informações
          relacionadas à tatuagem desejada.
          A hospedagem também poderá registrar informações
          técnicas, como endereço IP e dados de acesso.
        </p>

        <h3>3. Finalidade do tratamento</h3>

        <p>
          As informações são utilizadas para responder
          solicitações, elaborar orçamentos, organizar
          atendimentos e manter a comunicação profissional.
          O tratamento poderá ocorrer para procedimentos
          preliminares à contratação, cumprimento de
          obrigações legais ou mediante consentimento,
          quando aplicável.
        </p>

        <h3>4. Compartilhamento de informações</h3>

        <p>
          O atendimento poderá envolver plataformas externas,
          como WhatsApp, redes sociais e serviços de
          hospedagem, sujeitos às suas próprias políticas
          de privacidade. O compartilhamento deverá ser
          limitado ao necessário para cada finalidade.
        </p>

        <h3>5. Cookies e armazenamento local</h3>

        <p>
          O site utiliza armazenamento local do navegador
          para registrar suas preferências de privacidade
          por até 180 dias. Cookies opcionais, caso sejam
          implementados, dependerão de autorização prévia.
          Você poderá alterar sua escolha pelo rodapé ou
          pelo ícone de cookies.
        </p>

        <h3>6. Segurança e retenção</h3>

        <p>
          Os dados pessoais deverão ser protegidos por
          medidas de segurança adequadas e mantidos pelo
          período necessário ao atendimento, à prestação
          dos serviços e ao cumprimento das obrigações legais.
        </p>

        <h3>7. Seus direitos</h3>

        <p>
          Você poderá solicitar confirmação do tratamento,
          acesso, correção, informações sobre compartilhamento,
          exclusão quando aplicável e revogação do
          consentimento, além dos demais direitos previstos
          na legislação.
        </p>

        <h3>8. Contato</h3>

        <p>
          Para esclarecer dúvidas ou exercer seus direitos,
          entre em contato com Sarah Monteiro pelos canais
          profissionais disponíveis na página de contato.
        </p>

        <h3>9. Atualizações</h3>

        <p>
          Esta política poderá ser atualizada para refletir
          alterações no site, nos serviços ou na legislação.
        </p>

      `,

      termsContent: `

        <p>Última atualização: 06 de dezembro de 2026.</p>

        <h3>1. Finalidade do site</h3>

        <p>
          Este site apresenta o portfólio, a trajetória
          artística, a agenda e os serviços profissionais
          de Sarah Monteiro.
        </p>

        <h3>2. Propriedade intelectual</h3>

        <p>
          As fotografias, desenhos autorais, textos e
          elementos visuais estão protegidos pela legislação
          de direitos autorais, respeitados os direitos de
          seus respectivos titulares.
        </p>

        <p>
          A reprodução, comercialização ou utilização de
          trabalhos autorais sem autorização é proibida,
          ressalvadas as hipóteses permitidas pela legislação.
        </p>

        <h3>3. Orçamentos e agendamentos</h3>

        <p>
          O envio de uma solicitação de orçamento não
          representa confirmação de atendimento.
          Valores, datas, horários e condições serão
          definidos diretamente entre a profissional
          e o cliente.
        </p>

        <h3>4. Agenda profissional</h3>

        <p>
          As datas divulgadas estão sujeitas à disponibilidade
          e poderão sofrer alterações. A confirmação deverá
          ser realizada pelos canais oficiais de atendimento.
        </p>

        <h3>5. Uso adequado</h3>

        <p>
          Não é permitido utilizar o site para atividades
          ilícitas, violação de direitos de terceiros,
          distribuição de conteúdo malicioso ou tentativas
          de comprometer seu funcionamento.
        </p>

        <h3>6. Plataformas externas</h3>

        <p>
          O site poderá apresentar links para serviços
          externos, sujeitos aos seus respectivos termos
          e políticas de privacidade.
        </p>

        <h3>7. Legislação aplicável</h3>

        <p>
          Estes termos são interpretados conforme a
          legislação brasileira, preservando os direitos
          legalmente assegurados aos consumidores.
        </p>

        <h3>8. Contato</h3>

        <p>
          Dúvidas relacionadas a estes termos poderão
          ser encaminhadas pelos canais profissionais
          disponíveis no site.
        </p>

      `

    },


    /* ENGLISH */

    en: {

      privacy: "Privacy Policy",
      terms: "Terms of Use",
      cookies: "Cookie preferences",
      close: "Close",
      cookieTitle: "Your privacy matters",
      cookieText: "We use local storage to remember your preferences. Optional cookies require your permission.",
      accept: "Accept all",
      reject: "Necessary only",
      manage: "Manage",
      necessary: "Necessary storage",
      optional: "Optional cookies",
      save: "Save preferences",
      settingsText: "You may change your preferences at any time. Rejecting optional cookies does not prevent you from browsing the portfolio.",
      optionalText: "Optional cookies may only be activated with your permission, if they are used by this website.",

      privacyContent: `

        <p>Last updated: December 6, 2026.</p>

        <h3>1. About this policy</h3>

        <p>
          This Privacy Policy describes how personal data
          from visitors to Sarah Monteiro's professional
          website is processed in accordance with the
          Brazilian General Data Protection Law
          (LGPD — Law No. 13,709/2018).
        </p>

        <h3>2. Personal data</h3>

        <p>
          When requesting a quotation or contacting us,
          you may provide your name, phone number,
          email address, references and information about
          your desired tattoo. Hosting services may also
          record technical information, including IP
          addresses and access logs.
        </p>

        <h3>3. Purpose of processing</h3>

        <p>
          Information is used to respond to inquiries,
          prepare quotations, organize appointments and
          maintain professional communication.
          Processing may be based on pre-contractual
          procedures, legal obligations or consent,
          where applicable.
        </p>

        <h3>4. Information sharing</h3>

        <p>
          Communication may involve external services
          such as WhatsApp, social media and hosting
          providers, which have their own privacy policies.
          Sharing should be limited to what is necessary
          for each purpose.
        </p>

        <h3>5. Cookies and local storage</h3>

        <p>
          This website uses browser local storage to
          remember your privacy preferences for up to
          180 days. Optional cookies, if implemented,
          require prior permission.
          Preferences may be changed through the footer
          or cookie icon.
        </p>

        <h3>6. Security and retention</h3>

        <p>
          Personal data should be protected through
          appropriate security measures and retained
          only as necessary for communication, service
          delivery and legal obligations.
        </p>

        <h3>7. Your rights</h3>

        <p>
          You may request confirmation of processing,
          access, correction, information about sharing,
          deletion where applicable, withdrawal of
          consent and other rights provided by law.
        </p>

        <h3>8. Contact</h3>

        <p>
          For privacy inquiries or requests concerning
          your personal data, contact Sarah Monteiro
          through the professional channels available
          on the contact page.
        </p>

        <h3>9. Updates</h3>

        <p>
          This policy may be updated to reflect changes
          to the website, services or applicable law.
        </p>

      `,

      termsContent: `

        <p>Last updated: December 6, 2026.</p>

        <h3>1. Website purpose</h3>

        <p>
          This website presents Sarah Monteiro's artistic
          portfolio, professional background, schedule
          and tattoo services.
        </p>

        <h3>2. Intellectual property</h3>

        <p>
          Photographs, original artwork, written content
          and visual elements are protected by copyright,
          respecting the rights of their respective owners.
        </p>

        <p>
          Unauthorized reproduction, commercial use
          or distribution of original artwork is prohibited,
          except where permitted by law.
        </p>

        <h3>3. Quotations and appointments</h3>

        <p>
          Submitting a quotation request does not confirm
          an appointment. Prices, dates, times and conditions
          will be agreed directly between the artist
          and the client.
        </p>

        <h3>4. Professional schedule</h3>

        <p>
          Published dates are subject to availability
          and may change. Appointments must be confirmed
          through official communication channels.
        </p>

        <h3>5. Acceptable use</h3>

        <p>
          Visitors must not use this website for unlawful
          activities, infringement of third-party rights,
          distribution of malicious content or attempts
          to compromise website functionality.
        </p>

        <h3>6. External platforms</h3>

        <p>
          This website may contain links to external
          services governed by their own terms
          and privacy policies.
        </p>

        <h3>7. Applicable law</h3>

        <p>
          These terms are interpreted under Brazilian
          law, without prejudice to legally protected
          consumer rights.
        </p>

        <h3>8. Contact</h3>

        <p>
          Questions about these terms may be submitted
          through the professional contact channels
          available on this website.
        </p>

      `

    },


    /* ESPAÑOL */

    es: {

      privacy: "Política de Privacidad",
      terms: "Términos de Uso",
      cookies: "Preferencias de cookies",
      close: "Cerrar",
      cookieTitle: "Tu privacidad importa",
      cookieText: "Utilizamos almacenamiento local para recordar tus preferencias. Las cookies opcionales requieren tu autorización.",
      accept: "Aceptar todas",
      reject: "Solo necesarias",
      manage: "Configurar",
      necessary: "Almacenamiento necesario",
      optional: "Cookies opcionales",
      save: "Guardar preferencias",
      settingsText: "Puedes cambiar tus preferencias en cualquier momento. Rechazar las cookies opcionales no impide navegar por el portafolio.",
      optionalText: "Las cookies opcionales solo podrán activarse con tu autorización, si este sitio las utiliza.",

      privacyContent: `

        <p>Última actualización: 6 de diciembre de 2026.</p>

        <h3>1. Sobre esta política</h3>

        <p>
          Esta Política de Privacidad describe el
          tratamiento de los datos personales de los
          visitantes del sitio profesional de Sarah
          Monteiro, de acuerdo con la Ley General de
          Protección de Datos de Brasil
          (LGPD — Ley n.º 13.709/2018).
        </p>

        <h3>2. Datos personales</h3>

        <p>
          Al solicitar un presupuesto o contactar con
          nosotros, puedes proporcionar tu nombre,
          teléfono, correo electrónico, referencias e
          información sobre el tatuaje deseado.
          El alojamiento web también puede registrar
          información técnica, como direcciones IP
          y registros de acceso.
        </p>

        <h3>3. Finalidad del tratamiento</h3>

        <p>
          La información se utiliza para responder
          consultas, preparar presupuestos, organizar
          citas y mantener la comunicación profesional.
          El tratamiento podrá basarse en procedimientos
          precontractuales, obligaciones legales o
          consentimiento, según corresponda.
        </p>

        <h3>4. Intercambio de información</h3>

        <p>
          La comunicación puede incluir servicios
          externos como WhatsApp, redes sociales y
          proveedores de alojamiento, sujetos a sus
          propias políticas de privacidad.
          El intercambio deberá limitarse a lo
          necesario para cada finalidad.
        </p>

        <h3>5. Cookies y almacenamiento local</h3>

        <p>
          Este sitio utiliza el almacenamiento local
          del navegador para recordar tus preferencias
          de privacidad durante un máximo de 180 días.
          Las cookies opcionales, si se implementan,
          requieren autorización previa.
          Puedes cambiar tus preferencias desde el
          pie de página o el icono de cookies.
        </p>

        <h3>6. Seguridad y conservación</h3>

        <p>
          Los datos personales deberán protegerse mediante
          medidas de seguridad adecuadas y conservarse
          durante el período necesario para la comunicación,
          la prestación de servicios y el cumplimiento
          de obligaciones legales.
        </p>

        <h3>7. Tus derechos</h3>

        <p>
          Puedes solicitar confirmación del tratamiento,
          acceso, rectificación, información sobre el
          intercambio de datos, eliminación cuando
          corresponda, retirada del consentimiento y
          otros derechos previstos por la ley.
        </p>

        <h3>8. Contacto</h3>

        <p>
          Para consultas sobre privacidad o solicitudes
          relacionadas con tus datos personales,
          contacta con Sarah Monteiro a través de los
          canales profesionales de la página de contacto.
        </p>

        <h3>9. Actualizaciones</h3>

        <p>
          Esta política podrá actualizarse para reflejar
          cambios en el sitio, los servicios o la legislación.
        </p>

      `,

      termsContent: `

        <p>Última actualización: 6 de diciembre de 2026.</p>

        <h3>1. Finalidad del sitio</h3>

        <p>
          Este sitio presenta el portafolio artístico,
          la trayectoria profesional, la agenda y los
          servicios de tatuaje de Sarah Monteiro.
        </p>

        <h3>2. Propiedad intelectual</h3>

        <p>
          Las fotografías, los diseños originales,
          los textos y los elementos visuales están
          protegidos por la legislación de derechos de
          autor, respetando los derechos de sus titulares.
        </p>

        <p>
          Se prohíbe la reproducción, comercialización
          o utilización no autorizada de obras originales,
          salvo en los casos permitidos por la ley.
        </p>

        <h3>3. Presupuestos y citas</h3>

        <p>
          Enviar una solicitud de presupuesto no confirma
          una cita. Los precios, fechas, horarios y
          condiciones serán acordados directamente
          entre la artista y el cliente.
        </p>

        <h3>4. Agenda profesional</h3>

        <p>
          Las fechas publicadas están sujetas a
          disponibilidad y pueden modificarse.
          Las citas deberán confirmarse mediante
          los canales oficiales de atención.
        </p>

        <h3>5. Uso adecuado</h3>

        <p>
          No se permite utilizar el sitio para actividades
          ilícitas, vulnerar derechos de terceros,
          distribuir contenido malicioso o intentar
          comprometer su funcionamiento.
        </p>

        <h3>6. Plataformas externas</h3>

        <p>
          Este sitio puede incluir enlaces a servicios
          externos sujetos a sus propios términos
          y políticas de privacidad.
        </p>

        <h3>7. Legislación aplicable</h3>

        <p>
          Estos términos se interpretan conforme a la
          legislación brasileña, sin perjuicio de los
          derechos legalmente protegidos de los consumidores.
        </p>

        <h3>8. Contacto</h3>

        <p>
          Las consultas relacionadas con estos términos
          pueden enviarse a través de los canales
          profesionales disponibles en el sitio.
        </p>

      `

    }

  };


  const t = translations[language] || translations.pt;


  /* =====================================================
     TRADUZIR BOTÕES AUTOMATICAMENTE
  ===================================================== */

  document.querySelectorAll("[data-legal]")
    .forEach(button => {

      const type = button.dataset.legal;

      if (button === floating) {

        button.setAttribute("aria-label", t.cookies);
        button.title = t.cookies;

      } else {

        button.textContent =
          button.classList.contains("cookie-manage")
            ? t.manage
            : t[type];

      }

    });

  document.getElementById("cookie-title")
    .textContent = t.cookieTitle;

  document.getElementById("cookie-text")
    .textContent = t.cookieText;

  document.getElementById("cookie-accept")
    .textContent = t.accept;

  document.getElementById("cookie-reject")
    .textContent = t.reject;

  document.getElementById("legal-close")
    .setAttribute("aria-label", t.close);


  /* =====================================================
     PREFERÊNCIAS SALVAS
  ===================================================== */

  function getPreferences() {

    try {

      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      );

      if (!saved || saved.expires < Date.now()) {
        return null;
      }

      return saved;

    } catch {

      return null;

    }

  }


  function savePreferences(optional) {

    const preferences = {

      necessary: true,
      optional: Boolean(optional),
      date: Date.now(),
      expires: Date.now() + EXPIRATION

    };

    try {

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(preferences)
      );

    } catch {

      // O navegador pode bloquear o armazenamento local.

    }

    banner.hidden = true;

    if (floating) {
      floating.hidden = false;
    }

    if (modal.open) {
      modal.close();
    }

    document.dispatchEvent(

      new CustomEvent("cookiePreferencesChanged", {

        detail: preferences

      })

    );

  }


  /* =====================================================
     ABRIR JANELAS
  ===================================================== */

  function openLegal(type, trigger) {

    lastTrigger = trigger || document.activeElement;

    if (type === "privacy") {

      title.textContent = t.privacy;
      body.innerHTML = t.privacyContent;

    } else if (type === "terms") {

      title.textContent = t.terms;
      body.innerHTML = t.termsContent;

    } else if (type === "cookies") {

      const preferences = getPreferences();

      title.textContent = t.cookies;

      body.innerHTML = `

        <p>${t.settingsText}</p>

        <label class="cookie-option">

          <input type="checkbox" checked disabled>

          ${t.necessary}

        </label>

        <label class="cookie-option">

          <input
            type="checkbox"
            id="cookie-optional"
            ${preferences?.optional ? "checked" : ""}>

          ${t.optional}

        </label>

        <p>${t.optionalText}</p>

        <div class="cookie-actions">

          <button
            type="button"
            class="cookie-button"
            id="cookie-save">

            ${t.save}

          </button>

        </div>

      `;

      document.getElementById("cookie-save")
        .addEventListener("click", () => {

          const optional = document.getElementById(
            "cookie-optional"
          ).checked;

          savePreferences(optional);

        });

    } else {

      return;

    }

    if (!modal.open) {
      modal.showModal();
    }

    modal.querySelector(".legal-content").scrollTop = 0;

    document.body.classList.add("legal-open");

  }

  /* =====================================================
     EVENTOS
  ===================================================== */

  document.querySelectorAll("[data-legal]")
    .forEach(button => {

      button.addEventListener("click", () => {

        openLegal(button.dataset.legal, button);

      });

    });


  document.getElementById("legal-close")
    .addEventListener("click", () => {

      modal.close();

    });


  /* FECHAR AO CLICAR FORA */

  modal.addEventListener("click", event => {

    const rect = modal.getBoundingClientRect();

    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (event.target === modal && outside) {

      modal.close();

    }

  });


  /* RESTAURAR PÁGINA APÓS FECHAR */

  modal.addEventListener("close", () => {

    document.body.classList.remove("legal-open");

    if (lastTrigger && lastTrigger.getClientRects().length) {

      lastTrigger.focus();

    } else if (floating && !floating.hidden) {

      floating.focus();

    }

  });


  /* ACEITAR COOKIES */

  document.getElementById("cookie-accept")
    .addEventListener("click", () => {

      savePreferences(true);

    });


  /* REJEITAR COOKIES OPCIONAIS */

  document.getElementById("cookie-reject")
    .addEventListener("click", () => {

      savePreferences(false);

    });


  /* =====================================================
     VERIFICAR PRIMEIRO ACESSO
  ===================================================== */

  const preferences = getPreferences();

  banner.hidden = Boolean(preferences);

  if (floating) {

    floating.hidden = !preferences;

  }

})();

/* =====================================================
   PWA — ADICIONAR SITE À TELA INICIAL
===================================================== */

(() => {

  "use strict";

  let deferredPrompt = null;

  const isIOS =
    /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (
      navigator.platform === "MacIntel" &&
      navigator.maxTouchPoints > 1
    );

  const isAndroid =
    /Android/i.test(navigator.userAgent);

  const isMobile = isIOS || isAndroid;

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    navigator.standalone === true;


  /* NÃO EXIBIR DENTRO DO APP INSTALADO */

  if (!isMobile || isStandalone) return;


  /* =====================================================
     TRADUÇÕES
  ===================================================== */

  const translations = {

    pt: {

      title: "Tenha minha arte sempre por perto!",

      description:
        "Salve o Sarah Tattoo na tela inicial do seu celular e acompanhe meu portfólio, novidades e agenda.",

      button: "Adicionar à tela inicial",

      close: "Fechar aviso",

      ios:
        "Abra o site no Safari, toque em Compartilhar e selecione Adicionar à Tela de Início. Ative Abrir como App da Web, se disponível, e confirme.",

      android:
        "Abra o site no Chrome, toque nos três pontinhos e selecione Instalar app ou Adicionar à tela inicial."

    },

    en: {

      title: "Keep my art close to you!",

      description:
        "Add Sarah Tattoo to your home screen and keep up with my portfolio, news and availability.",

      button: "Add to home screen",

      close: "Close notification",

      ios:
        "Open the website in Safari, tap Share and select Add to Home Screen. Enable Open as Web App if available, then confirm.",

      android:
        "Open the website in Chrome, tap the three-dot menu and select Install app or Add to Home screen."

    },

    es: {

      title: "¡Ten mi arte siempre cerca de ti!",

      description:
        "Añade Sarah Tattoo a la pantalla de inicio de tu móvil y descubre mi portafolio, novedades y disponibilidad.",

      button: "Añadir a la pantalla de inicio",

      close: "Cerrar aviso",

      ios:
        "Abre el sitio en Safari, pulsa Compartir y selecciona Añadir a la pantalla de inicio. Activa Abrir como app web si está disponible y confirma.",

      android:
        "Abre el sitio en Chrome, pulsa el menú de tres puntos y selecciona Instalar aplicación o Añadir a la pantalla de inicio."

    }

  };


  const lang = (document.documentElement.lang || "pt")
    .toLowerCase()
    .split("-")[0];

  const t = translations[lang] || translations.pt;

  const storageKey = "sarah-install-dismissed";


  /* =====================================================
     CAPTURAR SOLICITAÇÃO DE INSTALAÇÃO
  ===================================================== */

  window.addEventListener("beforeinstallprompt", event => {

    event.preventDefault();

    deferredPrompt = event;

  });


  /* =====================================================
     CONTROLE DE EXIBIÇÃO
  ===================================================== */

  function wasDismissed() {

    try {

      return sessionStorage.getItem(storageKey) === "true";

    } catch {

      return false;

    }

  }


  function hideBanner() {

    document.getElementById("pwa-install-banner")?.remove();

    try {

      sessionStorage.setItem(storageKey, "true");

    } catch {

      // Continua funcionando sem armazenamento.

    }

  }


  /* =====================================================
     CRIAR AVISO DE INSTALAÇÃO
  ===================================================== */

  function showInstallBanner() {

    if (wasDismissed()) return;

    if (document.getElementById("pwa-install-banner")) return;

    const banner = document.createElement("aside");

    banner.id = "pwa-install-banner";

    banner.className = "pwa-install-banner";

    banner.innerHTML = `

      <button
        type="button"
        class="pwa-install-close"
        aria-label="${t.close}">
        &times;
      </button>

      <div class="pwa-install-content">

        <img
          src="/assets/images/icon-192.png"
          alt=""
          width="56"
          height="56">

        <div>

          <h3>${t.title}</h3>

          <p>${t.description}</p>

        </div>

      </div>

      <button
        type="button"
        class="pwa-install-button">
        ${t.button}
      </button>

      <p
        class="pwa-install-instructions"
        aria-live="polite"
        hidden>
      </p>

    `;


    /* INSERIR APÓS A HERO OU ANTES DO RODAPÉ */

    const hero = document.querySelector(".hero");

    const footer = document.querySelector("footer");

    if (hero) {

      hero.insertAdjacentElement("afterend", banner);

    } else if (footer) {

      footer.before(banner);

    } else {

      document.body.appendChild(banner);

    }


    const installButton =
      banner.querySelector(".pwa-install-button");

    const closeButton =
      banner.querySelector(".pwa-install-close");

    const instructions =
      banner.querySelector(".pwa-install-instructions");


    /* BOTÃO FECHAR */

    closeButton.addEventListener("click", hideBanner);


    /* BOTÃO INSTALAR */

    installButton.addEventListener("click", async () => {

      if (deferredPrompt) {

        const promptEvent = deferredPrompt;

        deferredPrompt = null;

        try {

          await promptEvent.prompt();

          const result = await promptEvent.userChoice;

          if (result.outcome === "accepted") {

            hideBanner();

            return;

          }

        } catch (error) {

          console.error("Erro na instalação:", error);

        }

      }


      /* INSTRUÇÕES PARA INSTALAÇÃO MANUAL */

      instructions.textContent =
        isIOS ? t.ios : t.android;

      instructions.hidden = false;

    });

  }


  /* OCULTAR APÓS INSTALAÇÃO */

  window.addEventListener("appinstalled", () => {

    deferredPrompt = null;

    hideBanner();

  });


  /* INICIALIZAÇÃO */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      showInstallBanner
    );

  } else {

    showInstallBanner();

  }

})();