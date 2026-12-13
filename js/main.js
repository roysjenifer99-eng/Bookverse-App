// ✅ LOGIN FUNCTION
function loginUser(){
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === ""){
        alert("Please enter both username and password ❌");
        return;
    }

    // ✅ correct condition (AND not OR)
    if (username === "admin" && password === "1234"){
        alert("Login Successful ✅");

        localStorage.setItem("loggedIn", "true");

        window.location.href = "/html/index.html";
    } else {
        alert("Invalid Login ❌");
    }
}


// ✅ RUN AFTER PAGE LOAD
document.addEventListener("DOMContentLoaded", function(){

    // 🔐 LOGIN PROTECTION
    if (!window.location.href.includes("login.html")){
        const status = localStorage.getItem("loggedIn");

        if (status !== "true"){
            window.location.href = "/html/login.html";
        }
    }

    // 🌙 LOAD THEME
    const savedTheme = localStorage.getItem("theme");
    const toggleBtn = document.getElementById("themeToggle");

    if (savedTheme === "dark"){
        document.body.classList.add("dark");
        if(toggleBtn) toggleBtn.textContent = "🔆";
    }

    // 🛒 CART COUNT
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartcount = document.getElementById("cartcount");

    if(cartcount){
        cartcount.innerText = cart.length;
    }

});


// 🌗 THEME TOGGLE
const toggleBtn = document.getElementById("themeToggle");

if(toggleBtn){
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){
            localStorage.setItem("theme", "dark");
            toggleBtn.textContent = "🔆";
        } else {
            localStorage.setItem("theme", "light");
            toggleBtn.textContent = "🌙";
        }
    });
}