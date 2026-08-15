'use client';

import React, { useState } from 'react';
import {
  Settings,
  Save,
  Check,
  Globe,
  UploadCloud,
  CreditCard,
  Search,
  Sparkles,
  Crown,
  Lock,
} from 'lucide-react';

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<'branding' | 'hero' | 'wasabi' | 'mercadopago' | 'seo'>('branding');
  const [isSaved, setIsSaved] = useState(false);

  // Form State
  const [siteName, setSiteName] = useState('CineFlow');
  const [siteTagline, setSiteTagline] = useState('Streaming de Alta Performance & Conteúdo VIP');
  const [primaryColor, setPrimaryColor] = useState('#e50914');
  const [goldColor, setGoldColor] = useState('#f59e0b');

  const [heroTitle, setHeroTitle] = useState('AETHERIA: O RENASCIMENTO DO AMANHÃ (4K ULTRA HD)');
  const [heroSubtitle, setHeroSubtitle] = useState('Assista a filmes 4K exclusivos, séries originais e ensaios VIP sem limites.');
  const [heroBadge, setHeroBadge] = useState('LANÇAMENTO EXCLUSIVO VIP MASTER');

  const [wasabiBucket, setWasabiBucket] = useState('cineflow-media');
  const [wasabiRegion, setWasabiRegion] = useState('us-east-1');
  const [wasabiEndpoint, setWasabiEndpoint] = useState('https://s3.wasabisys.com');

  const [mpPublicKey, setMpPublicKey] = useState('TEST-00000000-0000-0000-0000-000000000000');
  const [mpAccessToken, setMpAccessToken] = useState('TEST-0000000000000000-00000000000000000000000000000000-000000000');

  const [seoTitle, setSeoTitle] = useState('CineFlow | Streaming Cinematográfico & Conteúdo VIP');
  const [seoDescription, setSeoDescription] = useState('Assista a vídeos 4K, séries, shorts e ensaios exclusivos com streaming de alta fidelidade e tecnologia HLS.');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <span>Configurações Gerais da Plataforma</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold border border-amber-500/30">
              100% NO-CODE
            </span>
          </h1>
          <p className="text-xs text-zinc-400">
            Altere logos, cores, textos da Home, credenciais Wasabi e Mercado Pago sem precisar tocar em código.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-red-600/30 transition-all self-start sm:self-auto"
        >
          {isSaved ? <Check className="w-4 h-4 text-emerald-400" /> : <Save className="w-4 h-4" />}
          <span>{isSaved ? 'Configurações Salvas!' : 'Salvar Alterações'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-zinc-800 pb-3 overflow-x-auto text-xs font-bold">
        {[
          { id: 'branding', label: 'Identidade & Cores', icon: Sparkles },
          { id: 'hero', label: 'Banner da Home', icon: Crown },
          { id: 'wasabi', label: 'Wasabi S3 Storage', icon: UploadCloud },
          { id: 'mercadopago', label: 'Mercado Pago Gateway', icon: CreditCard },
          { id: 'seo', label: 'SEO & Metatags', icon: Search },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                isActive
                  ? 'bg-zinc-800 text-white border border-zinc-700'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-red-500' : ''}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Form Content */}
      <form onSubmit={handleSave} className="p-6 sm:p-8 rounded-3xl glass-panel border border-zinc-800 space-y-6 text-xs">
        {/* BRANDING TAB */}
        {activeTab === 'branding' && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white mb-4">Identidade Visual & Cores</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Nome da Plataforma</label>
                <input
                  type="text"
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Slogan / Tagline</label>
                <input
                  type="text"
                  value={siteTagline}
                  onChange={(e) => setSiteTagline(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Cor de Destaque Primária (HEX)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-10 h-10 rounded-xl bg-transparent border-0 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Cor de Destaque VIP (HEX)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={goldColor}
                    onChange={(e) => setGoldColor(e.target.value)}
                    className="w-10 h-10 rounded-xl bg-transparent border-0 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={goldColor}
                    onChange={(e) => setGoldColor(e.target.value)}
                    className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white font-mono"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* HERO BANNER TAB */}
        {activeTab === 'hero' && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white mb-4">Textos & Destaque do Banner da Home</h3>
            <div>
              <label className="block text-zinc-400 mb-1 font-medium">Texto do Selo / Badge</label>
              <input
                type="text"
                value={heroBadge}
                onChange={(e) => setHeroBadge(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-1 font-medium">Título Principal do Hero</label>
              <input
                type="text"
                value={heroTitle}
                onChange={(e) => setHeroTitle(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-1 font-medium">Subtítulo / Descrição</label>
              <textarea
                rows={3}
                value={heroSubtitle}
                onChange={(e) => setHeroSubtitle(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-white"
              />
            </div>
          </div>
        )}

        {/* WASABI TAB */}
        {activeTab === 'wasabi' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 font-bold mb-2">
              <UploadCloud className="w-5 h-5" />
              <span>Conexão Wasabi Object Storage (S3-Compatible)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Bucket</label>
                <input
                  type="text"
                  value={wasabiBucket}
                  onChange={(e) => setWasabiBucket(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Região</label>
                <input
                  type="text"
                  value={wasabiRegion}
                  onChange={(e) => setWasabiRegion(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-zinc-400 mb-1 font-medium">Endpoint S3</label>
                <input
                  type="text"
                  value={wasabiEndpoint}
                  onChange={(e) => setWasabiEndpoint(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* MERCADO PAGO TAB */}
        {activeTab === 'mercadopago' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-blue-400 font-bold mb-2">
              <CreditCard className="w-5 h-5" />
              <span>Chaves de Integração Mercado Pago</span>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Public Key (Frontend)</label>
                <input
                  type="text"
                  value={mpPublicKey}
                  onChange={(e) => setMpPublicKey(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Access Token (Seguro / Backend)</label>
                <input
                  type="password"
                  value={mpAccessToken}
                  onChange={(e) => setMpAccessToken(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* SEO TAB */}
        {activeTab === 'seo' && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white mb-4">Otimização para Mecanismos de Busca (SEO)</h3>
            <div>
              <label className="block text-zinc-400 mb-1 font-medium">Meta Title Padrão</label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-1 font-medium">Meta Description</label>
              <textarea
                rows={3}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-white"
              />
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-zinc-800 flex justify-end">
          <button
            type="submit"
            className="px-8 py-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold shadow-xl shadow-red-600/30 transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Salvar Todas as Configurações</span>
          </button>
        </div>
      </form>
    </div>
  );
}
