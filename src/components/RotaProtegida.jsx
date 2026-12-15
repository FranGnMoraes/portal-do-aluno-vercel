// TODO (passo 4): proteger a rota.
import { Navigate } from "react-router-dom";
import { lerSessao } from "../services/auth.js";

export default function RotaProtegida({ children }) {
  // TODO (passo 4): se NÃO houver sessão, redirecione para "/login":
  const sessao = lerSessao();
  if (!sessao) return <Navigate to="/login" />;
  return children;
}
