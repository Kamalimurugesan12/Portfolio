import axios from "axios";
const API_URL="http://localhost:8080/aboutme";
 export const getaboutme=()=>axios.get(API_URL);
