
import React from 'react';
import { MapPin, Heart, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Campaign, CampaignStatus } from '../types';

interface CampaignCardProps {
  campaign: Campaign;
  onClick: (id: string) => void;
}

const CampaignCard: React.FC<CampaignCardProps> = ({ campaign, onClick }) => {
  const progress = Math.min((campaign.currentAmount / campaign.targetAmount) * 100, 100);
  
  return (
    <div 
      onClick={() => onClick(campaign.id)}
      className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden border border-gray-100 flex flex-col"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={campaign.imageUrl} 
          alt={campaign.animalName} 
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
        />
        {campaign.status === CampaignStatus.URGENT && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
            <AlertCircle size={14} />
            URGENTE
          </div>
        )}
        {campaign.status === CampaignStatus.COMPLETED && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-green-500 text-white font-bold px-4 py-2 rounded-lg flex items-center gap-2">
              <CheckCircle2 size={20} />
              META ATINGIDA
            </div>
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-gray-800 line-clamp-1">{campaign.title}</h3>
          <span className="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded">
            {campaign.animalType === 'DOG' ? '🐶 Cão' : '🐱 Gato'}
          </span>
        </div>
        
        <p className="text-sm text-gray-600 line-clamp-2 mb-4">
          Ajude o(a) {campaign.animalName}: {campaign.description}
        </p>
        
        <div className="flex items-center gap-1 text-gray-500 text-xs mb-4">
          <MapPin size={14} className="text-orange-400" />
          {campaign.location}
        </div>
        
        <div className="mt-auto">
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span className="text-orange-600">R$ {campaign.currentAmount.toLocaleString('pt-BR')}</span>
            <span className="text-gray-400">R$ {campaign.targetAmount.toLocaleString('pt-BR')}</span>
          </div>
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ${campaign.status === CampaignStatus.URGENT ? 'bg-red-500' : 'bg-orange-500'}`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between">
             <span className="text-[10px] text-gray-400">Por: {campaign.protectorName}</span>
             <button className="text-orange-500 text-sm font-bold flex items-center gap-1 hover:text-orange-600 transition-colors">
               Apoiar <Heart size={14} fill="currentColor" />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignCard;
