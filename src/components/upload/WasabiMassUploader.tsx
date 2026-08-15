'use client';

import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  FileVideo,
  FileImage,
  CheckCircle2,
  AlertCircle,
  Pause,
  Play,
  RotateCcw,
  Trash2,
  Crown,
  Sparkles,
  Layers,
  Check,
  Settings2,
  FolderOpen,
  Sliders,
  Image as ImageIcon,
} from 'lucide-react';
import { MOCK_CHANNELS } from '@/lib/mockData';
import { calculateThumbnailCandidateTimestamps } from '@/lib/ffmpeg';

export interface UploadQueueItem {
  id: string;
  file: File;
  name: string;
  size: number;
  type: 'video' | 'photo';
  progress: number;
  speed: string;
  eta: string;
  status: 'QUEUED' | 'UPLOADING' | 'PROCESSING' | 'COMPLETED' | 'ERROR' | 'PAUSED';
  accessLevel: 'PUBLIC' | 'PREMIUM' | 'VIP';
  channelId: string;
  category: string;
  candidateThumbnails?: string[];
  selectedThumbnail?: string;
}

export function WasabiMassUploader() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);

  const [queue, setQueue] = useState<UploadQueueItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [concurrencyLimit, setConcurrencyLimit] = useState(5);

  // Bulk Edit State
  const [bulkAccessLevel, setBulkAccessLevel] = useState<'PUBLIC' | 'PREMIUM' | 'VIP'>('VIP');
  const [bulkChannelId, setBulkChannelId] = useState(MOCK_CHANNELS[0].id);
  const [bulkCategory, setBulkCategory] = useState('movies');

  const handleFilesSelected = (files: FileList | File[]) => {
    const newItems: UploadQueueItem[] = Array.from(files).map((file) => {
      const isVideo = file.type.startsWith('video') || file.name.match(/\.(mp4|mov|avi|mkv|m4v)$/i);
      return {
        id: `upl_${Date.now()}_${Math.random().toString(36).substring(7)}`,
        file,
        name: file.name,
        size: file.size,
        type: isVideo ? 'video' : 'photo',
        progress: 0,
        speed: '0 MB/s',
        eta: '--:--',
        status: 'QUEUED',
        accessLevel: 'VIP',
        channelId: MOCK_CHANNELS[0].id,
        category: 'movies',
      };
    });

    setQueue((prev) => [...prev, ...newItems]);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFilesSelected(e.dataTransfer.files);
    }
  };

  const applyBulkSettings = () => {
    setQueue((prev) =>
      prev.map((item) => ({
        ...item,
        accessLevel: bulkAccessLevel,
        channelId: bulkChannelId,
        category: bulkCategory,
      }))
    );
  };

  const startUploads = () => {
    // Simulate real-time progress for queued items
    setQueue((prev) =>
      prev.map((item) => {
        if (item.status === 'QUEUED') {
          return { ...item, status: 'UPLOADING', speed: '18.4 MB/s', eta: '00:15' };
        }
        return item;
      })
    );

    // Simulate progress tick
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 20;
      setQueue((prev) =>
        prev.map((item) => {
          if (item.status === 'UPLOADING') {
            if (currentProgress >= 100) {
              // Switch to automatic thumbnail & video processing stage
              return {
                ...item,
                progress: 100,
                status: 'PROCESSING',
                candidateThumbnails: [
                  'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=640&auto=format&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=640&auto=format&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=640&auto=format&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=640&auto=format&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=640&auto=format&fit=crop&q=80',
                ],
                selectedThumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=640&auto=format&fit=crop&q=80',
              };
            }
            return {
              ...item,
              progress: currentProgress,
              speed: '22.8 MB/s',
              eta: `00:0${Math.max(1, 5 - Math.floor(currentProgress / 20))}`,
            };
          }
          return item;
        })
      );

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setQueue((prev) =>
            prev.map((item) =>
              item.status === 'PROCESSING' ? { ...item, status: 'COMPLETED' } : item
            )
          );
        }, 1500);
      }
    }, 500);
  };

  const removeItem = (id: string) => {
    setQueue((prev) => prev.filter((i) => i.id !== id));
  };

  const totalBytes = queue.reduce((sum, item) => sum + item.size, 0);
  const totalGb = (totalBytes / (1024 * 1024 * 1024)).toFixed(2);
  const videoCount = queue.filter((i) => i.type === 'video').length;
  const photoCount = queue.filter((i) => i.type === 'photo').length;
  const completedCount = queue.filter((i) => i.status === 'COMPLETED').length;

  return (
    <div className="space-y-6">
      {/* Wasabi S3 Connection Banner */}
      <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
            <UploadCloud className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-white">Wasabi Object Storage (S3-Compatible)</h4>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                CONECTADO
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              Bucket: <span className="font-mono text-zinc-300">cineflow-media</span> • Região: <span className="font-mono text-zinc-300">us-east-1</span> • Upload Direto Pré-Assinado Ativo
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-zinc-400">Concorrência:</span>
          <select
            value={concurrencyLimit}
            onChange={(e) => setConcurrencyLimit(parseInt(e.target.value))}
            className="bg-zinc-800 border border-zinc-700 text-white rounded-lg px-2 py-1 focus:outline-none"
          >
            <option value={3}>3 uploads simultâneos</option>
            <option value={5}>5 uploads simultâneos (Padrão)</option>
            <option value={10}>10 uploads simultâneos</option>
          </select>
        </div>
      </div>

      {/* Drag and Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-3xl p-10 text-center transition-all cursor-pointer ${
          isDragging
            ? 'border-red-500 bg-red-500/10 scale-[1.01]'
            : 'border-zinc-700/80 bg-zinc-900/40 hover:border-zinc-500 hover:bg-zinc-900/70'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          multiple
          accept="video/*,image/*"
          onChange={(e) => e.target.files && handleFilesSelected(e.target.files)}
          className="hidden"
        />

        <div className="w-16 h-16 rounded-2xl bg-zinc-800/80 text-red-500 flex items-center justify-center mx-auto mb-4 border border-zinc-700 shadow-xl">
          <UploadCloud className="w-8 h-8 animate-pulse" />
        </div>

        <h3 className="text-lg font-bold text-white mb-1">
          Arraste fotos e vídeos aqui
        </h3>
        <p className="text-xs text-zinc-400 max-w-md mx-auto mb-4">
          Suporte a upload em massa de dezenas ou centenas de arquivos (MP4, MKV, MOV, WebP, JPG, PNG).
          Multipart Chunking automático para arquivos acima de 100MB.
        </p>

        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current?.click();
            }}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-600/30 transition-all"
          >
            Selecionar Arquivos
          </button>
        </div>
      </div>

      {/* Upload Queue & Bulk Actions */}
      {queue.length > 0 && (
        <div className="space-y-4">
          {/* Summary & Bulk Controls Bar */}
          <div className="p-4 rounded-2xl glass-panel flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <span>Fila de Upload ({queue.length} arquivos)</span>
                <span className="text-xs font-normal text-zinc-400">
                  • {videoCount} Vídeos • {photoCount} Fotos • {totalGb} GB Total
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                {completedCount} de {queue.length} concluídos
              </p>
            </div>

            {/* Bulk Editor Controls */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <select
                value={bulkAccessLevel}
                onChange={(e) => setBulkAccessLevel(e.target.value as any)}
                className="bg-zinc-800 border border-zinc-700 text-xs text-white rounded-xl px-3 py-2"
              >
                <option value="VIP">Definir como VIP Master</option>
                <option value="PREMIUM">Definir como Premium</option>
                <option value="PUBLIC">Definir como Público</option>
              </select>

              <select
                value={bulkChannelId}
                onChange={(e) => setBulkChannelId(e.target.value)}
                className="bg-zinc-800 border border-zinc-700 text-xs text-white rounded-xl px-3 py-2"
              >
                {MOCK_CHANNELS.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    Canal: {ch.name}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={applyBulkSettings}
                className="px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold"
              >
                Aplicar a Todos
              </button>

              <button
                type="button"
                onClick={startUploads}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 flex items-center gap-1.5 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Iniciar Envio para Wasabi</span>
              </button>
            </div>
          </div>

          {/* Queue Items List */}
          <div className="space-y-2">
            {queue.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-all space-y-3"
              >
                <div className="flex items-center justify-between gap-4">
                  {/* File icon & Name */}
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      item.type === 'video' ? 'bg-red-500/20 text-red-500' : 'bg-purple-500/20 text-purple-400'
                    }`}>
                      {item.type === 'video' ? <FileVideo className="w-4 h-4" /> : <FileImage className="w-4 h-4" />}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white truncate">{item.name}</div>
                      <div className="text-[10px] text-zinc-400 flex items-center gap-2">
                        <span>{(item.size / (1024 * 1024)).toFixed(1)} MB</span>
                        <span>•</span>
                        <span className={item.accessLevel === 'VIP' ? 'text-amber-400 font-bold' : item.accessLevel === 'PREMIUM' ? 'text-red-400 font-bold' : 'text-zinc-400'}>
                          {item.accessLevel}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Status & Actions */}
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-xs font-bold text-zinc-200">
                        {item.status === 'COMPLETED' ? (
                          <span className="text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> 100% Concluído
                          </span>
                        ) : item.status === 'PROCESSING' ? (
                          <span className="text-amber-400 animate-pulse">
                            Extraindo Thumbnails & HLS...
                          </span>
                        ) : item.status === 'UPLOADING' ? (
                          <span>{item.progress}% ({item.speed})</span>
                        ) : (
                          <span className="text-zinc-500">Aguardando</span>
                        )}
                      </div>
                      {item.status === 'UPLOADING' && (
                        <div className="text-[10px] text-zinc-500">Restam {item.eta}</div>
                      )}
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-zinc-800 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                {item.status === 'UPLOADING' && (
                  <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-red-600 to-amber-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                )}

                {/* Automatic Multi-Thumbnail Selection Preview */}
                {item.candidateThumbnails && item.candidateThumbnails.length > 0 && (
                  <div className="pt-2 border-t border-zinc-800">
                    <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <ImageIcon className="w-3 h-3 text-red-500" />
                      <span>Thumbnails Geradas Automaticamente pelo FFmpeg (Selecione a Principal):</span>
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {item.candidateThumbnails.map((thumbUrl, idx) => (
                        <div
                          key={idx}
                          onClick={() => {
                            setQueue((prev) =>
                              prev.map((q) =>
                                q.id === item.id ? { ...q, selectedThumbnail: thumbUrl } : q
                              )
                            );
                          }}
                          className={`relative aspect-video rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                            item.selectedThumbnail === thumbUrl
                              ? 'border-red-500 ring-2 ring-red-500/40 scale-105'
                              : 'border-zinc-800 hover:border-zinc-600 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img src={thumbUrl} alt="" className="w-full h-full object-cover" />
                          {item.selectedThumbnail === thumbUrl && (
                            <div className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-0.5">
                              <Check className="w-3 h-3" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
