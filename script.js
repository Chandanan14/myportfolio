(function () {
        "use strict";

        // ================= AOS ANIMATIONS =================

        const aosElements = document.querySelectorAll(
          "h1, h2, h3, p, img, " +
            ".about-card, " +
            ".current-card, " +
            ".beyond-card, " +
            ".project-card, " +
            ".skills span, " +
            ".buttons a, " +
            ".socials a, " +
            ".contact-buttons a, " +
            ".footer-links a",
        );

        const animations = ["fade-up", "fade-right", "fade-left", "zoom-in"];

        aosElements.forEach((element, index) => {
          if (!element.hasAttribute("data-aos")) {
            element.setAttribute(
              "data-aos",
              animations[index % animations.length],
            );
          }

          if (
            element.classList.contains("about-card") ||
            element.classList.contains("current-card") ||
            element.classList.contains("beyond-card") ||
            element.classList.contains("project-card") ||
            element.classList.contains("skills")
          ) {
            element.setAttribute("data-aos-delay", (index % 5) * 100);
          }
        });

        AOS.init({
          duration: 1000,
          easing: "ease-in-out",
          once: true,
          offset: 120,
          mirror: false,
        });

        // ================= PARTICLES =================

        // Fewer particles on small / low-power screens for smoother scrolling
        const isSmallScreen = window.matchMedia("(max-width: 768px)").matches;

        tsParticles.load("tsparticles", {
          fullScreen: { enable: false },
          fpsLimit: 60,
          particles: {
            number: {
              value: isSmallScreen ? 35 : 80,
              density: { enable: true, area: 800 },
            },
            color: { value: ["#9c27b0", "#d17be7", "#ffffff"] },
            shape: { type: "circle" },
            opacity: { value: 0.5, random: true },
            size: { value: 3, random: true },
            links: {
              enable: true,
              distance: 150,
              color: "#9c27b0",
              opacity: 0.4,
              width: 1,
            },
            move: { enable: true, speed: 1 },
          },
          interactivity: {
            events: {
              onHover: { enable: !isSmallScreen, mode: "grab" },
              onClick: { enable: true, mode: "push" },
            },
            modes: {
              grab: { distance: 180 },
              push: { quantity: 4 },
            },
          },
          detectRetina: true,
        });

        // ================= ACTIVE NAV LINK (IntersectionObserver) =================

        const sections = document.querySelectorAll("section[id], .section[id]");
        const navLinks = document.querySelectorAll(".topbar li");

        if ("IntersectionObserver" in window && sections.length) {
          const navObserver = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  navLinks.forEach((li) => {
                    li.classList.remove("active");
                    const link = li.querySelector("a");
                    if (
                      link &&
                      link.getAttribute("href") === "#" + entry.target.id
                    ) {
                      li.classList.add("active");
                    }
                  });
                }
              });
            },
            { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
          );

          sections.forEach((section) => navObserver.observe(section));
        }

        // ================= TYPING EFFECT =================

        const text = [
          "Frontend Developer",
          "UI Enthusiast",
          "React Native Developer",
          "Creative Coder",
        ];

        let textIndex = 0;
        let charIndex = 0;
        let deleting = false;

        const typing = document.getElementById("typing");

        function typeEffect() {
          const current = text[textIndex];

          if (!deleting) {
            typing.textContent = current.substring(0, charIndex++);

            if (charIndex > current.length) {
              deleting = true;
              setTimeout(typeEffect, 1200);
              return;
            }
          } else {
            typing.textContent = current.substring(0, charIndex--);

            if (charIndex < 0) {
              deleting = false;
              textIndex = (textIndex + 1) % text.length;
            }
          }

          setTimeout(typeEffect, deleting ? 50 : 100);
        }

        typeEffect();

        // ================= UNIFIED SCROLL HANDLER (progress bar + navbar shrink + back-to-top) =================

        const progressBar = document.getElementById("progress-bar");
        const navbar = document.querySelector(".topbar");
        const backToTop = document.getElementById("backToTop");

        let ticking = false;

        function onScroll() {
          const scrollTop = window.scrollY;
          const pageHeight =
            document.documentElement.scrollHeight - window.innerHeight;
          const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;

          progressBar.style.width = progress + "%";

          navbar.classList.toggle("scrolled", scrollTop > 50);
          backToTop.classList.toggle("show", scrollTop > 400);

          ticking = false;
        }

        window.addEventListener(
          "scroll",
          () => {
            if (!ticking) {
              window.requestAnimationFrame(onScroll);
              ticking = true;
            }
          },
          { passive: true },
        );

        onScroll();

        backToTop.addEventListener("click", () => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        });

        // ================= CURSOR GLOW (desktop only) =================

        const cursor = document.querySelector(".cursor-glow");
        const hasFinePointer = window.matchMedia(
          "(hover: hover) and (pointer: fine)",
        ).matches;

        if (hasFinePointer) {
          document.addEventListener(
            "mousemove",
            (e) => {
              cursor.style.left = e.clientX + "px";
              cursor.style.top = e.clientY + "px";
            },
            { passive: true },
          );

          const hoverItems = document.querySelectorAll(
            "a, button, .about-card, .project-card, .current-card, .beyond-card",
          );

          hoverItems.forEach((item) => {
            item.addEventListener("mouseenter", () => {
              cursor.style.width = "55px";
              cursor.style.height = "55px";
              cursor.style.background = "rgba(180,140,255,.22)";
            });

            item.addEventListener("mouseleave", () => {
              cursor.style.width = "28px";
              cursor.style.height = "28px";
              cursor.style.background = "rgba(180,140,255,.35)";
            });
          });
        }

        // ================= LOADER =================

        window.addEventListener("load", () => {
          const loader = document.querySelector(".loader");
          const fill = document.querySelector(".loading-fill");

          let progress = 0;

          const interval = setInterval(() => {
            progress++;
            fill.style.width = progress + "%";

            if (progress >= 100) {
              clearInterval(interval);

              setTimeout(() => {
                loader.classList.add("hide");
                setTimeout(() => loader.remove(), 800);
              }, 500);
            }
          }, 35); // 35ms x 100 ~= 3.5 seconds
        });

        // ================= MOBILE MENU (fixed: closes on link click, outside click, Escape, and resize) =================

        const menuToggle = document.querySelector(".menu-toggle");
        const navMenu = document.querySelector(".nav-links");
        const menuIcon = menuToggle.querySelector("i");

        function openMenu() {
          navMenu.classList.add("active");
          menuToggle.setAttribute("aria-expanded", "true");
          menuIcon.classList.remove("bi-list");
          menuIcon.classList.add("bi-x-lg");
          document.body.classList.add("menu-open");
        }

        function closeMenu() {
          navMenu.classList.remove("active");
          menuToggle.setAttribute("aria-expanded", "false");
          menuIcon.classList.remove("bi-x-lg");
          menuIcon.classList.add("bi-list");
          document.body.classList.remove("menu-open");
        }

        menuToggle.addEventListener("click", (e) => {
          e.stopPropagation();
          if (navMenu.classList.contains("active")) {
            closeMenu();
          } else {
            openMenu();
          }
        });

        document.querySelectorAll(".nav-links a").forEach((link) => {
          link.addEventListener("click", closeMenu);
        });

        // Close when tapping/clicking outside the open menu
        document.addEventListener("click", (e) => {
          if (
            navMenu.classList.contains("active") &&
            !navMenu.contains(e.target) &&
            !menuToggle.contains(e.target)
          ) {
            closeMenu();
          }
        });

        // Close on Escape key
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && navMenu.classList.contains("active")) {
            closeMenu();
          }
        });

        // Close automatically if the viewport is resized back to desktop width
        window.addEventListener("resize", () => {
          if (window.innerWidth > 768 && navMenu.classList.contains("active")) {
            closeMenu();
          }
        });
      })();


      document.addEventListener("click", (e) => {
    if (
        !navMenu.contains(e.target) &&
        !menuToggle.contains(e.target)
    ) {
        navMenu.classList.remove("active");
    }
});