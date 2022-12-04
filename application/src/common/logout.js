function logout() {
    localStorage.removeItem("employee");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("access_token");
}

export default logout;