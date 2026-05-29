import { useState } from 'react';
import { Product, getEmojiForName } from '../data';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: (selected: Product[]) => void;
  currentSelected: Product[];
  allLibrary: Product[];
  onAddCustomProduct: (product: Product) => void;
  onDeleteCustomProduct: (id: string) => void;
}

export default function SettingsModal({ isOpen, onClose, currentSelected, allLibrary, onAddCustomProduct, onDeleteCustomProduct }: SettingsModalProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(currentSelected.map(p => p.id));
  const [customName, setCustomName] = useState('');
  const [customEmoji, setCustomEmoji] = useState('');

  if (!isOpen) return null;

  const toggleSelection = (product: Product) => {
    if (selectedIds.includes(product.id)) {
      setSelectedIds(selectedIds.filter(id => id !== product.id));
    } else if (selectedIds.length < 12) {
      setSelectedIds([...selectedIds, product.id]);
    }
  };

  const save = () => {
    const selectedProducts = allLibrary.filter(p => selectedIds.includes(p.id));
    onClose(selectedProducts);
  };

  const addCustom = () => {
    if (customName) {
      onAddCustomProduct({ id: Date.now().toString(), name: customName, emoji: getEmojiForName(customName), category: 'Eigen' });
      setCustomName('');
    }
  };

  const categories = Array.from(new Set(allLibrary.map(p => p.category)));

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl max-h-[80vh] rounded-3xl p-6 shadow-2xl flex flex-col">
        <h2 className="text-2xl font-bold mb-4">Selecteer 12 producten ({selectedIds.length}/12)</h2>
        <div className="flex gap-2 mb-4 p-4 bg-gray-50 rounded-xl">
            <input value={customName} onChange={e => setCustomName(e.target.value)} placeholder="Naam product" className="flex-grow p-2 border rounded-lg" />
            <button onClick={addCustom} className="p-2 bg-green-500 text-white rounded-lg font-bold">Toevoegen</button>
        </div>
        <div className="flex-grow overflow-y-auto space-y-4 pr-2">
          {categories.map(cat => (
            <div key={cat}>
              <h3 className="font-bold text-gray-500 uppercase text-xs tracking-wider mb-2">{cat}</h3>
              <div className="grid grid-cols-4 gap-2">
                {allLibrary.filter(p => p.category === cat).map(product => (
                  <button
                    key={product.id}
                    onClick={() => toggleSelection(product)}
                    className={`p-2 rounded-xl text-sm border relative ${selectedIds.includes(product.id) ? 'bg-blue-100 border-blue-500' : 'bg-gray-50 border-gray-200'}`}
                  >
                    {product.category === 'Eigen' && (
                      <span onClick={(e) => { e.stopPropagation(); onDeleteCustomProduct(product.id); }} className="absolute top-0 right-0 p-1 text-red-500 text-xs">x</span>
                    )}
                    <div className="text-xl">{product.emoji}</div>
                    <div>{product.name}</div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button onClick={save} className="mt-6 w-full p-3 bg-blue-600 text-white rounded-xl font-bold">Opslaan</button>
      </div>
    </div>
  );
}
