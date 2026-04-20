function get_user_credentials() {
    const username = window.localStorage.getItem("username");
    const password = window.localStorage.getItem("password");
    
    if (!username || !password) return null;

    return [username, password];
}

function redirect_user(credentials) {
    if (!credentials) window.location.href = "/login.html";

    const [username, password] = credentials;
}

function welcome_user(credentials) {
    const [username, password] = credentials;

    document.querySelector("#welcome-message").textContent = `Hello, ${username}`;
    console.log(`User credentials:\n username: ${username}\n password: ${password}`);
}

document.addEventListener("DOMContentLoaded", () => {
    const credentials = get_user_credentials();
    redirect_user(credentials);
    welcome_user(credentials);
});