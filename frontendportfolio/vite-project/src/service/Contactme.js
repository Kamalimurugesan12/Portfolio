import axios from "axios";
const API_URL="http://localhost:8080/contact";
export const getcontact=()=>axios.get(API_URL);