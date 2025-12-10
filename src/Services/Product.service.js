import axios from "axios";

// ou "data"
export async function addProduct({ name, desc, price }) {
    const response = await axios.post("https://localhost:7242/api/Product");
    return response.data;
}
