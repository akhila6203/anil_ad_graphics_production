<?php
declare(strict_types=1);

/*
 * Portfolio page.
 *
 * IMPORTANT:
 * Do not redirect to portfolio.html.
 *
 * The query string must remain available:
 *
 * portfolio.php?type=industry&filter=education
 *
 * portfolio.js reads window.location.search.
 */
?>
<!doctype html>
<html lang="en">

<head>

<meta charset="utf-8">

<meta
    name="viewport"
    content="width=device-width,initial-scale=1"
>

<meta
    name="description"
    content="Explore the latest advertising, branding, print, digital and creative work by Anil Ad Graphics."
>

<title>
    Works | Anil Ad Graphics
</title>

<link
    rel="icon"
    href="assets/logo/logo.png"
    type="image/png"
>

<link
    rel="preconnect"
    href="https://fonts.googleapis.com"
>

<link
    rel="preconnect"
    href="https://fonts.gstatic.com"
    crossorigin
>

<link
    href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
    rel="stylesheet"
>

<link
    rel="stylesheet"
    href="css/common.css"
>

<link
    rel="stylesheet"
    href="css/header-footer.css"
>

<link
    rel="stylesheet"
    href="css/portfolio.css"
>

</head>


<body data-page="portfolio">


<div data-site-header></div>


<main>


<!-- =====================================================
     PORTFOLIO HERO
===================================================== -->

<section class="portfolio-page-hero">

    <div class="container page-hero__content">
        <div class="breadcrumbs">
            <a href="index.html">Home</a>
            <span>/</span>
            <span>Works</span>
        </div>

        <h1>
            Our latest work
        </h1>

        <p class="portfolio-tagline">
            Likable&nbsp; | &nbsp;Memorable&nbsp; | &nbsp;Deliverable.
        </p>
    </div>

</section>


<!-- =====================================================
     PORTFOLIO FILTER AREA
===================================================== -->

<section class="section portfolio-showcase">

    <div class="container">


        <!-- MAIN FILTER TYPE -->

        <div class="portfolio-filter-type">

            <button
                type="button"
                class="portfolio-type-button is-active"
                data-type="industry"
            >
                By Industry
            </button>


            <button
                type="button"
                class="portfolio-type-button"
                data-type="work"
            >
                By Works
            </button>

        </div>


        <!-- INDUSTRY FILTERS -->

        <div
            class="portfolio-filter-group is-visible"
            id="industryFilters"
        >

            <div class="portfolio-filter-label">
                By Industry
            </div>


            <div
                class="filters"
                id="industryFilterButtons"
            >
            </div>

        </div>


        <!-- WORK FILTERS -->

        <div
            class="portfolio-filter-group"
            id="workFilters"
        >

            <div class="portfolio-filter-label">
                By Works
            </div>


            <div
                class="filters"
                id="workFilterButtons"
            >
            </div>

        </div>


        <!-- COUNT -->

        <div class="portfolio-results-bar">

            <p id="portfolioCount">
                0 projects
            </p>

        </div>


        <!-- PROJECTS -->

        <div
            class="portfolio-grid"
            id="portfolioGrid"
        >

            <div class="portfolio-empty">

                <p>
                    Loading portfolio...
                </p>

            </div>

        </div>


    </div>

</section>


<!-- =====================================================
     CTA
===================================================== -->

<section class="section section--soft">

    <div class="container cta reveal">

        <div>

            <h2>
                Let’s build your legacy.
            </h2>

            <p>
                Tell us what your business needs and we will recommend the right creative and production support.
            </p>

        </div>


        <a
            class="button button--light"
            href="contact.html"
        >
            Contact 
        </a>

    </div>

</section>


</main>


<div data-site-footer></div>


<script src="js/main.js?v=<?php echo time(); ?>"></script>

<script src="js/portfolio.js?v=<?php echo time(); ?>"></script>


</body>

</html>