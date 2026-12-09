/* ==========================================================================
   Main Interactions — Studio AKASHI Remodel Official
   Vanilla ES6+ | Exponential Damping damp(k,dt), Underdamped Spring (ζ=0.64),
   Velocity-Linked Stretch (+24%/-8%), Dock-Style Refractive Lens, Magnetic CTA,
   Odometer Digits (60ms stagger), Polarizing Watermark Reveal, Accessible UI
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js-ready");

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

  /* ------------------------------------------------------------------------
     0. Physics Helpers — Exponential Damping & Underdamped Spring (ζ = 0.64)
     ------------------------------------------------------------------------ */
  function damp(k, dt) {
    return 1 - Math.exp(-k * Math.min(dt, 0.05));
  }

  function stepSpring(state, target, stiffness, zeta, dt) {
    const cDt = Math.min(dt, 0.05);
    const damping = 2 * zeta * Math.sqrt(stiffness);
    const accel = (target - state.pos) * stiffness - state.vel * damping;
    state.vel += accel * cDt;
    state.pos += state.vel * cDt;
    return state.pos;
  }

  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  /* ------------------------------------------------------------------------
     1. Inject Optical SVG Filter Defs & Polarizing Watermark Stage
     ------------------------------------------------------------------------ */
  function mountOpticalLayers() {
    if (!document.getElementById("akashi-glass-refract")) {
      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("class", "svg-optical-defs");
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML =
        '<defs>' +
          '<filter id="akashi-glass-refract" x="-10%" y="-10%" width="120%" height="120%">' +
            '<feTurbulence type="fractalNoise" baseFrequency="0.014 0.022" numOctaves="2" seed="7" result="noise"/>' +
            '<feDisplacementMap in="SourceGraphic" in2="noise" scale="3.5" xChannelSelector="R" yChannelSelector="G" result="refracted"/>' +
            '<feOffset in="refracted" dx="0.6" dy="0" result="rShift"/>' +
            '<feOffset in="refracted" dx="-0.6" dy="0" result="bShift"/>' +
            '<feColorMatrix in="rShift" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.25 0" result="rCh"/>' +
            '<feColorMatrix in="bShift" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 0.25 0" result="bCh"/>' +
            '<feBlend in="refracted" in2="rCh" mode="screen" result="ab1"/>' +
            '<feBlend in="ab1" in2="bCh" mode="screen"/>' +
          '</filter>' +
        '</defs>';
      document.body.prepend(svg);
    }

    if (!document.querySelector(".polarize-stage")) {
      const stage = document.createElement("div");
      stage.className = "polarize-stage";
      stage.setAttribute("aria-hidden", "true");
      stage.innerHTML =
        '<div class="polarize-watermark-base"></div>' +
        '<div class="polarize-watermark-reveal"></div>' +
        '<div class="polarize-lens-ring"></div>';
      document.body.prepend(stage);
    }
  }

  mountOpticalLayers();

  /* ------------------------------------------------------------------------
     2. Polarizing Watermark Reveal (Pointer-Tracking + 5.5s Autonomous Orbit)
     ------------------------------------------------------------------------ */
  const polarizeStage = document.querySelector(".polarize-stage");
  if (polarizeStage && !prefersReduced) {
    let targetX = window.innerWidth * 0.62;
    let targetY = window.innerHeight * 0.36;
    let curX = targetX;
    let curY = targetY;
    let lastPointerTime = 0;
    let lastFrame = performance.now();

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "mouse" || e.pointerType === "pen") {
          targetX = e.clientX;
          targetY = e.clientY;
          lastPointerTime = performance.now();
        }
      },
      { passive: true }
    );

    function animatePolarize(now) {
      const dt = Math.max((now - lastFrame) / 1000, 0.001);
      lastFrame = now;

      // Autonomous 5.5s periodic lens glide on touch devices or when mouse is idle
      if (isTouchDevice || now - lastPointerTime > 3200) {
        const phase = ((now / 1000) / 5.5) * Math.PI * 2;
        const w = window.innerWidth;
        const h = window.innerHeight;
        targetX = w * (0.5 + 0.34 * Math.cos(phase));
        targetY = h * (0.42 + 0.24 * Math.sin(phase * 1.0));
      }

      const factor = damp(9.5, dt);
      curX += (targetX - curX) * factor;
      curY += (targetY - curY) * factor;

      polarizeStage.style.setProperty("--px", `${curX.toFixed(1)}px`);
      polarizeStage.style.setProperty("--py", `${curY.toFixed(1)}px`);

      requestAnimationFrame(animatePolarize);
    }

    requestAnimationFrame(animatePolarize);
  }

  /* ------------------------------------------------------------------------
     3. Opening Entrance Trigger (Immediate paint, zero blocking splash)
     ------------------------------------------------------------------------ */
  function triggerEntrance() {
    if (prefersReduced) {
      root.classList.add("is-loaded");
      return;
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.add("is-loaded");
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", triggerEntrance, { once: true });
  } else {
    triggerEntrance();
  }

  /* ------------------------------------------------------------------------
     4. Dock-Style Refractive Lens (Header Nav & Mobile Floating Bar)
        Underdamped Spring (ζ = 0.64) + Velocity-Linked Stretch (+24% / -8%)
     ------------------------------------------------------------------------ */
  function initDockLens(containerSelector, itemSelector, activeSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const items = Array.from(container.querySelectorAll(itemSelector));
    if (items.length === 0) return;

    let lens = container.querySelector(".dock-lens");
    if (!lens) {
      lens = document.createElement("span");
      lens.className = "dock-lens";
      lens.setAttribute("aria-hidden", "true");
      container.prepend(lens);
    }

    const defaultItem = container.querySelector(activeSelector);
    let activeItem = defaultItem;

    const xSpring = { pos: 0, vel: 0 };
    const wSpring = { pos: 0, vel: 0 };
    let targetX = 0;
    let targetW = 0;
    let initialized = false;
    let animating = false;
    let lastTime = performance.now();

    function measureItem(el) {
      const cRect = container.getBoundingClientRect();
      const iRect = el.getBoundingClientRect();
      return {
        x: iRect.left - cRect.left,
        w: iRect.width
      };
    }

    function syncTo(el, immediate) {
      if (!el) {
        lens.classList.remove("is-active");
        return;
      }
      const m = measureItem(el);
      if (m.w <= 0) return;
      targetX = m.x;
      targetW = m.w;
      lens.classList.add("is-active");

      if (immediate || prefersReduced || !initialized) {
        xSpring.pos = targetX;
        xSpring.vel = 0;
        wSpring.pos = targetW;
        wSpring.vel = 0;
        initialized = true;
        lens.style.width = `${wSpring.pos.toFixed(1)}px`;
        lens.style.transform = `translate3d(${xSpring.pos.toFixed(1)}px, 0, 0) scale(1, 1)`;
        return;
      }

      if (!animating) {
        animating = true;
        lastTime = performance.now();
        requestAnimationFrame(tick);
      }
    }

    function tick(now) {
      const dt = Math.max((now - lastTime) / 1000, 0.001);
      lastTime = now;

      // Underdamped spring: stiffness 260, zeta 0.64 (within 0.59-0.71)
      stepSpring(xSpring, targetX, 260, 0.64, dt);
      stepSpring(wSpring, targetW, 280, 0.66, dt);

      // Velocity-linked stretch: max +24% X / -8% Y
      const speedNorm = clamp(Math.abs(xSpring.vel) / 1400, 0, 1);
      const scaleX = 1 + 0.24 * speedNorm;
      const scaleY = 1 - 0.08 * speedNorm;

      lens.style.width = `${Math.max(wSpring.pos, 24).toFixed(1)}px`;
      lens.style.transform =
        `translate3d(${xSpring.pos.toFixed(1)}px, 0, 0) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;

      const settled =
        Math.abs(targetX - xSpring.pos) < 0.25 &&
        Math.abs(xSpring.vel) < 1.5 &&
        Math.abs(targetW - wSpring.pos) < 0.25 &&
        Math.abs(wSpring.vel) < 1.5;

      if (settled) {
        lens.style.width = `${targetW.toFixed(1)}px`;
        lens.style.transform = `translate3d(${targetX.toFixed(1)}px, 0, 0) scale(1, 1)`;
        animating = false;
      } else {
        requestAnimationFrame(tick);
      }
    }

    items.forEach((item) => {
      item.addEventListener("pointerenter", () => {
        activeItem = item;
        items.forEach((i) => i.classList.toggle("is-lens-hovered", i === item));
        syncTo(item, false);
      });

      item.addEventListener("focus", () => {
        activeItem = item;
        syncTo(item, false);
      });
    });

    container.addEventListener("pointerleave", () => {
      items.forEach((i) => i.classList.remove("is-lens-hovered"));
      activeItem = defaultItem;
      syncTo(defaultItem, false);
    });

    window.addEventListener(
      "resize",
      () => {
        syncTo(activeItem, true);
      },
      { passive: true }
    );

    requestAnimationFrame(() => syncTo(defaultItem, true));
  }

  initDockLens(".header-nav-list", ".nav-link", '.nav-link[aria-current="page"]');

  /* ------------------------------------------------------------------------
     5. Magnetic CTA Buttons (Damped Attraction + Specular Light Sheen)
     ------------------------------------------------------------------------ */
  function initMagneticButtons() {
    if (prefersReduced || isTouchDevice) return;

    const buttons = document.querySelectorAll(".btn-primary, .btn-light, .header-cta");
    buttons.forEach((btn) => {
      const state = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, active: false, raf: 0, last: 0 };

      function run(now) {
        const dt = Math.max((now - state.last) / 1000, 0.001);
        state.last = now;

        const prevX = state.x;
        const f = damp(14, dt);
        state.x += (state.tx - state.x) * f;
        state.y += (state.ty - state.y) * f;

        const velX = (state.x - prevX) / Math.max(dt, 0.008);
        const stretch = clamp(Math.abs(velX) / 260, 0, 1);
        const sx = 1 + 0.04 * stretch;
        const sy = 1 - 0.02 * stretch;

        btn.style.transform = `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;

        if (state.active || Math.abs(state.tx - state.x) > 0.08 || Math.abs(state.ty - state.y) > 0.08) {
          state.raf = requestAnimationFrame(run);
        } else {
          btn.style.transform = "";
          state.raf = 0;
        }
      }

      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        btn.style.setProperty("--mx", `${relX.toFixed(1)}px`);
        btn.style.setProperty("--my", `${relY.toFixed(1)}px`);
        btn.style.setProperty("--sheen-opacity", "1");

        const normX = (relX / rect.width - 0.5) * 2;
        const normY = (relY / rect.height - 0.5) * 2;
        state.tx = normX * 5.5;
        state.ty = normY * 3.5;
        state.active = true;

        if (!state.raf) {
          state.last = performance.now();
          state.raf = requestAnimationFrame(run);
        }
      });

      btn.addEventListener("pointerleave", () => {
        btn.style.setProperty("--sheen-opacity", "0");
        state.tx = 0;
        state.ty = 0;
        state.active = false;
        if (!state.raf) {
          state.last = performance.now();
          state.raf = requestAnimationFrame(run);
        }
      });
    });
  }

  initMagneticButtons();

  /* ------------------------------------------------------------------------
     6. Scroll Progress Bar, Sticky Header, Floating Bar & Damped Parallax
     ------------------------------------------------------------------------ */
  const header = document.querySelector("[data-site-header]");
  const floatingBar = document.querySelector("[data-floating-bar]");
  const footer = document.querySelector(".site-footer");
  const progressBar = document.querySelector("[data-scroll-progress]");
  const parallaxTargets = Array.from(document.querySelectorAll("[data-parallax]"));

  let scrollTicking = false;

  function updateScrollEffects() {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar && docHeight > 0) {
      const ratio = clamp(y / docHeight, 0, 1);
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    if (header && header.classList.contains("site-header--overlay")) {
      header.classList.toggle("is-scrolled", y > 36);
    }

    if (floatingBar) {
      let nearFooter = false;
      if (footer) {
        const rect = footer.getBoundingClientRect();
        nearFooter = rect.top < window.innerHeight - 36;
      }
      floatingBar.classList.toggle("is-visible", y > 260 && !nearFooter);
    }

    if (!prefersReduced && parallaxTargets.length > 0 && y < window.innerHeight * 1.4) {
      parallaxTargets.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.14");
        const offset = Math.round(y * speed * 10) / 10;
        el.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    }
  }

  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollEffects);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateScrollEffects();

  /* ------------------------------------------------------------------------
     7. Mobile Fullscreen Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const drawer = document.querySelector("[data-drawer]");

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !drawer) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
    drawer.classList.toggle("is-open", isOpen);
    drawer.setAttribute("aria-hidden", String(!isOpen));
    document.body.classList.toggle("is-locked", isOpen);
    if (header) header.classList.toggle("is-drawer-open", isOpen);
  }

  if (menuToggle && drawer) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!expanded);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Scroll Reveal (IntersectionObserver + Scroll Fallback)
     ------------------------------------------------------------------------ */
  const revealTargets = Array.from(document.querySelectorAll(".reveal, .reveal-left, .reveal-media, .draw-line"));

  function revealVisibleNow() {
    const thresholdY = window.innerHeight * 0.96;
    revealTargets.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        el.classList.add("is-visible");
      }
    });
  }

  if (revealTargets.length > 0) {
    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -4% 0px", threshold: 0.01 }
      );

      revealTargets.forEach((el) => observer.observe(el));
      revealVisibleNow();
      window.addEventListener("scroll", () => requestAnimationFrame(revealVisibleNow), { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     9. Odometer Digit Roll (~60ms stagger per digit)
     ------------------------------------------------------------------------ */
  function buildOdometer(el) {
    if (el.dataset.odoDone === "1") return;
    const rawText = (el.textContent || "").trim();
    if (!/\d/.test(rawText)) return;
    el.dataset.odoDone = "1";

    if (prefersReduced) return;

    const srSpan = document.createElement("span");
    srSpan.className = "sr-only";
    srSpan.textContent = rawText;

    const visualWrap = document.createElement("span");
    visualWrap.className = "odo-wrap";
    visualWrap.setAttribute("aria-hidden", "true");

    let digitIndex = 0;
    const strips = [];

    for (const ch of rawText) {
      if (ch >= "0" && ch <= "9") {
        const targetDigit = parseInt(ch, 10);
        const col = document.createElement("span");
        col.className = "odo-col";

        const strip = document.createElement("span");
        strip.className = "odo-strip";
        strip.style.transitionDelay = `${digitIndex * 60}ms`;

        for (let d = 0; d <= 9; d++) {
          const dEl = document.createElement("span");
          dEl.className = "odo-digit";
          dEl.textContent = String(d);
          strip.appendChild(dEl);
        }

        col.appendChild(strip);
        visualWrap.appendChild(col);
        strips.push({ strip, targetDigit });
        digitIndex++;
      } else {
        const sep = document.createElement("span");
        sep.className = "odo-sep";
        sep.textContent = ch;
        visualWrap.appendChild(sep);
      }
    }

    el.textContent = "";
    el.appendChild(srSpan);
    el.appendChild(visualWrap);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        strips.forEach(({ strip, targetDigit }) => {
          strip.style.transform = `translate3d(0, -${targetDigit * 10}%, 0)`;
        });
      });
    });
  }

  const odometerTargets = Array.from(
    document.querySelectorAll("[data-count-to], .price-amount, .price-monitor-amount")
  );

  if (odometerTargets.length > 0 && !prefersReduced && "IntersectionObserver" in window) {
    const odoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            buildOdometer(entry.target);
            odoObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    odometerTargets.forEach((el) => odoObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     10. Accessible Tabs (Keyboard Arrow Support)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-tabs]").forEach((container) => {
    const tabs = Array.from(container.querySelectorAll('[role="tab"]'));
    const panels = Array.from(container.querySelectorAll('[role="tabpanel"]'));

    function activateTab(targetTab) {
      const targetId = targetTab.getAttribute("aria-controls");
      tabs.forEach((tab) => {
        const active = tab === targetTab;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          const next = tabs[(index + 1) % tabs.length];
          activateTab(next);
          next.focus();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          const prev = tabs[(index - 1 + tabs.length) % tabs.length];
          activateTab(prev);
          prev.focus();
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     11. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-faq-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      btn.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  /* ------------------------------------------------------------------------
     12. Config-Driven Hydration (Profile, Instagram DM & Direct Contact Form)
     ------------------------------------------------------------------------ */
  const cfg = window.STUDIO_AKASHI_CONFIG;
  if (cfg) {
    if (cfg.profile) {
      document.querySelectorAll("[data-profile-name]").forEach((el) => {
        if (cfg.profile.displayName) {
          el.textContent = cfg.profile.displayName;
        }
      });

      document.querySelectorAll("[data-profile-placeholder-note]").forEach((el) => {
        el.hidden = !cfg.profile.isPlaceholderName;
      });

      document.querySelectorAll("[data-profile-img]").forEach((img) => {
        if (cfg.profile.imageSrc) img.src = cfg.profile.imageSrc;
        if (cfg.profile.imageAlt) img.alt = cfg.profile.imageAlt;
      });
    }

    if (cfg.contact) {
      const igUrl =
        typeof cfg.contact.instagramUrl === "string" &&
        /^https?:\/\//i.test(cfg.contact.instagramUrl.trim())
          ? cfg.contact.instagramUrl.trim()
          : "https://www.instagram.com/studioakashijp";
      const igHandle = cfg.contact.instagramHandle || "@studioakashijp";
      const formEndpoint =
        typeof cfg.contact.formEndpoint === "string" &&
        /^https?:\/\//i.test(cfg.contact.formEndpoint.trim())
          ? cfg.contact.formEndpoint.trim()
          : "";

      document.querySelectorAll("[data-instagram-link]").forEach((link) => {
        link.href = igUrl;
      });

      const contactForm = document.querySelector("[data-contact-form]");
      if (contactForm) {
        if (formEndpoint) {
          contactForm.setAttribute("action", formEndpoint);
        }

        const statusEl = contactForm.querySelector("[data-form-status]");
        const submitBtn = contactForm.querySelector("[data-form-submit]");
        const submitLabel = submitBtn ? submitBtn.querySelector("span") : null;
        const defaultBtnText = submitLabel ? submitLabel.textContent : "この内容で送信する";

        const setStatus = (type, message, includeIgLink) => {
          if (!statusEl) return;
          statusEl.hidden = false;
          statusEl.className = `form-status form-status--${type}`;
          statusEl.textContent = message;
          if (includeIgLink) {
            const br = document.createElement("br");
            const a = document.createElement("a");
            a.href = igUrl;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.className = "form-status-link";
            a.textContent = `Instagram DM（${igHandle}）を開く ↗`;
            statusEl.appendChild(br);
            statusEl.appendChild(a);
          }
        };

        contactForm.addEventListener("submit", async (e) => {
          e.preventDefault();

          const fields = [
            { el: contactForm.querySelector('[name="name"]'), label: "お名前" },
            { el: contactForm.querySelector('[name="contact"]'), label: "ご連絡先" },
            { el: contactForm.querySelector('[name="message"]'), label: "ご相談内容" }
          ];

          let firstInvalid = null;
          const missing = [];
          fields.forEach(({ el, label }) => {
            if (!el) return;
            const isEmpty = !el.value.trim();
            el.classList.toggle("is-invalid", isEmpty);
            el.setAttribute("aria-invalid", isEmpty ? "true" : "false");
            if (isEmpty) {
              missing.push(label);
              if (!firstInvalid) firstInvalid = el;
            }
          });

          if (firstInvalid) {
            setStatus("error", `未入力の必須項目があります：${missing.join("・")}`, false);
            firstInvalid.focus();
            return;
          }

          const honeypot = contactForm.querySelector('[name="_gotcha"]');
          if (honeypot && honeypot.value.trim()) {
            contactForm.reset();
            setStatus("success", "お問い合わせを受け付けました。原則24時間以内にご返信いたします。", false);
            return;
          }

          if (!formEndpoint) {
            setStatus(
              "info",
              "現在、問い合わせフォームの受信設定を準備中です。恐れ入りますが、すぐにご連絡いただけるInstagram DMより直接ご相談ください。",
              true
            );
            return;
          }

          if (submitBtn) submitBtn.disabled = true;
          if (submitLabel) submitLabel.textContent = "送信中...";
          setStatus("info", "送信しています。しばらくお待ちください...", false);

          try {
            const res = await fetch(formEndpoint, {
              method: "POST",
              body: new FormData(contactForm),
              headers: { Accept: "application/json" }
            });

            if (res.ok) {
              contactForm.reset();
              setStatus(
                "success",
                "お問い合わせを受け付けました。内容を確認のうえ、原則24時間以内にご返信いたします。",
                false
              );
            } else {
              setStatus(
                "error",
                "送信に失敗しました。時間をおいて再度お試しいただくか、Instagram DMより直接ご連絡ください。",
                true
              );
            }
          } catch (_) {
            setStatus(
              "error",
              "通信エラーが発生しました。ネットワークをご確認のうえ再度お試しいただくか、Instagram DMよりご連絡ください。",
              true
            );
          } finally {
            if (submitBtn) submitBtn.disabled = false;
            if (submitLabel) submitLabel.textContent = defaultBtnText;
          }
        });

        contactForm.querySelectorAll("input, textarea").forEach((el) => {
          el.addEventListener("input", () => {
            if (el.classList.contains("is-invalid") && el.value.trim()) {
              el.classList.remove("is-invalid");
              el.setAttribute("aria-invalid", "false");
            }
          });
        });
      }
    }
  }
})();
