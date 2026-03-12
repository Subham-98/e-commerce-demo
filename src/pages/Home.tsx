
import {
  Box,
  Modal,
  Grid,
  Card,
  Image,
  Text,
  Button,
} from "@mantine/core";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HeroSection from "../components/hero/HeroSection";
import { api } from "../services/api";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

export default function Home() {
  const navigate = useNavigate();
  const [opened, setOpened] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/products?limit=4");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      {/* HERO SECTION COMPONENT */}
      <Box
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f8f9fa",
        }}
      >
        <HeroSection onExplore={() => setOpened(true)} />
      </Box>

      {/* EXPLORE PRODUCTS MODAL */}
      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title="Trending Products"
        size="lg"
      >
        <Grid>
          {products.map((product) => (
            <Grid.Col span={6} key={product.id}>
              <Card
                shadow="sm"
                padding="md"
                withBorder
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Card.Section>
                  <Image
                    src={product.image}
                    height={120}
                    fit="contain"
                    p="md"
                  />
                </Card.Section>

                <Text lineClamp={2} fw={500} mt="sm">
                  {product.title}
                </Text>

                <Text fw={700} c="blue" mt="auto">
                  ${product.price}
                </Text>
              </Card>
            </Grid.Col>
          ))}
        </Grid>

        <Button
          fullWidth
          mt="md"
          onClick={() => {
            setOpened(false);
            navigate("/products");
          }}
        >
          View All Products
        </Button>
      </Modal>
    </>
  );
}