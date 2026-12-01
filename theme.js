(() => {
    const storageKey = 'ruis_theme_mode';
    const choices = ['auto', 'light', 'dark'];
    const root = document.documentElement;
    let mode = 'auto';
    let timer;
    let select;

    function savedMode() {
        try {
            const saved = localStorage.getItem(storageKey);
            return choices.includes(saved) ? saved : 'auto';
        } catch {
            return 'auto';
        }
    }

    function updateTheme() {
        clearTimeout(timer);
        const now = new Date();
        const hour = now.getHours();
        const theme = mode === 'auto' ? (hour >= 19 || hour < 7 ? 'dark' : 'light') : mode;
        root.dataset.theme = theme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101923' : '#f4f6f8');

        if (mode === 'auto' && !document.hidden) {
            // Re-read local time every minute to pick up sleep, clock and time-zone changes.
            timer = setTimeout(updateTheme, 60000 - now.getSeconds() * 1000 - now.getMilliseconds());
        }
    }

    mode = savedMode();
    updateTheme();

    const labels = {
        zh: ['显示模式', '自动', '浅色', '深色'],
        en: ['Appearance', 'Auto', 'Light', 'Dark'],
        ru: ['Оформление', 'Авто', 'Светлая', 'Тёмная'],
        kk: ['Көрініс режимі', 'Авто', 'Ашық', 'Күңгірт'],
        uz: ['Ko‘rinish rejimi', 'Avto', 'Yorug‘', 'Qorong‘i'],
        mn: ['Харагдах горим', 'Автомат', 'Цайвар', 'Бараан'],
        uk: ['Оформлення', 'Авто', 'Світла', 'Темна']
    };

    document.addEventListener('DOMContentLoaded', () => {
        for (const [language, [label, auto, light, dark]] of Object.entries(labels)) {
            Object.assign(translations[language], {
                theme_label: label, theme_auto: auto, theme_light: light, theme_dark: dark
            });
        }
        select = document.getElementById('themeMode');
        select.value = mode;
        select.addEventListener('change', () => {
            mode = select.value;
            try { localStorage.setItem(storageKey, mode); } catch {}
            updateTheme();
        });
        updateTheme();
    });

    document.addEventListener('visibilitychange', updateTheme);
    window.addEventListener('pageshow', updateTheme);
    window.addEventListener('focus', updateTheme);
    window.addEventListener('storage', (event) => {
        if (event.key !== storageKey && event.key !== null) return;
        mode = savedMode();
        if (select) select.value = mode;
        updateTheme();
    });
})();
