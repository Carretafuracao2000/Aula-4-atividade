import Notificacao from "./components/Notificacao";
import PainelDeTema from "./components/PainelDeTema";
import { rotuloDoStatus } from "./utils/statusPedido";

function App() {
  // Status usados para testar o exercício 2 (o último não existe de propósito)
  const statusParaTestar = ["pendente", "pago", "enviado", "entregue", "devolvido"];

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 600, margin: "0 auto", padding: 16 }}>
      <h1>Aula 04: Exercícios propostos</h1>

      <section>
        <h2>Exercício 1: Notificação</h2>
        <Notificacao mensagens={[]} />
        <Notificacao mensagens={["Bem-vindo!"]} />
        <Notificacao mensagens={["Bem-vindo!", "Pedido enviado", "Nova mensagem"]} />
      </section>

      <section>
        <h2>Exercício 2: Status do pedido</h2>
        <ul>
          {statusParaTestar.map((status) => (
            <li key={status}>
              {status}: {rotuloDoStatus(status)}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Exercício 3: Lifting state up</h2>
        <PainelDeTema />
      </section>
    </div>
  );
}

export default App;
