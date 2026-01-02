
import React, { useState } from 'react';
import { X, CreditCard, QrCode, FileText, Heart, CheckCircle } from 'lucide-react';

interface DonationModalProps {
  campaignName: string;
  onClose: () => void;
  onSuccess: (amount: number) => void;
}

const DonationModal: React.FC<DonationModalProps> = ({ campaignName, onClose, onSuccess }) => {
  const [step, setStep] = useState<'VALUE' | 'PAYMENT' | 'SUCCESS'>('VALUE');
  const [amount, setAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState('');
  const [method, setMethod] = useState<'PIX' | 'CARD' | 'BOLETO'>('PIX');

  const presetValues = [20, 50, 100, 200];

  const handleNext = () => {
    if (step === 'VALUE') setStep('PAYMENT');
    else if (step === 'PAYMENT') {
        // Simulate payment processing
        setStep('SUCCESS');
        setTimeout(() => onSuccess(amount), 100);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Doar para {campaignName}</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-400">
              <X size={20} />
            </button>
          </div>

          {step === 'VALUE' && (
            <div className="space-y-6">
              <p className="text-gray-600">Escolha um valor para transformar a vida deste animal:</p>
              <div className="grid grid-cols-2 gap-3">
                {presetValues.map(v => (
                  <button
                    key={v}
                    onClick={() => { setAmount(v); setCustomAmount(''); }}
                    className={`py-3 rounded-xl border-2 font-bold transition-all ${amount === v && !customAmount ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-100 text-gray-500 hover:border-gray-300'}`}
                  >
                    R$ {v}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">R$</span>
                <input 
                  type="number"
                  placeholder="Outro valor"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setAmount(Number(e.target.value));
                  }}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-orange-500 outline-none transition-all font-bold"
                />
              </div>
              <button 
                disabled={amount <= 0}
                onClick={handleNext}
                className="w-full py-4 bg-orange-500 text-white rounded-xl font-bold shadow-lg shadow-orange-200 hover:bg-orange-600 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                Continuar para Pagamento
              </button>
            </div>
          )}

          {step === 'PAYMENT' && (
            <div className="space-y-6">
              <div className="bg-orange-50 p-4 rounded-xl flex justify-between items-center">
                <span className="text-gray-600">Valor da doação:</span>
                <span className="text-orange-600 font-bold text-xl">R$ {amount}</span>
              </div>
              
              <div className="space-y-3">
                <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${method === 'PIX' ? 'border-orange-500 bg-orange-50' : 'border-gray-100 hover:border-gray-200'}`}>
                  <input type="radio" name="method" checked={method === 'PIX'} onChange={() => setMethod('PIX')} className="hidden" />
                  <QrCode className={method === 'PIX' ? 'text-orange-600' : 'text-gray-400'} />
                  <div className="flex-1">
                    <p className="font-bold text-gray-800">PIX</p>
                    <p className="text-xs text-gray-500">Aprovação instantânea</p>
                  </div>
                </label>

                <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${method === 'CARD' ? 'border-orange-500 bg-orange-50' : 'border-gray-100 hover:border-gray-200'}`}>
                  <input type="radio" name="method" checked={method === 'CARD'} onChange={() => setMethod('CARD')} className="hidden" />
                  <CreditCard className={method === 'CARD' ? 'text-orange-600' : 'text-gray-400'} />
                  <div className="flex-1">
                    <p className="font-bold text-gray-800">Cartão de Crédito</p>
                    <p className="text-xs text-gray-500">Até 12x ou recorrência mensal</p>
                  </div>
                </label>

                <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${method === 'BOLETO' ? 'border-orange-500 bg-orange-50' : 'border-gray-100 hover:border-gray-200'}`}>
                  <input type="radio" name="method" checked={method === 'BOLETO'} onChange={() => setMethod('BOLETO')} className="hidden" />
                  <FileText className={method === 'BOLETO' ? 'text-orange-600' : 'text-gray-400'} />
                  <div className="flex-1">
                    <p className="font-bold text-gray-800">Boleto</p>
                    <p className="text-xs text-gray-500">Vencimento em 3 dias úteis</p>
                  </div>
                </label>
              </div>

              <button 
                onClick={handleNext}
                className="w-full py-4 bg-orange-500 text-white rounded-xl font-bold shadow-lg shadow-orange-200 hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
              >
                Confirmar Doação
              </button>
            </div>
          )}

          {step === 'SUCCESS' && (
            <div className="text-center py-8 space-y-6">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 scale-110">
                <CheckCircle size={48} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Muito Obrigado!</h3>
                <p className="text-gray-600">Sua doação foi processada com sucesso. Você acaba de mudar o destino de um animal!</p>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-2xl flex items-center gap-3 text-left">
                <Heart className="text-red-500 fill-red-500" size={24} />
                <span className="text-xs text-gray-500">Você agora faz parte do nosso ranking de impacto social.</span>
              </div>

              <div className="flex flex-col gap-3">
                 <button 
                  onClick={onClose}
                  className="w-full py-4 bg-gray-800 text-white rounded-xl font-bold hover:bg-gray-900 transition-all"
                >
                  Ver meu Comprovante
                </button>
                <button 
                  onClick={onClose}
                  className="w-full py-4 border-2 border-gray-100 text-gray-500 rounded-xl font-bold hover:bg-gray-50 transition-all"
                >
                  Fechar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DonationModal;
