function get_input_value(id) {
    return document.querySelector(`${id}`).value;
}

function validate_form() {
    const username = get_input_value("#input-username");
    const password = get_input_value("#input-password");

    if (!username || !password) return null;

    return [username, password];
}

function register_user(e) {
    const result = validate_form();
    if (!result) return null;

    const [username, password] = result;

    window.localStorage.setItem("username", username);
    window.localStorage.setItem("password", password);

    e.target.submit();
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("form").addEventListener("submit", (e) => {
        e.preventDefault();
        register_user(e);
    })
});