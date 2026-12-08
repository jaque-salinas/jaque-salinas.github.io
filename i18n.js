/* Jaqui Salinas — hub: selector de idioma ES · EN · DE · PT · ZH
   Sin backend: diccionario local + localStorage ('jaqui-lang').
   El español (es) es el idioma base y por defecto. */
(function () {
  var I18N = {
  "es": {
    "meta.title": "Jaqui Salinas — Jaqueline Salinas Zarate | Terapeuta · Seguros · Modelo · Running",
    "nav.pages": "Mis páginas",
    "nav.friends": "Páginas amigas",
    "nav.about": "Sobre mí",
    "nav.contact": "Contacto",
    "kicker": "Jaqueline Salinas Zarate  ·  Puebla · México",
    "hero.quote": "“Soy dueña de mi historia, de mi cuerpo y de mis sueños.”",
    "lead": "Mujer segura, elegante y con propósito: <b>terapeuta</b>, asesora en <b>seguros</b>, <b>modelo</b> y corredora. Cuerpo, mente y patrimonio en las mejores manos.",
    "manifiesto": "Cuatro mundos, <span>una sola mujer</span>: terapia, seguros, modelaje y running.",
    "projects.title": "Todas mis páginas públicas",
    "projects.sub": "Elige por dónde empezamos. Cada página, un mundo distinto, con la misma elegancia.",
    "card.terapeuta.desc": "Psicología y desarrollo personal: terapia individual, de pareja y familiar.",
    "card.terapeuta.btn": "Ir a Terapeuta →",
    "card.seguros.desc": "Auto, retiro, gastos médicos, vida y segubecas. Asesoría personal por WhatsApp.",
    "card.seguros.btn": "Ir a Seguros →",
    "card.modelos.desc": "Modelaje y marketing en movimiento. Sesiones, editorial y marca personal.",
    "card.modelos.btn": "Ir a Modelos →",
    "card.personal.title": "Jaqui Salinas <em>— Página personal</em>",
    "card.personal.desc": "Mi página personal: todo sobre mí en un solo lugar, con elegancia y seguridad.",
    "card.personal.btn": "Ir a mi página personal →",
    "card.running.desc": "Carreras 5K cada mes. Correr juntas, a nuestro ritmo. Para todos los niveles.",
    "card.running.btn": "Ir a Running Club →",
    "repos.btn": "Ver todos mis repositorios públicos en GitHub →",
    "repos.note": "Ahí están también mis repos públicos OpenCommunity y los open-* de referencia, que no son páginas.",
    "about.title": "Sobre mí",
    "about.sub": "Soy Jaqueline Salinas Zarate. En Puebla, México, acompaño a las personas a cuidar su mente con la terapia, su patrimonio con los seguros, y su cuerpo y su imagen con el modelaje y el running. Elegancia y seguridad, en todo lo que hago.",
    "quote.1": "“Florezco a mi manera, con raíces fuertes y alas libres.”",
    "quote.2": "“Mi seguridad no se negocia: visto con propósito y camino con poder.”",
    "quote.3": "“Brillo con luz propia: elegante, segura y sin pedir permiso.”",
    "friends.title": "Páginas amigas",
    "friends.sub": "Personas y proyectos que admiro y que me acompañan.",
    "friend.tec.desc": "Hacker Web Designer, Tec Girl Studio, Puebla MX, estética cyberpunk. Mentora de Jaqui en páginas web.",
    "friend.frank.desc": "Frank Junker (Jack Frank Worthing Junker), Hacker · Filósofo · Coder · Lover, banquero de día, poeta de noche, fintech e IA, .NET / C#.",
    "friend.heber.desc": "Architect @ Red Hat, OpenShift · Kubernetes · DevSecOps.",
    "btn.site": "Sitio →",
    "btn.github": "GitHub →",
    "contact.title": "Contacto",
    "contact.sub": "La forma más rápida de encontrarme es por WhatsApp.",
    "contact.email": "Correo",
    "credit": "Diseño inspirado en <a href=\"https://github.com/tec-girl\" target=\"_blank\" rel=\"noopener\">Tec Girl, mi mentora</a> — Tec Girl Studio, Puebla MX.",
    "footer.line1": "Jaqueline Salinas Zarate — Jaqui Salinas · Puebla, México",
    "footer.credit": "Diseño inspirado en <a href=\"https://github.com/tec-girl\" target=\"_blank\" rel=\"noopener\">Tec Girl, mi mentora</a> · <a href=\"https://github.com/jaque-salinas\" target=\"_blank\" rel=\"noopener\">GitHub — jaque-salinas</a>",
    "alt.avatar": "Jaqueline Salinas Zarate, retrato con blazer a rayas",
    "alt.floral": "Jaqui con blusa floral",
    "alt.blazer": "Jaqui con blazer a rayas",
    "alt.red": "Jaqui con vestido rojo"
  },
  "en": {
    "meta.title": "Jaqui Salinas — Jaqueline Salinas Zarate | Therapist · Insurance · Model · Running",
    "nav.pages": "My pages",
    "nav.friends": "Friend pages",
    "nav.about": "About me",
    "nav.contact": "Contact",
    "kicker": "Jaqueline Salinas Zarate  ·  Puebla · Mexico",
    "hero.quote": "“I own my story, my body, and my dreams.”",
    "lead": "A confident, elegant woman with purpose: <b>therapist</b>, <b>insurance</b> advisor, <b>model</b>, and runner. Body, mind, and assets in the best hands.",
    "manifiesto": "Four worlds, <span>one woman</span>: therapy, insurance, modeling, and running.",
    "projects.title": "All my public pages",
    "projects.sub": "Choose where we start. Each page, a different world, with the same elegance.",
    "card.terapeuta.desc": "Psychology and personal development: individual, couples, and family therapy.",
    "card.terapeuta.btn": "Go to Terapeuta →",
    "card.seguros.desc": "Auto, retirement, medical expenses, life, and education insurance. Personal advice on WhatsApp.",
    "card.seguros.btn": "Go to Seguros →",
    "card.modelos.desc": "Modeling and marketing in motion. Sessions, editorial, and personal branding.",
    "card.modelos.btn": "Go to Modelos →",
    "card.personal.title": "Jaqui Salinas <em>— Personal page</em>",
    "card.personal.desc": "My personal page: everything about me in one place, with elegance and confidence.",
    "card.personal.btn": "Go to my personal page →",
    "card.running.desc": "5K races every month. Running together, at our own pace. For all levels.",
    "card.running.btn": "Go to Running Club →",
    "repos.btn": "See all my public repositories on GitHub →",
    "repos.note": "You'll also find my public OpenCommunity repos and the open-* reference repos there — they aren't pages.",
    "about.title": "About me",
    "about.sub": "I'm Jaqueline Salinas Zarate. In Puebla, Mexico, I help people care for their mind through therapy, their assets through insurance, and their body and image through modeling and running. Elegance and confidence in everything I do.",
    "quote.1": "“I bloom my own way, with strong roots and free wings.”",
    "quote.2": "“My confidence is non-negotiable: I dress with purpose and walk with power.”",
    "quote.3": "“I shine with my own light: elegant, confident, and without asking permission.”",
    "friends.title": "Friend pages",
    "friends.sub": "People and projects I admire and who walk with me.",
    "friend.tec.desc": "Hacker Web Designer, Tec Girl Studio, Puebla MX, cyberpunk aesthetic. Jaqui's mentor in web pages.",
    "friend.frank.desc": "Frank Junker (Jack Frank Worthing Junker), Hacker · Philosopher · Coder · Lover, banker by day, poet by night, fintech and AI, .NET / C#.",
    "friend.heber.desc": "Architect @ Red Hat, OpenShift · Kubernetes · DevSecOps.",
    "btn.site": "Website →",
    "btn.github": "GitHub →",
    "contact.title": "Contact",
    "contact.sub": "The fastest way to reach me is on WhatsApp.",
    "contact.email": "Email",
    "credit": "Design inspired by <a href=\"https://github.com/tec-girl\" target=\"_blank\" rel=\"noopener\">Tec Girl, my mentor</a> — Tec Girl Studio, Puebla MX.",
    "footer.line1": "Jaqueline Salinas Zarate — Jaqui Salinas · Puebla, Mexico",
    "footer.credit": "Design inspired by <a href=\"https://github.com/tec-girl\" target=\"_blank\" rel=\"noopener\">Tec Girl, my mentor</a> · <a href=\"https://github.com/jaque-salinas\" target=\"_blank\" rel=\"noopener\">GitHub — jaque-salinas</a>",
    "alt.avatar": "Jaqueline Salinas Zarate, portrait in a striped blazer",
    "alt.floral": "Jaqui in a floral blouse",
    "alt.blazer": "Jaqui in a striped blazer",
    "alt.red": "Jaqui in a red dress"
  },
  "de": {
    "meta.title": "Jaqui Salinas — Jaqueline Salinas Zarate | Therapeutin · Versicherungen · Model · Running",
    "nav.pages": "Meine Seiten",
    "nav.friends": "Seiten von Freunden",
    "nav.about": "Über mich",
    "nav.contact": "Kontakt",
    "kicker": "Jaqueline Salinas Zarate  ·  Puebla · Mexiko",
    "hero.quote": "„Ich bin die Herrin meiner Geschichte, meines Körpers und meiner Träume.“",
    "lead": "Eine selbstbewusste, elegante Frau mit einem Ziel: <b>Therapeutin</b>, Beraterin für <b>Versicherungen</b>, <b>Model</b> und Läuferin. Körper, Geist und Vermögen in den besten Händen.",
    "manifiesto": "Vier Welten, <span>eine Frau</span>: Therapie, Versicherungen, Modeln und Laufen.",
    "projects.title": "Alle meine öffentlichen Seiten",
    "projects.sub": "Wähle, wo wir anfangen. Jede Seite eine andere Welt – mit derselben Eleganz.",
    "card.terapeuta.desc": "Psychologie und Persönlichkeitsentwicklung: Einzel-, Paar- und Familientherapie.",
    "card.terapeuta.btn": "Zu Terapeuta →",
    "card.seguros.desc": "Auto, Altersvorsorge, Krankenkosten, Leben und Ausbildungsversicherung. Persönliche Beratung per WhatsApp.",
    "card.seguros.btn": "Zu Seguros →",
    "card.modelos.desc": "Modeln und Marketing in Bewegung. Shootings, Editorial und Personal Branding.",
    "card.modelos.btn": "Zu Modelos →",
    "card.personal.title": "Jaqui Salinas <em>— Persönliche Seite</em>",
    "card.personal.desc": "Meine persönliche Seite: alles über mich an einem Ort, mit Eleganz und Selbstbewusstsein.",
    "card.personal.btn": "Zu meiner persönlichen Seite →",
    "card.running.desc": "5-km-Läufe jeden Monat. Gemeinsam laufen, in unserem Tempo. Für alle Level.",
    "card.running.btn": "Zu Running Club →",
    "repos.btn": "Alle meine öffentlichen Repositories auf GitHub ansehen →",
    "repos.note": "Dort findest du auch meine öffentlichen OpenCommunity-Repos und die open-*-Referenz-Repos – das sind keine Seiten.",
    "about.title": "Über mich",
    "about.sub": "Ich bin Jaqueline Salinas Zarate. In Puebla, Mexiko, begleite ich Menschen dabei, ihren Geist durch Therapie, ihr Vermögen durch Versicherungen und ihren Körper und ihr Image durch Modeln und Laufen zu pflegen. Eleganz und Selbstbewusstsein in allem, was ich tue.",
    "quote.1": "„Ich blühe auf meine Weise, mit starken Wurzeln und freien Flügeln.“",
    "quote.2": "„Mein Selbstbewusstsein ist nicht verhandelbar: Ich kleide mich mit Absicht und gehe mit Kraft.“",
    "quote.3": "„Ich strahle aus eigener Kraft: elegant, selbstbewusst und ohne um Erlaubnis zu fragen.“",
    "friends.title": "Seiten von Freunden",
    "friends.sub": "Menschen und Projekte, die ich bewundere und die mich begleiten.",
    "friend.tec.desc": "Hacker Web Designer, Tec Girl Studio, Puebla MX, Cyberpunk-Ästhetik. Jaquis Mentorin für Webseiten.",
    "friend.frank.desc": "Frank Junker (Jack Frank Worthing Junker), Hacker · Philosoph · Coder · Lover, tagsüber Banker, nachts Poet, Fintech und KI, .NET / C#.",
    "friend.heber.desc": "Architekt @ Red Hat, OpenShift · Kubernetes · DevSecOps.",
    "btn.site": "Webseite →",
    "btn.github": "GitHub →",
    "contact.title": "Kontakt",
    "contact.sub": "Am schnellsten erreichst du mich per WhatsApp.",
    "contact.email": "E-Mail",
    "credit": "Design inspiriert von <a href=\"https://github.com/tec-girl\" target=\"_blank\" rel=\"noopener\">Tec Girl, meiner Mentorin</a> — Tec Girl Studio, Puebla MX.",
    "footer.line1": "Jaqueline Salinas Zarate — Jaqui Salinas · Puebla, Mexiko",
    "footer.credit": "Design inspiriert von <a href=\"https://github.com/tec-girl\" target=\"_blank\" rel=\"noopener\">Tec Girl, meiner Mentorin</a> · <a href=\"https://github.com/jaque-salinas\" target=\"_blank\" rel=\"noopener\">GitHub — jaque-salinas</a>",
    "alt.avatar": "Jaqueline Salinas Zarate, Porträt mit gestreiftem Blazer",
    "alt.floral": "Jaqui mit geblümter Bluse",
    "alt.blazer": "Jaqui mit gestreiftem Blazer",
    "alt.red": "Jaqui im roten Kleid"
  },
  "pt": {
    "meta.title": "Jaqui Salinas — Jaqueline Salinas Zarate | Terapeuta · Seguros · Modelo · Corrida",
    "nav.pages": "Minhas páginas",
    "nav.friends": "Páginas amigas",
    "nav.about": "Sobre mim",
    "nav.contact": "Contato",
    "kicker": "Jaqueline Salinas Zarate  ·  Puebla · México",
    "hero.quote": "“Sou dona da minha história, do meu corpo e dos meus sonhos.”",
    "lead": "Mulher segura, elegante e com propósito: <b>terapeuta</b>, consultora de <b>seguros</b>, <b>modelo</b> e corredora. Corpo, mente e patrimônio nas melhores mãos.",
    "manifiesto": "Quatro mundos, <span>uma só mulher</span>: terapia, seguros, modelagem e corrida.",
    "projects.title": "Todas as minhas páginas públicas",
    "projects.sub": "Escolha por onde começamos. Cada página, um mundo diferente, com a mesma elegância.",
    "card.terapeuta.desc": "Psicologia e desenvolvimento pessoal: terapia individual, de casal e familiar.",
    "card.terapeuta.btn": "Ir para Terapeuta →",
    "card.seguros.desc": "Auto, aposentadoria, despesas médicas, vida e seguro educacional. Atendimento pessoal pelo WhatsApp.",
    "card.seguros.btn": "Ir para Seguros →",
    "card.modelos.desc": "Modelagem e marketing em movimento. Ensaios, editorial e marca pessoal.",
    "card.modelos.btn": "Ir para Modelos →",
    "card.personal.title": "Jaqui Salinas <em>— Página pessoal</em>",
    "card.personal.desc": "Minha página pessoal: tudo sobre mim em um só lugar, com elegância e segurança.",
    "card.personal.btn": "Ir para minha página pessoal →",
    "card.running.desc": "Corridas de 5 km todo mês. Correr juntas, no nosso ritmo. Para todos os níveis.",
    "card.running.btn": "Ir para Running Club →",
    "repos.btn": "Ver todos os meus repositórios públicos no GitHub →",
    "repos.note": "Lá também estão meus repositórios públicos OpenCommunity e os open-* de referência, que não são páginas.",
    "about.title": "Sobre mim",
    "about.sub": "Sou Jaqueline Salinas Zarate. Em Puebla, no México, acompanho as pessoas a cuidar da mente com a terapia, do patrimônio com os seguros, e do corpo e da imagem com a modelagem e a corrida. Elegância e segurança em tudo o que faço.",
    "quote.1": "“Floresço do meu jeito, com raízes fortes e asas livres.”",
    "quote.2": "“Minha segurança não se negocia: visto com propósito e caminho com poder.”",
    "quote.3": "“Brilho com luz própria: elegante, segura e sem pedir permissão.”",
    "friends.title": "Páginas amigas",
    "friends.sub": "Pessoas e projetos que admiro e que me acompanham.",
    "friend.tec.desc": "Hacker Web Designer, Tec Girl Studio, Puebla MX, estética cyberpunk. Mentora de Jaqui em páginas web.",
    "friend.frank.desc": "Frank Junker (Jack Frank Worthing Junker), Hacker · Filósofo · Coder · Lover, banqueiro de dia, poeta de noite, fintech e IA, .NET / C#.",
    "friend.heber.desc": "Arquiteto @ Red Hat, OpenShift · Kubernetes · DevSecOps.",
    "btn.site": "Site →",
    "btn.github": "GitHub →",
    "contact.title": "Contato",
    "contact.sub": "A forma mais rápida de me encontrar é pelo WhatsApp.",
    "contact.email": "E-mail",
    "credit": "Design inspirado em <a href=\"https://github.com/tec-girl\" target=\"_blank\" rel=\"noopener\">Tec Girl, minha mentora</a> — Tec Girl Studio, Puebla MX.",
    "footer.line1": "Jaqueline Salinas Zarate — Jaqui Salinas · Puebla, México",
    "footer.credit": "Design inspirado em <a href=\"https://github.com/tec-girl\" target=\"_blank\" rel=\"noopener\">Tec Girl, minha mentora</a> · <a href=\"https://github.com/jaque-salinas\" target=\"_blank\" rel=\"noopener\">GitHub — jaque-salinas</a>",
    "alt.avatar": "Jaqueline Salinas Zarate, retrato com blazer listrado",
    "alt.floral": "Jaqui com blusa floral",
    "alt.blazer": "Jaqui com blazer listrado",
    "alt.red": "Jaqui com vestido vermelho"
  },
  "zh": {
    "meta.title": "Jaqui Salinas — Jaqueline Salinas Zarate | 心理治疗师 · 保险 · 模特 · 跑步",
    "nav.pages": "我的页面",
    "nav.friends": "友情页面",
    "nav.about": "关于我",
    "nav.contact": "联系方式",
    "kicker": "Jaqueline Salinas Zarate  ·  普埃布拉 · 墨西哥",
    "hero.quote": "“我的人生、我的身体、我的梦想，都由我自己做主。”",
    "lead": "自信、优雅、有目标的女性：<b>心理治疗师</b>、<b>保险</b>顾问、<b>模特</b>和跑者。身体、心灵与财富，都交给最值得信赖的人。",
    "manifiesto": "四个世界，<span>同一个女人</span>：心理治疗、保险、模特与跑步。",
    "projects.title": "我的全部公开页面",
    "projects.sub": "选择我们从哪里开始。每个页面都是一个不同的世界，同样的优雅。",
    "card.terapeuta.desc": "心理学与个人成长：个体、伴侣与家庭治疗。",
    "card.terapeuta.btn": "前往 Terapeuta →",
    "card.seguros.desc": "汽车、退休、医疗费用、人寿与教育保险。WhatsApp 一对一咨询。",
    "card.seguros.btn": "前往 Seguros →",
    "card.modelos.desc": "模特与动态营销。拍摄、时尚大片与个人品牌。",
    "card.modelos.btn": "前往 Modelos →",
    "card.personal.title": "Jaqui Salinas <em>— 个人主页</em>",
    "card.personal.desc": "我的个人主页：关于我的一切尽在一处，优雅而自信。",
    "card.personal.btn": "前往我的个人主页 →",
    "card.running.desc": "每月一次 5 公里跑。一起跑步，按自己的节奏。适合所有水平。",
    "card.running.btn": "前往 Running Club →",
    "repos.btn": "查看我在 GitHub 上的全部公开仓库 →",
    "repos.note": "那里还有我的公开仓库 OpenCommunity 和 open-* 参考仓库，它们不是页面。",
    "about.title": "关于我",
    "about.sub": "我是 Jaqueline Salinas Zarate。在墨西哥普埃布拉，我陪伴人们通过心理治疗呵护心灵，通过保险守护财富，通过模特与跑步塑造身体与形象。我所做的一切，都优雅而自信。",
    "quote.1": "“我以自己的方式绽放，根基坚实，羽翼自由。”",
    "quote.2": "“我的自信不容谈判：穿着有目的，行走有力量。”",
    "quote.3": "“我自带光芒：优雅、自信，无需任何人的许可。”",
    "friends.title": "友情页面",
    "friends.sub": "我敬佩并与我同行的人与项目。",
    "friend.tec.desc": "Hacker Web Designer，Tec Girl Studio，普埃布拉 MX，赛博朋克美学。Jaqui 的网页导师。",
    "friend.frank.desc": "Frank Junker（Jack Frank Worthing Junker），Hacker · 哲学家 · Coder · Lover，白天是银行家，夜晚是诗人，金融科技与人工智能，.NET / C#。",
    "friend.heber.desc": "架构师 @ Red Hat，OpenShift · Kubernetes · DevSecOps。",
    "btn.site": "网站 →",
    "btn.github": "GitHub →",
    "contact.title": "联系方式",
    "contact.sub": "最快找到我的方式是 WhatsApp。",
    "contact.email": "邮箱",
    "credit": "设计灵感来自 <a href=\"https://github.com/tec-girl\" target=\"_blank\" rel=\"noopener\">Tec Girl，我的导师</a> — Tec Girl Studio，普埃布拉 MX。",
    "footer.line1": "Jaqueline Salinas Zarate — Jaqui Salinas · 普埃布拉，墨西哥",
    "footer.credit": "设计灵感来自 <a href=\"https://github.com/tec-girl\" target=\"_blank\" rel=\"noopener\">Tec Girl，我的导师</a> · <a href=\"https://github.com/jaque-salinas\" target=\"_blank\" rel=\"noopener\">GitHub — jaque-salinas</a>",
    "alt.avatar": "Jaqueline Salinas Zarate，条纹西装外套肖像",
    "alt.floral": "Jaqui，身着碎花上衣",
    "alt.blazer": "Jaqui，身着条纹西装外套",
    "alt.red": "Jaqui，身着红色连衣裙"
  }
};
  var KEY = 'jaqui-lang';
  var LANGS = ['es', 'en', 'de', 'pt', 'zh'];

  function savedLang() {
    try {
      var l = localStorage.getItem(KEY);
      if (LANGS.indexOf(l) > -1) return l;
    } catch (e) {}
    return 'es';
  }

  function apply(lang) {
    var d = I18N[lang] || I18N.es;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] == null) return;
      if (el.tagName === 'TITLE') { el.textContent = d[k]; }
      else { el.innerHTML = d[k]; }
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-alt');
      if (d[k] != null) el.setAttribute('alt', d[k]);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-placeholder');
      if (d[k] != null) el.setAttribute('placeholder', d[k]);
    });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function setLang(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply(lang);
  }

  function init() {
    apply(savedLang());
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
