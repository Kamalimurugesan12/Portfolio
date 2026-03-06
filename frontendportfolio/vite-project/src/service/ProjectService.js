import  axios from "axios";
const API_URL="http://localhost:8080/project";
export const getproject=()=>axios.get(API_URL);