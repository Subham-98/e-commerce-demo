
import { Title, Text, Button, Container, Stack } from "@mantine/core";

type HeroSectionProps = {
  onExplore: () => void;
};

export default function HeroSection({ onExplore }: HeroSectionProps) {
  return (
    <Container size="md" py={80} style={{ textAlign: "center" }}>
      <Stack align="center">
        <Title order={1}>Welcome to Our Store</Title>

        <Text mt="md" size="lg">
          Discover amazing products in our store.
        </Text>

        <Button size="lg" mt="lg" onClick={onExplore}>
          Explore Products
        </Button>
      </Stack>
    </Container>
  );
}