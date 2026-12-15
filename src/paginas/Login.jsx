import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { salvarSessao } from "../auth.js";
import { API } from "../api.js";
import AlternarTema from "../components/AlternarTema.jsx";
import LogoPortal from "../components/LogoPortal.jsx";
import "../estilo.css";

export default function Login({ tema, aoAlternarTema }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [erro, setErro] = useState(null);
  const navegar = useNavigate();

  async function entrar(e) {
    e.preventDefault();
    setErro(null);

    const emailInformado = email.trim().toLowerCase();
    if (!emailInformado) {
      setErro("Informe seu e-mail para entrar.");
      return;
    }
    if (!senha) {
      setErro("Informe sua senha para entrar.");
      return;
    }

    try {
      const resp = await fetch(API + "/usuarios");
      if (!resp.ok) {
        setErro(
          API === "http://localhost:3001"
            ? "A API local respondeu com erro. Confira se o segundo terminal está executando npm run api."
            : "O serviço de login respondeu com erro. Tente novamente em instantes."
        );
        return;
      }
      const usuarios = await resp.json();
      const usuario = usuarios.find(
        (u) => u.email.toLowerCase() === emailInformado && u.senha === senha
      );
      if (!usuario) {
        setErro("E-mail ou senha não conferem. Verifique os dados e tente novamente.");
        return;
      }
      salvarSessao({ token: "tok_" + usuario.id, nome: usuario.nome });
      navegar("/");
    } catch {
      setErro(
        API === "http://localhost:3001"
          ? "Não foi possível conectar à API local. Abra um segundo terminal e execute npm run api para habilitar o login."
          : "Não foi possível conectar ao serviço de login. Verifique sua conexão e tente novamente."
      );
    }
  }

  return (
    <main className="login-pagina">
      <div className="login">
        <AlternarTema tema={tema} aoAlternarTema={aoAlternarTema} />
        <h1><LogoPortal tema={tema} /></h1>
        <p className="login-sub">Entre para ver suas redações</p>
        <form onSubmit={entrar}>
          <input
            className="busca"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-mail"
          />
          <div className="campo-senha">
            <input
              className="busca"
              type={senhaVisivel ? "text" : "password"}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Senha"
            />
            <button
              className="btn-ver-senha"
              type="button"
              onClick={() => setSenhaVisivel((visivel) => !visivel)}
              aria-label={senhaVisivel ? "Ocultar senha" : "Mostrar senha"}
              aria-pressed={senhaVisivel}
              title={senhaVisivel ? "Ocultar senha" : "Mostrar senha"}
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
                {senhaVisivel && <path d="m4 4 16 16" />}
              </svg>
            </button>
          </div>
          <button className="btn btn-bloco">Entrar</button>
        </form>
        {erro && <p className="erro" role="alert">{erro}</p>}
        <p className="login-dica">Teste: aluno@portal.com / 1234</p>
      </div>
    </main>
  );
}
