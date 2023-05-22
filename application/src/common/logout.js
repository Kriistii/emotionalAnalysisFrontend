function logout() {
    localStorage.removeItem("employee");
    localStorage.removeItem("step");
    localStorage.removeItem("day");
    localStorage.removeItem("session");
    localStorage.removeItem("last_request");
    localStorage.removeItem("last_request_step");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("access_token");
}

export default logout;