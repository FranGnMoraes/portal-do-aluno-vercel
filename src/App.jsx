import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./paginas/Login.jsx";
import Portal from "./paginas/Portal.jsx";
import RotaProtegida from "./components/RotaProtegida.jsx";

export default function App() {
  const [tema, setTema] = useState(() =>
    localStorage.getItem("portal-tema") === "escuro" ? "escuro" : "claro"
  );

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    localStorage.setItem("portal-tema", tema);
  }, [tema]);

  function alternarTema() {
    setTema((atual) => (atual === "escuro" ? "claro" : "escuro"));
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={<Login tema={tema} aoAlternarTema={alternarTema} />}
      />
      <Route path="/" element={
        <RotaProtegida>
          <Portal tema={tema} aoAlternarTema={alternarTema} />
        </RotaProtegida>
      } />
    </Routes>
  );
}
