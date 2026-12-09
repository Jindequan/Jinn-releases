(() => {
  const toggle = document.querySelector("#lang-toggle");
  const translations = document.querySelectorAll("[data-en][data-zh]");
  const imageTranslations = document.querySelectorAll("[data-alt-en][data-alt-zh]");
  const description = document.querySelector('meta[name="description"]');
  const copy = {
    en: {
      title: "Jinn — Local-first Desktop AI Workspace for macOS",
      description:
        "Jinn is a local-first desktop AI workspace for macOS. Bring conversations, tasks, tools, and email into one place — with your data and credentials stored on your Mac.",
    },
    zh: {
      title: "Jinn — 本地优先的 macOS 桌面 AI 工作台",
      description:
        "Jinn 是一款本地优先的 macOS 桌面 AI 工作台。把对话、任务、工具和邮件放在一起，工作数据与凭据保存在你的 Mac 上。",
    },
  };

  function setLanguage(lang) {
    const chosen = lang === "zh" ? "zh" : "en";
    document.documentElement.lang = chosen === "zh" ? "zh-CN" : "en";
    for (const element of translations) element.textContent = element.dataset[chosen];
    for (const image of imageTranslations) {
      image.alt = image.dataset[chosen === "zh" ? "altZh" : "altEn"];
    }
    document.title = copy[chosen].title;
    if (description) description.content = copy[chosen].description;
    if (toggle) {
      toggle.textContent = chosen === "zh" ? "EN" : "中文";
      toggle.setAttribute("aria-label", chosen === "zh" ? "Switch to English" : "切换至中文");
      toggle.setAttribute("aria-pressed", chosen === "zh" ? "true" : "false");
    }
    try {
      localStorage.setItem("jinn-site-language", chosen);
    } catch {
      /* Storage can be unavailable in private windows; the toggle still works for this page. */
    }
    const next = new URL(window.location.href);
    if (chosen === "zh") next.searchParams.set("lang", "zh");
    else next.searchParams.delete("lang");
    history.replaceState(null, "", next.pathname + next.search + next.hash);
  }

  let saved = null;
  try {
    saved = localStorage.getItem("jinn-site-language");
  } catch {
    saved = null;
  }
  const requested = new URLSearchParams(location.search).get("lang");
  // English is the default for every first visit. A saved choice or an explicit ?lang=zh
  // is the only thing that switches the page, so reviewers and new visitors always land
  // on the English version.
  const initial = requested === "zh" || requested === "en" ? requested : saved === "zh" ? "zh" : "en";
  setLanguage(initial);
  toggle?.addEventListener("click", () => setLanguage(document.documentElement.lang === "en" ? "zh" : "en"));
})();
