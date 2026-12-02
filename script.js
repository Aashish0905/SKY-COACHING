
/* =====================================
   SKY COACHING CLASSES
   Main JavaScript
===================================== */

// 1. MOBILE MENU

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {

  menuToggle.addEventListener("click", () => {

    nav.classList.toggle("active");

    const isOpen = nav.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

  });

  // Menu link click: close mobile menu

  nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      nav.classList.remove("active");

      menuToggle.textContent = "☰";

      menuToggle.setAttribute("aria-expanded", "false");

    });

  });

}


// 2. CURRENT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}


// 3. ADMISSION FORM

const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {

  admissionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form data

    const formData = new FormData(admissionForm);

    const student = formData.get("student").trim();

    const phone = formData.get("phone").trim();

    const course = formData.get("course");

    const message = formData.get("message").trim();


    // 4. VALIDATION

    if (!student || !phone || !course) {

      alert("कृपया सभी जरूरी जानकारी भरें।");

      return;

    }

    if (!/^[0-9]{10}$/.test(phone)) {

      alert("कृपया सही 10 अंकों का मोबाइल नंबर डालें।");

      return;

    }


    // 5. WHATSAPP MESSAGE

    const whatsappNumber = "917693077391";

    const whatsappMessage =

      "नमस्ते SKY COACHING CLASSES,%0A%0A" +

      "*New Admission Enquiry*%0A%0A" +

      "विद्यार्थी का नाम: " + encodeURIComponent(student) + "%0A" +

      "मोबाइल नंबर: " + encodeURIComponent(phone) + "%0A" +

      "कोर्स: " + encodeURIComponent(course) + "%0A" +

      "सवाल: " + encodeURIComponent(message || "कोई सवाल नहीं") +

      "%0A%0Aकृपया मुझे एडमिशन की जानकारी दें।";


    const whatsappURL =

      "https://wa.me/" +

      whatsappNumber +

      "?text=" +

      whatsappMessage;


    // 6. OPEN WHATSAPP

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

  });

}


// 7. SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", function(event) {

    const targetId = this.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {

      event.preventDefault();

      target.scrollIntoView({

        behavior: "smooth",

        block: "start"

      });

    }

  });

});


// 8. CONSOLE MESSAGE

console.log(
  "SKY COACHING CLASSES Website Loaded Successfully!"
);
