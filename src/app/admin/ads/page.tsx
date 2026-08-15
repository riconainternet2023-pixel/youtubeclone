'use client';

import React, { useState } from 'react';
import { Megaphone, Plus, Trash2, CheckCircle2, Eye, MousePointer } from 'lucide-react';
import { MOCK_ADS, AdItem } from '@/lib/mockData';

export default function AdminAdsPage() {
  const [ads, setAds] = useState<AdItem[]>(MOCK_ADS);
  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState('');
  const [clientName, setClientName] = useState('');
  const [type, setType] = useState<AdItem['type']>('BANNER_TOP');
  const [mediaUrl, setMediaUrl] = useState('');
  const [linkUrl, setLinkUrl] = useState('');

  const handleCreateAd = (e: React.FormEvent) => {
    e.preventDefault();
    const newAd: AdItem = {
      id: `ad_${Date.now()}`,
      title,
      clientName,
      type,
      mediaUrl: mediaUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
      linkUrl: linkUrl || 'https://cineflow.com',
      isActive: true,
    };
    setAds([...ads, newAd]);
    setShowModal(false);
    setTitle('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white">Rede de Anúncios & Publicidade</h1>
          <p className="text-xs text-zinc-400">
            Controle de campanhas internas, pre-rolls no player, overlays e banners com métricas de cliques.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-red-600/30 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Criar Campanha</span>
        </button>
      </div>

      {/* Ads Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ads.map((ad) => (
          <div
            key={ad.id}
            className="rounded-3xl overflow-hidden glass-panel border border-zinc-800 flex flex-col justify-between"
          >
            <div className="relative aspect-video w-full bg-black">
              <img src={ad.mediaUrl} alt="" className="w-full h-full object-cover" />
              <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-black">
                {ad.type}
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-sm font-bold text-white">{ad.title}</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Cliente: {ad.clientName}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center py-2 bg-zinc-900 rounded-xl">
                <div>
                  <div className="text-[10px] text-zinc-500">Impressões</div>
                  <div className="text-xs font-bold text-white">48.200</div>
                </div>
                <div>
                  <div className="text-[10px] text-zinc-500">Cliques (CTR)</div>
                  <div className="text-xs font-bold text-emerald-400">4.230 (8.7%)</div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                  VEICULANDO
                </span>
                <button
                  onClick={() => setAds(ads.filter((a) => a.id !== ad.id))}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-zinc-800"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md p-6 sm:p-8 rounded-3xl glass-modal border border-zinc-700 text-left space-y-4">
            <h3 className="text-lg font-bold text-white">Criar Nova Campanha de Anúncio</h3>

            <form onSubmit={handleCreateAd} className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Título da Campanha</label>
                <input
                  type="text"
                  placeholder="Ex: Lançamento VIP Master"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Cliente / Patrocinador</label>
                <input
                  type="text"
                  placeholder="Ex: CineFlow Promos"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Posição / Formato</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                >
                  <option value="PRE_ROLL">Pre-Roll (Vídeo antes do player)</option>
                  <option value="MID_ROLL">Mid-Roll (Vídeo no meio do player)</option>
                  <option value="OVERLAY">Overlay (Banner inferior do player)</option>
                  <option value="BANNER_TOP">Banner Topo</option>
                  <option value="SIDEBAR">Sidebar Lateral</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Link de Destino</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl text-zinc-400 hover:text-zinc-200"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold"
                >
                  Salvar Anúncio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
