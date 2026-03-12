import { AppShell, Stack, Button } from "@mantine/core";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <AppShell.Navbar p="md">
      <Stack>
        <Button component={Link} to="/" variant="light">
          Home
        </Button>

        <Button component={Link} to="/products" variant="light">
          Products
        </Button>
      </Stack>
    </AppShell.Navbar>
  );
}