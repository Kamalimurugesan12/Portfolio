import axios from "axios";

const API_URL = "http://localhost:8080/profile";

export const getprofile = () => axios.get(API_URL);
