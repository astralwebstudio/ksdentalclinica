/* ===================================
   CuraDent — Premium GSAP Animations
   =================================== */

// ---- Lenis Smooth Scrolling ----
const isMobile = window.innerWidth <= 768;
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 1,
  smoothTouch: false,
});

// Register plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ---- Custom Cursor ----
const cursorDot = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");

if (cursorDot && cursorRing && window.innerWidth > 768) {
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top = mouseY + "px";
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = ringX + "px";
    cursorRing.style.top = ringY + "px";
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect on interactive elements
  document.querySelectorAll("a, button, .btn, .service-card, .doctor-card, .testimonial-card").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursorDot.classList.add("hovering");
      cursorRing.classList.add("hovering");
    });
    el.addEventListener("mouseleave", () => {
      cursorDot.classList.remove("hovering");
      cursorRing.classList.remove("hovering");
    });
  });
}

// ---- Scroll Progress Bar ----
const scrollProgress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = (scrollTop / scrollHeight) * 100;
  if (scrollProgress) scrollProgress.style.width = progress + "%";
});

// ---- Back to Top ----
const backToTop = document.getElementById("backToTop");
const bttFill = document.getElementById("bttFill");
const circumference = 2 * Math.PI * 20; // r=20

window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = scrollTop / scrollHeight;

  if (backToTop) {
    backToTop.classList.toggle("visible", scrollTop > 400);
  }
  if (bttFill) {
    bttFill.style.strokeDashoffset = circumference - (progress * circumference);
  }
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    lenis.scrollTo(0, { duration: 1.2 });
  });
}

// ---- Hide bento cards immediately (before preloader) ----
gsap.set(".bento-card", { y: 80, opacity: 0 });

// ---- Preloader ----
window.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");

  // Hide preloader fast and start animations immediately
  gsap.to(preloader, {
    opacity: 0,
    duration: 0.5,
    delay: 0.3,
    onComplete: () => {
      preloader.classList.add("hidden");
      initAnimations();
    },
  });
});

// ---- Navbar Scroll ----
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
});

// ---- Mobile Menu ----
const mobileToggle = document.getElementById("mobileToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (mobileToggle && mobileMenu) {
  mobileToggle.addEventListener("click", () => {
    mobileToggle.classList.toggle("active");
    mobileMenu.classList.toggle("active");
    navbar.classList.toggle("menu-open");
    if (mobileMenu.classList.contains("active")) {
      document.body.style.overflow = "hidden";
      lenis.stop();
    } else {
      document.body.style.overflow = "";
      lenis.start();
    }
  });

  // Close menu when clicking links
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileToggle.classList.remove("active");
      mobileMenu.classList.remove("active");
      navbar.classList.remove("menu-open");
      document.body.style.overflow = "";
      lenis.start();
    });
  });
}

// ---- Main Animations ----
function initAnimations() {
  // Hero entrance
  const heroTL = gsap.timeline({
    defaults: { ease: "power3.out" },
    onComplete: startBentoFloat,
  });

  heroTL
    .from(".hero-title .title-word", {
      y: 60,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
    })
    .from(".title-tooth", {
      scale: 0,
      rotate: -180,
      opacity: 0,
      duration: 0.8,
      ease: "back.out(1.4)",
    }, "-=0.6")
    .to(
      ".bento-card",
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power2.out" },
      "-=0.4"
    )
    .from(".scroll-indicator", { y: 15, opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.3");

  function startBentoFloat() {
    gsap.to(".bento-connect", {
      y: -6,
      duration: 3.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
    gsap.to(".bento-consult", {
      y: -5,
      duration: 3.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
  }

  // ---- HERO SCRUB PARALLAX ----
  gsap.to(".hero-title", {
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: 2,
    },
    y: -60,
    opacity: 0.3,
    scale: 0.97,
  });

  gsap.to(".hero-bento", {
    scrollTrigger: {
      trigger: "#hero",
      start: "20% top",
      end: "bottom top",
      scrub: 2,
    },
    y: -40,
  });

  gsap.to(".hero-blob", {
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: 1.5,
    },
    y: -120,
    scale: 1.2,
  });

  gsap.to(".scroll-indicator", {
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "20% top",
      scrub: 1.5,
    },
    y: -30,
    opacity: 0,
  });

  // Hero blobs slow movement
  gsap.to(".blob-1", {
    x: 60,
    y: 40,
    duration: 10,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });
  gsap.to(".blob-2", {
    x: -50,
    y: -30,
    duration: 8,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });
  gsap.to(".blob-3", {
    x: 30,
    y: -20,
    duration: 12,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });

  // ---- MARQUEE SCRUB SPEED ----
  gsap.to(".marquee-content", {
    scrollTrigger: {
      trigger: "#marquee",
      start: "top bottom",
      end: "bottom top",
      scrub: 1.5,
    },
    x: -100,
  });

  // ---- ABOUT SECTION — Parallax Images ----
  gsap.from("#about .section-tag", {
    scrollTrigger: {
      trigger: "#about",
      start: "top 80%",
    },
    x: -30,
    opacity: 0,
    duration: 1,
    ease: "power2.out",
  });

  gsap.from("#about .section-title", {
    scrollTrigger: {
      trigger: "#about",
      start: "top 80%",
    },
    y: 40,
    opacity: 0,
    duration: 1.2,
    delay: 0.1,
    ease: "power2.out",
  });

  gsap.from(".about-text", {
    scrollTrigger: {
      trigger: ".about-text",
      start: "top 85%",
    },
    y: 25,
    opacity: 0,
    duration: 1,
    ease: "power2.out",
  });

  gsap.from("#about .btn", {
    scrollTrigger: {
      trigger: "#about .btn",
      start: "top 90%",
    },
    y: 20,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
  });

  // Scrub-based parallax on about images
  gsap.from(".about-img-main", {
    scrollTrigger: {
      trigger: ".about-images",
      start: "top 90%",
      end: "top 30%",
      scrub: 2,
    },
    y: 80,
    rotate: 3,
    opacity: 0,
  });

  gsap.from(".about-img-secondary", {
    scrollTrigger: {
      trigger: ".about-images",
      start: "top 85%",
      end: "top 35%",
      scrub: 2,
    },
    y: 60,
    x: -40,
    rotate: -3,
    opacity: 0,
  });

  // About images parallax on scroll through
  gsap.to(".about-img-main img", {
    scrollTrigger: {
      trigger: "#about",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
    y: -40,
    scale: 1.08,
  });

  gsap.to(".about-img-secondary img", {
    scrollTrigger: {
      trigger: "#about",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
    y: -25,
    scale: 1.05,
  });

  // Stats counter animation
  const statNumbers = document.querySelectorAll(".stat-number");
  statNumbers.forEach((el) => {
    const target = parseInt(el.getAttribute("data-count"));
    const suffix = el.textContent.replace(/[0-9]/g, "");

    ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(el, {
          innerText: target,
          duration: 2.5,
          snap: { innerText: 1 },
          ease: "power2.out",
          onUpdate: function () {
            el.textContent = Math.floor(parseFloat(el.textContent)) + suffix;
          },
        });
      },
    });
  });

  gsap.from(".stat-item", {
    scrollTrigger: {
      trigger: ".stats-row",
      start: "top 85%",
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: "back.out(1.4)",
  });

  // ---- SERVICES — Staggered reveal with scrub ----
  gsap.from(".services-header > div", {
    scrollTrigger: {
      trigger: "#services",
      start: "top 75%",
    },
    y: 50,
    opacity: 0,
    duration: 0.9,
  });

  gsap.from(".services-desc", {
    scrollTrigger: {
      trigger: "#services",
      start: "top 75%",
    },
    y: 30,
    opacity: 0,
    duration: 0.7,
    delay: 0.15,
  });

  // Service cards — fast staggered entrance
  gsap.from(".service-card", {
    scrollTrigger: {
      trigger: ".services-grid",
      start: "top 85%",
    },
    y: 40,
    opacity: 0,
    duration: 0.5,
    stagger: 0.08,
    ease: "power2.out",
  });

  // ---- Service card click → prefill appointment form & scroll ----
  document.querySelectorAll(".service-card").forEach((card) => {
    card.style.cursor = "pointer";
    card.addEventListener("click", (e) => {
      e.preventDefault();
      const serviceName = card.querySelector("h3").textContent;
      const textarea = document.querySelector(".appt-form textarea");
      if (textarea) {
        textarea.value = "I would like to inquire about " + serviceName + ".";
      }
      lenis.scrollTo("#appointment", { offset: -80, duration: 1.2 });
    });
  });

  // ---- APPOINTMENT — Image parallax with scrub ----
  gsap.from(".appt-img-wrap", {
    scrollTrigger: {
      trigger: "#appointment",
      start: "top 80%",
      end: "top 40%",
      scrub: 2,
    },
    x: -80,
    opacity: 0,
    rotate: -2,
  });

  // Parallax on appointment image
  gsap.to(".appt-img-wrap img", {
    scrollTrigger: {
      trigger: "#appointment",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
    y: -50,
    scale: 1.1,
  });

  gsap.from(".appt-form-wrap .section-tag", {
    scrollTrigger: {
      trigger: ".appt-form-wrap",
      start: "top 80%",
    },
    x: 40,
    opacity: 0,
    duration: 0.7,
  });

  gsap.from(".appt-form-wrap .section-title", {
    scrollTrigger: {
      trigger: ".appt-form-wrap",
      start: "top 80%",
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    delay: 0.1,
  });

  gsap.from(".form-group", {
    scrollTrigger: {
      trigger: ".appt-form",
      start: "top 85%",
    },
    y: 30,
    opacity: 0,
    duration: 0.5,
    stagger: 0.06,
  });

  // ---- DOCTORS — Scrub-based parallax entrance ----
  gsap.from(".doctors-header", {
    scrollTrigger: {
      trigger: "#doctors",
      start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 0.9,
  });

  // Doctors — fast staggered entrance
  gsap.from(".doctor-card", {
    scrollTrigger: {
      trigger: ".doctors-grid",
      start: "top 85%",
    },
    y: 40,
    opacity: 0,
    duration: 0.5,
    stagger: 0.1,
    ease: "power2.out",
  });

  // ---- TESTIMONIALS — Horizontal slide-in with scrub ----
  gsap.from(".testimonials-header", {
    scrollTrigger: {
      trigger: "#testimonials",
      start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 0.9,
  });

  // Testimonials — fast staggered entrance
  gsap.from(".testimonial-card", {
    scrollTrigger: {
      trigger: ".testimonials-grid",
      start: "top 85%",
    },
    y: 40,
    opacity: 0,
    duration: 0.5,
    stagger: 0.1,
    ease: "power2.out",
    clearProps: "transform",
  });

  // ---- CTA BANNER ----
  gsap.from(".cta-content", {
    scrollTrigger: {
      trigger: "#cta-banner",
      start: "top 85%",
    },
    x: -30,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
  });

  gsap.from("#cta-banner .btn", {
    scrollTrigger: {
      trigger: "#cta-banner",
      start: "top 85%",
    },
    x: 30,
    opacity: 0,
    scale: 0.95,
    duration: 0.6,
    delay: 0.15,
    ease: "power2.out",
  });

  // ---- FOOTER ----
  gsap.from(".footer-brand", {
    scrollTrigger: {
      trigger: "#footer",
      start: "top 90%",
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
  });

  gsap.from(".footer-links", {
    scrollTrigger: {
      trigger: "#footer",
      start: "top 90%",
    },
    y: 40,
    opacity: 0,
    duration: 0.7,
    stagger: 0.1,
  });

  // ---- SECTION TITLE SPLIT TEXT REVEAL ----
  document.querySelectorAll(".section-title").forEach((title) => {
    // Only animate if visible (not inside hidden elements)
    const text = title.innerHTML;
    // Wrap each word in a span for animation
    const words = text.split(/(\s+|<br\s*\/?>)/);
    title.innerHTML = words.map((word) => {
      if (word.match(/^\s+$/) || word.match(/<br\s*\/?>/)) return word;
      return `<span class="word-wrap"><span class="word-inner">${word}</span></span>`;
    }).join("");

    gsap.from(title.querySelectorAll(".word-inner"), {
      scrollTrigger: {
        trigger: title,
        start: "top 85%",
        end: "top 55%",
        scrub: 2,
      },
      y: "100%",
      opacity: 0,
      stagger: 0.04,
    });
  });

  // ---- PARALLAX BACKGROUND DECORATIONS ----
  document.querySelectorAll(".hero-grain").forEach((grain) => {
    gsap.to(grain, {
      scrollTrigger: {
        trigger: grain.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
      y: -50,
    });
  });

  // ---- Magnetic effect on buttons ----
  document.querySelectorAll(".btn, .btn-nav").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.3 });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    });
  });

  // ---- Tilt effect on hero cards ----
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateX = (y - 0.5) * -12;
      const rotateY = (x - 0.5) * 12;
      gsap.to(card, {
        rotateX,
        rotateY,
        duration: 0.4,
        ease: "power2.out",
        transformPerspective: 800,
      });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.8,
        ease: "elastic.out(1, 0.5)",
      });
    });
  });

  // ---- Parallax on hero blobs (mouse) ----
  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    gsap.to(".blob-1", { x: x * 40, y: y * 25, duration: 1.2 });
    gsap.to(".blob-2", { x: x * -25, y: y * -20, duration: 1.2 });
    gsap.to(".blob-3", { x: x * 15, y: y * 10, duration: 1.2 });
  });

  // ---- Marquee pause on hover ----
  const marqueeContent = document.querySelector(".marquee-content");
  if (marqueeContent) {
    marqueeContent.addEventListener("mouseenter", () => {
      marqueeContent.style.animationPlayState = "paused";
    });
    marqueeContent.addEventListener("mouseleave", () => {
      marqueeContent.style.animationPlayState = "running";
    });
  }
}

// ---- Lenis + ScrollTrigger sync ----
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// Override anchor scroll to use Lenis
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const href = anchor.getAttribute("href");
    if (href === "#") return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      lenis.scrollTo(target, { offset: -80, duration: 1.2 });
    }
  });
});

// ---- CUSTOM SELECT DROPDOWN ----
(function () {
  const select = document.getElementById("customSelect");
  const trigger = document.getElementById("selectTrigger");
  const valueEl = document.getElementById("selectValue");
  const optionsList = document.getElementById("selectOptions");
  if (!select || !trigger) return;

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    select.classList.toggle("open");
    // Close datepicker if open
    const dp = document.getElementById("customDatepicker");
    if (dp) dp.classList.remove("open");
  });

  optionsList.querySelectorAll(".custom-select-option").forEach((opt) => {
    opt.addEventListener("click", () => {
      optionsList.querySelectorAll(".custom-select-option").forEach((o) => o.classList.remove("selected"));
      opt.classList.add("selected");
      valueEl.textContent = opt.dataset.value;
      select.classList.remove("open");
    });
  });

  document.addEventListener("click", (e) => {
    if (!select.contains(e.target)) {
      select.classList.remove("open");
    }
  });
})();

// ---- CUSTOM DATEPICKER ----
(function () {
  const picker = document.getElementById("customDatepicker");
  const triggerEl = document.getElementById("datepickerTrigger");
  const dropdown = document.getElementById("datepickerDropdown");
  const monthLabel = document.getElementById("datepickerMonth");
  const daysContainer = document.getElementById("datepickerDays");
  const valueEl = document.getElementById("datepickerValue");
  const hiddenInput = document.getElementById("datepickerInput");
  const prevBtn = document.getElementById("datepickerPrev");
  const nextBtn = document.getElementById("datepickerNext");
  const clearBtn = document.getElementById("datepickerClear");
  const todayBtn = document.getElementById("datepickerToday");
  if (!picker || !triggerEl) return;

  const today = new Date();
  let currentMonth = today.getMonth();
  let currentYear = today.getFullYear();
  let selectedDate = null;

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  function renderCalendar() {
    monthLabel.textContent = monthNames[currentMonth] + " " + currentYear;
    daysContainer.innerHTML = "";

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
      const day = document.createElement("span");
      day.className = "datepicker-day other-month";
      day.textContent = daysInPrevMonth - i;
      daysContainer.appendChild(day);
    }

    // Current month days
    for (let d = 1; d <= daysInMonth; d++) {
      const day = document.createElement("span");
      day.className = "datepicker-day";
      day.textContent = d;

      const isToday = d === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
      if (isToday) day.classList.add("today");

      if (selectedDate && d === selectedDate.getDate() && currentMonth === selectedDate.getMonth() && currentYear === selectedDate.getFullYear()) {
        day.classList.add("selected");
      }

      day.addEventListener("click", () => {
        selectedDate = new Date(currentYear, currentMonth, d);
        const mm = String(currentMonth + 1).padStart(2, "0");
        const dd = String(d).padStart(2, "0");
        valueEl.textContent = mm + "/" + dd + "/" + currentYear;
        valueEl.classList.add("has-value");
        hiddenInput.value = currentYear + "-" + mm + "-" + dd;
        renderCalendar();
        setTimeout(() => picker.classList.remove("open"), 200);
      });

      daysContainer.appendChild(day);
    }

    // Fill remaining cells
    const totalCells = firstDay + daysInMonth;
    const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
    for (let i = 1; i <= remaining; i++) {
      const day = document.createElement("span");
      day.className = "datepicker-day other-month";
      day.textContent = i;
      daysContainer.appendChild(day);
    }
  }

  triggerEl.addEventListener("click", (e) => {
    e.stopPropagation();
    picker.classList.toggle("open");
    // Close select if open
    const cs = document.getElementById("customSelect");
    if (cs) cs.classList.remove("open");
  });

  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    currentMonth--;
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderCalendar();
  });

  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    renderCalendar();
  });

  clearBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    selectedDate = null;
    valueEl.textContent = "mm/dd/yyyy";
    valueEl.classList.remove("has-value");
    hiddenInput.value = "";
    renderCalendar();
  });

  todayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    currentMonth = today.getMonth();
    currentYear = today.getFullYear();
    selectedDate = new Date(today);
    const mm = String(currentMonth + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    valueEl.textContent = mm + "/" + dd + "/" + currentYear;
    valueEl.classList.add("has-value");
    hiddenInput.value = currentYear + "-" + mm + "-" + dd;
    renderCalendar();
    setTimeout(() => picker.classList.remove("open"), 200);
  });

  document.addEventListener("click", (e) => {
    if (!picker.contains(e.target)) {
      picker.classList.remove("open");
    }
  });

  renderCalendar();
})();
