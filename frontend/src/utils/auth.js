export const saveToken = (token) => {
    if (!token) return;
    if (typeof token === "string") {
        localStorage.setItem("access_token", token);
        return;
    }
    if (token.access) localStorage.setItem("access_token", token.access);
    if (token.refresh) localStorage.setItem("refresh_token", token.refresh);
}

export const clearTokens = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
}

export const getAccessToken = () => {
    return localStorage.getItem("access_token");
}

export const authFetch = async (url, options = {}) => {
    const token = getAccessToken();
    const headers = options.headers ? { ...options.headers } : {};
    if (token) headers["Authorization"] = `Bearer ${token}`;
    const isFormData = typeof FormData !== "undefined" && options.body instanceof FormData;
    if (headers["Content-Type"] === undefined) {
        delete headers["Content-Type"];
    }
    if (!isFormData && !headers["Content-Type"]) {
        headers["Content-Type"] = "application/json";
    }
    return fetch(url, { ...options, headers });

}