import axios from "axios";

const API = axios.create({
  baseURL: "http://192.168.64.1:5000", // Use your backend's IP and port
});

export default API;

