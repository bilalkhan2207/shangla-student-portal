const API_URL = "http://localhost:5000/api";

async function apiRequest(endpoint, options = {}) {

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    const text = await response.text();

    console.log("API Status:", response.status);
    console.log("API Response:", text);

    let data;

    try {
        data = JSON.parse(text);
    } catch (error) {
        throw new Error(
            `Server returned invalid response. Status: ${response.status}`
        );
    }

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
}


async function registerUser(userData) {

    return await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(userData)
    });

}


async function loginUser(email, password) {

    return await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({
            email,
            password
        })
    });

}