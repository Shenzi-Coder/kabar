// ---- بروزرسانی خودکار اخبار داغ هر 30 ثانیه ----
async function refreshHotNews() {
    try {
        const res = await fetch('/api/hot');
        const hot = await res.json();
        const list = document.getElementById('hotList');
        if (!list) return;

        if (hot.length === 0) {
            list.innerHTML = '<li class="empty">هنوز خبر داغی وجود ندارد</li>';
            return;
        }

        list.innerHTML = hot.map((h, i) => `
            <li>
                <a href="/news/${h.slug}">
                    <span class="hot-badge">${i + 1}</span>
                    <span class="hot-text">${h.title}</span>
                    <span class="hot-views">👁 ${h.views}</span>
                </a>
            </li>
        `).join('');
    } catch (e) {
        console.error('خطا در بروزرسانی اخبار داغ:', e);
    }
}

// ---- مدیریت تم (Dark/Light Mode) ----
function initTheme() {
    const toggleBtn = document.getElementById('themeToggle');
    if (!toggleBtn) return;

    // بررسی وضعیت اولیه دکمه بر اساس کلاس روی html
    const isDark = document.documentElement.classList.contains('dark-mode');
    toggleBtn.setAttribute('aria-pressed', isDark);

    toggleBtn.addEventListener('click', () => {
        const root = document.documentElement;
        root.classList.toggle('dark-mode');
        
        const isNowDark = root.classList.contains('dark-mode');
        localStorage.setItem('theme', isNowDark ? 'dark' : 'light');
        toggleBtn.setAttribute('aria-pressed', isNowDark);
    });
}

// ---- انیمیشن ورود کارت‌ها ----
document.addEventListener('DOMContentLoaded', () => {
    initTheme();

    const cards = document.querySelectorAll('.news-card');
    cards.forEach((card, i) => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = 1;
            card.style.transform = 'translateY(0)';
        }, i * 80);
    });

    setInterval(refreshHotNews, 30000);
});
