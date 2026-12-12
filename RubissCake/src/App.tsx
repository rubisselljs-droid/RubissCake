import "./App.css";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const Home = lazy(() => import("./View/Home.tsx"));
function App() {
  //const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Suspense fallback={<div>CARGANDO RECURSOS...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
