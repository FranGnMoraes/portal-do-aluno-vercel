export default function GraficoNotas({ redacoes }) {
  const corrigidas = redacoes.filter((redacao) => redacao.status === "corrigida");

  if (corrigidas.length === 0) return null;

  return (
    <div className="grafico">
      <h2 className="grafico-tit">Notas das corrigidas</h2>
      <div className="barras">
        {corrigidas.map((redacao) => (
          <div className="barra-wrap" key={redacao.id}>
            <div
              className="barra"
              style={{ height: `${(redacao.nota / 1000) * 120}px` }}
            >
              <span className="barra-nota">{redacao.nota}</span>
            </div>
            <span className="barra-rotulo">{redacao.tema}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
