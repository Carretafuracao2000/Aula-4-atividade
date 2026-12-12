function Notificacao({ mensagens }) {
  // Early return: resolve o caso "sem notificações" logo no começo
  // e o restante do componente só cuida de quando existe algo para mostrar.
  if (mensagens.length === 0) {
    return <p>Nenhuma notificação nova.</p>;
  }

  const quantidade = mensagens.length;

  return (
    <p>
      {/* Ternário: escolhe entre singular e plural */}
      Você tem {quantidade}{" "}
      {quantidade === 1 ? "notificação nova" : "notificações novas"}.
    </p>
  );
}

export default Notificacao;
