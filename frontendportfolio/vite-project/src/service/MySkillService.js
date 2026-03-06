import axios from "axios";
const API_URL="http://localhost:8080/skills";
export const getskills=()=>axios.get(API_URL);