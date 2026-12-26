const TOPICS = [
  {
    id: "refunds",
    title: "Reembolsos",
    text: "Nenhuma compra é cobrada, então não há valores a reembolsar.",
  },
  {
    id: "shipping",
    title: "Entregas e frete",
    text: "O frete fixo de R$ 40,00 é ilustrativo e nenhum produto é enviado.",
  },
  {
    id: "returns",
    title: "Trocas e devoluções",
    text: "Como os pedidos são simulados, não há produtos para trocar ou devolver.",
  },
];

export default function HelpPage() {
  return (
    <div className="font-montserrat w-full max-w-2xl mx-auto px-8 py-10">
      <h1 className="text-3xl font-extrabold">Ajuda</h1>
      <p className="text-gray-600 mt-4">
        Esta loja é uma demonstração. Você pode navegar, montar o carrinho e
        finalizar um pedido simulado.
      </p>
      {TOPICS.map((topic) => (
        <section key={topic.id} id={topic.id} className="mt-8 scroll-mt-8">
          <h2 className="text-xl font-semibold">{topic.title}</h2>
          <p className="text-gray-600 mt-2">{topic.text}</p>
        </section>
      ))}
    </div>
  );
}
