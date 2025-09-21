import axios from "axios";

export const Api = axios.create({
    baseURL: "https://bug-free-space-train-pxg5gwjrvprhrxv-5000.app.github.dev/api",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});