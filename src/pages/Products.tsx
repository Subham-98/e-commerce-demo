import { useEffect } from "react";
import ProductList from "../components/product/ProductList";
import { useAppDispatch } from "../hooks/reduxHooks";
import { fetchProducts } from "../features/products/productSlice";

export default function Products() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  return <ProductList />;
}