// Este componente só DISPARA a mudança: não guarda estado nenhum.
// Ele recebe o tema atual (para destacar o botão ativo)
// e a função que avisa o pai quando o usuário clica.
function BotoesDeTema({ temaAtual, aoMudarTema }) {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <button
        onClick={() => aoMudarTema("claro")}
        disabled={temaAtual === "claro"}
      >
        Tema claro
      </button>

      <button
        onClick={() => aoMudarTema("escuro")}
        disabled={temaAtual === "escuro"}
      >
        Tema escuro
      </button>
    </div>
  );
}

export default BotoesDeTema;
