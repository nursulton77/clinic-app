export const login = (username: string, password: string) => {
    if (username === "admin" && password === "1234") {
        const user = { username };
    localStorage.setItem("user", JSON.stringify(user));
        return true;
    }
    return false;
};

export const logout = () => {
    localStorage.removeItem("user");
};

export const getUser = () => {
    return JSON.parse(localStorage.getItem("user") || "null");
};