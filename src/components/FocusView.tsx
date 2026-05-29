import { AppProduct } from '../data';

interface Props {
  products: AppProduct[];
}

export default function FocusView({ products }: Props) {
  // Take first 12 products for the "widget" view
  const widgetProducts = products.slice(0, 12);
  
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {widgetProducts.map(p => (
        <div key={p.id} className={`p-4 rounded-2xl flex flex-col items-center justify-center border-2 ${p.status === 'EMPTY' ? 'bg-red-50 border-red-200' : 'bg-white border-gray-100'}`}>
            <div className="text-4xl mb-2">{p.emoji}</div>
            <div className="text-sm font-medium text-gray-700 text-center">{p.name}</div>
        </div>
      ))}
    </div>
  );
}
