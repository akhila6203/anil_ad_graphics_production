"use strict";

/* Admin mobile navigation */
const mobileToggle = document.getElementById("adminMobileToggle");
const adminSidebar = document.getElementById("adminSidebar");
mobileToggle?.addEventListener("click", () => adminSidebar?.classList.toggle("is-open"));
document.addEventListener("click", (event) => {
  if (!adminSidebar?.classList.contains("is-open")) return;
  if (!adminSidebar.contains(event.target) && !mobileToggle?.contains(event.target)) {
    adminSidebar.classList.remove("is-open");
  }
});

/* Reusable right-side drawer */
function wireDrawer(openSelector, closeSelector, drawerId) {
  const drawer = document.getElementById(drawerId);
  if (!drawer) return;

  const open = () => {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    setTimeout(() => drawer.querySelector("input:not([type=hidden]), select, textarea")?.focus(), 180);
  };
  const close = () => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".admin-drawer.is-open")) document.body.classList.remove("drawer-open");
  };

  document.querySelectorAll(openSelector).forEach((button) => button.addEventListener("click", open));
  drawer.querySelectorAll(closeSelector).forEach((button) => button.addEventListener("click", close));

  if (drawer.classList.contains("is-open")) document.body.classList.add("drawer-open");
}

wireDrawer("[data-open-project-modal]", "[data-close-project-modal]", "projectModal");
wireDrawer("[data-open-client-modal]", "[data-close-client-modal]", "clientModal");
wireDrawer("[data-open-link-modal]", "[data-close-link-modal]", "linkModal");
wireDrawer("[data-open-video-modal]", "[data-close-video-modal]", "videoModal");
wireDrawer("[data-open-settings-modal]", "[data-close-settings-modal]", "settingsModal");
wireDrawer("[data-open-profile-modal]", "[data-close-profile-modal]", "profileModal");

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".admin-drawer.is-open").forEach((drawer) => drawer.classList.remove("is-open"));
    document.body.classList.remove("drawer-open");
  }
});

/* Select Other -> show custom input */
/* =========================================================
   PORTFOLIO CATEGORY -> SUBCATEGORY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const categorySelect =
        document.getElementById("projectCategory");

    const subcategorySelect =
        document.getElementById("projectSubcategory");

    const otherWrapper =
        document.getElementById("projectOtherSubcategory");

    const otherInput =
        document.getElementById("projectOtherSubcategoryInput");


    if (
        !categorySelect ||
        !subcategorySelect
    ) {
        return;
    }


    const industryOptions = [
        "Real Estate",
        "Education",
        "Health Care",
        "FMCG",
        "Architecture",
        "Manufacturing",
        "Hospitality",
        "Life Sciences"
    ];


    const workOptions = [
        "Ad Films",
        "Branding",
        "Graphic Design",
        "Print"
    ];


    function makeOption(value) {

        const option =
            document.createElement("option");

        option.value = value;

        option.textContent = value;

        return option;

    }


    function loadSubcategories(type) {

        subcategorySelect.innerHTML = "";

        const first =
            document.createElement("option");

        first.value = "";

        first.textContent =
            "Select subcategory";

        subcategorySelect.appendChild(first);


        const options =
            type === "industry"
                ? industryOptions
                : workOptions;


        options.forEach(name => {

            subcategorySelect.appendChild(
                makeOption(name)
            );

        });


        const other =
            makeOption("Other");

        subcategorySelect.appendChild(other);


        hideOther();

    }


    function showOther() {

        otherWrapper?.classList.remove(
            "is-collapsed"
        );

        if (otherInput) {

            otherInput.required = true;

        }

    }


    function hideOther() {

        otherWrapper?.classList.add(
            "is-collapsed"
        );

        if (otherInput) {

            otherInput.required = false;

            otherInput.value = "";

        }

    }


    categorySelect.addEventListener(
        "change",
        () => {

            const type =
                categorySelect.value;

            if (!type) {

                subcategorySelect.innerHTML =
                    '<option value="">Select subcategory</option>';

                hideOther();

                return;

            }

            loadSubcategories(type);

        }
    );


    subcategorySelect.addEventListener(
        "change",
        () => {

            if (
                subcategorySelect.value === "Other"
            ) {

                showOther();

            } else {

                hideOther();

            }

        }
    );


});
// function wireOtherSelect(select) {
//   const target = document.querySelector(select.dataset.otherTarget || "");
//   if (!target) return;
//   const input = target.querySelector("input");
//   const sync = () => {
//     const show = select.value === "Other";
//     target.classList.toggle("is-collapsed", !show);
//     if (input) input.required = show;
//   };
//   select.addEventListener("change", sync);
//   sync();
// }
// document.querySelectorAll("select[data-other-target]").forEach(wireOtherSelect);

/* Image live previews */
document.querySelectorAll("input[data-image-preview]").forEach((input) => {
  input.addEventListener("change", () => {
    const file = input.files?.[0];
    const preview = document.querySelector(input.dataset.imagePreview || "");
    if (!preview) return;
    if (!file) return;
    preview.src = URL.createObjectURL(file);
    preview.classList.remove("is-hidden");
  });
});

/* Search any admin table */
document.querySelectorAll("[data-table-search]").forEach((search) => {
  const table = document.querySelector(search.dataset.tableSearch || "");
  if (!table) return;
  search.addEventListener("input", () => {
    const term = search.value.trim().toLowerCase();
    table.querySelectorAll("tbody tr[data-search-row]").forEach((row) => {
      row.hidden = term !== "" && !row.textContent.toLowerCase().includes(term);
    });
  });
});

/* Auto-hide legacy alerts */
document.querySelectorAll(".admin-alert").forEach((alert) => {
  setTimeout(() => {
    alert.style.opacity = "0";
    alert.style.transition = "opacity .35s ease";
    setTimeout(() => alert.remove(), 350);
  }, 4000);
});

/* Logo preview */
const logoInput = document.querySelector('input[name="logo"][data-logo-input]');
const logoPreview = document.getElementById("adminLogoPreview");
logoInput?.addEventListener("change", () => {
  const file = logoInput.files?.[0];
  if (file && logoPreview) logoPreview.src = URL.createObjectURL(file);
});
