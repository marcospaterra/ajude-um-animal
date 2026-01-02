
import React, { useState, useMemo } from 'react';
import { 
  Heart, 
  Search, 
  Filter, 
  Bell, 
  User as UserIcon, 
  Home, 
  MapPin, 
  ArrowRight, 
  ShieldCheck, 
  Trophy,
  Activity,
  PlusCircle,
  Menu,
  AlertCircle,
  FileText,
  CreditCard,
  Settings,
  LogOut,
  ChevronRight,
  History,
  Info
} from 'lucide-react';
import CampaignCard from './components/CampaignCard';
import DonationModal from './components/DonationModal';
import CreateCampaignModal from './components/CreateCampaignModal';
import { Campaign, CampaignStatus, UserType } from './types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

// Mock Data
const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: '1',
    title: 'Cirurgia do Pipoca',
    description: 'Pipoca foi atropelado e precisa de uma cirurgia urgente na pata traseira. Ele é um doce de cachorro e merece uma segunda chance.',
    animalName: 'Pipoca',
    animalType: 'DOG',
    targetAmount: 2500,
    currentAmount: 1850,
    status: CampaignStatus.URGENT,
    location: 'São Paulo, SP',
    imageUrl: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=400',
    protectorId: 'p1',
    protectorName: 'ONG Anjos de Rua',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Ração para 50 Gatos',
    description: 'Nossa reserva de ração está chegando ao fim. Precisamos de ajuda para garantir a alimentação de 50 gatinhos resgatados.',
    animalName: 'Gataria do Bem',
    animalType: 'CAT',
    targetAmount: 1200,
    currentAmount: 450,
    status: CampaignStatus.ACTIVE,
    location: 'Curitiba, PR',
    imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400',
    protectorId: 'p2',
    protectorName: 'Protetora Marina',
    createdAt: new Date().toISOString()
  }
];

const IMPACT_DATA = [
  { name: 'Jan', donations: 400 },
  { name: 'Fev', donations: 300 },
  { name: 'Mar', donations: 200 },
  { name: 'Abr', donations: 278 },
  { name: 'Mai', donations: 189 },
  { name: 'Jun', donations: 239 },
  { name: 'Jul', donations: 349 },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'HOME' | 'EXPLORE' | 'IMPACT' | 'PROFILE' | 'WALLET'>('HOME');
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [showDonationModal, setShowDonationModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [userDonations, setUserDonations] = useState<any[]>([]);

  const urgentCampaigns = campaigns.filter(c => c.status === CampaignStatus.URGENT);

  const handleCampaignClick = (id: string) => {
    const campaign = campaigns.find(c => c.id === id);
    if (campaign) {
      setSelectedCampaign(campaign);
      setShowDonationModal(true);
    }
  };

  const handleCreateCampaign = (newCamp: any) => {
    setCampaigns([newCamp, ...campaigns]);
    setShowCreateModal(false);
    setActiveTab('HOME');
  };

  const handleDonationSuccess = (amount: number) => {
    if (!selectedCampaign) return;
    
    // Update local state for simulation
    const updated = campaigns.map(c => 
      c.id === selectedCampaign.id 
        ? { ...c, currentAmount: c.currentAmount + amount } 
        : c
    );
    setCampaigns(updated);
    
    setUserDonations([
      {
        id: Math.random().toString(),
        campaignName: selectedCampaign.animalName,
        amount,
        date: new Date().toLocaleDateString('pt-BR')
      },
      ...userDonations
    ]);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0 md:pl-20 lg:pl-64">
      {/* Sidebar Desktop */}
      <nav className="hidden md:flex fixed top-0 left-0 bottom-0 w-20 lg:w-64 bg-white border-r border-gray-100 flex-col py-6 px-4 z-40 transition-all">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="bg-orange-500 p-2 rounded-xl text-white">
            <Heart size={24} fill="currentColor" />
          </div>
          <h1 className="text-xl font-black text-gray-800 tracking-tight hidden lg:block">Amigos de Patas</h1>
        </div>

        <div className="flex-1 space-y-1">
          {[
            { id: 'HOME', label: 'Início', icon: Home },
            { id: 'EXPLORE', label: 'Explorar', icon: Search },
            { id: 'IMPACT', label: 'Impacto Social', icon: Activity },
            { id: 'WALLET', label: 'Minhas Doações', icon: History },
            { id: 'PROFILE', label: 'Meu Perfil', icon: UserIcon },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${activeTab === item.id ? 'bg-orange-50 text-orange-600 shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <item.icon size={24} />
              <span className="font-bold hidden lg:block">{item.label}</span>
            </button>
          ))}
        </div>

        <button 
          onClick={() => setShowCreateModal(true)}
          className="mt-4 w-full bg-orange-500 text-white p-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-orange-600 transition-all shadow-lg shadow-orange-100"
        >
          <PlusCircle size={20} />
          <span className="hidden lg:block">Nova Campanha</span>
        </button>

        <div className="mt-auto border-t pt-6 space-y-1">
          <button className="w-full flex items-center gap-4 p-4 rounded-2xl text-gray-500 hover:bg-gray-50">
            <Settings size={24} />
            <span className="font-bold hidden lg:block">Ajustes</span>
          </button>
          <button className="w-full flex items-center gap-4 p-4 rounded-2xl text-red-400 hover:bg-red-50">
            <LogOut size={24} />
            <span className="font-bold hidden lg:block">Sair</span>
          </button>
        </div>
      </nav>

      {/* Header Mobile */}
      <header className="md:hidden sticky top-0 bg-white border-b border-gray-100 z-40 px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Heart className="text-orange-500" fill="currentColor" size={24} />
          <span className="font-black text-gray-800">Amigos de Patas</span>
        </div>
        <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-full">
          <Bell size={20} />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 py-8 md:px-8">
        {activeTab === 'HOME' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Banner Rotativo (Simulado) */}
            <section className="bg-orange-500 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-orange-100">
              <div className="relative z-10 max-w-lg">
                <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-4 inline-block">CAMPANHA DO MÊS</span>
                <h2 className="text-3xl md:text-5xl font-black mb-4 leading-tight">Dê um futuro para quem não tem voz.</h2>
                <p className="text-orange-50 mb-8 opacity-90">Sua pequena ajuda pode ser a diferença entre a vida e a morte para um animal resgatado.</p>
                <button onClick={() => setActiveTab('EXPLORE')} className="bg-white text-orange-600 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-all">
                  Explorar Campanhas <ChevronRight size={18} />
                </button>
              </div>
              <Activity size={300} className="absolute -bottom-20 -right-20 text-white/5 rotate-12 pointer-events-none" />
            </section>

            {/* Campanhas Urgentes */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-black text-gray-800 flex items-center gap-3">
                  <div className="bg-red-100 p-2 rounded-lg"><AlertCircle className="text-red-500" size={20} /></div>
                  Urgentes
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {urgentCampaigns.length > 0 ? (
                   urgentCampaigns.map(c => <CampaignCard key={c.id} campaign={c} onClick={handleCampaignClick} />)
                ) : (
                  <p className="text-gray-400 text-sm">Nenhuma campanha urgente no momento. 🙌</p>
                )}
              </div>
            </section>

            {/* Mais Recentes */}
            <section>
              <h3 className="text-2xl font-black text-gray-800 mb-6">Próximos a você</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {campaigns.filter(c => c.status !== CampaignStatus.URGENT).map(c => (
                  <CampaignCard key={c.id} campaign={c} onClick={handleCampaignClick} />
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'EXPLORE' && (
          <div className="animate-in fade-in duration-500 space-y-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Busque por nome, ONG ou cidade..." 
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm outline-none focus:ring-2 ring-orange-100 transition-all"
                />
              </div>
              <button className="px-6 py-4 bg-white border border-gray-100 rounded-2xl font-bold text-gray-600 flex items-center gap-2 hover:bg-gray-50">
                <Filter size={20} /> Filtros
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {campaigns.map(c => <CampaignCard key={c.id} campaign={c} onClick={handleCampaignClick} />)}
            </div>
          </div>
        )}

        {activeTab === 'IMPACT' && (
          <div className="animate-in fade-in duration-500 space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <span className="text-gray-400 text-sm font-bold uppercase tracking-wider">Total Doado</span>
                <p className="text-4xl font-black text-gray-800">R$ 1.540</p>
              </div>
              <div className="space-y-2">
                <span className="text-gray-400 text-sm font-bold uppercase tracking-wider">Vidas Apoiadas</span>
                <p className="text-4xl font-black text-orange-500">12</p>
              </div>
              <div className="space-y-2">
                <span className="text-gray-400 text-sm font-bold uppercase tracking-wider">Impacto Social</span>
                <p className="text-4xl font-black text-purple-500">Ouro</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold mb-6 text-gray-700">Seu Fluxo de Solidariedade</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={IMPACT_DATA}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                    <YAxis hide />
                    <Tooltip cursor={{fill: '#fef3c7'}} contentStyle={{ borderRadius: '12px', border: 'none' }} />
                    <Bar dataKey="donations" radius={[6, 6, 0, 0]}>
                      {IMPACT_DATA.map((_, index) => <Cell key={index} fill={index % 2 === 0 ? '#f97316' : '#fed7aa'} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'WALLET' && (
          <div className="animate-in fade-in duration-500 space-y-6">
            <h2 className="text-2xl font-black text-gray-800">Minhas Doações</h2>
            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
              {userDonations.length > 0 ? (
                <div className="divide-y divide-gray-50">
                  {userDonations.map((d, i) => (
                    <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-all">
                      <div className="flex items-center gap-4">
                        <div className="bg-orange-50 p-3 rounded-xl text-orange-500">
                          <Heart size={20} fill="currentColor" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-800">{d.campaignName}</p>
                          <p className="text-xs text-gray-400">{d.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-800">R$ {d.amount}</p>
                        <span className="text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-bold">CONCLUÍDO</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center">
                  <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                    <History size={32} />
                  </div>
                  <p className="text-gray-500 font-medium">Você ainda não fez nenhuma doação.</p>
                  <button onClick={() => setActiveTab('EXPLORE')} className="mt-4 text-orange-500 font-bold hover:underline">Começar a ajudar</button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'PROFILE' && (
          <div className="animate-in fade-in duration-500 max-w-2xl mx-auto space-y-8">
             <div className="text-center">
                <div className="w-32 h-32 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User Avatar" className="w-full h-full object-cover" />
                </div>
                <h2 className="text-2xl font-black text-gray-800">João da Silva</h2>
                <p className="text-gray-500">Doador Nível 12 • Membro desde 2023</p>
             </div>

             <div className="grid grid-cols-2 gap-4">
                <button className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center gap-2 hover:bg-gray-50 transition-all">
                   <CreditCard className="text-blue-500" />
                   <span className="font-bold text-gray-700">Pagamento</span>
                </button>
                <button className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center gap-2 hover:bg-gray-50 transition-all">
                   <Settings className="text-gray-500" />
                   <span className="font-bold text-gray-700">Preferências</span>
                </button>
             </div>

             <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-4">
                <h3 className="font-bold text-gray-800 border-b pb-4">Verificação de Conta</h3>
                <div className="flex items-center justify-between text-sm">
                   <div className="flex items-center gap-2 text-green-600 font-bold">
                      <ShieldCheck size={18} /> E-mail Verificado
                   </div>
                   <ChevronRight size={16} className="text-gray-300" />
                </div>
                <div className="flex items-center justify-between text-sm">
                   <div className="flex items-center gap-2 text-gray-500 font-bold">
                      <ShieldCheck size={18} /> CPF Verificado
                   </div>
                   <ChevronRight size={16} className="text-gray-300" />
                </div>
             </div>
          </div>
        )}
      </main>

      {/* Navigation Mobile - Fixed Bottom */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 h-20 px-6 flex items-center justify-between z-40">
        {[
          { id: 'HOME', icon: Home, label: 'Início' },
          { id: 'EXPLORE', icon: Search, label: 'Buscar' },
          { id: 'WALLET', icon: History, label: 'Doações' },
          { id: 'PROFILE', icon: UserIcon, label: 'Perfil' },
        ].map(item => (
          <button 
            key={item.id}
            onClick={() => setActiveTab(item.id as any)}
            className={`flex flex-col items-center gap-1 ${activeTab === item.id ? 'text-orange-500' : 'text-gray-400'}`}
          >
            <item.icon size={22} />
            <span className="text-[10px] font-bold uppercase">{item.label}</span>
          </button>
        ))}
        <button 
          onClick={() => setShowCreateModal(true)}
          className="absolute -top-10 left-1/2 -translate-x-1/2 bg-orange-500 text-white w-14 h-14 rounded-full shadow-xl shadow-orange-200 flex items-center justify-center border-4 border-white"
        >
          <PlusCircle size={32} />
        </button>
      </nav>

      {/* Modais */}
      {showDonationModal && selectedCampaign && (
        <DonationModal 
          campaignName={selectedCampaign.animalName}
          onClose={() => setShowDonationModal(false)}
          onSuccess={handleDonationSuccess}
        />
      )}

      {showCreateModal && (
        <CreateCampaignModal 
          onClose={() => setShowCreateModal(false)}
          onSave={handleCreateCampaign}
        />
      )}
    </div>
  );
};

export default App;
