// =============================
// BOOKING FORM
// =============================

const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");

bookingForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const destination = document.getElementById("destination").value;
    const travelDate = document.getElementById("travelDate").value;
    const people = document.getElementById("people").value;

    if (
        name === "" ||
        email === "" ||
        destination === "" ||
        travelDate === "" ||
        people === ""
    ) {
        alert("Please fill all the fields.");
        return;
    }

    bookingMessage.innerHTML = `
        <h3>🎉 Booking Confirmed!</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Destination:</strong> ${destination}</p>
        <p><strong>Travel Date:</strong> ${travelDate}</p>
        <p><strong>Travelers:</strong> ${people}</p>
        <br>
        <p>Thank you for choosing <strong>TravelWorld</strong>.</p>
    `;

    bookingForm.reset();
});

// =============================
// SCROLL TO TOP BUTTON
// =============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// =============================
// TESTIMONIAL SLIDER
// =============================

const testimonials = [

{
    text: "Amazing trip! Everything was perfectly organized. Highly recommended!",
    name: "- Sarah"
},

{
    text: "The best travel agency I have ever used. Wonderful experience!",
    name: "- John"
},

{
    text: "Excellent hotels, friendly guides, and affordable prices.",
    name: "- Priya"
},

{
    text: "We enjoyed our honeymoon in the Maldives. Thank you TravelWorld!",
    name: "- David"
},

{
    text: "Very professional service and unforgettable memories.",
    name: "- Ananya"
}

];

let current = 0;

const testimonialText = document.getElementById("testimonialText");
const testimonialName = document.getElementById("testimonialName");

function changeTestimonial() {

    testimonialText.textContent = testimonials[current].text;
    testimonialName.textContent = testimonials[current].name;

    current++;

    if (current >= testimonials.length) {
        current = 0;
    }

}

setInterval(changeTestimonial, 4000);

// =============================
// PACKAGE BUTTONS
// =============================

const packageButtons = document.querySelectorAll(".package button");

packageButtons.forEach(function(button){

    button.addEventListener("click", function(){

        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });

    });

});

// =============================
// DESTINATION BUTTONS
// =============================

const destinationButtons = document.querySelectorAll(".card button");

destinationButtons.forEach(function(button){

    button.addEventListener("click", function(){

        const destinationName =
            this.parentElement.querySelector("h3").innerText;

        document.getElementById("destination").value = destinationName;

        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });

    });

});

// =============================
// CONTACT FORM
// =============================

const contactForm = document.querySelector(".contact form");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you! Your message has been sent successfully.");

    contactForm.reset();

});

// =============================
// NAVBAR ACTIVE LINK
// =============================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function(){

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});

// =============================
// WELCOME MESSAGE
// =============================

window.onload = function(){

    console.log("Welcome to TravelWorld!");

};