export default function Resumo({ redacoes }) {
  const corrigidas = redacoes.filter((redacao) => redacao.status === "corrigida");
  const media = corrigidas.length
    ? Math.round(
        corrigidas.reduce((soma, redacao) => soma + redacao.nota, 0) /
          corrigidas.length
      )
    : 0;

  return (
    <div className="resumo">
      <div className="stat">
        <span className="num">{redacoes.length}</span>
        <span className="rot">redações</span>
      </div>
      <div className="stat">
        <span className="num">{corrigidas.length}</span>
        <span className="rot">corrigidas</span>
      </div>
      <div className="stat">
        <span className="num">{media}</span>
        <span className="rot">média</span>
      </div>
    </div>
  );
}
