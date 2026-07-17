/*=========================================
        PORTFOLIO JAVASCRIPT
=========================================*/

// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});


// Close Menu on Click

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});


// Sticky Header

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    header.classList.toggle("sticky", window.scrollY > 100);

});


// Active Navbar Link

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// Typing Effect

const typingText = document.querySelector(".typing");

const words = [

    "Frontend Developer",
    "Web Designer",
    "CSE Student",
    "JavaScript Learner"

];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typingText.textContent = currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1000);

            return;

        }

    } else {

        typingText.textContent = currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);

}

typeEffect();


// Scroll To Top Button

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "scrollTop";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
/*=========================================
        CONTACT FORM VALIDATION
=========================================*/

const form = document.querySelector("form");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

const name = form.querySelector('input[type="text"]');
const email = form.querySelector('input[type="email"]');
const message = form.querySelector("textarea");

if(
name.value.trim()==="" ||
email.value.trim()==="" ||
message.value.trim()===""
){

alert("Please fill all required fields.");

return;

}

alert("Message Sent Successfully!");

form.reset();

});

}


/*=========================================
        SKILL ANIMATION
=========================================*/

const progressBars=document.querySelectorAll(".progress span");

function animateSkills(){

progressBars.forEach((bar)=>{

const width=bar.style.width;

bar.style.width="0";

setTimeout(()=>{

bar.style.width=width;

},300);

});

}

window.addEventListener("load",animateSkills);


/*=========================================
        FADE IN ANIMATION
=========================================*/

const revealElements=document.querySelectorAll(

".about,.skills,.education,.certificates,.projects,.contact"

);

function revealOnScroll(){

const trigger=window.innerHeight-100;

revealElements.forEach((element)=>{

const top=element.getBoundingClientRect().top;

if(top<trigger){

element.classList.add("show");

}

});

}

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();


/*=========================================
        PROJECT CARD HOVER
=========================================*/

const cards=document.querySelectorAll(".project-card");

cards.forEach((card)=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});


/*=========================================
        IMAGE HOVER EFFECT
=========================================*/

const profile=document.querySelector(".home-image img");

if(profile){

profile.addEventListener("mouseenter",()=>{

profile.style.transform="scale(1.05)";

});

profile.addEventListener("mouseleave",()=>{

profile.style.transform="scale(1)";

});

}


/*=========================================
        BUTTON RIPPLE EFFECT
=========================================*/

const buttons=document.querySelectorAll(".btn");

buttons.forEach((btn)=>{

btn.addEventListener("click",function(e){

const circle=document.createElement("span");

const x=e.clientX-btn.offsetLeft;

const y=e.clientY-btn.offsetTop;

circle.style.left=x+"px";
circle.style.top=y+"px";

circle.classList.add("ripple");

this.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});


/*=========================================
        LOADER
=========================================*/

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});


/*=========================================
        CONSOLE MESSAGE
=========================================*/

console.log("Portfolio Successfully Loaded");
