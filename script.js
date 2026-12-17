const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      alert("Please fill in every box.");
    } else if (!email.includes("@")) {
      alert("Please enter a real email address.");
    } else {
      alert("Thanks, " + name + "! Your message has been sent.");
      form.reset();
    }
  });
}

const skills = [
  { name: "HTML", note: "Page structure" },
  { name: "CSS", note: "Colours and layout" },
  { name: "JavaScript", note: "Making pages interactive" },
  { name: "Git & GitHub", note: "Saving and sharing code" }
];

const skillsGrid = document.getElementById("skillsGrid");

if (skillsGrid) {
  skills.forEach(function (skill) {
    const card = document.createElement("article");
    card.className = "skill-card";
    card.innerHTML = "<h3>" + skill.name + "</h3><p>" + skill.note + "</p>";
    skillsGrid.appendChild(card);
  });
}