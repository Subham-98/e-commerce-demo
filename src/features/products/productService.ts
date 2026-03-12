import axios from "axios";
import { ProductsSchema } from "./productSchema";

export const fetchProductsAPI = async () => {
  const res = await axios.get("https://fakestoreapi.com/products");

  const parsed = ProductsSchema.parse(res.data);

  return parsed;
};