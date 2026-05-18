(function () {
  "use strict";

  const FALLBACK_IMG =
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80";

  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", function handleImgError() {
      if (this.dataset.fallbackApplied) return;
      this.dataset.fallbackApplied = "1";
      this.src = FALLBACK_IMG;
    });
  });

  const preloader = document.getElementById("preloader");
  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.querySelectorAll(".nav-link");
  const sectionDots = document.querySelectorAll(".section-dot");
  const sections = document.querySelectorAll("section[id]");
  const revealEls = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right");
  const inquiryForm = document.getElementById("inquiryForm");
  const formSuccess = document.getElementById("formSuccess");
  const showcaseVideo = document.getElementById("showcaseVideo");
  const videoPlayBtn = document.getElementById("videoPlayBtn");

  /* Preloader */
  window.addEventListener("load", () => {
    setTimeout(() => preloader?.classList.add("hidden"), 600);
  });

  /* Mobile nav */
  navToggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* Header scroll */
  const onScroll = () => {
    header?.classList.toggle("scrolled", window.scrollY > 60);
    updateActiveNav();
    updateSectionDots();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Active nav & section dots */
  function updateActiveNav() {
    let current = "home";
    const offset = 120;

    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      if (window.scrollY >= top) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href")?.slice(1);
      link.classList.toggle("active", href === current);
    });
  }

  function updateSectionDots() {
    let current = "home";
    const offset = 120;

    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - offset) {
        current = section.id;
      }
    });

    sectionDots.forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.section === current);
    });
  }

  /* Scroll reveal */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* Counter animation */
  const statNums = document.querySelectorAll(".stat-num[data-count]");
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  statNums.forEach((el) => counterObserver.observe(el));

  function animateCounter(el, target) {
    const duration = 2000;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString();
    }

    requestAnimationFrame(tick);
  }

  /* Video play button */
  videoPlayBtn?.addEventListener("click", () => {
    showcaseVideo?.play();
    videoPlayBtn.classList.add("hidden");
  });

  showcaseVideo?.addEventListener("pause", () => {
    if (showcaseVideo.currentTime > 0 && !showcaseVideo.ended) return;
    videoPlayBtn?.classList.remove("hidden");
  });

  showcaseVideo?.addEventListener("ended", () => {
    videoPlayBtn?.classList.remove("hidden");
  });

  /* Inquiry form */
  inquiryForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = inquiryForm.querySelector('button[type="submit"]');
    const inputs = inquiryForm.querySelectorAll("input[required], textarea[required]");
    let valid = true;

    inputs.forEach((input) => {
      input.classList.remove("error");
      if (!input.value.trim()) {
        input.classList.add("error");
        valid = false;
      }
    });

    const email = inquiryForm.querySelector("#email");
    if (email?.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.classList.add("error");
      valid = false;
    }

    if (!valid) return;

    btn?.classList.add("loading");
    btn.disabled = true;

    await new Promise((r) => setTimeout(r, 1500));

    btn?.classList.remove("loading");
    btn.disabled = false;
    inquiryForm.reset();
    formSuccess.hidden = false;

    setTimeout(() => {
      formSuccess.hidden = true;
    }, 5000);
  });

  /* Parallax on video section bg */
  const parallaxBg = document.querySelector(".parallax-bg");
  if (parallaxBg) {
    window.addEventListener(
      "scroll",
      () => {
        const rect = parallaxBg.parentElement.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const shift = (window.scrollY - parallaxBg.parentElement.offsetTop) * 0.15;
          parallaxBg.style.transform = `translateY(${shift}px) scale(1.1)`;
        }
      },
      { passive: true }
    );
  }
})();
