import { useState } from "react";
import BotoesDeTema from "./BotoesDeTema";
import Previa from "./Previa";

// Pai comum dos dois irmãos: é aqui que o estado "mora".
function PainelDeTema() {
  const [tema, setTema] = useState("claro");

  return (
    <div>
      <BotoesDeTema temaAtual={tema} aoMudarTema={setTema} />
      <Previa tema={tema} />
    </div>
  );
}

export default PainelDeTema;
