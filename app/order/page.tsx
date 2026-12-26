"use client";

import Link from "next/link";
import { buttonVariants } from "../../components/Button";
import { useCartContext } from "../../contexts/CartContext";

export default function OrderPage() {
  const { lastOrder } = useCartContext();

  if (!lastOrder) {
    return (
      <div className="font-montserrat text-center px-8 py-16">
        <h1 className="text-2xl font-bold mb-4">Nenhum pedido por aqui</h1>
        <p className="text-gray-600 mb-8">
          Finalize uma compra no carrinho para ver o resumo do pedido
        </p>
        <Link href="/" className={buttonVariants()}>
          Ver produtos
        </Link>
      </div>
    );
  }

  const { number, items, subtotal, freight } = lastOrder;

  return (
    <div className="font-montserrat w-full max-w-2xl mx-auto px-8 py-10">
      <h1 className="text-3xl font-extrabold">Pedido confirmado</h1>
      <p className="text-lg text-gray-800 mt-2" data-testid="order-number">
        Pedido nº {number}
      </p>
      <p className="text-gray-600 mt-4">
        Esta loja é uma demonstração: o pedido é simulado, nada foi cobrado e
        nenhum produto será enviado.
      </p>

      <ul className="mt-8 space-y-3" data-testid="order-items">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4">
            <span>
              {item.quantity}x {item.name}
            </span>
            <span className="whitespace-nowrap">
              R${" "}
              {((item.promotional_price ?? item.price) * item.quantity).toFixed(
                2
              )}
            </span>
          </li>
        ))}
      </ul>

      <div className="h-px bg-gray-200 my-6" />
      <div className="flex justify-between text-gray-600">
        <span>Frete</span>
        <span>R$ {freight.toFixed(2)}</span>
      </div>
      <div className="flex justify-between font-bold text-lg mt-3">
        <span>Total</span>
        <span data-testid="order-total">
          R$ {(subtotal + freight).toFixed(2)}
        </span>
      </div>

      <Link href="/" className={buttonVariants({ className: "w-full mt-8" })}>
        CONTINUAR COMPRANDO
      </Link>
    </div>
  );
}
