// � Переключение темы (раньше 3 темы: светлая, тёмная, хакерская, весёлая)
function toggleThemeMenu() {
    let menu = document.getElementById("themeMenu");
    if(menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}

function setTheme(theme) {
    document.body.classList.remove("dark", "hacker", "fun");
    
    if(theme !== "light") {
        document.body.classList.add(theme);
    }
    
    localStorage.setItem("theme", theme);
    updateThemeButton();
    closeThemeMenu();
}

function closeThemeMenu() {
    let menu = document.getElementById("themeMenu");
    if(menu) menu.style.display = "none";
}

function updateThemeButton() {
    let btn = document.getElementById("themeBtn");
    let currentTheme = localStorage.getItem("theme") || "light";
    
    const themes = {
        "light": "☀️ Светлая",
        "dark": "🌙 Тёмная",
        "hacker": "💻 Хакер",
        "fun": "🎉 Весёлая"
    };
    
    if(btn) btn.textContent = themes[currentTheme] || "☀️ Светлая";
    
    document.querySelectorAll(".theme-option").forEach(el => {
        el.classList.remove("active");
        if(el.dataset.theme === currentTheme) {
            el.classList.add("active");
        }
    });
}

window.onload = function() {
    let theme = localStorage.getItem("theme") || "light";
    if(theme !== "light") {
        document.body.classList.add(theme);
    }
    updateThemeButton();
    
    document.addEventListener("click", function(event) {
        let menu = document.getElementById("themeMenu");
        let btn = document.getElementById("themeBtn");
        if(menu && btn && !menu.contains(event.target) && !btn.contains(event.target)) {
            menu.style.display = "none";
        }
    });
}

// 🧠 Проверка силы пароля
function checkStrength() {
    let password = document.getElementById("password").value;
    let strength = document.getElementById("strength");

    let score = 0;
    if(password.length >= 8) score++;
    if(/[A-Z]/.test(password)) score++;
    if(/[0-9]/.test(password)) score++;
    if(/[!@#$%^&*]/.test(password)) score++;

    if(score <= 1) strength.innerText = "Слабый ❌";
    else if(score == 2 || score == 3) strength.innerText = "Средний ⚠";
    else strength.innerText = "Сильный 🔥";
}

// 🔐 Генератор пароля
function generatePassword() {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let password = "";
    for(let i=0;i<12;i++){
        password += chars[Math.floor(Math.random()*chars.length)];
    }
    document.getElementById("password").value = password;
    checkStrength();
}

// 📊 Сохранение результата теста
function saveResult(score) {
    let results = JSON.parse(localStorage.getItem("results")) || [];
    results.push(score);
    localStorage.setItem("results", JSON.stringify(results));
}
