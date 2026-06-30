// ======================================================
// DUNIA MOBIL
// Premium JavaScript
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    /*====================================
        NAVBAR SCROLL EFFECT
    ====================================*/

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if(window.scrollY > 60){

            navbar.style.padding = "12px 8%";
            navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";
            navbar.style.background = "#ffffff";

        }else{

            navbar.style.padding = "18px 8%";
            navbar.style.boxShadow = "0 5px 18px rgba(0,0,0,.08)";

        }

    });

    /*====================================
        ACTIVE MENU
    ====================================*/

    const currentPage =
        window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-links a").forEach(link=>{

        const href = link.getAttribute("href");

        if(href===currentPage){

            link.classList.add("active");

        }

    });

    /*====================================
        SEARCH FILTER
    ====================================*/

    const searchBtn = document.getElementById("searchBtn");

    if(searchBtn){

        searchBtn.addEventListener("click",()=>{

            const make =
                document.getElementById("make").value;

            const model =
                document.getElementById("model").value;

            const body =
                document.getElementById("body").value;

            const price =
                document.getElementById("price").value;

            const cards =
                document.querySelectorAll(".card");

            let total = 0;

            cards.forEach(card=>{

                let show = true;

                if(make && card.dataset.make!==make)
                    show=false;

                if(model && card.dataset.model!==model)
                    show=false;

                if(body && card.dataset.body!==body)
                    show=false;

                if(price){

                    if(Number(card.dataset.price) >
                        Number(price))

                        show=false;

                }

                if(show){

                    total++;

                    card.style.display="block";

                }else{

                    card.style.display="none";

                }

            });

            alert(total+" mobil ditemukan.");

        });

    }

    /*====================================
        VIEW DETAILS
    ====================================*/

    document.querySelectorAll(".view-details").forEach(btn=>{

        btn.addEventListener("click",(e)=>{

            e.preventDefault();

            window.location.href = btn.href;

        });

    });

    /*====================================
        HERO BUTTON
    ====================================*/

    const browseBtn =
        document.querySelector(".hero .btn-primary");

    if(browseBtn){

        browseBtn.addEventListener("click",(e)=>{

            if(browseBtn.getAttribute("href")=="inventory.html"){

                return;

            }

            e.preventDefault();

            document.querySelector(".inventory")
                .scrollIntoView({

                    behavior:"smooth"

                });

        });

    }

    /*====================================
        BACK TO TOP
    ====================================*/

    const backTop =
        document.getElementById("backTop");

    if(backTop){

        window.addEventListener("scroll",()=>{

            if(window.scrollY>450){

                backTop.style.display="flex";

            }else{

                backTop.style.display="none";

            }

        });

        backTop.addEventListener("click",()=>{

            window.scrollTo({

                top:0,

                behavior:"smooth"

            });

        });

    }

    /*====================================
        CARD HOVER
    ====================================*/

    document.querySelectorAll(".card").forEach(card=>{

        card.addEventListener("mouseenter",()=>{

            card.style.transition=".35s";

        });

    });

    /*====================================
        FADE IN ANIMATION
    ====================================*/

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show");

            }

        });

    },{

        threshold:.2

    });

    document.querySelectorAll(".card,.feature-box,.inventory,.why-us")
        .forEach(item=>{

            item.classList.add("hidden");

            observer.observe(item);

        });

    /*====================================
        LOADING
    ====================================*/

    window.addEventListener("load",()=>{

        document.body.classList.add("loaded");

    });

    /*====================================
        BUTTON RIPPLE
    ====================================*/

    document.querySelectorAll(".btn-primary").forEach(btn=>{

        btn.addEventListener("click",(e)=>{

            const ripple =
                document.createElement("span");

            const rect =
                btn.getBoundingClientRect();

            ripple.style.left =
                (e.clientX-rect.left)+"px";

            ripple.style.top =
                (e.clientY-rect.top)+"px";

            ripple.classList.add("ripple");

            btn.appendChild(ripple);

            setTimeout(()=>{

                ripple.remove();

            },600);

        });

    });

    /*====================================
        WELCOME MESSAGE
    ====================================*/

    setTimeout(()=>{

        console.log("Selamat datang di Dunia Mobil 🚗");

    },800);

});
/* ==========================================
   FILTER + SORT INVENTORY
========================================== */

const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");

if (searchBtn) {

    searchBtn.addEventListener("click", () => {

        filterCars();

    });

}

if (resetBtn) {

    resetBtn.addEventListener("click", () => {

        document.getElementById("make").value = "";
        document.getElementById("model").value = "";
        document.getElementById("transmission").value = "";
        document.getElementById("price").value = "";
        document.getElementById("sort").value = "default";

        filterCars();

    });

}

function filterCars(){

    const make = document.getElementById("make").value;
    const model = document.getElementById("model").value;
    const transmission = document.getElementById("transmission").value;
    const price = document.getElementById("price").value;

    const cards = document.querySelectorAll(".card");

    let total = 0;

    cards.forEach(card=>{

        let show = true;

        if(make && card.dataset.make !== make)
            show = false;

        if(model && card.dataset.model !== model)
            show = false;

        if(transmission &&
           card.dataset.transmission !== transmission)
            show = false;

        if(price &&
           Number(card.dataset.price) > Number(price))
            show = false;

        card.style.display = show ? "block" : "none";

        if(show) total++;

    });

    const totalText = document.getElementById("totalCars");

    if(totalText){

        totalText.innerHTML =
            "Menampilkan " + total + " kendaraan";

    }

}
/* ==========================================
   FILTER + SORT INVENTORY
========================================== */

const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");

if (searchBtn) {

    searchBtn.addEventListener("click", () => {

        filterCars();

    });

}

if (resetBtn) {

    resetBtn.addEventListener("click", () => {

        document.getElementById("make").value = "";
        document.getElementById("model").value = "";
        document.getElementById("transmission").value = "";
        document.getElementById("price").value = "";
        document.getElementById("sort").value = "default";

        filterCars();

    });

}

function filterCars(){

    const make = document.getElementById("make").value;
    const model = document.getElementById("model").value;
    const transmission = document.getElementById("transmission").value;
    const price = document.getElementById("price").value;

    const cards = document.querySelectorAll(".card");

    let total = 0;

    cards.forEach(card=>{

        let show = true;

        if(make && card.dataset.make !== make)
            show = false;

        if(model && card.dataset.model !== model)
            show = false;

        if(transmission &&
           card.dataset.transmission !== transmission)
            show = false;

        if(price &&
           Number(card.dataset.price) > Number(price))
            show = false;

        card.style.display = show ? "block" : "none";

        if(show) total++;

    });

    const totalText = document.getElementById("totalCars");

    if(totalText){

        totalText.innerHTML =
            "Menampilkan " + total + " kendaraan";

    }

}
const contactForm = document.querySelector(".contact-form form");

if(contactForm){

contactForm.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Terima kasih! Pesan Anda berhasil dikirim. Kami akan segera menghubungi Anda.");

contactForm.reset();

});

}