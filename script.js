const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

// Handle resizing
window.addEventListener('resize', resizeCanvas);
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
            this.reset();
        }
    }
    draw() {
        // Change particle color based on theme
        const isDark = document.body.classList.contains('dark-theme');
        ctx.fillStyle = isDark ? `rgba(255, 255, 255, ${this.opacity})` : `rgba(74, 144, 226, ${this.opacity})`;
        ctx.shadowBlur = isDark ? 10 : 5;
        ctx.shadowColor = isDark ? "white" : "#4a90e2";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    for (let i = 0; i < 80; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

init();
animate();

function toggleTheme() {
    document.body.classList.toggle("dark-theme");
    
    // Optional: Save preference to local storage so it remembers on refresh
    const isDark = document.body.classList.contains("dark-theme");
    localStorage.setItem("theme", isDark ? "dark" : "light");
}

// Check for saved user preference on page load
window.onload = () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        document.getElementById("checkbox").checked = true;
    }
};

function calculateAge(event) {
    // 1. Ripple Effect Logic
    const btn = event.currentTarget;
    const ripple = document.createElement("span");
    const rect = btn.getBoundingClientRect();
    
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    ripple.classList.add("ripple");
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    
    btn.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);

    // 2. Age Calculation Logic
    const birthDateValue = document.getElementById("dateInput").value;
    const result = document.getElementById("result");
    
    if (!birthDateValue) {
        result.innerHTML = "Select your birthday!";
        return;
    }

    const birthDate = new Date(birthDateValue);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    // 3. Display Result with Animation
    result.classList.remove("animate-result");
    void result.offsetWidth; 
    result.classList.add("animate-result");

    result.innerHTML = `You are <br><span class="result-highlight">${years}y ${months}m ${days}d</span><br> old`;
}