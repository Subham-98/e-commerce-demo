

import { AppShell, Group, Title, Button } from "@mantine/core";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  return (
    <AppShell.Header px="md">
      <Group justify="space-between" h="100%">
        <Title order={3}>NovaMart</Title>

        <Group>
          <Button
            component={Link}
            to="/"
            variant={location.pathname === "/" ? "filled" : "subtle"}
          >
            Home
          </Button>

          <Button
            component={Link}
            to="/products"
            variant={location.pathname === "/products" ? "filled" : "subtle"}
          >
            Products
          </Button>

          <Button
            component={Link}
            to="/contact"
            variant={location.pathname === "/contact" ? "filled" : "subtle"}
          >
            Contact
          </Button>
        </Group>
      </Group>
    </AppShell.Header>
  );
}