import AppRouter from "./app/router";
import { AppProvider } from "./context/AppContext";

function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}

export default App;
