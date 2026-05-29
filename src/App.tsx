/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState, useEffect } from 'react';
import ProductGrid from './components/ProductGrid';
import FocusView from './components/FocusView';
import SettingsModal from './components/SettingsModal';
import HouseholdManager from './components/HouseholdManager';
import { Settings, Users } from 'lucide-react';
import { AppProduct, Product, productsLibrary, HouseholdMember } from './data';

const demoProducts: AppProduct[] = productsLibrary.slice(0, 12).map((p, i) => ({ ...p, status: i % 3 === 0 ? 'EMPTY' : 'AVAILABLE' }));
const demoMembers: HouseholdMember[] = [
    { id: 'd1', name: 'DemoUser', avatar: null },
    { id: 'd2', name: 'FamilyMember', avatar: null }
];

export default function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHouseholdOpen, setIsHouseholdOpen] = useState(false);
  const [householdName, setHouseholdName] = useState(() => localStorage.getItem('householdName') || 'De Keijzer clan');
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isFocusView, setIsFocusView] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<AppProduct[]>(() => {
    const saved = localStorage.getItem('selectedProducts');
    if (saved) return JSON.parse(saved);
    // Default
    return productsLibrary.slice(0, 12).map(p => ({ ...p, status: 'AVAILABLE' }));
  });
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [isLoadingSuggestion, setIsLoadingSuggestion] = useState(false);
  const [customLibrary, setCustomLibrary] = useState<Product[]>(() => {
    const saved = localStorage.getItem('customLibrary');
    return saved ? JSON.parse(saved) : [];
  });
  const [members, setMembers] = useState<HouseholdMember[]>(() => {
    const saved = localStorage.getItem('householdMembers');
    return saved ? JSON.parse(saved) : [];
  });

  const activeProducts = isDemoMode ? demoProducts : selectedProducts;
  const activeMembers = isDemoMode ? demoMembers : members;

  useEffect(() => {
    localStorage.setItem('customLibrary', JSON.stringify(customLibrary));
  }, [customLibrary]);

  useEffect(() => {
    localStorage.setItem('householdMembers', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('householdName', householdName);
  }, [householdName]);

  const addCustomProduct = (product: Product) => {
    setCustomLibrary([...customLibrary, product]);
  };

  const deleteCustomProduct = (id: string) => {
    setCustomLibrary(prev => prev.filter(p => p.id !== id));
    setSelectedProducts(prev => prev.filter(p => p.id !== id));
  };

  const getAISuggestion = async () => {
    setIsLoadingSuggestion(true);
    const emptyItems = activeProducts
      .filter(p => p.status === 'EMPTY')
      .map(p => p.name);
    
    try {
      const resp = await fetch("/api/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emptyItems }),
      });
      const data = await resp.json();
      setSuggestion(data.suggestion);
    } catch (e) {
      console.error(e);
      setSuggestion("Kon geen suggestie ophalen.");
    } finally {
      setIsLoadingSuggestion(false);
    }
  };

  const allLibrary = [...productsLibrary, ...customLibrary];

  useEffect(() => {
    localStorage.setItem('selectedProducts', JSON.stringify(selectedProducts));
  }, [selectedProducts]);

  const toggleStatus = (id: string) => {
    if (isDemoMode) return; // Cannot toggle in demo mode
    setSelectedProducts(prev =>
      prev.map(p =>
        p.id === id ? { ...p, status: p.status === 'AVAILABLE' ? 'EMPTY' : 'AVAILABLE' } : p
      )
    );
  };

  const handleSettingsClose = (newProducts: Product[]) => {
    setIsSettingsOpen(false);
    setSelectedProducts(newProducts.map(p => {
      const existing = selectedProducts.find(ep => ep.id === p.id);
      return { ...p, status: existing?.status || 'AVAILABLE' };
    }));
  };

  const emptyCount = activeProducts.filter(p => p.status === 'EMPTY').length;

  return (
    <div className="w-full min-h-screen bg-[#F8F9FA] flex flex-col font-sans p-4 md:p-8">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-[#333333] tracking-tight">BoodschApp</h1>
          <p className="text-gray-500 text-sm mt-1">Huishouden: {isDemoMode ? "DEMO" : householdName}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button 
            onClick={() => setIsDemoMode(!isDemoMode)}
            className={`px-4 py-2 rounded-full text-sm font-bold shadow-sm ${isDemoMode ? 'bg-orange-100 text-orange-700 border border-orange-300' : 'bg-gray-100 text-gray-700 border border-gray-300'}`}
          >
            {isDemoMode ? "Demo Aan" : "Demo Uit"}
          </button>
          <button 
            onClick={() => setIsFocusView(!isFocusView)}
            className={`px-4 py-2 rounded-full text-sm font-bold shadow-sm ${isFocusView ? 'bg-blue-100 text-blue-700 border border-blue-300' : 'bg-gray-100 text-gray-700 border border-gray-300'}`}
          >
            {isFocusView ? "Dashboard" : "Focus Widget"}
          </button>
          <div className="bg-[#FCE8E6] border border-[#EA4335] px-4 py-2 rounded-full flex items-center shadow-sm">
            <div className="w-2 h-2 rounded-full bg-[#EA4335] mr-2"></div>
            <span className="text-[#C5221F] font-bold text-sm uppercase tracking-wider">{emptyCount} ontbrekend</span>
          </div>
          <button 
            onClick={getAISuggestion}
            className="bg-purple-100 border border-purple-300 px-4 py-2 rounded-full text-purple-700 font-bold text-sm shadow-sm"
          >
            {isLoadingSuggestion ? "..." : "AI Suggestie"}
          </button>
          <button 
            onClick={() => setIsHouseholdOpen(true)}
            className="w-10 h-10 bg-white border border-[#E0E0E0] rounded-xl flex items-center justify-center cursor-pointer shadow-sm"
          >
            <Users className="w-5 h-5 text-gray-400" />
          </button>
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="w-10 h-10 bg-white border border-[#E0E0E0] rounded-xl flex items-center justify-center cursor-pointer shadow-sm"
          >
            <Settings className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {isFocusView ? <FocusView products={activeProducts} /> : <ProductGrid products={activeProducts} onToggle={toggleStatus} />}

      {suggestion && (
        <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-2xl text-purple-800 text-sm">
          {suggestion}
        </div>
      )}

      {/* Bottom Bar Info */}
      <div className="mt-6 flex justify-between items-center">
        <div className="flex space-x-2">
           {activeMembers.map(m => (
             <div key={m.id} className="w-10 h-10 rounded-full border-2 border-white shadow bg-gray-200 overflow-hidden">
                {m.avatar ? <img src={m.avatar} className="w-full h-full object-cover" /> : <div className="text-sm font-bold flex items-center justify-center h-full text-gray-500">{m.name[0]}</div>}
             </div>
           ))}
        </div>
        <div className="text-[10px] text-gray-400 font-mono">ID: XJ8-92L</div>
      </div>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={handleSettingsClose} 
        currentSelected={selectedProducts}
        allLibrary={allLibrary}
        onAddCustomProduct={addCustomProduct}
        onDeleteCustomProduct={deleteCustomProduct}
      />

      {isHouseholdOpen && (
          <HouseholdManager members={activeMembers} onUpdate={setMembers} onClose={() => setIsHouseholdOpen(false)} householdId="default-household" householdName={householdName} setHouseholdName={setHouseholdName} />
      )}
    </div>
  );
}
