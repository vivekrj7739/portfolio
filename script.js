document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");
    const typingText = document.querySelector(".typing-text");
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.querySelector(".theme-icon");
    const scrollProgress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    const skillCards = document.querySelectorAll(".skill-card");
    const statNumbers = document.querySelectorAll(".stat-number");
    const revealElements = document.querySelectorAll(".reveal");
    const sections = document.querySelectorAll("main section[id]");
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    function applyTheme(theme) {
        const isDark = theme === "dark";
        body.classList.toggle("dark-mode", isDark);

        if (themeIcon) {
            themeIcon.textContent = isDark ? "☀️" : "🌙";
        }

        if (themeToggle) {
            themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        }
    }

    const savedTheme = localStorage.getItem("portfolio-theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(savedTheme || (systemPrefersDark ? "dark" : "light"));

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const nextTheme = body.classList.contains("dark-mode") ? "light" : "dark";
            applyTheme(nextTheme);
            localStorage.setItem("portfolio-theme", nextTheme);
        });
    }

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");
            menuBtn.setAttribute("aria-expanded", String(isOpen));
        });
    }

    navItems.forEach((link) => {
        link.addEventListener("click", () => {
            if (navLinks) {
                navLinks.classList.remove("active");
            }

            if (menuBtn) {
                menuBtn.setAttribute("aria-expanded", "false");
            }
        });
    });

    const phrases = ["Web Developer", "CSE Student", "Data Analyst", "Software Developer"];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeLoop() {
        if (!typingText) return;

        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 80 : 120;

        if (!isDeleting && charIndex === currentPhrase.length) {
            speed = 1300;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }

        setTimeout(typeLoop, speed);
    }

    typeLoop();

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const id = entry.target.getAttribute("id");
                navItems.forEach((item) => {
                    const isActive = item.getAttribute("href") === `#${id}`;
                    item.classList.toggle("active", isActive);
                });
            });
        },
        { threshold: 0.45 }
    );

    sections.forEach((section) => sectionObserver.observe(section));

    const updateScrollProgress = () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;

        if (scrollProgress) {
            scrollProgress.style.width = `${progress}%`;
        }

        if (backToTop) {
            backToTop.classList.toggle("visible", window.scrollY > 420);
        }
    };

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    updateScrollProgress();

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;

            filterButtons.forEach((btn) => btn.classList.toggle("active", btn === button));

            projectCards.forEach((card) => {
                const categories = (card.dataset.category || "").split(" ");
                const showCard = filter === "all" || categories.includes(filter);
                card.classList.toggle("hidden", !showCard);
            });
        });
    });

    const skillObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const skillCard = entry.target;
                const progressBar = skillCard.querySelector(".progress-bar span");
                const level = skillCard.dataset.progress || "0";

                if (progressBar) {
                    progressBar.style.width = `${level}%`;
                }

                skillObserver.unobserve(skillCard);
            });
        },
        { threshold: 0.4 }
    );

    skillCards.forEach((card) => skillObserver.observe(card));

    const animateCounter = (element) => {
        const target = Number(element.dataset.target || 0);
        let current = 0;
        const step = Math.ceil(target / 45);

        const counter = () => {
            current += step;
            if (current >= target) {
                element.textContent = `${target}+`;
                return;
            }
            element.textContent = `${current}+`;
            requestAnimationFrame(counter);
        };

        counter();
    };

    const statsObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            });
        },
        { threshold: 0.5 }
    );

    statNumbers.forEach((number) => statsObserver.observe(number));

    if (contactForm) {
        const setStatus = (message, isError = false, isSuccess = false) => {
            if (!formStatus) return;
            formStatus.textContent = message;
            formStatus.classList.remove("error", "success");

            if (isError) {
                formStatus.classList.add("error");
            }

            if (isSuccess) {
                formStatus.classList.add("success");
            }
        };

        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = document.getElementById("name")?.value.trim() || "";
            const email = document.getElementById("email")?.value.trim() || "";
            const subject = document.getElementById("subject")?.value.trim() || "";
            const message = document.getElementById("message")?.value.trim() || "";
            const submitButton = contactForm.querySelector(".submit-btn");

            if (!name || !email || !subject || !message) {
                setStatus("Please fill in all required fields.", true);
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                setStatus("Please enter a valid email address.", true);
                return;
            }

            if (message.length < 20) {
                setStatus("Message must be at least 20 characters long.", true);
                return;
            }

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Sending...";
            }

            setStatus("Sending your message...", false);

            setTimeout(() => {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = "Send Message";
                }

                contactForm.reset();
                setStatus("Thanks! Your message is ready to be connected to a backend or email service.", false, true);
            }, 900);
        });
    }
});