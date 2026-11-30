document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const themeBtn = document.getElementById("theme-toggle");
    const langBtn = document.getElementById("lang-toggle");
    const copyEmailBtn = document.getElementById("copy-email-btn");
    const toastEl = document.getElementById("toast");

    // 1. Theme toggle
    const storedTheme = localStorage.getItem("theme");
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    let currentTheme = storedTheme || (systemDark ? "dark" : "light");
    root.setAttribute("data-theme", currentTheme);

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            currentTheme = currentTheme === "dark" ? "light" : "dark";
            root.setAttribute("data-theme", currentTheme);
            localStorage.setItem("theme", currentTheme);
        });
    }

    // 2. Bilingual i18n
    let currentLang = localStorage.getItem("lang") || "en";

    const updateLanguage = () => {
        const dict = window.langData && window.langData[currentLang];
        if (!dict) return;

        root.setAttribute("lang", currentLang === "zh" ? "zh-CN" : "en");
        if (dict["page.title"]) {
            document.title = dict["page.title"];
        }

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        if (langBtn) {
            langBtn.textContent = currentLang === "en" ? "中文" : "EN";
            langBtn.setAttribute(
                "aria-label",
                currentLang === "en" ? "Switch to Chinese" : "Switch to English"
            );
        }
    };

    if (langBtn) {
        langBtn.addEventListener("click", () => {
            currentLang = currentLang === "en" ? "zh" : "en";
            localStorage.setItem("lang", currentLang);
            updateLanguage();
        });
    }

    updateLanguage();

    // 3. Copy email with toast feedback
    let toastTimer = null;
    const showToast = (message) => {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove("show");
        }, 2200);
    };

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", () => {
            const email = "zhangwc@cau.edu.cn";
            const dict = (window.langData && window.langData[currentLang]) || {};
            const msg = dict["hero.copied"] || `Email copied: ${email}`;

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email).then(
                    () => showToast(msg),
                    () => fallbackCopy(email, msg)
                );
            } else {
                fallbackCopy(email, msg);
            }
        });
    }

    function fallbackCopy(text, msg) {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand("copy");
            showToast(msg);
        } catch (err) {
            window.location.href = `mailto:${text}`;
        }
        document.body.removeChild(textarea);
    }

    // 4. ScrollSpy for navigation links
    const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length > 0) {
        const setActive = (id) => {
            navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
        };

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible.length > 0) {
                    setActive(visible[0].target.id);
                }
            },
            { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
        );

        sections.forEach((section) => observer.observe(section));
    }
});
