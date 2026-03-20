// Mobile Toggle Menu - Guaranteed Click + Links Work (Desktop Hamburger Hidden via CSS)
document.addEventListener("DOMContentLoaded", function () {
  console.log("🚀 Loading mobile hamburger menu...");

  const hamburger = document.querySelector(".hamburger");
  const headerRight = document.querySelector(".header__right");
  const navLinks = document.querySelectorAll(".header__link");
  const body = document.body;

  if (!hamburger) {
    console.error("❌ Hamburger not found!");
    return;
  }

  console.log("✅ Hamburger found - Ready for mobile clicks!");

  // Hamburger click handler - Bulletproof (CSS shows only on mobile)
  hamburger.onclick = function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    console.log("🎯 MOBILE HAMBURGER CLICKED!");

    hamburger.classList.toggle("active");
    headerRight.classList.toggle("active");
    body.classList.toggle("menu-open");

    if (headerRight.classList.contains("active")) {
      console.log("📱 MENU OPEN - Links ready!");
    } else {
      console.log("📱 MENU CLOSED");
    }
  };

  // Each link closes menu + allows navigation
  navLinks.forEach((link) => {
    link.onclick = function (e) {
      console.log("🔗 LINK OPEN:", this.textContent.trim());
      // Close menu first
      hamburger.classList.remove("active");
      headerRight.classList.remove("active");
      body.classList.remove("menu-open");
      // Link works normally (href="#")
    };
  });

  // Close when clicking outside
  document.onclick = function (e) {
    if (!hamburger.contains(e.target) && !headerRight.contains(e.target)) {
      hamburger.classList.remove("active");
      headerRight.classList.remove("active");
      body.classList.remove("menu-open");
    }
  };

  // NO JS FORCE VISIBILITY - Pure CSS now (desktop hidden, mobile shown)

  // Close menu on resize (always safe)
  window.onresize = function () {
    hamburger.classList.remove("active");
    headerRight.classList.remove("active");
    body.classList.remove("menu-open");
  };

  console.log(
    "🎉 Mobile toggle ready - Desktop hamburger HIDDEN via CSS! Test resize.",
  );
});

// Hero arrows toggle (bonus - works on desktop)
document.querySelectorAll(".hero__arrow").forEach((arrow) => {
  arrow.onclick = function () {
    console.log("Hero arrow clicked:", this.classList);
  };
});
