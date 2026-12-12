// Tabela de tradução: cada status "técnico" aponta para um texto amigável.
// Usar um objeto evita uma cadeia enorme de if / else if.
const ROTULOS = {
  pendente: "Aguardando pagamento",
  pago: "Pagamento confirmado",
  enviado: "Pedido a caminho",
  entregue: "Pedido entregue",
  cancelado: "Pedido cancelado",
};

export function rotuloDoStatus(status) {
  // Se o status não existir no objeto, o resultado é undefined.
  // O ?? entra aí e devolve o texto de segurança.
  return ROTULOS[status] ?? "Status desconhecido";
}
