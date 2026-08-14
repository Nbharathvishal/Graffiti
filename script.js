

const artists = [

    {
        name: "Kavi",
        city: "Chennai",
        style: "Wildstyle",
        price: 18000,
        image:
            "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=800&q=85"
    },

    {
        name: "Maya",
        city: "Bengaluru",
        style: "Illustration",
        price: 32000,
        image:
            "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=800&q=85"
    },

    {
        name: "Riot",
        city: "Mumbai",
        style: "Typography",
        price: 24000,
        image:
            "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=85"
    },

    {
        name: "Aero",
        city: "Delhi",
        style: "Abstract",
        price: 42000,
        image:
            "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=800&q=85"
    },

    {
        name: "Nox",
        city: "Chennai",
        style: "Typography",
        price: 12000,
        image:
            "https://images.unsplash.com/photo-1578301978018-3005759f48f7?auto=format&fit=crop&w=800&q=85"
    },

    {
        name: "Zed",
        city: "Bengaluru",
        style: "Wildstyle",
        price: 28000,
        image:
            "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=800&q=85"
    },

    {
        name: "Miso",
        city: "Mumbai",
        style: "Illustration",
        price: 38000,
        image:
            "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=800&q=85"
    },

    {
        name: "Krow",
        city: "Delhi",
        style: "Abstract",
        price: 22000,
        image:
            "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=800&q=85"
    }

];


//gallery

const gallery = [

    {
        title: "Urban Bloom",
        city: "Chennai",
        image:
            "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1200&q=85"
    },

    {
        title: "Concrete Dreams",
        city: "Bengaluru",
        image:
            "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1200&q=85"
    },

    {
        title: "Neon Language",
        city: "Mumbai",
        image:
            "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1200&q=85"
    },

    {
        title: "Wild Geometry",
        city: "Delhi",
        image:
            "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1200&q=85"
    },

    {
        title: "Color Riot",
        city: "Chennai",
        image:
            "https://images.unsplash.com/photo-1578301978018-3005759f48f7?auto=format&fit=crop&w=1200&q=85"
    },

    {
        title: "Future Folk",
        city: "Bengaluru",
        image:
            "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=85"
    }

];




const cityFilter =
    document.getElementById("cityFilter");

const styleFilter =
    document.getElementById("styleFilter");

const priceFilter =
    document.getElementById("priceFilter");

const artistGrid =
    document.getElementById("artistGrid");

const artistCount =
    document.getElementById("artistCount");




function renderArtists() {

    const selectedCity =
        cityFilter.value;

    const selectedStyle =
        styleFilter.value;

    const selectedPrice =
        priceFilter.value;


    const filteredArtists = artists.filter(
        function (artist) {

            const cityMatch =
                selectedCity === "all" ||
                artist.city === selectedCity;


            const styleMatch =
                selectedStyle === "all" ||
                artist.style === selectedStyle;


            const priceMatch =
                selectedPrice === "all" ||
                artist.price <= Number(selectedPrice);


            return (
                cityMatch &&
                styleMatch &&
                priceMatch
            );

        }
    );


   

    artistCount.textContent =
        `${filteredArtists.length} artist${
            filteredArtists.length !== 1
                ? "s"
                : ""
        } available`;


    

    if (filteredArtists.length === 0) {

        artistGrid.innerHTML = `

            <div
                style="
                    grid-column:1/-1;
                    text-align:center;
                    padding:50px;
                    opacity:.6;
                "
            >

                No artists found.

            </div>

        `;

        return;
    }


    // Artist cards

    artistGrid.innerHTML =
        filteredArtists.map(
            function (artist) {

                return `

                    <article class="artist-card">

                        <img
                            src="${artist.image}"
                            alt="${artist.name}"
                        >

                        <div class="artist-info">

                            <h3>
                                ${artist.name}
                            </h3>

                            <p class="artist-city">
                                ${artist.city}
                            </p>

                            <span class="tag">
                                ${artist.style}
                            </span>

                            <p
                                style="
                                    margin-top:10px;
                                    font-weight:700;
                                "
                            >

                                ₹${artist.price.toLocaleString("en-IN")}

                            </p>

                        </div>

                    </article>

                `;

            }
        ).join("");

}




cityFilter.addEventListener(
    "change",
    renderArtists
);

styleFilter.addEventListener(
    "change",
    renderArtists
);

priceFilter.addEventListener(
    "change",
    renderArtists
);




const galleryGrid =
    document.getElementById("galleryGrid");


function renderGallery() {

    galleryGrid.innerHTML =
        gallery.map(
            function (item, index) {

                return `

                    <div
                        class="gallery-item"
                        data-index="${index}"
                    >

                        <img
                            src="${item.image}"
                            alt="${item.title}"
                        >

                        <div class="gallery-overlay">

                            <h3
                                style="
                                    font-family:Impact;
                                    font-size:25px;
                                "
                            >

                                ${item.title}

                            </h3>

                            <p>
                                ${item.city}
                            </p>

                        </div>

                    </div>

                `;

            }
        ).join("");


    // Add click event

    document
        .querySelectorAll(".gallery-item")
        .forEach(
            function (item) {

                item.addEventListener(
                    "click",
                    function () {

                        const index =
                            Number(
                                item.dataset.index
                            );


                        openModal(
                            gallery[index]
                        );

                    }
                );

            }
        );

}



const modal =
    document.getElementById("modal");

const modalImg =
    document.getElementById("modalImg");

const modalCaption =
    document.getElementById("modalCaption");

const closeModal =
    document.getElementById("closeModal");


// Open modal

function openModal(item) {

    modalImg.src =
        item.image;

    modalCaption.textContent =
        `${item.title} — ${item.city}`;

    modal.classList.add("show");

}


// Close modal

function hideModal() {

    modal.classList.remove("show");

    modalImg.src = "";

}


// Close button

closeModal.addEventListener(
    "click",
    hideModal
);


// Click outside

modal.addEventListener(
    "click",
    function (event) {

        if (event.target === modal) {

            hideModal();

        }

    }
);


// Escape key

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            hideModal();

        }

    }
);




const wallWidth =
    document.getElementById("wallWidth");

const wallHeight =
    document.getElementById("wallHeight");

const complexity =
    document.getElementById("complexity");

const finish =
    document.getElementById("finish");

const areaResult =
    document.getElementById("areaResult");

const priceResult =
    document.getElementById("priceResult");


function calculatePrice() {

    const width =
        Number(wallWidth.value) || 0;

    const height =
        Number(wallHeight.value) || 0;

    const multiplier =
        Number(complexity.value);

    const finishPrice =
        Number(finish.value);


    // Area

    const area =
        width * height;


    // Base price

    const basePrice =
        area * 90 * multiplier;


    // Final price

    const totalPrice =
        Math.round(
            basePrice + finishPrice
        );


    // Display area

    areaResult.textContent =
        `${area.toLocaleString("en-IN")} sq.ft`;


    // Display price

    priceResult.textContent =
        `₹${totalPrice.toLocaleString("en-IN")}`;

}


// Calculator events

wallWidth.addEventListener(
    "input",
    calculatePrice
);

wallHeight.addEventListener(
    "input",
    calculatePrice
);

complexity.addEventListener(
    "change",
    calculatePrice
);

finish.addEventListener(
    "change",
    calculatePrice
);


//dark/light theme

const themeBtn =
    document.getElementById("themeBtn");


const savedTheme =
    localStorage.getItem(
        "graffix-theme"
    );


if (savedTheme === "dark") {

    document.body.classList.add(
        "dark"
    );

    themeBtn.textContent = "☀";

}


themeBtn.addEventListener(
    "click",
    function () {

        document.body.classList.toggle(
            "dark"
        );


        const isDark =
            document.body.classList.contains(
                "dark"
            );


        themeBtn.textContent =
            isDark
                ? "☀"
                : "☾";


        localStorage.setItem(
            "graffix-theme",
            isDark
                ? "dark"
                : "light"
        );

    }
);


//RTL && LTR

const rtlBtn =
    document.getElementById("rtlBtn");


rtlBtn.addEventListener(
    "click",
    function () {

        const html =
            document.documentElement;


        const isRTL =
            html.dir !== "rtl";


        html.dir =
            isRTL
                ? "rtl"
                : "ltr";


        rtlBtn.textContent =
            isRTL
                ? "LTR"
                : "RTL";

    }
);


//mobile

const menuBtn =
    document.getElementById("menuBtn");

const mobileMenu =
    document.getElementById("mobileMenu");


menuBtn.addEventListener(
    "click",
    function () {

        mobileMenu.classList.toggle(
            "show"
        );

    }
);


// Close mobile menu
// after clicking a link

document
    .querySelectorAll(".mobile-menu a")
    .forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    mobileMenu.classList.remove(
                        "show"
                    );

                }
            );

        }
    );




const imageUpload =
    document.getElementById("imageUpload");

const imagePreview =
    document.getElementById("imagePreview");

const previewImg =
    document.getElementById("previewImg");

const fileName =
    document.getElementById("fileName");


imageUpload.addEventListener(
    "change",
    function (event) {

        const file =
            event.target.files[0];


        if (!file) {

            return;

        }


        // File name

        fileName.textContent =
            file.name;


        // Read image

        const reader =
            new FileReader();


        reader.onload =
            function (event) {

                previewImg.src =
                    event.target.result;


                imagePreview.classList.add(
                    "show"
                );

            };


        reader.readAsDataURL(file);

    }
);




const inquiryForm =
    document.getElementById(
        "inquiryForm"
    );

const formMessage =
    document.getElementById(
        "formMessage"
    );


inquiryForm.addEventListener(
    "submit",
    function (event) {

        // Prevent refresh

        event.preventDefault();


        // Success message

        formMessage.textContent =
            "✓ Your project inquiry has been submitted successfully!";


        formMessage.style.display =
            "block";


        // Reset form

        inquiryForm.reset();


        // Remove preview

        imagePreview.classList.remove(
            "show"
        );


        fileName.textContent =
            "PNG, JPG or WEBP";

    }
);


//initialze website

renderArtists();

renderGallery();

calculatePrice();