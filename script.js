document.addEventListener("DOMContentLoaded", () => {
    // ================= 1. NEW ARRIVALS / TRENDINGS TABS =================
    const btnNewArrivals = document.querySelector(".btn1");
    const btnTrendings = document.querySelector(".btn2");
    const newArrivalsList = document.querySelector(".img-flex");
    const trendingsList = document.querySelector(".anotherlist");

    if (btnNewArrivals && btnTrendings && newArrivalsList && trendingsList) {
        // Default state: show New Arrivals, hide Trendings
        trendingsList.style.display = "none";
        btnNewArrivals.style.backgroundColor = "#000000";
        btnNewArrivals.style.color = "#ffffff";

        btnNewArrivals.addEventListener("click", () => {
            newArrivalsList.style.display = "";
            trendingsList.style.display = "none";
            btnNewArrivals.style.backgroundColor = "#000000";
            btnNewArrivals.style.color = "#ffffff";
            btnTrendings.style.backgroundColor = "";
            btnTrendings.style.color = "";
        });

        btnTrendings.addEventListener("click", () => {
            newArrivalsList.style.display = "none";
            trendingsList.style.display = "";
            btnTrendings.style.backgroundColor = "#000000";
            btnTrendings.style.color = "#ffffff";
            btnNewArrivals.style.backgroundColor = "";
            btnNewArrivals.style.color = "";
        });
    }

    // ================= 2. HUBA SIMULATION BANNER SLIDER =================
    const simSlides = [
        {
            img: "Still 2026-07-22 184755_1_22_1_jpg (1).avif",
            title: "HUBA SIMULATION COLLECTION",
            btnText: "DISCOVER THE COLLECTION"
        },
        {
            img: "image.png",
            title: "THE PRE FALL EDIT",
            btnText: "SHOP PRE FALL"
        }
    ];

    let currentSlide = 0;
    const simImg = document.querySelector(".huba-sim-hero__img");
    const simTitle = document.querySelector(".huba-sim-hero__title");
    const simBtn = document.querySelector(".huba-sim-hero__btn");
    const prevArrow = document.querySelector(".huba-sim-hero__arrow--prev");
    const nextArrow = document.querySelector(".huba-sim-hero__arrow--next");

    function updateSlide(index) {
        if (!simImg || !simTitle || !simBtn) return;
        const slide = simSlides[index];
        simImg.src = slide.img;
        simTitle.textContent = slide.title;
        simBtn.textContent = slide.btnText;
    }

    if (prevArrow && nextArrow) {
        prevArrow.addEventListener("click", () => {
            currentSlide = (currentSlide - 1 + simSlides.length) % simSlides.length;
            updateSlide(currentSlide);
        });

        nextArrow.addEventListener("click", () => {
            currentSlide = (currentSlide + 1) % simSlides.length;
            updateSlide(currentSlide);
        });
    }

    // ================= 3. CLICK-TO-ADD CART COUNTER =================
    let cartCount = 0;
    const navLinks = document.querySelectorAll(".nav-right a");
    const cartLink = Array.from(navLinks).find(
        (link) => link.textContent.trim().toUpperCase().startsWith("CART")
    );

    const productCards = document.querySelectorAll(".img-flex > div, .anotherlist > div");
    productCards.forEach((card) => {
        card.style.cursor = "pointer";
        card.title = "Click to add to cart";

        card.addEventListener("click", () => {
            cartCount += 1;
            if (cartLink) {
                cartLink.textContent = `CART (${cartCount})`;
            }
        });
    });

    // ================= 4. QUICK SEARCH FILTER =================
    const searchLink = Array.from(navLinks).find(
        (link) => link.textContent.trim().toUpperCase() === "SEARCH"
    );

    if (searchLink) {
        const searchBar = document.createElement("div");
        searchBar.style.display = "none";
        searchBar.style.padding = "12px 24px";
        searchBar.style.backgroundColor = "#f7f7f7";
        searchBar.style.borderBottom = "1px solid #e5e5e5";
        searchBar.style.textAlign = "center";

        const searchInput = document.createElement("input");
        searchInput.type = "text";
        searchInput.placeholder = "Search HUBA products (e.g. Wraith Jacket)...";
        searchInput.style.width = "min(420px, 90%)";
        searchInput.style.padding = "10px 14px";
        searchInput.style.border = "1px solid #cccccc";
        searchInput.style.borderRadius = "6px";
        searchInput.style.fontSize = "0.9rem";

        searchBar.appendChild(searchInput);

        const navbar = document.querySelector(".navbar");
        if (navbar) {
            navbar.insertAdjacentElement("afterend", searchBar);
        }

        searchLink.addEventListener("click", (e) => {
            e.preventDefault();
            const isHidden = searchBar.style.display === "none";
            searchBar.style.display = isHidden ? "block" : "none";
            if (isHidden) searchInput.focus();
        });

        searchInput.addEventListener("input", () => {
            const query = searchInput.value.toLowerCase().trim();
            productCards.forEach((card) => {
                const nameEl = card.querySelector(".product-name");
                const nameText = nameEl ? nameEl.textContent.toLowerCase() : "";
                card.style.display = nameText.includes(query) ? "" : "none";
            });
        });
    }
});