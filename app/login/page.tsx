import Link from "next/link";
import { buttonVariants } from "../../components/Button";

export default function LoginPage() {
  return (
    <div className="font-montserrat text-center px-8 py-16">
      <h1 className="text-2xl font-bold mb-4">Minha conta</h1>
      <p className="text-gray-600 mb-8">
        Esta loja é uma demonstração e não tem cadastro. Seu carrinho fica salvo
        neste navegador.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/cart" className={buttonVariants()}>
          Ver carrinho
        </Link>
        <Link href="/" className={buttonVariants({ variant: "secondary" })}>
          Continuar comprando
        </Link>
      </div>
    </div>
  );
}
