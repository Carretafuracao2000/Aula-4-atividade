// Este componente só EXIBE: recebe o tema por props e desenha a prévia.
function Previa({ tema }) {
  const estilo = {
    padding: 16,
    marginTop: 12,
    borderRadius: 8,
    border: "1px solid #888",
    backgroundColor: tema === "claro" ? "#ffffff" : "#222222",
    color: tema === "claro" ? "#222222" : "#ffffff",
  };

  return (
    <div style={estilo}>
      <h3>Prévia</h3>
      <p>O tema atual é: {tema}.</p>
    </div>
  );
}

export default Previa;
