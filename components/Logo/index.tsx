"use client";

import Image from "next/image";
import Link from "next/link";
import { useProductContext } from "../../contexts/ProductContext";
import { ProductCategory } from "../../types/product";

type LogoProps = {
  priority?: boolean;
  testId?: string;
};

const Logo: React.FC<LogoProps> = ({ priority, testId }) => {
  const { setActiveFilter, setSearchTerm } = useProductContext();

  const handleClick = () => {
    setActiveFilter(ProductCategory.All);
    setSearchTerm("");
  };

  return (
    <Link
      href="/"
      onClick={handleClick}
      aria-label="Ir para o início"
      className="shrink-0 w-[160px] sm:w-[200px] md:w-[300px]"
    >
      <Image
        src="/assets/logo.svg"
        alt="ECommerce Logo"
        width={300}
        height={300}
        className="w-full h-auto"
        priority={priority}
        data-testid={testId}
      />
    </Link>
  );
};

export default Logo;
