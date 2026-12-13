(() => {
    const STORAGE_KEY = 'cv-theme';
    const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeLabel = document.getElementById('themeLabel');
    const printBtn = document.getElementById('printBtn');

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        if (themeLabel) {
            themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
        }
    }

    const savedTheme = localStorage.getItem(STORAGE_KEY);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(nextTheme);
            localStorage.setItem(STORAGE_KEY, nextTheme);
        });
    }

    if (printBtn) {
        printBtn.addEventListener('click', () => window.print());
    }

    // Copy-to-clipboard for contact details
    document.querySelectorAll('[data-copy]').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.getAttribute('data-copy');
            if (!value) return;
            try {
                await navigator.clipboard.writeText(value);
                btn.textContent = 'Copied';
                btn.classList.add('is-copied');
                setTimeout(() => {
                    btn.textContent = 'Copy';
                    btn.classList.remove('is-copied');
                }, 1800);
            } catch {
                // Fallback if clipboard permission is unavailable
                window.location.href = `mailto:${value}`;
            }
        });
    });

    // Project category filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const experienceBlocks = document.querySelectorAll('.experience-block');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));

            projectCards.forEach((card) => {
                const categories = (card.getAttribute('data-category') || '').split(/\s+/);
                const visible = filter === 'all' || categories.includes(filter);
                card.classList.toggle('is-hidden', !visible);
            });

            experienceBlocks.forEach((block) => {
                const hasVisible = block.querySelector('.project-card:not(.is-hidden)') !== null;
                block.classList.toggle('is-hidden', !hasVisible);
            });
        });
    });
})();
