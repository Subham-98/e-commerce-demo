import { AppShell } from "@mantine/core";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 250, breakpoint: "sm" }}
      padding="md"
    >
      <Header />
      <Sidebar />

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}