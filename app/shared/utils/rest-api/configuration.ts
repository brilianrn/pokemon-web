import type { AxiosInstance } from "axios";
import axios from "axios";

const timestamp = Date.now();

const http: AxiosInstance = axios.create({
  baseURL: "https://pokeapi.co",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    "X-Timestamp": timestamp.toString(),
  },
  timeout: parseInt("60000"),
});

export const dataStoreApi = http;
