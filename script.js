console.log("Welcome to ELITE MOTORS!");

// Card entrance animation
const cards = document.querySelectorAll(".car-card");
cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.animation = `showCard 0.8s ease ${index * 0.2}s forwards`;
});

// Click a car image -> scroll to hero and show its details on the right
const hero = document.getElementById("home");
const panel = document.getElementById("carDetails");
const defaultBg = hero ? hero.style.getPropertyValue("--hero-img") : "";

function showCar(img) {
    if (!hero || !panel) return;
    const d = img.dataset;
    document.getElementById("dName").textContent = d.name;
    document.getElementById("dType").textContent = d.type;
    document.getElementById("dEngine").textContent = d.engine;
    document.getElementById("dPower").textContent = d.power;
    document.getElementById("dAccel").textContent = d.accel;
    document.getElementById("dTop").textContent = d.top;
    hero.style.setProperty("--hero-img", `url("${d.bg}")`);
    panel.classList.add("open");
    hero.scrollIntoView({ behavior: "smooth" });
}

document.querySelectorAll(".car-img").forEach(img => {
    img.addEventListener("click", () => showCar(img));
});

const closeBtn = document.getElementById("closeDetails");
if (closeBtn) {
    closeBtn.addEventListener("click", () => {
        panel.classList.remove("open");
        hero.style.setProperty("--hero-img", defaultBg || "");
        if (!defaultBg) hero.style.removeProperty("--hero-img");
    });
}

// "More" dropdown
const dropBtn = document.querySelector(".drop-btn");
const dropdown = document.querySelector(".dropdown");
if (dropBtn) {
    dropBtn.addEventListener("click", e => {
        e.stopPropagation();
        dropdown.classList.toggle("open");
    });
    document.addEventListener("click", () => dropdown.classList.remove("open"));
}

// Financing calculator
const calcBtn = document.getElementById("calcBtn");
if (calcBtn) {
    calcBtn.addEventListener("click", () => {
        const price = +document.getElementById("price").value;
        const down = +document.getElementById("down").value;
        const n = +document.getElementById("months").value;
        const r = +document.getElementById("rate").value / 100 / 12;
        const loan = Math.max(price - down, 0);
        const m = r === 0 ? loan / n : loan * r / (1 - Math.pow(1 + r, -n));
        document.getElementById("calcResult").textContent =
            "Estimated monthly payment: " + m.toLocaleString(undefined, { maximumFractionDigits: 0 });
    });
}

// Test drive form
const driveForm = document.getElementById("driveForm");
if (driveForm) {
    driveForm.addEventListener("submit", e => {
        e.preventDefault();
        document.getElementById("formMsg").textContent = "Thank you! We will contact you shortly to confirm your test drive.";
        driveForm.reset();
    });
}
