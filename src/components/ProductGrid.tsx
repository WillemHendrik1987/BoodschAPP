import { AppProduct } from '../data';

interface ProductGridProps {
  products: AppProduct[];
  onToggle: (id: string) => void;
}

export default function ProductGrid({ products, onToggle }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map(product => (
        <button
          key={product.id}
          onClick={() => onToggle(product.id)}
          className={`h-40 rounded-3xl flex flex-col items-center justify-center shadow-sm transform transition active:scale-95 border
            ${product.status === 'EMPTY' 
              ? 'bg-[#FCE8E6] border-2 border-[#EA4335] shadow-lg' 
              : 'bg-white border-[#E0E0E0]'}`}
        >
          <div className="w-16 h-16 mb-2 flex items-center justify-center text-4xl">{product.emoji}</div>
          <span className={`font-bold text-lg ${product.status === 'EMPTY' ? 'text-[#C5221F]' : 'text-[#333333]'}`}>
            {product.name}
          </span>
          <span className={`text-xs font-black uppercase mt-1 tracking-widest ${product.status === 'EMPTY' ? 'text-[#EA4335]' : 'text-gray-400'}`}>
            {product.status === 'EMPTY' ? 'OP!' : 'Aanwezig'}
          </span>
        </button>
      ))}
    </div>
  );
}
