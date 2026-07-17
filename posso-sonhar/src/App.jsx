import { useState } from "react";

import Home from "./pages/Home";
import ArtigoPage from "./components/artigoPage";

function App() {
  const [artigoAtual, setArtigoAtual] = useState(null);

  return (
    <>
      {artigoAtual === null ? (
        <Home setArtigoAtual={setArtigoAtual} />
      ) : (
        <ArtigoPage artigo={artigoAtual} voltar={() => setArtigoAtual(null)} />
      )}
    </>
  );
}

export default App;
