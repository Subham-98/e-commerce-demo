
import { SimpleGrid, Container } from "@mantine/core";
import { useMemo } from "react";
import { useAppSelector } from "../../hooks/reduxHooks";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const products = useAppSelector((state) => state.products.products);

  const memoProducts = useMemo(() => products, [products]);

  return (
    <Container size="xl">
      <SimpleGrid
        cols={{ base: 1, sm: 2, md: 3, lg: 4 }}
        spacing="lg"
      >
        {memoProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </SimpleGrid>
    </Container>
  );
}