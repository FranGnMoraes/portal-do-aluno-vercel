export default function AlternarTema({ tema, aoAlternarTema }) {
  const escuro = tema === "escuro";
  const descricao = escuro ? "Ativar tema claro" : "Ativar tema escuro";

  return (
    <button
      className="btn-tema"
      type="button"
      onClick={aoAlternarTema}
      aria-label={descricao}
      aria-pressed={escuro}
      title={descricao}
    >
      <span className="icone-tema" aria-hidden="true">
        {escuro ? "☀" : "☾"}
      </span>
      <span className="tema-label">{escuro ? "Claro" : "Escuro"}</span>
    </button>
  );
}
