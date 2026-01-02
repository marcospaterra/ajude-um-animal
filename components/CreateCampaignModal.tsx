
import React, { useState } from 'react';
import { X, Sparkles, Loader2, Camera, Check } from 'lucide-react';
import { optimizeCampaignStory } from '../services/geminiService';

interface CreateCampaignModalProps {
  onClose: () => void;
  onSave: (campaign: any) => void;
}

const CreateCampaignModal: React.FC<CreateCampaignModalProps> = ({ onClose, onSave }) => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    animalName: '',
    animalType: 'DOG',
    problem: '',
    description: '',
    targetAmount: ''
  });

  const handleOptimize = async () => {
    if (!formData.description || !formData.animalName) return;
    setLoading(true);
    const optimized = await optimizeCampaignStory(formData.description, formData.animalName);
    setFormData({ ...formData, description: optimized });
    setLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: Math.random().toString(),
      currentAmount: 0,
      status: 'ACTIVE',
      imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400',
      createdAt: new Date().toISOString()
    });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in duration-300">
        <form onSubmit={handleSubmit} className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800">Nova Campanha</h2>
              <p className="text-xs text-gray-500">Passo {step} de 2</p>
            </div>
            <button type="button" onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
              <X size={20} />
            </button>
          </div>

          {step === 1 ? (
            <div className="space-y-4">
              <div className="flex gap-4 mb-4">
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, animalType: 'DOG'})}
                  className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${formData.animalType === 'DOG' ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-100'}`}
                >🐶 Cachorro</button>
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, animalType: 'CAT'})}
                  className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${formData.animalType === 'CAT' ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-100'}`}
                >🐱 Gato</button>
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700 block mb-1">Nome do Animal</label>
                <input 
                  required
                  value={formData.animalName}
                  onChange={e => setFormData({...formData, animalName: e.target.value})}
                  className="w-full p-3 rounded-xl border-2 border-gray-100 focus:border-orange-500 outline-none"
                  placeholder="Ex: Pipoca"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700 block mb-1">Meta de Arrecadação (R$)</label>
                <input 
                  required
                  type="number"
                  value={formData.targetAmount}
                  onChange={e => setFormData({...formData, targetAmount: e.target.value})}
                  className="w-full p-3 rounded-xl border-2 border-gray-100 focus:border-orange-500 outline-none"
                  placeholder="Ex: 1500"
                />
              </div>

              <button 
                type="button"
                onClick={() => setStep(2)}
                className="w-full py-4 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 mt-4 transition-all"
              >Próximo Passo</button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative">
                <label className="text-sm font-bold text-gray-700 block mb-1">Conte a História</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full p-3 rounded-xl border-2 border-gray-100 focus:border-orange-500 outline-none resize-none"
                  placeholder="Descreva o que aconteceu e por que ele precisa de ajuda..."
                />
                <button 
                  type="button"
                  onClick={handleOptimize}
                  disabled={loading || !formData.description}
                  className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 bg-purple-100 text-purple-600 rounded-lg text-xs font-bold hover:bg-purple-200 disabled:opacity-50 transition-all"
                >
                  {loading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                  IA Otimizar
                </button>
              </div>

              <div className="p-4 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-100 transition-all">
                <Camera size={32} className="mb-2" />
                <span className="text-xs font-bold">Adicionar Fotos</span>
              </div>

              <div className="flex gap-3">
                <button 
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-4 border-2 border-gray-100 text-gray-500 rounded-xl font-bold"
                >Voltar</button>
                <button 
                  type="submit"
                  className="flex-[2] py-4 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 shadow-lg shadow-orange-100 flex items-center justify-center gap-2"
                >
                  <Check size={20} /> Publicar Campanha
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default CreateCampaignModal;
