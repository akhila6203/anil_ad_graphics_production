"use strict";

const page = document.body.dataset.page || "home";

const navigation = [
  ["home", "index.html", "Home"],
  ["about", "about.html", "About"],
  ["work", "services.html", " Services"],
  ["portfolio", "portfolio.php", " Works"],
  // ["work", "work.html", "Work"],
  // ["portfolio", "portfolio.html", "Portfolio"],
  ["videos", "videos.html", "Videos"],
  // ["clients", "clients.html", "Clients"],
  // ["careers", "careers.html", "Careers"],
  ["contact", "contact.html", "Contact"]
];

const icons = {
  facebook: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.7 22v-9h3l.45-3.5H13.7V7.27c0-1.01.28-1.7 1.74-1.7h1.86V2.44c-.32-.04-1.43-.14-2.72-.14-2.69 0-4.53 1.64-4.53 4.66V9.5H7v3.5h3.05v9h3.65Z"/>
    </svg>`,
  instagram: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.3 2h9.4A5.3 5.3 0 0 1 22 7.3v9.4a5.3 5.3 0 0 1-5.3 5.3H7.3A5.3 5.3 0 0 1 2 16.7V7.3A5.3 5.3 0 0 1 7.3 2Zm-.18 2A3.12 3.12 0 0 0 4 7.12v9.76A3.12 3.12 0 0 0 7.12 20h9.76A3.12 3.12 0 0 0 20 16.88V7.12A3.12 3.12 0 0 0 16.88 4H7.12Zm10.63 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/>
    </svg>`,
  linkedin: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.34 7.68A2.34 2.34 0 1 1 5.34 3a2.34 2.34 0 0 1 0 4.68ZM3.32 9.4h4.04V22H3.32V9.4Zm6.48 0h3.87v1.72h.05c.54-1.02 1.86-2.1 3.83-2.1 4.1 0 4.85 2.7 4.85 6.2V22h-4.03v-6.01c0-1.44-.03-3.28-2-3.28-2 0-2.31 1.56-2.31 3.17V22H9.8V9.4Z"/>
    </svg>`,
  youtube: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.55 3.58 12 3.58 12 3.58s-7.55 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.85.5 9.4.5 9.4.5s7.55 0 9.4-.5a3 3 0 0 0 2.1-2.12A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.55 15.55v-7.1L15.82 12l-6.27 3.55Z"/>
    </svg>`,
  pinterest: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.65 19.31c-.09-1.72-.02-3.79.43-5.72l1.29-5.46s-.33-.66-.33-1.64c0-1.54.89-2.69 2-2.69.94 0 1.4.71 1.4 1.56 0 .95-.61 2.37-.92 3.69-.26 1.1.55 2 1.64 2 1.97 0 3.49-2.08 3.49-5.08 0-2.66-1.91-4.52-4.64-4.52-3.16 0-5.02 2.37-5.02 4.82 0 .95.37 1.98.83 2.53.09.11.1.2.08.32l-.31 1.27c-.05.21-.16.25-.37.15-1.38-.64-2.24-2.66-2.24-4.28 0-3.48 2.53-6.68 7.29-6.68 3.83 0 6.81 2.73 6.81 6.38 0 3.8-2.4 6.87-5.72 6.87-1.12 0-2.17-.58-2.53-1.27l-.69 2.62c-.25.96-.92 2.16-1.37 2.89A10 10 0 1 0 12 2Z"/>
    </svg>`,
  threads: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.19 2C6.65 2 3 5.7 3 11.71 3 18.02 6.65 22 12.19 22c4.98 0 8.25-2.62 8.25-6.64 0-2.27-1.08-4.05-3.08-5.1-.16-3.03-2.05-4.82-5.24-4.82-2.18 0-3.93.92-5.06 2.66l1.65 1.13c.77-1.17 1.86-1.78 3.28-1.78 1.7 0 2.78.74 3.16 2.13a10.5 10.5 0 0 0-2.27-.25c-3.06 0-5.13 1.63-5.13 4.05 0 2.22 1.8 3.77 4.37 3.77 2.79 0 4.74-1.63 5.2-4.35.73.67 1.08 1.56 1.08 2.69 0 2.82-2.35 4.47-6.21 4.47-4.34 0-7.14-3.18-7.14-8.25 0-4.82 2.8-7.72 7.14-7.72 3.63 0 6.13 1.91 7.05 5.39l1.98-.53C19.82 4.49 16.64 2 12.19 2Zm-.05 13.2c-1.38 0-2.31-.71-2.31-1.77 0-1.2 1.12-1.99 2.83-1.99.92 0 1.81.16 2.61.47-.12 2.09-1.25 3.29-3.13 3.29Z"/>
    </svg>`,
  location: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/>
    </svg>`,
  whatsapp: `
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16.03 3A12.8 12.8 0 0 0 5.15 22.55L3.3 29l6.6-1.73A12.8 12.8 0 1 0 16.03 3Zm0 23.44c-2.18 0-4.22-.66-5.91-1.8l-.42-.27-3.92 1.03 1.05-3.82-.28-.44a10.64 10.64 0 1 1 9.48 5.3Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59a9.64 9.64 0 0 1-1.78-2.21c-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.07 1.3 3.28c.16.21 2.24 3.42 5.42 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"/>
    </svg>`,
  twitter: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.9 2h3.1l-6.77 7.73L23.2 22h-6.23l-4.88-6.38L6.5 22H3.4l7.24-8.27L2.8 2h6.38l4.4 5.83Zm-1.09 18.17h1.72L7.28 3.75H5.43Z"/>
    </svg>`,
  link: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10.6 13.4a1 1 0 0 1 0-1.4l3-3a1 1 0 1 1 1.4 1.4l-3 3a1 1 0 0 1-1.4 0Zm-3.2 3.2 1.9-1.9a1 1 0 1 0-1.4-1.4l-1.9 1.9a3 3 0 0 1-4.24-4.24l3.5-3.5a3 3 0 0 1 4.24 0 1 1 0 0 0 1.4-1.42 5 5 0 0 0-7.06 0l-3.5 3.5a5 5 0 0 0 7.06 7.06Zm10.6-10.6a5 5 0 0 0-7.06 0l-1.9 1.9a1 1 0 1 0 1.4 1.4l1.9-1.9a3 3 0 0 1 4.24 4.24l-3.5 3.5a3 3 0 0 1-4.24 0 1 1 0 1 0-1.4 1.42 5 5 0 0 0 7.06 0l3.5-3.5a5 5 0 0 0 0-7.06Z"/>
    </svg>`,
    phone: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.72 21 3 13.28 3 3.99a1 1 0 0 1 1-1H7.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.21Z"/>
    </svg>`,

email: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/>
    </svg>`,

};

function navigationLinks(className = "") {
  return navigation
    .map(([key, href, label]) => {
      const active = key === page ? "is-active" : "";
      const current = key === page ? 'aria-current="page"' : "";
      return `<a class="${className} ${active}" href="${href}" ${current}>${label}</a>`;
    })
    .join("");
}

function buildHeader() {
  const target = document.querySelector("[data-site-header]");
  if (!target) return;

  target.innerHTML = `
    <header class="site-header">
      <div class="topbar" aria-label="Anil Ad Graphics contact information">
        <div class="topbar-ticker">
  <div class="topbar-ticker__track">

    <!-- GROUP 1 -->
    <div class="topbar-ticker__group">

      <a
        href="https://www.instagram.com/aniladgraphics/"
        target="_blank"
        rel="noopener"
      >
        Follow @aniladgraphics
      </a>

      <span aria-hidden="true">◆</span>

      <a href="mailto:aniladgraphics@gmail.com">
        Email: aniladgraphics@gmail.com
      </a>

      <span aria-hidden="true">◆</span>

      <a
          href="https://www.google.com/maps/place/Anil+Ad+Graphics/@16.8678553,79.5497962,17z/data=!4m10!1m2!2m1!1s18-1066,+Vasavi+Nagar,+Saraswati+Nagar,+Miryalaguda,+Telangana+508207!3m6!1s0x3a352f73fceb977f:0x2e4d4e01b48068ba!8m2!3d16.8685227!4d79.5527384!15sCkUxOC0xMDY2LCBWYXNhdmkgTmFnYXIsIFNhcmFzd2F0aSBOYWdhciwgTWlyeWFsYWd1ZGEsIFRlbGFuZ2FuYSA1MDgyMDdaQyJBMTggMTA2NiB2YXNhdmkgbmFnYXIgc2FyYXN3YXRpIG5hZ2FyIG1pcnlhbGFndWRhIHRlbGFuZ2FuYSA1MDgyMDeSARBncmFwaGljX2Rlc2lnbmVy4AEA!16s%2Fg%2F11nqydqqvr?authuser=0&entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener"
      >
          Visit: 18-1066, Vasavi Nagar, Saraswati Nagar,
          Miryalaguda, Telangana 508207
      </a>

      <span aria-hidden="true">◆</span>

      <a href="tel:+919985421456">
        Call: +91 9985421456
      </a>

      <span aria-hidden="true">◆</span>

    </div>


    <!-- GROUP 2 - EXACT COPY FOR SEAMLESS LOOP -->
    <div class="topbar-ticker__group" aria-hidden="true">

      <a
        href="https://www.instagram.com/aniladgraphics/"
        tabindex="-1"
      >
        Follow @aniladgraphics
      </a>

      <span aria-hidden="true">◆</span>

      <a href="mailto:aniladgraphics@gmail.com" tabindex="-1">
        Email: aniladgraphics@gmail.com
      </a>

      <span aria-hidden="true">◆</span>

      <a
          href="https://www.google.com/maps/place/Anil+Ad+Graphics/@16.8678553,79.5497962,17z/data=!4m10!1m2!2m1!1s18-1066,+Vasavi+Nagar,+Saraswati+Nagar,+Miryalaguda,+Telangana+508207!3m6!1s0x3a352f73fceb977f:0x2e4d4e01b48068ba!8m2!3d16.8685227!4d79.5527384!15sCkUxOC0xMDY2LCBWYXNhdmkgTmFnYXIsIFNhcmFzd2F0aSBOYWdhciwgTWlyeWFsYWd1ZGEsIFRlbGFuZ2FuYSA1MDgyMDdaQyJBMTggMTA2NiB2YXNhdmkgbmFnYXIgc2FyYXN3YXRpIG5hZ2FyIG1pcnlhbGFndWRhIHRlbGFuZ2FuIDUwODIwN5IBEGdyYXBoaWNfZGVzaWduZXI4AEA!16s%2Fg%2F11nqydqqvr?authuser=0&entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D"
          tabindex="-1"
      >
          Visit: 18-1066, Vasavi Nagar, Saraswati Nagar,
          Miryalaguda, Telangana 508207
      </a>

      <span aria-hidden="true">◆</span>

      <a href="tel:+919985421456" tabindex="-1">
        Call: +91 9985421456
      </a>

      <span aria-hidden="true">◆</span>

    </div>

  </div>
</div>
      </div>

      <div class="navbar">
        <div class="container navbar__inner">
          <a class="brand" href="index.html" aria-label="Anil Ad Graphics home">
            <img src="assets/logo/logo.png" alt="Anil Ad Graphics logo">
            <span class="brand__text">
              <strong>Anil Ad Graphics</strong>
              <small>Creativity For All</small>
            </span>
          </a>

          <nav class="nav-links" aria-label="Primary navigation">
            ${navigationLinks()}
          </nav>

<button type="button" class="button button--primary navbar__cta" id="adminLoginBtn">
    Login
</button>

          <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>

         <div
            class="login-popup"
            id="loginPopup"
            aria-hidden="true"
        >

            <div
                class="login-popup__overlay"
                id="loginPopupOverlay"
            ></div>

            <div
                class="login-popup__box"
                role="dialog"
                aria-modal="true"
                aria-labelledby="loginPopupTitle"
            >

                <button
                    type="button"
                    class="login-popup__close"
                    id="loginPopupClose"
                    aria-label="Close login"
                >
                    ×
                </button>

                <div class="login-popup__header">

                    <span class="login-popup__eyebrow">
                        ADMIN ACCESS
                    </span>

                    <h2 id="loginPopupTitle">
                        Admin Login
                    </h2>

                    <p>
                        Login to manage your portfolio website.
                    </p>

                </div>

                <form
                    id="adminLoginForm"
                    action="admin/login.php"
                    method="POST"
                >

                    <div class="login-field">

                        <label for="adminUsername">
                            Username
                        </label>

                        <input
                            type="text"
                            id="adminUsername"
                            name="username"
                            placeholder="Enter username"
                            autocomplete="username"
                            required
                        >

                    </div>

                    <div class="login-field">

                        <label for="adminPassword">
                            Password
                        </label>

                        <div class="login-password">

                            <input
                                type="password"
                                id="adminPassword"
                                name="password"
                                placeholder="Enter password"
                                autocomplete="current-password"
                                required
                            >

                            <button
                                type="button"
                                id="toggleAdminPassword"
                                class="login-password__toggle"
                            >
                                Show
                            </button>

                        </div>

                    </div>

                    <p
                        class="login-error"
                        id="loginError"
                    ></p>

                    <button
                        type="submit"
                        class="login-submit"
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>


        <nav class="mobile-menu" aria-label="Mobile navigation">
  <div class="mobile-menu__header">
    <span>MENU</span>

    <button
      type="button"
      class="mobile-menu__close"
      aria-label="Close navigation"
    >
      ×
    </button>
  </div>

  <div class="mobile-menu__links">
    ${navigationLinks()}
  </div>

  <button
    type="button"
    class="mobile-menu__login"
    id="mobileAdminLoginBtn"
  >
    Login
  </button>
</nav>
      </div>
    </header>
  `;

// =========================================
// MOVE MOBILE MENU OUTSIDE HEADER
// =========================================

const mobileMenuElement = target.querySelector(".mobile-menu");

if (mobileMenuElement) {
    document.body.appendChild(mobileMenuElement);
}


// =========================================
// ELEMENTS
// =========================================

const toggle = target.querySelector(".menu-toggle");
const header = target.querySelector(".site-header");

const mobileMenuToggle = target.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileMenuClose = document.querySelector(".mobile-menu__close");
const mobileAdminLoginBtn = document.querySelector("#mobileAdminLoginBtn");


// =========================================
// OPEN MOBILE MENU
// =========================================

const openMobileMenu = () => {

    if (!mobileMenu || !mobileMenuToggle) return;

    mobileMenu.classList.add("is-open");

    mobileMenuToggle.setAttribute(
        "aria-expanded",
        "true"
    );

    mobileMenuToggle.setAttribute(
        "aria-label",
        "Close navigation"
    );

    document.body.classList.add(
        "mobile-menu-open"
    );
};


// =========================================
// CLOSE MOBILE MENU
// =========================================

const closeMobileMenu = () => {

    if (!mobileMenu || !mobileMenuToggle) return;

    mobileMenu.classList.remove("is-open");

    mobileMenuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    mobileMenuToggle.setAttribute(
        "aria-label",
        "Open navigation"
    );

    document.body.classList.remove(
        "mobile-menu-open"
    );
};


// =========================================
// MENU TOGGLE
// =========================================

mobileMenuToggle?.addEventListener("click", () => {

    if (mobileMenu?.classList.contains("is-open")) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }

});


// =========================================
// CLOSE BUTTON
// =========================================

mobileMenuClose?.addEventListener(
    "click",
    closeMobileMenu
);


// =========================================
// CLOSE AFTER CLICKING LINK
// =========================================

mobileMenu?.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {
        closeMobileMenu();
    });

});

 

  /* =========================================
   ADMIN LOGIN POPUP
========================================= */
const loginButton =
    target.querySelector("#adminLoginBtn");

const loginPopup =
    document.getElementById("loginPopup");

const loginPopupClose =
    document.getElementById("loginPopupClose");

const loginPopupOverlay =
    document.getElementById("loginPopupOverlay");

const loginForm =
    document.getElementById("adminLoginForm");

const usernameInput =
    document.getElementById("adminUsername");

const passwordInput =
    document.getElementById("adminPassword");

const passwordToggle =
    document.getElementById("toggleAdminPassword");

/* =========================================
   MOBILE LOGIN BUTTON
========================================= */

mobileAdminLoginBtn?.addEventListener("click", () => {

    /* Close mobile menu first */
    closeMobileMenu();

    /* Open login popup */
    if (!loginPopup) return;

    loginPopup.classList.add("is-open");

    loginPopup.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.classList.add(
        "login-popup-open"
    );

    setTimeout(() => {
        usernameInput?.focus();
    }, 150);

});

/* OPEN POPUP */

loginButton?.addEventListener("click", () => {

    if (!loginPopup) return;

    loginPopup.classList.add("is-open");

    loginPopup.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.classList.add(
        "login-popup-open"
    );

    setTimeout(() => {
        usernameInput?.focus();
    }, 150);

});


/* CLOSE POPUP */

const closeLoginPopup = () => {

    if (!loginPopup) return;

    loginPopup.classList.remove(
        "is-open"
    );

    loginPopup.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.classList.remove(
        "login-popup-open"
    );

};


loginPopupClose?.addEventListener(
    "click",
    closeLoginPopup
);


loginPopupOverlay?.addEventListener(
    "click",
    closeLoginPopup
);


/* SHOW / HIDE PASSWORD */

passwordToggle?.addEventListener(
    "click",
    () => {

        if (!passwordInput) return;

        if (
            passwordInput.type === "password"
        ) {

            passwordInput.type = "text";

            passwordToggle.textContent =
                "Hide";

        } else {

            passwordInput.type =
                "password";

            passwordToggle.textContent =
                "Show";
        }

    }
);


/* ESC KEY */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            loginPopup?.classList.contains(
                "is-open"
            )
        ) {

            closeLoginPopup();

        }

    }
);


/* AJAX ADMIN LOGIN */
loginForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = loginForm.querySelector(".login-submit");
    const errorBox = loginForm.querySelector("#loginError") || document.getElementById("loginError");

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Logging in...";
    }
    if (errorBox) errorBox.textContent = "";

    try {
        const response = await fetch("api/auth.php?action=login", {
            method: "POST",
            body: new FormData(loginForm),
            credentials: "same-origin",
            headers: { Accept: "application/json" }
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Invalid username or password.");
        }

        window.location.href = result.redirect || "admin/dashboard.php";
    } catch (error) {
        if (errorBox) errorBox.textContent = error.message;
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "Login";
        }
    }
});

/* SHOW ERROR AFTER A FAILED LOGIN REDIRECT */

const loginParams = new URLSearchParams(window.location.search);

if (loginParams.get("login") === "error") {

    const errorBox = target.querySelector("#loginError");

    if (loginPopup) {

        loginPopup.classList.add("is-open");

        loginPopup.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.classList.add(
            "login-popup-open"
        );

    }

    if (errorBox) {
        errorBox.textContent = "Invalid username or password.";
    }

    window.history.replaceState(
        {},
        document.title,
        window.location.pathname + window.location.hash
    );

}
}

function buildFooter() {
  const target = document.querySelector("[data-site-footer]");
  if (!target) return;

  target.innerHTML = `
    <footer class="site-footer">
      <div class="container footer-main">
        <div class="footer-brand">
          <a class="brand" href="index.html">
            <img src="assets/logo/logo.png" alt="Anil Ad Graphics logo">
            <span class="brand__text">
              <strong>Anil Ad Graphics</strong>
              <small>Creativity For All</small>
            </span>
          </a>
          <p>Independent by spirit, strategic by approach—delivering creative design, advertising, and brand solutions since 2010.</p>
        <div class="footer-socials" aria-label="Social media links"></div>
          </div>

        
        <div class="footer-column">
          <h3>Anil Ad Graphics</h3>
          <div class="footer-links">
            <a href="index.html">Home</a>
            <a href="about.html">About</a>
            <a href="services.html">Services</a>
            <a href="portfolio.php">Works</a>
            <a href="videos.html">Videos</a>
            <a href="contact.html">Contact</a>
          </div>
        </div>

        <div class="footer-column">
  <h3>
    <a href="portfolio.php">Works</a>
  </h3>

  <div class="footer-links">
    <a href="portfolio.php?type=work&filter=ad-films">Ad Films</a>
    <a href="portfolio.php?type=work&filter=branding">Branding</a>
    <a href="portfolio.php?type=work&filter=graphic-design">Design</a>
    <a href="portfolio.php?type=work&filter=print">Print</a>
    <a href="portfolio.php">Other</a>
  </div>
</div>

        <div class="footer-column">

    <h3>Contact</h3>

    <div class="footer-contact-links">

        <!-- PHONE -->
        <a
            class="footer-contact-item"
            href="tel:+919985421456"
            aria-label="Call Anil Ad Graphics"
        >

            <span class="footer-contact-icon">
                ${icons.phone}
            </span>

            <span>
                +91 9985421456
            </span>

        </a>


        <!-- EMAIL -->
        <a
            class="footer-contact-item"
            href="mailto:aniladgraphics@gmail.com"
            aria-label="Email Anil Ad Graphics"
        >

            <span class="footer-contact-icon">
                ${icons.email}
            </span>

            <span>
                aniladgraphics@gmail.com
            </span>

        </a>


        <!-- ADDRESS -->
<a
    class="footer-contact-item footer-location"
    href="https://www.google.com/maps/place/Anil+Ad+Graphics/@16.8678553,79.5497962,17z/data=!4m10!1m2!2m1!1s18-1066,+Vasavi+Nagar,+Saraswati+Nagar,+Miryalaguda,+Telangana+508207!3m6!1s0x3a352f73fceb977f:0x2e4d4e01b48068ba!8m2!3d16.8685227!4d79.5527384!15sCkUxOC0xMDY2LCBWYXNhdmkgTmFnYXIsIFNhcmFzd2F0aSBOYWdhciwgTWlyeWFsYWd1ZGEsIFRlbGFuZ2FuYSA1MDgyMDdaQyJBMTggMTA2NiB2YXNhdmkgbmFnYXIgc2FyYXN3YXRpIG5hZ2FyIG1pcnlhbGFndWRhIHRlbGFuZ2FuYSA1MDgyMDeSARBncmFwaGljX2Rlc2lnbmVy4AEA!16s%2Fg%2F11nqydqqvr?authuser=0&entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D"
    target="_blank"
    rel="noopener"
    aria-label="Open Anil Ad Graphics location"
>
    <span class="footer-contact-icon">
        ${icons.location}
    </span>

    <span>
        18-1066, Vasavi Nagar, Saraswati Nagar,
        Miryalaguda, Telangana 508207
    </span>
</a>

<!-- GET DIRECTIONS -->
<a
  class="footer-contact-item footer-directions"
  href="https://www.google.com/maps/place/Anil+Ad+Graphics/@16.8678553,79.5497962,17z/data=!4m10!1m2!2m1!1s18-1066,+Vasavi+Nagar,+Saraswati+Nagar,+Miryalaguda,+Telangana+508207!3m6!1s0x3a352f73fceb977f:0x2e4d4e01b48068ba!8m2!3d16.8685227!4d79.5527384!15sCkUxOC0xMDY2LCBWYXNhdmkgTmFnYXIsIFNhcmFzd2F0aSBOYWdhciwgTWlyeWFsYWd1ZGEsIFRlbGFuZ2FuYSA1MDgyMDdaQyJBMTggMTA2NiB2YXNhdmkgbmFnYXIg c2FyYXN3YXRpIG5hZ2FyIG1pcnlhbGFndWRhIHRlbGFuZ2FuYSA1MDgyMDci!16s%2Fg%2F11nqydqqvr"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Get directions to Anil Ad Graphics"
>
  <span class="footer-contact-icon">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5 3.5 11H8v6.5h3v-4h2v4h3V11h4.5L12 2.5Zm0 2.8L16.1 9H14v3h-4V9H7.9L12 5.3Z"/>
      <path d="M18 15.5 21.5 19 18 22.5l-1.4-1.4 1.1-1.1H14v-2h3.7l-1.1-1.1 1.4-1.4Z"/>
    </svg>
  </span>

  <span>Get Directions</span>
</a>
    </div>

</div>
        
      </div>

      <div class="container footer-bottom">
        <span>© <span data-year></span> Anil Ad Graphics. All rights reserved.</span>
        <span>Creativity For All</span>
      </div>
    </footer>

    <a class="whatsapp" href="https://wa.me/919985421456" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">${icons.whatsapp}</a>
    <button class="back-to-top" type="button" aria-label="Back to top">↑</button>
  `;

  target.querySelector("[data-year]").textContent = new Date().getFullYear();

  const backToTop = target.querySelector(".back-to-top");
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initReveals() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach((element) => observer.observe(element));
}

/*
 * ------------------------------------------------------------------
 * Keep the footer's social icons in sync with the admin Links page.
 * This does not change the footer's design or markup shape - it only
 * refreshes the .footer-socials icon list after the page loads, so
 * a link the admin adds/removes shows up automatically. If the
 * request fails for any reason, the default icons already rendered
 * by buildFooter() above are left exactly as they are.
 * ------------------------------------------------------------------
 */
function syncFooterSocialLinks() {
  const container = document.querySelector(".footer-socials");

  if (!container) return;

  fetch("api/social-links.php", {
    headers: {
      Accept: "application/json"
    }
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Unable to load social links");
      }

      return response.json();
    })
    .then((links) => {

      container.innerHTML = "";

      const items = Array.isArray(links) ? links : (Array.isArray(links.links) ? links.links : []);
      if (!items.length) {
        return;
      }

      items.forEach((link) => {

        const icon =
          icons[String(link.icon || "").toLowerCase()] ||
          icons.link;

        const label =
          link.platform || "Link";

        const item =
          document.createElement("a");

        item.href = link.url || "#";
        item.target = "_blank";
        item.rel = "noopener";
        item.setAttribute("aria-label", label);
        item.setAttribute("title", label);

        item.innerHTML = icon;

        container.appendChild(item);
      });

    })
    .catch((error) => {
      console.error("Footer social links loading failed:", error);

      // Keep footer empty when API fails.
      container.innerHTML = "";
    });
}
// function syncFooterSocialLinks() {
//   const container = document.querySelector(".footer-socials");
//   if (!container) return;

//   fetch("api/social-links.php")
//     .then((response) => (response.ok ? response.json() : null))
//     .then((links) => {
//       if (!Array.isArray(links) || links.length === 0) return;

//       container.innerHTML = links
//         .map((link) => {
//           const icon = icons[link.icon] || icons.link;
//           const label = link.platform || "Link";
//           return `<a href="${link.url}" target="_blank" rel="noopener" aria-label="${label}" title="${label}">${icon}</a>`;
//         })
//         .join("");
//     })
//     .catch(() => {
//       /* keep the default icons already on the page */
//     });
// }

buildHeader();
buildFooter();
syncFooterSocialLinks();
initReveals();







// {/* <div class="footer-socials"> */}
//             {/* <a href="https://www.facebook.com/aniladgraphics/" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">${icons.facebook}</a> */}
//             {/* <a href="https://www.instagram.com/aniladgraphics/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">${icons.instagram}</a> */}
//             {/* <a href="https://www.linkedin.com/in/aniladgraphics" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">${icons.linkedin}</a> */}
//             {/* <a href="https://www.youtube.com/@aniladgraphics" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube">${icons.youtube}</a> */}
//             {/* <a href="https://in.pinterest.com/aniladgraphics/" target="_blank" rel="noopener" aria-label="Pinterest" title="Pinterest">${icons.pinterest}</a> */}
//             {/* <a href="https://www.threads.com/@aniladgraphics" target="_blank" rel="noopener" aria-label="Threads" title="Threads">${icons.threads}</a> */}
//           {/* </div> */}

// <div class="footer-column">
//           <h3>Contact</h3>
//           <div class="footer-links">
//             <a href="tel:+919985421456">+91 9985421456</a>
//             <a href="mailto:aniladgraphics@gmail.com">aniladgraphics@gmail.com</a>
//             <a class="footer-location" href="https://www.google.com/maps/search/?api=1&query=Anil+Ad+Graphics,+18-1066,+Vasavi+Nagar,+Saraswati+Nagar,+Miryalaguda,+Telangana+508207" target="_blank" rel="noopener">${icons.location}<span>#18-1066, Vasavi Nagar, Saraswati Nagar, Miryalaguda, Telangana 508207</span></a>
//           </div>
//         </div>

    // <a href="portfolio.html#printing">Video Production</a>
    // <a href="portfolio.html#video">Social Media</a>