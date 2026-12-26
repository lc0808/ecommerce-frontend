"use client";

import Link from "next/link";
import { buttonVariants } from "../Button";
import Logo from "../Logo";
import { ProductCategory } from "../../types/product";
import { useProductContext } from "../../contexts/ProductContext";

const FOOTER_LINKS = [
  { category: ProductCategory.All, label: "Home" },
  { category: ProductCategory.Sneakers, label: ProductCategory.Sneakers },
  { category: ProductCategory.TShirts, label: ProductCategory.TShirts },
  { category: ProductCategory.Pants, label: ProductCategory.Pants },
];

const MATIZ_URL = "https://matiz-store-lucasvieira-dev.vercel.app/";

export default function Footer() {
  const { setActiveFilter } = useProductContext();

  return (
    <footer className="font-montserrat bg-[#f2f2f2]">
      <div className="flex flex-row justify-between w-full items-center p-2 sm:p-6 pb-0 sm:pb-1">
        <Logo priority testId="footer-logo" />
        <div className="p-0.5 sm:p-6 flex flex-row gap-1.5 sm:gap-9">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.category}
              href="/"
              onClick={() => setActiveFilter(link.category)}
              className={buttonVariants({
                variant: "ghost",
                className:
                  "hover:font-medium transition-all ease-in-out duration-150 text-xs md:text-base max-md:px-0",
              })}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      <p className="text-sm text-gray-600 px-4 sm:px-9 md:px-10 pt-4 pb-6">
        Esta loja segue um protótipo pronto. Os mesmos produtos têm uma versão
        com design autoral:{" "}
        <a
          href={MATIZ_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-gray-900"
        >
          conheça a Matiz
        </a>
        .
      </p>
    </footer>
  );
}
