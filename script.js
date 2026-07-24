/*======================================
    Fahed Phone
    Premium JavaScript
======================================*/

/* ===========================
   Dark Mode
=========================== */

const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("dark")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

        localStorage.setItem("theme", "dark");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

        localStorage.setItem("theme", "light");

    }

});

/* Load Theme */

window.addEventListener("load", () => {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        themeBtn.querySelector("i").classList.remove("fa-moon");
        themeBtn.querySelector("i").classList.add("fa-sun");

    }

});

/* ===========================
   Mobile Menu
=========================== */

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

});

/* Close Menu When Click Link */

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});

/* ===========================
   Sticky Header Shadow
=========================== */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.15)";

    } else {

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.05)";

    }

});
/* ===========================
   FAQ Accordion
=========================== */

const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(button => {

    button.addEventListener("click", () => {

        const answer = button.nextElementSibling;

        document.querySelectorAll(".faq-answer").forEach(item => {

            if(item !== answer){

                item.style.display = "none";

            }

        });

        if(answer.style.display === "block"){

            answer.style.display = "none";

        }else{

            answer.style.display = "block";

        }

    });

});

/* ===========================
   Scroll Reveal
=========================== */

const revealElements = document.querySelectorAll(

".feature-box,.phone-card,.service-card,.accessory-card,.review-card,.faq-item,.contact-form,.contact-info"

);

function revealOnScroll(){

    const trigger = window.innerHeight - 120;

    revealElements.forEach(el=>{

        const top = el.getBoundingClientRect().top;

        if(top < trigger){

            el.style.opacity = "1";

            el.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(el=>{

    el.style.opacity = "0";

    el.style.transform = "translateY(40px)";

    el.style.transition = ".6s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* ===========================
   Scroll To Top Button
=========================== */

const topBtn = document.createElement("button");

topBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

topBtn.style.cssText = `
position:fixed;
bottom:100px;
right:25px;
width:55px;
height:55px;
border:none;
border-radius:50%;
background:#0d6efd;
color:#fff;
font-size:20px;
cursor:pointer;
display:none;
box-shadow:0 10px 25px rgba(0,0,0,.2);
z-index:999;
transition:.3s;
`;

window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/* ===========================
   Current Year
=========================== */

const footerText = document.querySelector("footer p");

if(footerText){

    footerText.innerHTML =
    `جميع الحقوق محفوظة © ${new Date().getFullYear()}`;

}

/* ===========================
   Console Message
=========================== */

console.log("%cFahed Phone Website Loaded Successfully 🚀",
"color:#0d6efd;font-size:18px;font-weight:bold;");