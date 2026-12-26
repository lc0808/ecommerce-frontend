import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useProductContext } from "../../contexts/ProductContext";
import { SortOrder } from "../../types/product";

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: SortOrder.Default, label: "Ordenar por" },
  { value: SortOrder.LowestPrice, label: "Menor preço" },
  { value: SortOrder.HighestPrice, label: "Maior preço" },
  { value: SortOrder.Name, label: "Nome" },
];

const ProductSort: React.FC = () => {
  const { sortOrder, setSortOrder } = useProductContext();

  return (
    <div className="relative w-40 sm:w-44 md:w-72">
      <select
        aria-label="Ordenar por"
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value as SortOrder)}
        className="w-full h-12 pl-3 pr-10 appearance-none cursor-pointer bg-white border border-gray-600 text-base md:text-lg text-gray-800"
        data-testid="sort-select"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 pointer-events-none text-gray-800" />
    </div>
  );
};

export default ProductSort;
