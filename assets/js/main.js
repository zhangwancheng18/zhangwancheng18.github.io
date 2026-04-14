document.addEventListener("DOMContentLoaded", () => {
    // Theme setup
    const themeBtn = document.getElementById('theme-toggle');
    const root = document.documentElement;
    
    // Check local storage or system preference
    const storedTheme = localStorage.getItem('theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    let currentTheme = storedTheme || (systemDark ? 'dark' : 'light');
    
    root.setAttribute('data-theme', currentTheme);

    themeBtn.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', currentTheme);
        localStorage.setItem('theme', currentTheme);
    });

    // Language setup
    const langBtn = document.getElementById('lang-toggle');
    let currentLang = localStorage.getItem('lang') || 'en';
    
    const updateLanguage = () => {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (window.langData && window.langData[currentLang] && window.langData[currentLang][key]) {
                el.innerHTML = window.langData[currentLang][key]; // allows html like <br> and <strong>
            }
        });
        
        // Update language button text
        langBtn.textContent = currentLang === 'en' ? 'EN / 中' : '中 / EN';
    };

    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'zh' : 'en';
        localStorage.setItem('lang', currentLang);
        updateLanguage();
    });

    // Initial render
    updateLanguage();
});
