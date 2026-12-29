"use strict";

document.addEventListener("DOMContentLoaded", async () => {

    /* =========================================================
       DOM ELEMENTS
    ========================================================= */

    const grid =
        document.getElementById("portfolioGrid");

    const count =
        document.getElementById("portfolioCount");

    const industryFilters =
        document.getElementById(
            "industryFilterButtons"
        );

    const workFilters =
        document.getElementById(
            "workFilterButtons"
        );

    const industryGroup =
        document.getElementById(
            "industryFilters"
        );

    const workGroup =
        document.getElementById(
            "workFilters"
        );

    const typeButtons =
        document.querySelectorAll(
            ".portfolio-type-button"
        );


    /* =========================================================
       STOP IF PORTFOLIO GRID DOES NOT EXIST
    ========================================================= */

    if (!grid) {
        return;
    }


    /* =========================================================
       STATE
    ========================================================= */

    let projects = [];

    let currentType = "industry";

    let currentFilter = "all";


    /* =========================================================
       NORMALIZE FILTER
    ========================================================= */

    function normalizePortfolioFilter(value) {

        let normalized =
            String(value || "")
                .trim()
                .toLowerCase()
                .replace(/&/g, "and")
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "");


        /*
         * URL / DATABASE ALIASES
         */

        const aliases = {

            /* Health Care */

            "healthcare":
                "health-care",

            "health-care":
                "health-care",


            /* Life Sciences */

            "lifesciences":
                "life-sciences",

            "life-sciences":
                "life-sciences",


            /* Real Estate */

            "realestate":
                "real-estate",

            "real-estate":
                "real-estate",


            /* Food & Beverage */

            "food-beverage":
                "food-and-beverage",

            "food-and-beverage":
                "food-and-beverage",


            /* Graphic Design */

            "graphicdesign":
                "graphic-design",

            "graphic-design":
                "graphic-design",


            /* Ad Films */

            "adfilms":
                "ad-films",

            "ad-films":
                "ad-films"

        };


        return (
            aliases[normalized] ||
            normalized
        );

    }


    /* =========================================================
       READ URL PARAMETERS
       
       Examples:

       portfolio.php
       portfolio.php?type=industry
       portfolio.php?type=industry&filter=education
       portfolio.php?type=industry&filter=real-estate
       portfolio.php?type=work&filter=branding
    ========================================================= */

    const urlParams =
        new URLSearchParams(
            window.location.search
        );


    const requestedType =
        String(
            urlParams.get("type") || ""
        )
            .trim()
            .toLowerCase();


    const requestedFilter =
        normalizePortfolioFilter(
            urlParams.get("filter") || ""
        );


    /* =========================================================
       SET TYPE FROM URL
    ========================================================= */

    if (
        requestedType === "industry" ||
        requestedType === "work"
    ) {

        currentType =
            requestedType;

    } else {

        currentType =
            "industry";

    }


    /* =========================================================
       SET FILTER FROM URL
       
       IMPORTANT:
       Do NOT check whether a project exists.

       Example:

       ?type=industry&filter=education

       immediately becomes:

       currentType   = industry
       currentFilter = education

       This is the main fix for your Home page cards.
    ========================================================= */

    if (requestedFilter) {

        currentFilter =
            requestedFilter;

    } else {

        currentFilter =
            "all";

    }


    /* =========================================================
       LOAD PROJECTS
    ========================================================= */

    try {

        const response =
            await fetch(
                "./api/projects.php?public=1",
                {
                    method: "GET",

                    headers: {
                        Accept:
                            "application/json"
                    },

                    cache: "no-store"
                }
            );


        /* =====================================================
           HTTP ERROR
        ===================================================== */

        if (!response.ok) {

            throw new Error(
                "Unable to load projects. HTTP " +
                response.status
            );

        }


        /* =====================================================
           JSON
        ===================================================== */

        const data =
            await response.json();


        /* =====================================================
           PROJECT DATA
        ===================================================== */

        projects =
            Array.isArray(data.projects)
                ? data.projects
                : [];


        /* =====================================================
           RENDER FILTERS
        ===================================================== */

        renderFilters();


        /* =====================================================
           SYNC UI
        ===================================================== */

        syncPortfolioUI();


        /* =====================================================
           RENDER PROJECTS
        ===================================================== */

        renderProjects();


    } catch (error) {

        console.error(
            "Portfolio loading error:",
            error
        );


        if (count) {

            count.textContent =
                "0 projects";

        }


        grid.innerHTML = `
            <div class="portfolio-empty">

                <p>
                    Unable to load portfolio right now.
                </p>

            </div>
        `;

    }


    /* =========================================================
       GET SUBCATEGORIES
       
       IMPORTANT:
       We now use BOTH:

       1. Default categories
       2. Categories found in database projects

       Therefore Education will still appear even if there
       are currently no Education projects.

       Admin-created "Other" categories also appear.
    ========================================================= */

    function getSubcategories(type) {

        /* =====================================================
           DATABASE CATEGORIES ONLY

           IMPORTANT:
           A subcategory tab should appear ONLY if at least
           one project with that subcategory actually exists.

           Default categories (Education, Real Estate, etc.)
           are NOT auto-added anymore. Empty subcategories
           stay hidden until a project is created for them.
        ===================================================== */

        const databaseValues =
            projects
                .filter(project => {

                    const projectType =
                        String(
                            project.category_type ||
                            ""
                        )
                            .trim()
                            .toLowerCase();


                    return (
                        projectType === type
                    );

                })
                .map(project => {

                    return String(
                        project.subcategory_name ||
                        ""
                    ).trim();

                })
                .filter(Boolean);


        /* =====================================================
           REMOVE DUPLICATES
           
           Example:

           Education
           education
           EDUCATION

           becomes one item.
        ===================================================== */

        const uniqueMap =
            new Map();


        databaseValues.forEach(name => {

            const normalized =
                normalizePortfolioFilter(
                    name
                );


            if (
                normalized &&
                !uniqueMap.has(normalized)
            ) {

                uniqueMap.set(
                    normalized,
                    name
                );

            }

        });


        return [
            ...uniqueMap.values()
        ];

    }


    /* =========================================================
       CREATE FILTER BUTTON
    ========================================================= */

    function createFilterButton(
        name,
        filterValue
    ) {

        const button =
            document.createElement(
                "button"
            );


        button.type =
            "button";


        button.className =
            "filter-button";


        const normalizedFilter =
            normalizePortfolioFilter(
                filterValue
            );


        button.dataset.filter =
            normalizedFilter;


        button.textContent =
            name;


        /* =====================================================
           ACTIVE STATE
        ===================================================== */

        button.classList.toggle(
            "is-active",
            normalizedFilter ===
                currentFilter
        );


        /* =====================================================
           CLICK
        ===================================================== */

        button.addEventListener(
            "click",
            () => {

                /* =============================================
                   CHANGE FILTER
                ============================================= */

                currentFilter =
                    normalizedFilter;


                /* =============================================
                   UPDATE ALL FILTER BUTTONS
                ============================================= */

                updateFilterButtonStates();


                /* =============================================
                   UPDATE URL
                ============================================= */

                updatePortfolioUrl();


                /* =============================================
                   RENDER PROJECTS
                ============================================= */

                renderProjects();

            }
        );


        return button;

    }


    /* =========================================================
       UPDATE FILTER BUTTON ACTIVE STATES
    ========================================================= */

    function updateFilterButtonStates() {

        const allFilterButtons =
            document.querySelectorAll(
                ".filter-button"
            );


        allFilterButtons.forEach(
            button => {

                const filter =
                    normalizePortfolioFilter(
                        button.dataset.filter
                    );


                /*
                 * Only the buttons belonging to
                 * currentType should be active.
                 */

                button.classList.toggle(
                    "is-active",
                    filter ===
                        currentFilter
                );

            }
        );

    }


    /* =========================================================
       RENDER FILTERS
    ========================================================= */

    function renderFilters() {

        if (
            !industryFilters ||
            !workFilters
        ) {

            return;

        }


        /* =====================================================
           CLEAR OLD FILTERS
        ===================================================== */

        industryFilters.innerHTML =
            "";

        workFilters.innerHTML =
            "";


        /* =====================================================
           INDUSTRY FILTERS
        ===================================================== */

        const industries =
            getSubcategories(
                "industry"
            );


        /* =====================================================
           ALL INDUSTRIES
        ===================================================== */

        industryFilters.appendChild(
            createFilterButton(
                "All Projects",
                "all"
            )
        );


        /* =====================================================
           INDUSTRY CATEGORIES
        ===================================================== */

        industries.forEach(
            name => {

                industryFilters.appendChild(
                    createFilterButton(
                        name,
                        normalizePortfolioFilter(
                            name
                        )
                    )
                );

            }
        );


        /* =====================================================
           WORK FILTERS
        ===================================================== */

        const works =
            getSubcategories(
                "work"
            );


        /* =====================================================
           ALL WORKS
        ===================================================== */

        workFilters.appendChild(
            createFilterButton(
                "All Projects",
                "all"
            )
        );


        /* =====================================================
           WORK CATEGORIES
        ===================================================== */

        works.forEach(
            name => {

                workFilters.appendChild(
                    createFilterButton(
                        name,
                        normalizePortfolioFilter(
                            name
                        )
                    )
                );

            }
        );


        /* =====================================================
           UPDATE ACTIVE STATE
        ===================================================== */

        updateFilterButtonStates();

    }


    /* =========================================================
       SYNC PORTFOLIO UI
    ========================================================= */

    function syncPortfolioUI() {

        /* =====================================================
           TYPE BUTTONS
        ===================================================== */

        typeButtons.forEach(
            button => {

                const buttonType =
                    String(
                        button.dataset.type ||
                        ""
                    )
                        .trim()
                        .toLowerCase();


                button.classList.toggle(
                    "is-active",
                    buttonType ===
                        currentType
                );

            }
        );


        /* =====================================================
           INDUSTRY GROUP
        ===================================================== */

        if (industryGroup) {

            industryGroup.classList.toggle(
                "is-visible",
                currentType ===
                    "industry"
            );

        }


        /* =====================================================
           WORK GROUP
        ===================================================== */

        if (workGroup) {

            workGroup.classList.toggle(
                "is-visible",
                currentType ===
                    "work"
            );

        }


        /* =====================================================
           FILTER BUTTON STATES
        ===================================================== */

        updateFilterButtonStates();

    }


    /* =========================================================
       TYPE SWITCH
    ========================================================= */

    typeButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const newType =
                        String(
                            button.dataset.type ||
                            ""
                        )
                            .trim()
                            .toLowerCase();


                    /* =========================================
                       VALIDATE TYPE
                    ========================================= */

                    if (
                        newType !==
                            "industry" &&
                        newType !==
                            "work"
                    ) {

                        return;

                    }


                    /* =========================================
                       CHANGE TYPE
                    ========================================= */

                    currentType =
                        newType;


                    /*
                     * When switching from Industry
                     * to Works, start with All Projects.
                     */

                    currentFilter =
                        "all";


                    /* =========================================
                       SYNC UI
                    ========================================= */

                    syncPortfolioUI();


                    /* =========================================
                       UPDATE URL
                    ========================================= */

                    updatePortfolioUrl();


                    /* =========================================
                       RENDER
                    ========================================= */

                    renderProjects();

                }
            );

        }
    );


    /* =========================================================
       UPDATE URL
    ========================================================= */

    function updatePortfolioUrl() {

        const params =
            new URLSearchParams();


        /* =====================================================
           TYPE
        ===================================================== */

        params.set(
            "type",
            currentType
        );


        /* =====================================================
           FILTER
        ===================================================== */

        if (
            currentFilter &&
            currentFilter !== "all"
        ) {

            params.set(
                "filter",
                currentFilter
            );

        }


        /* =====================================================
           BUILD URL
        ===================================================== */

        const queryString =
            params.toString();


        const newUrl =
            window.location.pathname +
            (
                queryString
                    ? "?" + queryString
                    : ""
            );


        /* =====================================================
           UPDATE WITHOUT RELOAD
        ===================================================== */

        window.history.replaceState(
            {},
            "",
            newUrl
        );

    }


    /* =========================================================
       RENDER PROJECTS
    ========================================================= */

    function renderProjects() {

        /* =====================================================
           FILTER PROJECTS
        ===================================================== */

        const filtered =
            projects.filter(
                project => {

                    /* =========================================
                       PROJECT TYPE
                    ========================================= */

                    const projectType =
                        String(
                            project.category_type ||
                            ""
                        )
                            .trim()
                            .toLowerCase();


                    /*
                     * Industry projects should only appear
                     * under Industry.
                     *
                     * Work projects should only appear
                     * under Works.
                     */

                    if (
                        projectType !==
                            currentType
                    ) {

                        return false;

                    }


                    /* =========================================
                       ALL PROJECTS
                    ========================================= */

                    if (
                        currentFilter ===
                            "all"
                    ) {

                        return true;

                    }


                    /* =========================================
                       PROJECT SUBCATEGORY
                    ========================================= */

                    const projectSubcategory =
                        normalizePortfolioFilter(
                            project.subcategory_name
                        );


                    /* =========================================
                       CATEGORY MATCH
                    ========================================= */

                    return (
                        projectSubcategory ===
                        currentFilter
                    );

                }
            );


        /* =====================================================
           COUNT
        ===================================================== */

        if (count) {

            count.textContent =
                `${filtered.length} project${
                    filtered.length === 1
                        ? ""
                        : "s"
                }`;

        }


        /* =====================================================
           EMPTY
        ===================================================== */

        if (
            !filtered.length
        ) {

            grid.innerHTML = `
                <div class="portfolio-empty">

                    <p>
                        No projects available
                        for this category yet.
                    </p>

                </div>
            `;

            return;

        }


        /* =====================================================
           PROJECT CARDS
        ===================================================== */

        grid.innerHTML =
            filtered
                .map(
                    project => {

                        return createProjectCard(
                            project
                        );

                    }
                )
                .join("");


        /* =====================================================
           REVEAL ANIMATION
        ===================================================== */

        grid
            .querySelectorAll(
                ".reveal"
            )
            .forEach(
                item => {

                    requestAnimationFrame(
                        () => {

                            item.classList.add(
                                "is-visible"
                            );

                        }
                    );

                }
            );

    }


    /* =========================================================
       PROJECT CARD
    ========================================================= */

    function createProjectCard(
        project
    ) {

        /* =====================================================
           IMAGE
        ===================================================== */

        const image =
            project.image ||
            "assets/logo/logo.png";


        /* =====================================================
           TITLE
        ===================================================== */

        const title =
            esc(
                project.title
            );


        /* =====================================================
           SECOND NAME
        ===================================================== */

        const secondName =
            esc(
                project.second_name ||
                project.subcategory_name ||
                ""
            );


        /* =====================================================
           IMAGE HTML
        ===================================================== */

        const imageHtml =
            project.project_url
                ? `
                    <a
                        class="portfolio-project__image"
                        href="${esc(
                            project.project_url
                        )}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >

                        <img
                            src="${esc(image)}"
                            alt="${title}"
                            loading="lazy"
                        >

                    </a>
                `
                : `
                    <div
                        class="portfolio-project__image"
                    >

                        <img
                            src="${esc(image)}"
                            alt="${title}"
                            loading="lazy"
                        >

                    </div>
                `;


        /* =====================================================
           RETURN CARD
        ===================================================== */

        return `
            <article
                class="
                    portfolio-project
                    reveal
                    portfolio-filter-in
                "
                data-portfolio-item
            >

                ${imageHtml}


                <div
                    class="
                        portfolio-project__body
                    "
                >

                    <div
                        class="
                            portfolio-project__content
                        "
                    >

                        ${
                            secondName
                                ? `
                                    <span
                                        class="
                                            portfolio-project__subtitle
                                        "
                                    >
                                        ${secondName}
                                    </span>
                                `
                                : ""
                        }


                        <h2>
                            ${title}
                        </h2>

                    </div>


                    <span
                        class="portfolio-arrow"
                        aria-hidden="true"
                    >
                        ↗
                    </span>

                </div>

            </article>
        `;

    }


    /* =========================================================
       ESCAPE HTML
    ========================================================= */

    function esc(value) {

        return String(
            value ?? ""
        ).replace(
            /[&<>"']/g,
            character => {

                return {

                    "&":
                        "&amp;",

                    "<":
                        "&lt;",

                    ">":
                        "&gt;",

                    '"':
                        "&quot;",

                    "'":
                        "&#039;"

                }[character];

            }
        );

    }

});







// // "use strict";
// document.addEventListener(
//     "DOMContentLoaded",
//     async () => {


//         const grid =
//             document.getElementById(
//                 "portfolioGrid"
//             );


//         const count =
//             document.getElementById(
//                 "portfolioCount"
//             );


//         const industryFilters =
//             document.getElementById(
//                 "industryFilterButtons"
//             );


//         const workFilters =
//             document.getElementById(
//                 "workFilterButtons"
//             );


//         const industryGroup =
//             document.getElementById(
//                 "industryFilters"
//             );


//         const workGroup =
//             document.getElementById(
//                 "workFilters"
//             );


//         const typeButtons =
//             document.querySelectorAll(
//                 ".portfolio-type-button"
//             );


//         if (!grid) return;


//         let projects = [];


//         let currentType =
//             "industry";


//         let currentFilter =
//             "all";


// function normalizePortfolioFilter(value) {

//     let normalized = String(value || "")
//         .trim()
//         .toLowerCase()
//         .replace(/&/g, "and")
//         .replace(/[^a-z0-9]+/g, "-")
//         .replace(/^-+|-+$/g, "");

//     // Keep Home page and Admin category names consistent
//     const aliases = {
//         "healthcare": "health-care",
//         "health-care": "health-care",
//         "life-sciences": "life-sciences",
//         "real-estate": "real-estate",
//         "food-beverage": "food-and-beverage"
//     };

//     return aliases[normalized] || normalized;

// }

// /* =================================================
//    PORTFOLIO URL FILTER
// ================================================= */

// const portfolioUrlParams = new URLSearchParams(
//     window.location.search
// );

// const requestedPortfolioType =
//     String(
//         portfolioUrlParams.get("type") || ""
//     )
//     .trim()
//     .toLowerCase();

// const requestedPortfolioFilter =
//     normalizePortfolioFilter(
//         portfolioUrlParams.get("filter") || ""
//     );


//         /* =================================================
//            LOAD PROJECTS
//         ================================================= */

//         try {

//             const response =
//                 await fetch(
//                     "api/projects.php?public=1",
//                     {
//                         headers: {
//                             Accept:
//                                 "application/json"
//                         }
//                     }
//                 );


//             if (!response.ok) {

//                 throw new Error(
//                     "Unable to load projects"
//                 );

//             }


//             const data =
//                 await response.json();


//             // projects =
//             //     Array.isArray(data.projects)
//             //         ? data.projects
//             //         : [];


//             // renderFilters();

//             // renderProjects();
//             projects =
//     Array.isArray(data.projects)
//         ? data.projects
//         : [];


// // =================================================
// // HOME → PORTFOLIO CATEGORY CHECK
// // =================================================// =================================================
// // HOME → PORTFOLIO CATEGORY
// // =================================================

// if (
//     requestedPortfolioType === "industry" ||
//     requestedPortfolioType === "work"
// ) {
//     currentType = requestedPortfolioType;

//     if (requestedPortfolioFilter) {
//         currentFilter = requestedPortfolioFilter;
//     } else {
//         currentFilter = "all";
//     }
// }

// renderFilters();
// syncPortfolioUI();

// renderProjects();


//         } catch (error) {

//             console.error(error);


//             grid.innerHTML = `
//                 <div class="portfolio-empty">
//                     <p>
//                         Unable to load portfolio right now.
//                     </p>
//                 </div>
//             `;

//         }


//         /* =================================================
//            FILTER VALUES
//         ================================================= */
// function getSubcategories(type) {

//     const values =
//         projects
//             .filter(project => {

//                 const projectType =
//                     String(
//                         project.category_type || ""
//                     )
//                     .trim()
//                     .toLowerCase();

//                 return projectType === type;
//             })
//             .map(project =>
//                 String(
//                     project.subcategory_name || ""
//                 ).trim()
//             )
//             .filter(Boolean);

//     return [
//         ...new Set(values)
//     ];

// }
       
//         function createFilterButton(
//             name,
//             filterValue
//         ) {

//             const button =
//                 document.createElement(
//                     "button"
//                 );


//             button.type = "button";

//             button.className =
//                 "filter-button";


//             button.dataset.filter =
//                 filterValue;


//             button.textContent =
//                 name;


            
//             if (
//     normalizePortfolioFilter(filterValue) ===
//         currentFilter
//     ) {

//         button.classList.add(
//             "is-active"
//         );

//     }


            
//             button.addEventListener(
//     "click",
//     () => {

//         currentFilter =
//             normalizePortfolioFilter(
//                 filterValue
//             );

//                     const parent =
//                         button.parentElement;


//                     parent
//                         ?.querySelectorAll(
//                             ".filter-button"
//                         )
//                         .forEach(
//                             item =>
//                                 item.classList.toggle(
//                                     "is-active",
//                                     item === button
//                                 )
//                         );


//                     renderProjects();

//                 }
//             );


//             return button;

//         }


//         /* =================================================
//            RENDER FILTERS
//         ================================================= */
// /* =================================================
//    SYNC PORTFOLIO UI
// ================================================= */

// function syncPortfolioUI() {

//     // ---------------------------------------------
//     // TYPE BUTTONS
//     // ---------------------------------------------

//     typeButtons.forEach(button => {

//         const buttonType =
//             String(
//                 button.dataset.type || ""
//             )
//             .trim()
//             .toLowerCase();

//         button.classList.toggle(
//             "is-active",
//             buttonType === currentType
//         );

//     });


//     // ---------------------------------------------
//     // INDUSTRY / WORK GROUP VISIBILITY
//     // ---------------------------------------------

//     if (industryGroup) {

//         industryGroup.classList.toggle(
//             "is-visible",
//             currentType === "industry"
//         );

//     }


//     if (workGroup) {

//         workGroup.classList.toggle(
//             "is-visible",
//             currentType === "work"
//         );

//     }

// }
//         function renderFilters() {


//             if (
//                 !industryFilters ||
//                 !workFilters
//             ) {

//                 return;

//             }


//             industryFilters.innerHTML = "";

//             workFilters.innerHTML = "";


//             const industries =
//                 getSubcategories(
//                     "industry"
//                 );


//             const works =
//                 getSubcategories(
//                     "work"
//                 );


//             /*
//              * Only admin-added categories appear.
//              *
//              * All Projects is shown only when
//              * there are Industry projects.
//              */

//             if (industries.length) {

//                 industryFilters.appendChild(
//                     createFilterButton(
//                         "All Projects",
//                         "all"
//                     )
//                 );


//                 industries.forEach(
//                     name => {

//                         industryFilters.appendChild(
//                             createFilterButton(
//                                 name,
//                                 normalizePortfolioFilter(name)
//                                 // name.toLowerCase()
//                             )
//                         );

//                     }
//                 );

//             } else {

//                 industryFilters.innerHTML = `
//                     <span class="portfolio-filter-empty">
//                         No industries added yet.
//                     </span>
//                 `;

//             }


//             /*
//              * Work side does not show
//              * "Other" unless admin actually
//              * created a project with a custom
//              * subcategory.
//              */

//             if (works.length) {

//     workFilters.appendChild(
//         createFilterButton(
//             "All Projects",
//             "all"
//         )
//     );


//     works.forEach(
//         name => {

//             workFilters.appendChild(
//                 createFilterButton(
//                     name,
//                     // name.toLowerCase()
//                     normalizePortfolioFilter(name)
//                 )
//             );

//         }
//     );

// } else {

//     workFilters.innerHTML = `
//         <span class="portfolio-filter-empty">
//             No work types added yet.
//         </span>
//     `;

// }

//         }


//         /* =================================================
//            TYPE SWITCH
//         ================================================= */

//         typeButtons.forEach(
//             button => {

//                 button.addEventListener(
//                     "click",
//                     () => {

//                         currentType =
//                             button.dataset.type;


//                         currentFilter =
//                             "all";


//                         typeButtons.forEach(
//                             item =>
//                                 item.classList.toggle(
//                                     "is-active",
//                                     item === button
//                                 )
//                         );


//                         if (
//                             industryGroup
//                         ) {

//                             industryGroup.classList.toggle(
//                                 "is-visible",
//                                 currentType === "industry"
//                             );

//                         }


//                         if (
//                             workGroup
//                         ) {

//                             workGroup.classList.toggle(
//                                 "is-visible",
//                                 currentType === "work"
//                             );

//                         }


//                         /*
//                          * Reset selected
//                          * filter.
//                          */

//                         document
//                             .querySelectorAll(
//                                 ".portfolio-filter-group .filter-button"
//                             )
//                             .forEach(
//                                 item =>
//                                     item.classList.toggle(
//                                         "is-active",
//                                         item.dataset.filter ===
//                                         "all"
//                                     )
//                             );


//                         renderProjects();

//                     }
//                 );

//             }
//         );


// /* =================================================
//    RENDER PROJECTS
// ================================================= */

// function renderProjects() {

//     const filtered =
//         projects.filter(
//             project => {

//                 // -------------------------------------
//                 // FIRST: CATEGORY TYPE
//                 // -------------------------------------

//                 const projectType =
//                     String(
//                         project.category_type || ""
//                     )
//                     .trim()
//                     .toLowerCase();


//                 if (
//                     projectType !==
//                     currentType
//                 ) {

//                     return false;

//                 }


//                 // -------------------------------------
//                 // ALL PROJECTS
//                 // -------------------------------------

//                 if (
//                     currentFilter ===
//                     "all"
//                 ) {

//                     return true;

//                 }


//                 // -------------------------------------
//                 // SUBCATEGORY
//                 // -------------------------------------

//                 const projectSubcategory =
//                     normalizePortfolioFilter(
//                         project.subcategory_name
//                     );


//                 return (
//                     projectSubcategory ===
//                     currentFilter
//                 );

//             }
//         );


//     // ---------------------------------------------
//     // PROJECT COUNT
//     // ---------------------------------------------

//     count.textContent =
//         `${filtered.length} project${
//             filtered.length === 1
//                 ? ""
//                 : "s"
//         }`;


//     // ---------------------------------------------
//     // NO PROJECTS
//     // ---------------------------------------------

//     if (!filtered.length) {

//         grid.innerHTML = `
//             <div class="portfolio-empty">

//                 <p>
//                     No projects available
//                     for this category yet.
//                 </p>

//             </div>
//         `;

//         return;

//     }


//     // ---------------------------------------------
//     // PROJECT CARDS
//     // ---------------------------------------------

//     grid.innerHTML =
//         filtered
//             .map(
//                 project =>
//                     createProjectCard(
//                         project
//                     )
//             )
//             .join("");


//     // ---------------------------------------------
//     // REVEAL ANIMATION
//     // ---------------------------------------------

//     grid
//         .querySelectorAll(
//             ".reveal"
//         )
//         .forEach(
//             item => {

//                 requestAnimationFrame(
//                     () =>
//                         item.classList.add(
//                             "is-visible"
//                         )
//                 );

//             }
//         );

// }
//         /* =================================================
//            PROJECT CARD
//         ================================================= */

//         function createProjectCard(
//             project
//         ) {

//             const image =
//                 project.image ||
//                 "assets/logo/logo.png";


//             const title =
//                 esc(
//                     project.title
//                 );


//             const secondName =
//                 esc(
//                     project.second_name ||
//                     project.subcategory_name ||
//                     ""
//                 );


//             const imageHtml =
//                 project.project_url
//                     ? `
//                         <a
//                             class="portfolio-project__image"
//                             href="${esc(
//                                 project.project_url
//                             )}"
//                             target="_blank"
//                             rel="noopener"
//                         >

//                             <img
//                                 src="${esc(image)}"
//                                 alt="${title}"
//                                 loading="lazy"
//                             >

//                         </a>
//                     `
//                     : `
//                         <div
//                             class="portfolio-project__image"
//                         >

//                             <img
//                                 src="${esc(image)}"
//                                 alt="${title}"
//                                 loading="lazy"
//                             >

//                         </div>
//                     `;


//             return `
//                 <article
//                     class="
//                         portfolio-project
//                         reveal
//                         portfolio-filter-in
//                     "
//                     data-portfolio-item
//                 >

//                     ${imageHtml}


//                     <div
//                         class="portfolio-project__body"
//                     >

//                         <div
//                             class="portfolio-project__content"
//                         >

//                             <span
//                                 class="portfolio-project__subtitle"
//                             >
//                                 ${secondName}
//                             </span>


//                             <h2>
//                                 ${title}
//                             </h2>

//                         </div>


//                         <span
//                             class="portfolio-arrow"
//                         >
//                             ↗
//                         </span>

//                     </div>

//                 </article>
//             `;

//         }


//     }
// );


// /* =========================================================
//    ESCAPE HTML
// ========================================================= */

// function esc(value) {

//     return String(
//         value ?? ""
//     ).replace(
//         /[&<>"']/g,
//         character =>
//             ({
//                 "&": "&amp;",
//                 "<": "&lt;",
//                 ">": "&gt;",
//                 '"': "&quot;",
//                 "'": "&#039;"
//             })[character]
//     );

// }





// // "use strict";


// document.addEventListener(
//     "DOMContentLoaded",
//     async () => {


//         const grid =
//             document.getElementById(
//                 "portfolioGrid"
//             );


//         const count =
//             document.getElementById(
//                 "portfolioCount"
//             );


//         const industryFilters =
//             document.getElementById(
//                 "industryFilterButtons"
//             );


//         const workFilters =
//             document.getElementById(
//                 "workFilterButtons"
//             );


//         const industryGroup =
//             document.getElementById(
//                 "industryFilters"
//             );


//         const workGroup =
//             document.getElementById(
//                 "workFilters"
//             );


//         const typeButtons =
//             document.querySelectorAll(
//                 ".portfolio-type-button"
//             );


//         if (!grid) return;


//         let projects = [];


//         let currentType =
//             "industry";


//         let currentFilter =
//             "all";


//         /* =================================================
//            LOAD PROJECTS
//         ================================================= */

//         try {

//             const response =
//                 await fetch(
//                     "api/projects.php?public=1",
//                     {
//                         headers: {
//                             Accept:
//                                 "application/json"
//                         }
//                     }
//                 );


//             if (!response.ok) {

//                 throw new Error(
//                     "Unable to load projects"
//                 );

//             }


//             const data =
//                 await response.json();


//             projects =
//                 Array.isArray(data.projects)
//                     ? data.projects
//                     : [];


//             renderFilters();

//             renderProjects();


//         } catch (error) {

//             console.error(error);


//             grid.innerHTML = `
//                 <div class="portfolio-empty">
//                     <p>
//                         Unable to load portfolio right now.
//                     </p>
//                 </div>
//             `;

//         }


//         /* =================================================
//            FILTER VALUES
//         ================================================= */

//         function getSubcategories(type) {

//             const values =
//                 projects
//                     .filter(
//                         project =>
//                             project.category_type === type
//                     )
//                     .map(
//                         project =>
//                             String(
//                                 project.subcategory_name || ""
//                             ).trim()
//                     )
//                     .filter(Boolean);


//             return [
//                 ...new Set(values)
//             ];

//         }


//         /* =================================================
//            CREATE FILTER BUTTON
//         ================================================= */

//         function createFilterButton(
//             name,
//             filterValue
//         ) {

//             const button =
//                 document.createElement(
//                     "button"
//                 );


//             button.type = "button";

//             button.className =
//                 "filter-button";


//             button.dataset.filter =
//                 filterValue;


//             button.textContent =
//                 name;


//             if (
//                 filterValue === "all"
//             ) {

//                 button.classList.add(
//                     "is-active"
//                 );

//             }


//             button.addEventListener(
//                 "click",
//                 () => {

//                     currentFilter =
//                         filterValue;


//                     const parent =
//                         button.parentElement;


//                     parent
//                         ?.querySelectorAll(
//                             ".filter-button"
//                         )
//                         .forEach(
//                             item =>
//                                 item.classList.toggle(
//                                     "is-active",
//                                     item === button
//                                 )
//                         );


//                     renderProjects();

//                 }
//             );


//             return button;

//         }


//         /* =================================================
//            RENDER FILTERS
//         ================================================= */

//         function renderFilters() {


//             if (
//                 !industryFilters ||
//                 !workFilters
//             ) {

//                 return;

//             }


//             industryFilters.innerHTML = "";

//             workFilters.innerHTML = "";


//             const industries =
//                 getSubcategories(
//                     "industry"
//                 );


//             const works =
//                 getSubcategories(
//                     "work"
//                 );


//             /*
//              * Only admin-added categories appear.
//              *
//              * All Projects is shown only when
//              * there are Industry projects.
//              */

//             if (industries.length) {

//                 industryFilters.appendChild(
//                     createFilterButton(
//                         "All Projects",
//                         "all"
//                     )
//                 );


//                 industries.forEach(
//                     name => {

//                         industryFilters.appendChild(
//                             createFilterButton(
//                                 name,
//                                 name.toLowerCase()
//                             )
//                         );

//                     }
//                 );

//             } else {

//                 industryFilters.innerHTML = `
//                     <span class="portfolio-filter-empty">
//                         No industries added yet.
//                     </span>
//                 `;

//             }


//             /*
//              * Work side does not show
//              * "Other" unless admin actually
//              * created a project with a custom
//              * subcategory.
//              */

//             if (works.length) {

//     workFilters.appendChild(
//         createFilterButton(
//             "All Projects",
//             "all"
//         )
//     );


//     works.forEach(
//         name => {

//             workFilters.appendChild(
//                 createFilterButton(
//                     name,
//                     name.toLowerCase()
//                 )
//             );

//         }
//     );

// } else {

//     workFilters.innerHTML = `
//         <span class="portfolio-filter-empty">
//             No work types added yet.
//         </span>
//     `;

// }

//         }


//         /* =================================================
//            TYPE SWITCH
//         ================================================= */

//         typeButtons.forEach(
//             button => {

//                 button.addEventListener(
//                     "click",
//                     () => {

//                         currentType =
//                             button.dataset.type;


//                         currentFilter =
//                             "all";


//                         typeButtons.forEach(
//                             item =>
//                                 item.classList.toggle(
//                                     "is-active",
//                                     item === button
//                                 )
//                         );


//                         if (
//                             industryGroup
//                         ) {

//                             industryGroup.classList.toggle(
//                                 "is-visible",
//                                 currentType === "industry"
//                             );

//                         }


//                         if (
//                             workGroup
//                         ) {

//                             workGroup.classList.toggle(
//                                 "is-visible",
//                                 currentType === "work"
//                             );

//                         }


//                         /*
//                          * Reset selected
//                          * filter.
//                          */

//                         document
//                             .querySelectorAll(
//                                 ".portfolio-filter-group .filter-button"
//                             )
//                             .forEach(
//                                 item =>
//                                     item.classList.toggle(
//                                         "is-active",
//                                         item.dataset.filter ===
//                                         "all"
//                                     )
//                             );


//                         renderProjects();

//                     }
//                 );

//             }
//         );


//         /* =================================================
//            RENDER PROJECTS
//         ================================================= */

//         function renderProjects() {


//             const filtered =
//                 projects.filter(
//                     project => {

//                         if (
//                             project.category_type !==
//                             currentType
//                         ) {

//                             return false;

//                         }


//                         if (
//                             currentFilter ===
//                             "all"
//                         ) {

//                             return true;

//                         }


//                         return (
//                             String(
//                                 project.subcategory_name ||
//                                 ""
//                             )
//                             .trim()
//                             .toLowerCase()
//                             ===
//                             currentFilter
//                         );

//                     }
//                 );


//             count.textContent =
//                 `${filtered.length} project${
//                     filtered.length === 1
//                         ? ""
//                         : "s"
//                 }`;


//             if (!filtered.length) {

//                 grid.innerHTML = `
//                     <div class="portfolio-empty">

//                         <p>
//                             No projects available
//                             for this category yet.
//                         </p>

//                     </div>
//                 `;

//                 return;

//             }


//             grid.innerHTML =
//                 filtered
//                     .map(
//                         project =>
//                             createProjectCard(
//                                 project
//                             )
//                     )
//                     .join("");


//             grid
//                 .querySelectorAll(
//                     ".reveal"
//                 )
//                 .forEach(
//                     item => {

//                         requestAnimationFrame(
//                             () =>
//                                 item.classList.add(
//                                     "is-visible"
//                                 )
//                         );

//                     }
//                 );

//         }


//         /* =================================================
//            PROJECT CARD
//         ================================================= */

//         function createProjectCard(
//             project
//         ) {

//             const image =
//                 project.image ||
//                 "assets/logo/logo.png";


//             const title =
//                 esc(
//                     project.title
//                 );


//             const secondName =
//                 esc(
//                     project.second_name ||
//                     project.subcategory_name ||
//                     ""
//                 );


//             const imageHtml =
//                 project.project_url
//                     ? `
//                         <a
//                             class="portfolio-project__image"
//                             href="${esc(
//                                 project.project_url
//                             )}"
//                             target="_blank"
//                             rel="noopener"
//                         >

//                             <img
//                                 src="${esc(image)}"
//                                 alt="${title}"
//                                 loading="lazy"
//                             >

//                         </a>
//                     `
//                     : `
//                         <div
//                             class="portfolio-project__image"
//                         >

//                             <img
//                                 src="${esc(image)}"
//                                 alt="${title}"
//                                 loading="lazy"
//                             >

//                         </div>
//                     `;


//             return `
//                 <article
//                     class="
//                         portfolio-project
//                         reveal
//                         portfolio-filter-in
//                     "
//                     data-portfolio-item
//                 >

//                     ${imageHtml}


//                     <div
//                         class="portfolio-project__body"
//                     >

//                         <div
//                             class="portfolio-project__content"
//                         >

//                             <span
//                                 class="portfolio-project__subtitle"
//                             >
//                                 ${secondName}
//                             </span>


//                             <h2>
//                                 ${title}
//                             </h2>

//                         </div>


//                         <span
//                             class="portfolio-arrow"
//                         >
//                             ↗
//                         </span>

//                     </div>

//                 </article>
//             `;

//         }


//     }
// );


// /* =========================================================
//    ESCAPE HTML
// ========================================================= */

// function esc(value) {

//     return String(
//         value ?? ""
//     ).replace(
//         /[&<>"']/g,
//         character =>
//             ({
//                 "&": "&amp;",
//                 "<": "&lt;",
//                 ">": "&gt;",
//                 '"': "&quot;",
//                 "'": "&#039;"
//             })[character]
//     );

// }