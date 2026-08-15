'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Film,
  Image as ImageIcon,
  Trash2,
  Crown,
  Sparkles,
  Check,
  Filter,
  Search,
  MoreVertical,
  Plus,
  Eye,
  Edit,
} from 'lucide-react';
import { MOCK_VIDEOS, VideoItem } from '@/lib/mockData';

export default function AdminMediaPage() {
  const [videos, setVideos] = useState<VideoItem[]>(MOCK_VIDEOS);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchFilter, setSearchFilter] = useState('');
  const [accessFilter, setAccessFilter] = useState('ALL');

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const selectAll = () => {
    if (selectedIds.length === videos.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(videos.map((v) => v.id));
    }
  };

  // Bulk Actions
  const applyBulkTier = (tier: 'VIP' | 'PREMIUM' | 'PUBLIC') => {
    setVideos((prev) =>
      prev.map((v) => (selectedIds.includes(v.id) ? { ...v, accessLevel: tier } : v))
    );
    setSelectedIds([]);
  };

  const deleteSelected = () => {
    setVideos((prev) => prev.filter((v) => !selectedIds.includes(v.id)));
    setSelectedIds([]);
  };

  const filtered = videos.filter((v) => {
    const matchesSearch = !searchFilter || v.title.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesAccess = accessFilter === 'ALL' || v.accessLevel === accessFilter;
    return matchesSearch && matchesAccess;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white">Biblioteca de Mídia & Conteúdo</h1>
          <p className="text-xs text-zinc-400">
            Gerenciamento completo, edição de metadados e ações em massa para todos os vídeos e fotos.
          </p>
        </div>

        <Link
          href="/admin/upload"
          className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-red-600/30 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Enviar Mídia</span>
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl glass-panel flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Buscar por título ou canal..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500"
          />
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <select
            value={accessFilter}
            onChange={(e) => setAccessFilter(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 text-xs text-white rounded-xl px-3 py-2 focus:outline-none"
          >
            <option value="ALL">Todos os Acessos</option>
            <option value="VIP">Apenas VIP</option>
            <option value="PREMIUM">Apenas Premium</option>
            <option value="PUBLIC">Apenas Público</option>
          </select>
        </div>
      </div>

      {/* Bulk Action Toolbar (Appears when items are selected) */}
      {selectedIds.length > 0 && (
        <div className="p-3.5 rounded-2xl bg-zinc-900 border border-red-500/50 shadow-xl flex flex-wrap items-center justify-between gap-3 animate-in slide-in-from-top-2">
          <div className="text-xs font-bold text-white flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px]">
              {selectedIds.length} selecionados
            </span>
            <span>Ações em Massa:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => applyBulkTier('VIP')}
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold flex items-center gap-1 shadow-md shadow-amber-500/20"
            >
              <Crown className="w-3.5 h-3.5 fill-black" />
              <span>Definir como VIP Master</span>
            </button>

            <button
              onClick={() => applyBulkTier('PREMIUM')}
              className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1 shadow-md shadow-red-600/20"
            >
              <Sparkles className="w-3.5 h-3.5 fill-white" />
              <span>Definir como Premium</span>
            </button>

            <button
              onClick={() => applyBulkTier('PUBLIC')}
              className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold"
            >
              Definir como Público
            </button>

            <button
              onClick={deleteSelected}
              className="px-3 py-1.5 rounded-xl bg-red-950/80 hover:bg-red-900 text-red-400 hover:text-red-300 text-xs font-semibold border border-red-800 flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Excluir Selecionados</span>
            </button>
          </div>
        </div>
      )}

      {/* Media Table */}
      <div className="overflow-x-auto rounded-3xl border border-zinc-800 bg-zinc-950">
        <table className="w-full text-left text-xs text-zinc-300">
          <thead className="bg-zinc-900 text-zinc-400 uppercase font-semibold text-[10px] border-b border-zinc-800">
            <tr>
              <th className="p-4 w-10">
                <input
                  type="checkbox"
                  checked={selectedIds.length === videos.length && videos.length > 0}
                  onChange={selectAll}
                  className="rounded border-zinc-700 bg-zinc-900 text-red-600 focus:ring-red-500"
                />
              </th>
              <th className="p-4">Mídia / Vídeo</th>
              <th className="p-4">Canal</th>
              <th className="p-4">Nível de Acesso</th>
              <th className="p-4">Resolução</th>
              <th className="p-4">Visualizações</th>
              <th className="p-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60">
            {filtered.map((video) => {
              const isSelected = selectedIds.includes(video.id);
              return (
                <tr key={video.id} className={`hover:bg-zinc-900/50 ${isSelected ? 'bg-zinc-900/80' : ''}`}>
                  <td className="p-4">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelect(video.id)}
                      className="rounded border-zinc-700 bg-zinc-900 text-red-600 focus:ring-red-500"
                    />
                  </td>
                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={video.thumbnailUrl}
                      alt=""
                      className="w-14 h-8 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-white truncate max-w-sm">{video.title}</div>
                      <div className="text-[10px] text-zinc-500">{video.durationFormatted}</div>
                    </div>
                  </td>
                  <td className="p-4 font-medium text-zinc-300">{video.channel.name}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      video.accessLevel === 'VIP'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : video.accessLevel === 'PREMIUM'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : 'bg-zinc-800 text-zinc-400'
                    }`}>
                      {video.accessLevel}
                    </span>
                  </td>
                  <td className="p-4 font-mono text-zinc-400">{video.resolution}</td>
                  <td className="p-4 font-mono">{video.viewsCount.toLocaleString()}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/watch/${video.slug}`}
                        target="_blank"
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                        title="Visualizar no Player"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => {
                          setVideos(videos.filter((v) => v.id !== video.id));
                        }}
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-zinc-800 transition-colors"
                        title="Excluir Mídia"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
