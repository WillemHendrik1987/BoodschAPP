export interface Product {
  id: string;
  name: string;
  emoji: string;
  category: string;
}

export interface HouseholdMember {
  id: string;
  name: string;
  avatar: string | null; // Data URI
}

export interface AppProduct extends Product {
  status: 'AVAILABLE' | 'EMPTY';
}

export function getEmojiForName(name: string): string {
  const n = name.toLowerCase();
  // Zuivel
  if (n.includes('melk')) return '🥛';
  if (n.includes('yoghurt')) return '🥣';
  if (n.includes('boter')) return '🧈';
  if (n.includes('kaas')) return '🧀';
  if (n.includes('ei')) return '🥚';
  if (n.includes('kefir')) return '🍶';
  
  // Bakkerij & Ontbijt
  if (n.includes('brood')) return '🍞';
  if (n.includes('koffie')) return '☕';
  if (n.includes('thee')) return '🍵';
  if (n.includes('jam') || n.includes('confituur')) return '🍓';
  if (n.includes('choc')) return '🍫';
  
  // Maaltijden
  if (n.includes('rijst')) return '🍚';
  if (n.includes('pasta')) return '🍝';
  if (n.includes('vlees')) return '🥩';
  if (n.includes('vis')) return '🐟';
  
  // Groente & Fruit
  if (n.includes('fruit') || n.includes('appel') || n.includes('banaan')) return '🍎';
  if (n.includes('groent') || n.includes('broccoli') || n.includes('wortel')) return '🥦';
  
  // Huishoudelijk
  if (n.includes('wc') || n.includes('papier') || n.includes('rol')) return '🧻';
  if (n.includes('was') || n.includes('afwas')) return '🧼';
  
  // Huisdieren
  if (n.includes('kat')) return '🐱';
  if (n.includes('hond')) return '🐶';
  
  return '🛒';
}

export const productsLibrary: Product[] = [
  { id: '1', name: 'Melk', emoji: '🥛', category: 'Zuivel & Gekoeld' },
  { id: '2', name: 'Havermelk', emoji: '🌾', category: 'Zuivel & Gekoeld' },
  { id: '3', name: 'Boter', emoji: '🧈', category: 'Zuivel & Gekoeld' },
  { id: '4', name: 'Eieren', emoji: '🥚', category: 'Zuivel & Gekoeld' },
  { id: '5', name: 'Kaas', emoji: '🧀', category: 'Zuivel & Gekoeld' },
  { id: '6', name: 'Kefir', emoji: '🍶', category: 'Zuivel & Gekoeld' },
  { id: '7', name: 'Yoghurt', emoji: '🥣', category: 'Zuivel & Gekoeld' },

  { id: '8', name: 'Brood', emoji: '🍞', category: 'Ontbijt & Bakkerij' },
  { id: '9', name: 'Afbakbroodjes', emoji: '🥐', category: 'Ontbijt & Bakkerij' },
  { id: '10', name: 'Koffiebonen', emoji: '☕', category: 'Ontbijt & Bakkerij' },
  { id: '11', name: 'Thee', emoji: '🍵', category: 'Ontbijt & Bakkerij' },
  { id: '12', name: 'Chocopasta', emoji: '🍫', category: 'Ontbijt & Bakkerij' },
  { id: '13', name: 'Confituur', emoji: '🍓', category: 'Ontbijt & Bakkerij' },
  { id: '14', name: 'Proteinedrank', emoji: '💪', category: 'Ontbijt & Bakkerij' },

  { id: '15', name: 'Rijst', emoji: '🍚', category: 'Voorraadkast' },
  { id: '16', name: 'Pasta', emoji: '🍝', category: 'Voorraadkast' },
  { id: '17', name: 'Tomatensaus', emoji: '🥫', category: 'Voorraadkast' },
  { id: '18', name: 'Olijfolie', emoji: '🧴', category: 'Voorraadkast' },
  { id: '19', name: 'Kruiden', emoji: '🌿', category: 'Voorraadkast' },

  { id: '20', name: 'Wc-papier', emoji: '🧻', category: 'Huishoudelijk' },
  { id: '21', name: 'Keukenrol', emoji: '🧻', category: 'Huishoudelijk' },
  { id: '22', name: 'Afwasmiddel', emoji: '🧼', category: 'Huishoudelijk' },
  { id: '23', name: 'Vaatwastabletten', emoji: '✨', category: 'Huishoudelijk' },
  { id: '24', name: 'Wasmiiddel', emoji: '🧺', category: 'Huishoudelijk' },

  { id: '25', name: 'Fruit', emoji: '🍎', category: 'Vers & Snacks' },
  { id: '26', name: 'Groenten', emoji: '🥦', category: 'Vers & Snacks' },
  { id: '27', name: 'Chips', emoji: '🥔', category: 'Vers & Snacks' },
  { id: '28', name: 'Chocolade', emoji: '🍬', category: 'Vers & Snacks' },
  { id: '29', name: 'Kombucha', emoji: '🥤', category: 'Vers & Snacks' },

  { id: '30', name: 'Frisdrank', emoji: '🥤', category: 'Dranken' },
  { id: '31', name: 'Sap', emoji: '🧃', category: 'Dranken' },

  { id: '32', name: 'Vlees', emoji: '🥩', category: 'Vlees & Vis' },
  { id: '33', name: 'Vis', emoji: '🐟', category: 'Vlees & Vis' },

  { id: '34', name: 'Kattenvoer', emoji: '🐱', category: 'Huisdieren' },
  { id: '35', name: 'Hondenbrokken', emoji: '🐶', category: 'Huisdieren' },
];
