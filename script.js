document.addEventListener("DOMContentLoaded", function () {
    // الوقت
    const timeSpan = document.getElementById("current-time");
    const dateSpan = document.getElementById("current-date");
    const hijriSpan = document.getElementById("current-hijri");

    if (timeSpan && dateSpan && hijriSpan) {
        const formatIsoDate = (date) => {
            const d = String(date.getDate()).padStart(2, "0");
            const m = String(date.getMonth() + 1).padStart(2, "0");
            const y = date.getFullYear();
            return `${y}/${m}/${d}`;
        };

        const hijriFormatter = new Intl.DateTimeFormat("en-US-u-ca-islamic-nu-latn", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        });

        const formatHijri = (date) => {
            const parts = hijriFormatter.formatToParts(date);
            const day = parts.find(p => p.type === "day")?.value || "";
            const month = parts.find(p => p.type === "month")?.value || "";
            const year = parts.find(p => p.type === "year")?.value || "";
            return `${year}/${month}/${day}`;
        };

        const updateTime = () => {
            const now = new Date();
            timeSpan.textContent = now.toLocaleTimeString("en-GB", {
                hour12: false,
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            });

            dateSpan.textContent = formatIsoDate(now);
            hijriSpan.textContent = formatHijri(now);
        };
        updateTime();
        setInterval(updateTime, 1000);
    }

    // زر الطوارئ
    const emergencyBtn = document.getElementById("emergency-btn");
    if (emergencyBtn) {
        emergencyBtn.addEventListener("click", () => {
            alert(
                "في حالة الطوارئ داخل الكلية:\n" +
                "1- ابقَ هادئًا.\n" +
                "2- أبلغ أقرب عضو من الفريق.\n" +
                "3- اتصل بالأرقام الموجودة في صفحة الطوارئ."
            );
        });
    }

    // الثيم
    const themeCheckbox = document.getElementById("theme-checkbox");
    const htmlTag = document.documentElement;

    try {
        const saved = localStorage.getItem("theme");
        if (saved === "dark") {
            htmlTag.classList.add("dark");
            if (themeCheckbox) themeCheckbox.checked = true;
        }
    } catch (e) {}

    if (themeCheckbox) {
        themeCheckbox.addEventListener("change", () => {
            if (themeCheckbox.checked) {
                htmlTag.classList.add("dark");
                try { localStorage.setItem("theme", "dark"); } catch (e) {}
            } else {
                htmlTag.classList.remove("dark");
                try { localStorage.setItem("theme", "light"); } catch (e) {}
            }
        });
    }

    // نموذج التواصل
    const contactForm = document.querySelector(".contact-form");
    const msg = document.getElementById("form-message");

    if (contactForm && msg) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            msg.textContent = "تم إرسال البيانات بنجاح.";
            msg.classList.add("show");
            msg.style.display = "block";
            contactForm.reset();
        });
    }

    // تغيير خلفية الهيدر عند التمرير
    const topBar = document.querySelector(".top-bar");
    const handleScroll = () => {
        if (!topBar) return;
        if (window.scrollY > 10) {
            topBar.classList.add("scrolled");
        } else {
            topBar.classList.remove("scrolled");
        }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
});
