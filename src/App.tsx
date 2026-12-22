import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./AppRoutes.tsx";
import { ScrollManager } from "./components/ScrollManager.tsx";

const App = () => (
  <BrowserRouter>
    <ScrollManager />
    <AppRoutes />
  </BrowserRouter>
);

export default App;
