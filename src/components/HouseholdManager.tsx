import React, { useState, useRef } from 'react';
import { HouseholdMember } from '../data';
import { User, Trash2, Camera, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface Props {
  members: HouseholdMember[];
  onUpdate: (members: HouseholdMember[]) => void;
  onClose: () => void;
  householdId: string;
  householdName: string;
  setHouseholdName: (name: string) => void;
}

export default function HouseholdManager({ members, onUpdate, onClose, householdId, householdName, setHouseholdName }: Props) {
  const [name, setName] = useState('');
  const [showQR, setShowQR] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHouseholdName(e.target.value);
  }
  const addMember = () => {
    if (name) {
      onUpdate([...members, { id: Date.now().toString(), name, avatar: null }]);
      setName('');
    }
  };

  const removeMember = (id: string) => {
    onUpdate(members.filter(m => m.id !== id));
  };

  const handleFileChange = (memberId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate(members.map(m => m.id === memberId ? { ...m, avatar: reader.result as string } : m));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Huishoudleden</h2>
            <button onClick={() => setShowQR(!showQR)}><QrCode /></button>
        </div>
        
        {/* Household Name Editor */}
        <div className="mb-6">
            <label className="text-xs text-gray-500 font-bold uppercase mb-1 block">Naam Huishouden</label>
            <input value={householdName} onChange={handleNameChange} className="w-full p-2 border rounded-xl" />
        </div>
        
        {showQR && (
            <div className="flex justify-center p-4">
                <QRCodeSVG value={`https://ais-dev-khtlltrwthzmrqlgw7qsfz-857993462519.europe-west2.run.app/?householdId=${householdId}`} />
            </div>
        )}
        
        <div className="flex gap-2 mb-6">
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Naam lid" className="flex-grow p-2 border rounded-xl" />
          <button onClick={addMember} className="p-2 bg-blue-600 text-white rounded-xl font-bold">Toevoegen</button>
        </div>

        <div className="space-y-4">
          {members.map(m => (
            <div key={m.id} className="flex items-center gap-4 p-2 bg-gray-50 rounded-xl">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                {m.avatar ? (
                  <img src={m.avatar} className="w-full h-full object-cover" />
                ) : (
                  <User className="w-full h-full p-2 text-gray-400" />
                )}
                <input type="file" ref={fileInputRef} onChange={(e) => handleFileChange(m.id, e)} className="hidden" accept="image/*" />
                <button 
                    onClick={() => document.getElementById(`file-${m.id}`)?.click()} 
                    className="absolute inset-0 bg-black/20 flex items-center justify-center transition hover:bg-black/40"
                >
                    <Camera className="text-white w-6 h-6" />
                </button>
                <input id={`file-${m.id}`} type="file" onChange={(e) => handleFileChange(m.id, e)} className="hidden" accept="image/*" />
              </div>
              <span className="flex-grow font-medium">{m.name}</span>
              <button onClick={() => removeMember(m.id)}><Trash2 className="text-red-500 w-5 h-5" /></button>
            </div>
          ))}
        </div>
        <button onClick={onClose} className="mt-6 w-full p-3 bg-gray-200 rounded-xl font-bold">Sluiten</button>
      </div>
    </div>
  );
}
