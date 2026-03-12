import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./app/store";
import AppLayout from "./components/layout/AppLayout";
import AppRouter from "./routes/AppRouter";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";

function App() {
  return (
    <Provider store={store}>
      <MantineProvider>
        <Notifications position="top-right" />
        <BrowserRouter>
          <AppLayout>
            <AppRouter />
          </AppLayout>
        </BrowserRouter>
      </MantineProvider>
    </Provider>
  );
}

export default App;