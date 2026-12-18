document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".qa-item");
    const questions = document.querySelectorAll(".qa-question");
    const navLinks = document.querySelectorAll(".quick-nav a");
    const toggleAllBtn = document.getElementById("toggle-all-btn");
    const themeToggleBtn = document.getElementById("theme-toggle");
    const progressBar = document.getElementById("progress-bar");
    const scrollTopBtn = document.getElementById("scroll-top-btn");

    const setActiveNav = (id) => {
        navLinks.forEach((link) => {
            link.classList.toggle("active-link", link.getAttribute("data-nav") === id);
        });
    };

    const syncToggleAllLabel = () => {
        const allOpen = Array.from(items).every((item) => item.classList.contains("open"));
        toggleAllBtn.textContent = allOpen ? "إغلاق الكل" : "فتح الكل";
        toggleAllBtn.classList.toggle("pressed", allOpen);
    };

    questions.forEach((question) => {
        question.addEventListener("click", () => {
            const item = question.parentElement;
            const toggleIcon = question.querySelector(".q-toggle");

            item.classList.toggle("open");
            toggleIcon.textContent = item.classList.contains("open") ? "-" : "+";
            setActiveNav(item.id);
            syncToggleAllLabel();
        });
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            const targetId = link.getAttribute("data-nav");
            const targetItem = document.getElementById(targetId);
            setActiveNav(targetId);

            if (targetItem && !targetItem.classList.contains("open")) {
                targetItem.classList.add("open");
                const icon = targetItem.querySelector(".q-toggle");
                if (icon) {
                    icon.textContent = "-";
                }
                syncToggleAllLabel();
            }
        });
    });

    toggleAllBtn.addEventListener("click", () => {
        const shouldOpenAll = toggleAllBtn.textContent === "فتح الكل";

        items.forEach((item) => {
            item.classList.toggle("open", shouldOpenAll);
            const icon = item.querySelector(".q-toggle");
            if (icon) {
                icon.textContent = shouldOpenAll ? "-" : "+";
            }
        });

        syncToggleAllLabel();
    });

    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        themeToggleBtn.textContent = isDark ? "الوضع النهاري" : "الوضع الليلي";
        themeToggleBtn.classList.toggle("pressed", isDark);
    });

    const updateScrollState = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        progressBar.style.width = `${progress}%`;

        scrollTopBtn.classList.toggle("visible", scrollTop > 250);

        items.forEach((item) => {
            const rect = item.getBoundingClientRect();
            if (rect.top <= 220 && rect.bottom >= 140) {
                setActiveNav(item.id);
            }
        });
    };

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", updateScrollState);
    updateScrollState();
});