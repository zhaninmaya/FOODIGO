
document.getElementById("show-register").onclick = () => {
    document.getElementById("login-form").style.display = "none";
    document.getElementById("register-form").style.display = "block";
};

document.getElementById("show-login").onclick = () => {
    document.getElementById("register-form").style.display = "none";
    document.getElementById("login-form").style.display = "block";
};


function getUsers() {
    return JSON.parse(localStorage.getItem("foodigoUsers")) || [];
}


function saveUsers(users) {
    localStorage.setItem("foodigoUsers", JSON.stringify(users));
}

function logout() {
    localStorage.removeItem("foodigoLoggedIn");
    window.location.href = "index.html";
}


document.getElementById("registerBtn").onclick = () => {
    let username = document.getElementById("reg-username").value.trim();
    let email = document.getElementById("reg-email").value.trim();
    let password = document.getElementById("reg-password").value.trim();
    let error = document.getElementById("regErrorMsg");

    if (!username || !email || !password) {
        error.textContent = "Fill all fields!";
        return;
    }

    let users = getUsers();

    if (users.some(u => u.email === email)) {
        error.textContent = "Email already exists!";
        return;
    }

    users.push({ username, email, password });
    saveUsers(users);

    
    window.location.href = "home.html";
};


document.getElementById("loginBtn").onclick = () => {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let error = document.getElementById("errorMsg");

    let users = getUsers();

    let user = users.find(u =>
        (u.username === username || u.email === username) &&
        u.password === password
    );

    if (user) {
        localStorage.setItem("foodigoLoggedIn", JSON.stringify(user));

        
        window.location.href = "home.html";
    } else {
        error.textContent = "Invalid login!";
    }
};



//This is Chatgpt di ko alam paano mag java wth