(() => {
  const toggle = document.querySelector("#lang-toggle");
  const translations = document.querySelectorAll("[data-en][data-zh]");
  const imageTranslations = document.querySelectorAll("[data-alt-en][data-alt-zh]");
  const description = document.querySelector('meta[name="description"]');
  const descriptions = {
    en: "Jinn is a desktop AI workspace for conversations, tasks, tools and agents. See the interface and available beta builds.",
    zh: "Jinn 是一款桌面 AI 工作台，集中管理对话、任务、工具和 Agent。查看产品界面与 Beta 安装包。"
  };
  function setLanguage(lang) {
    const chosen = lang === "zh" ? "zh" : "en";
    document.documentElement.lang = chosen === "zh" ? "zh-CN" : "en";
    for (const element of translations) element.textContent = element.dataset[chosen];
    for (const image of imageTranslations) image.alt = image.dataset[chosen === "zh" ? "altZh" : "altEn"];
    document.title = chosen === "zh" ? "Jinn — 桌面 AI 工作台" : "Jinn — AI desktop workspace";
    if (description) description.content = descriptions[chosen];
    if (toggle) {
      toggle.textContent = chosen === "zh" ? "EN" : "中文";
      toggle.setAttribute("aria-label", chosen === "zh" ? "Switch to English" : "切换至中文");
      toggle.setAttribute("aria-pressed", chosen === "zh" ? "true" : "false");
    }
    try { localStorage.setItem("jinn-site-language", chosen); } catch {}
    const next = new URL(window.location.href);
    if (chosen === "zh") next.searchParams.set("lang", "zh"); else next.searchParams.delete("lang");
    history.replaceState(null, "", next.pathname + next.search + next.hash);
  }
  let saved = null;
  try { saved = localStorage.getItem("jinn-site-language"); } catch {}
  const requested = new URLSearchParams(location.search).get("lang");
  const initial = requested === "zh" || requested === "en" ? requested : (saved === "zh" || saved === "en" ? saved : (navigator.language?.toLowerCase().startsWith("zh") ? "zh" : "en"));
  setLanguage(initial);
  toggle?.addEventListener("click", () => setLanguage(document.documentElement.lang === "en" ? "zh" : "en"));
})();
