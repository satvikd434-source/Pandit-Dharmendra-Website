// ===============================
// Language System
// ===============================

let currentLanguage = localStorage.getItem("language") || "en";

function setLanguage(lang) {
    lang = (lang === "en") ? "en" : "hi";
    currentLanguage = lang;
    localStorage.setItem("language", lang);
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-language-choice]").forEach((button) => {
        button.classList.toggle("active", button.dataset.languageChoice === lang);
        button.setAttribute("aria-pressed", button.dataset.languageChoice === lang ? "true" : "false");
    });

    // Normal Text
    document.querySelectorAll("[data-lang]").forEach((el) => {
        const key = el.dataset.lang;

        if (translations[lang] && translations[lang][key]) {
            if (
    el.tagName === "INPUT" ||
    el.tagName === "TEXTAREA"
) {
    el.value = translations[lang][key];
} else {
    el.innerHTML = translations[lang][key];
}
        }
    });

    // Placeholder Text
    document.querySelectorAll("[data-lang-placeholder]").forEach((el) => {
        const key = el.dataset.langPlaceholder;

        if (translations[lang] && translations[lang][key]) {

            const text = translations[lang][key];

            el.placeholder = "";
            el.setAttribute("placeholder", "");

            setTimeout(() => {
                el.placeholder = text;
                el.setAttribute("placeholder", text);
            }, 10);
        }
    });

    // Input Button Value
    document.querySelectorAll("[data-lang-value]").forEach((el) => {
        const key = el.dataset.langValue;

        if (translations[lang] && translations[lang][key]) {
            el.value = translations[lang][key];
        }
    });

    // Select Options
    document.querySelectorAll("option[data-lang]").forEach((el) => {
        const key = el.dataset.lang;

        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Force Refresh (Android WebView)
    document.querySelectorAll("input, textarea").forEach((el) => {
        const old = el.value;
        el.value = old;
        el.blur();
    });
}

window.addEventListener("load", () => {
    setTimeout(() => {
        setLanguage(currentLanguage);
    }, 500);
});