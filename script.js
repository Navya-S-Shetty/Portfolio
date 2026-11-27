const reveals = document.querySelectorAll(".reveal");
let lastScrollY = window.scrollY;

function handleScrollReveal() {
  const currentScrollY = window.scrollY;

  if (currentScrollY > lastScrollY) {
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();

      if (rect.top < window.innerHeight - 120) {
        el.classList.add("active");
      }
    });
  }

  lastScrollY = currentScrollY;
}

window.addEventListener("scroll", handleScrollReveal);
window.addEventListener("load", handleScrollReveal);

const heroButtons = document.querySelectorAll(".hero-actions .btn");

setTimeout(() => {
  heroButtons[0]?.classList.add("show");
}, 2900);

setTimeout(() => {
  heroButtons[1]?.classList.add("show");
}, 3400);

function openProject(type) {
  const overlay = document.getElementById("overlay");
  const content = document.getElementById("overlayContent");

  if (type === "foodigo") {
    content.innerHTML = `
      <h2>Foodigo</h2>
      <p><strong class="tech-stack">
        Python, Django, SQLite, HTML, CSS, JavaScript, Razorpay
      </strong></p>
      <p>
        Foodigo is a full stack food delivery web application
        that allows users to browse food items and place orders.
      </p>
      <p>
        The application includes food management, order processing
        and Razorpay payment integration.
      </p>
    `;
  } else if (type === "travel") {
    content.innerHTML = `
      <h2>Smart Trip Planner</h2>
      <p><strong class="tech-stack">
        Java, Spring Boot, Spring Security, Hibernate, REST API
      </strong></p>
      <p>
        Smart Trip Planner is a full stack web application designed
        to help users plan trips based on location, budget and preferences.
      </p>
      <p>
        The system provides personalized travel recommendations through
        backend business logic and RESTful services. Secure authentication
        and role-based access control were implemented using Spring Security.
      </p>
    `;
  } else if (type === "task") {
    content.innerHTML = `
      <h2>Task Manager</h2>
      <p><strong class="tech-stack">
        React.js, Redux Toolkit, JavaScript, Node.js
      </strong></p>
      <p>
        Developed a task management application using React.js
        and Redux Toolkit to manage application state.
      </p>
    `;
  } else if (type === "military") {
    content.innerHTML = `
      <h2>Military Asset Management System</h2>
      <p><strong class="tech-stack">
        React.js, MySQL, Python, Django, Node.js
      </strong></p>
      <p>
        Military Asset Management System is a web-based application
        designed to manage and track military equipment inventory
        across multiple bases.
      </p>
      <p>
        The system manages purchases, transfers, assignments and
        expenditures while maintaining accurate inventory balances.
        It also provides a dashboard with filters for date, base
        and equipment type.
      </p>
    `;
  } else if (type === "food") {
    content.innerHTML = `
      <h2>Food Calorie Estimation</h2>
      <p><strong class="tech-stack">
        Python, YOLOv8, CVAT, Streamlit, Deep Learning
      </strong></p>
      <p>
        Food Calorie Estimation is an AI-based system that analyzes
        food images and estimates calorie content.
      </p>
      <p>
        The project uses object detection models to identify food items
        from images. Datasets were manually annotated using CVAT.
      </p>
    `;
  } else {
    return;
  }

  overlay.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeProject() {
  const overlay = document.getElementById("overlay");
  overlay.classList.remove("show");
  document.body.style.overflow = "auto";
}

function scrollToContact() {
  const contact = document.getElementById("contact");
  if (!contact) return;

  contact.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

window.addEventListener("load", () => {
  const hero = document.querySelector(".hero-once");

  if (!sessionStorage.getItem("heroPlayed")) {
    hero.classList.add("play-hero");
    sessionStorage.setItem("heroPlayed", "true");
  } else {
    hero.classList.add("hero-static");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const overlay = document.getElementById("overlay");
    if (overlay.classList.contains("show")) {
      closeProject();
    }
  }
});
