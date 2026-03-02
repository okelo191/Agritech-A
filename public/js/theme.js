// theme.js: manage light/dark mode
document.addEventListener('DOMContentLoaded', function() {
    const toggles = document.querySelectorAll('.theme-toggle');
    const current = localStorage.getItem('theme');

    function applyTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
            toggles.forEach(t => t.checked = true);
        } else {
            document.body.classList.remove('dark-theme');
            toggles.forEach(t => t.checked = false);
        }
    }

    // initialize
    if (current) {
        applyTheme(current);
    } else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(prefersDark ? 'dark' : 'light');
    }

    toggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const theme = this.checked ? 'dark' : 'light';
            applyTheme(theme);
            localStorage.setItem('theme', theme);
        });
    });
});
