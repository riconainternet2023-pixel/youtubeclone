'use client';

import React, { useState } from 'react';
import {
  Compass,
  Plus,
  Sparkles,
  Edit,
  Trash2,
  Check,
  X,
  Upload,
} from 'lucide-react';
import { MOCK_CHANNELS, ChannelItem } from '@/lib/mockData';

export default function AdminChannelsPage() {
  const [channels, setChannels] = useState<ChannelItem[]>(MOCK_CHANNELS);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80');
  const [bannerUrl, setBannerUrl] = useState('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1600&auto=format&fit=crop&q=80');
  const [isVerified, setIsVerified] = useState(true);

  const handleCreateChannel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newChannel: ChannelItem = {
      id: `ch_${Date.now()}`,
      name,
      slug: slug || name.toLowerCase().replace(/\s+/g, '-'),
      description,
      avatarUrl,
      bannerUrl,
      isVerified,
      isOfficial: true,
      subscriberCount: 0,
      videoCount: 0,
    };

    setChannels([...channels, newChannel]);
    setShowCreateModal(false);
    setName('');
    setDescription('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <span>Gestão de Canais Oficiais</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 font-bold border border-blue-500/30">
              EXCLUSIVO ADMIN
            </span>
          </h1>
          <p className="text-xs text-zinc-400">
            Apenas administradores podem criar e gerenciar canais ilimitados na plataforma.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-red-600/30 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Criar Novo Canal</span>
        </button>
      </div>

      {/* Channels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {channels.map((channel) => (
          <div
            key={channel.id}
            className="rounded-3xl overflow-hidden glass-panel border border-zinc-800 flex flex-col justify-between"
          >
            <div className="relative h-28 w-full bg-black">
              <img src={channel.bannerUrl} alt="" className="w-full h-full object-cover" />
            </div>

            <div className="p-5 -mt-10 relative z-10 flex-1 flex flex-col items-center text-center">
              <img
                src={channel.avatarUrl}
                alt=""
                className="w-16 h-16 rounded-full object-cover border-4 border-zinc-900 shadow-xl mb-3"
              />

              <div className="flex items-center gap-1.5 justify-center">
                <h3 className="text-base font-bold text-white">{channel.name}</h3>
                {channel.isVerified && <Sparkles className="w-3.5 h-3.5 text-red-500" />}
              </div>

              <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{channel.description}</p>

              <div className="flex items-center gap-3 text-[11px] text-zinc-500 my-4">
                <span>{(channel.subscriberCount / 1000).toFixed(0)}k inscritos</span>
                <span>•</span>
                <span>{channel.videoCount} vídeos</span>
              </div>

              <div className="w-full flex items-center gap-2 mt-auto pt-3 border-t border-zinc-800">
                <button className="flex-1 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold">
                  Editar Canal
                </button>
                <button
                  onClick={() => setChannels(channels.filter((c) => c.id !== channel.id))}
                  className="p-2 rounded-xl text-zinc-400 hover:text-red-400 hover:bg-zinc-800"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Channel Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-lg p-6 sm:p-8 rounded-3xl glass-modal border border-zinc-700 text-left space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Criar Novo Canal Oficial</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateChannel} className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Nome do Canal</label>
                <input
                  type="text"
                  placeholder="Ex: Nova Produções 4K"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Slug / URL</label>
                <input
                  type="text"
                  placeholder="Ex: nova-producoes"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-medium">Descrição do Canal</label>
                <textarea
                  rows={3}
                  placeholder="Descrição sobre as produções e temas do canal..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="verifiedCheck"
                  checked={isVerified}
                  onChange={(e) => setIsVerified(e.target.checked)}
                  className="rounded border-zinc-700 bg-zinc-900 text-red-600"
                />
                <label htmlFor="verifiedCheck" className="text-zinc-300 font-semibold cursor-pointer">
                  Atribuir Selo de Verificado Oficial CineFlow
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-zinc-400 hover:text-zinc-200"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold shadow-lg shadow-red-600/30"
                >
                  Salvar Canal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
