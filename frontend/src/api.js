import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const sendChat = (text) =>
  API.post(`/agent?input_text=${text}`);

export const getInteractions = () =>
  API.get("/interactions");