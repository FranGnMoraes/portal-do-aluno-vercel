import { useState, useEffect } from "react";
import Header from "../components/Header.jsx";
import RedacaoCard from "../components/RedacaoCard.jsx";
import Resumo from "../components/Resumo.jsx";
import GraficoNotas from "../components/GraficoNotas.jsx";
import AlternarTema from "../components/AlternarTema.jsx";
import "../styles/estilo.css";
import { useNavigate } from "react-router-dom";
import { lerSessao, sair } from "../services/auth.js";
import { solicitarApi } from "../services/api.js";

export default function Portal({ tema, aoAlternarTema }) {
  const [redacoes, setRedacoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [erroSalvar, setErroSalvar] = useState(null);
  const [usandoReserva, setUsandoReserva] = useState(false);
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("todas");
  const [novoTema, setNovoTema] = useState("");
  const navegar = useNavigate(); const sessao = lerSessao();

  useEffect(() => {
    solicitarApi("/redacoes")
      .then(({ dados, origem }) => {
        setRedacoes(dados);
        setUsandoReserva(origem === "reserva");
      })
      .catch((error) => {
        console.error("Não foi possível carregar as redações.", error);
        setErro("Não foi possível carregar as redações pela API principal nem pela reserva.");
      })
      .finally(() => setCarregando(false));
  }, []);

  async function adicionar(e) {
    e.preventDefault();
    if (!novoTema.trim()) return;
    setErroSalvar(null);

    try {
      const { dados: salva } = await solicitarApi("/redacoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tema: novoTema, status: "em_correcao" }),
      });
      setRedacoes([...redacoes, salva]);
      setNovoTema("");
    } catch (error) {
      console.error("Não foi possível salvar a nova redação.", error);
      setErroSalvar("Não foi possível salvar: a API de reserva permite apenas leitura.");
    }
  }

  function logout() { sair(); navegar("/login"); }

  const visiveis = redacoes
    .filter((r) => filtro === "todas" || r.status === filtro)
    .filter((r) => r.tema.toLowerCase().includes(busca.toLowerCase()));

  return (
      <div className="pagina">
        {/* TODO (passo 5): barra do topo com a saudação e o botão Sair */}
        <div className="barra-topo">
        <span className="ola">Olá, {sessao.nome}</span>
        <div className="acoes-topo">
          <AlternarTema tema={tema} aoAlternarTema={aoAlternarTema} />
          <button className="btn-sair" onClick={logout}>Sair</button>
        </div>
      </div>

      <Header tema={tema} />

      {usandoReserva && (
        <p className="aviso-fallback" role="status">
          A API principal está indisponível. Exibindo dados de reserva; novas redações não serão salvas.
        </p>
      )}
      {!carregando && !erro && <Resumo redacoes={redacoes} />}
      {!carregando && !erro && <GraficoNotas redacoes={redacoes} />}

      <form className="form-nova" onSubmit={adicionar}>
        <input className="busca" value={novoTema}
          onChange={(e) => setNovoTema(e.target.value)}
          placeholder="Novo tema de redação…" />
        <button className="btn" type="submit">Adicionar</button>
      </form>
      {erroSalvar && <p className="erro" role="alert">{erroSalvar}</p>}

      <input className="busca" value={busca}
        onChange={(e) => setBusca(e.target.value)}
        placeholder="Buscar por tema…" />

      <div className="filtros">
        <button className={filtro === "todas" ? "chip ativo" : "chip"} onClick={() => setFiltro("todas")}>Todas</button>
        <button className={filtro === "corrigida" ? "chip ativo" : "chip"} onClick={() => setFiltro("corrigida")}>Corrigidas</button>
        <button className={filtro === "em_correcao" ? "chip ativo" : "chip"} onClick={() => setFiltro("em_correcao")}>Em correção</button>
      </div>

      {carregando && <p className="carregando">Carregando…</p>}
      {erro && <p className="erro">{erro}</p>}
      {!carregando && !erro && (
        visiveis.length === 0
          ? <p className="vazio">Nenhuma redação encontrada.</p>
          : visiveis.map((r) => <RedacaoCard key={r.id} redacao={r} />)
      )}
    </div>
  );
}
