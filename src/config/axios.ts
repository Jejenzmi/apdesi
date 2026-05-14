import axios from "axios";

const base_url =
  process.env.NEXT_PUBLIC_BASE_API_URL || "http://localhost:3000/api/";

export default axios.create({
  baseURL: base_url,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});
