import axios from "axios";
const API_URL="http://localhost:8080/experiance";
export const getexperiance=()=>axios.get(API_URL);