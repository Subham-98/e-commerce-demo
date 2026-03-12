
import { Card, Image, Text, Group, Badge } from "@mantine/core";
import type { Product } from "../../features/products/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card
      shadow="md"
      radius="lg"
      padding="md"
      withBorder
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Card.Section>
        <Image
          src={product.image}
          height={180}
          fit="contain"
          p="md"
        />
      </Card.Section>

      <Text fw={600} mt="sm" lineClamp={2}>
        {product.title}
      </Text>

      <Group justify="space-between" mt="sm">
        <Badge color="blue" variant="light">
          {product.category}
        </Badge>

        <Text fw={700}>${product.price}</Text>
      </Group>
    </Card>
  );
}