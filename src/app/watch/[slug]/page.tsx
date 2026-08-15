'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { notFound, useRouter } from 'next/navigation';
import {
  ThumbsUp,
  ThumbsDown,
  Share2,
  Bookmark,
  Sparkles,
  Crown,
  Check,
  Pin,
  MessageSquare,
  MoreVertical,
  Trash2,
  Download,
  Copy,
} from 'lucide-react';
import { MOCK_VIDEOS } from '@/lib/mockData';
import { CinePlayer } from '@/components/player/CinePlayer';
import { VideoCard } from '@/components/cards/VideoCard';
import { useAuth } from '@/context/AuthContext';
import { usePaywall } from '@/context/PaywallContext';

interface CommentItem {
  id: string;
  userName: string;
  userAvatar: string;
  userTier: 'FREE' | 'PREMIUM' | 'VIP';
  content: string;
  likesCount: number;
  isLiked?: boolean;
  isPinned?: boolean;
  createdAt: string;
  replies?: CommentItem[];
}

export default function WatchPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { user, isVIP, isPremium } = useAuth();
  const { openPaywall } = usePaywall();

  const video = MOCK_VIDEOS.find((v) => v.slug === resolvedParams.slug) || MOCK_VIDEOS[0];
  const relatedVideos = MOCK_VIDEOS.filter((v) => v.id !== video.id);

  const [likesCount, setLikesCount] = useState(video.likesCount);
  const [hasLiked, setHasLiked] = useState(false);
  const [hasDisliked, setHasDisliked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isDescExpanded, setIsDescExpanded] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Comments state
  const [comments, setComments] = useState<CommentItem[]>([
    {
      id: 'c-1',
      userName: 'Lucas Brandão (VIP)',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      userTier: 'VIP',
      content: 'A cinematografia deste título está em outro patamar! Os detalhes na resolução 4K com áudio Dolby Atmos criam uma imersão incomparável.',
      likesCount: 142,
      isPinned: true,
      createdAt: 'há 2 dias',
    },
    {
      id: 'c-2',
      userName: 'Mariana Duarte (Premium)',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      userTier: 'PREMIUM',
      content: 'Trilha sonora impecável! O desenvolvimento da história nos últimos minutos foi surpreendente.',
      likesCount: 68,
      createdAt: 'há 1 dia',
    },
  ]);
  const [newCommentText, setNewCommentText] = useState('');

  // Access check
  const userTier = user?.tier || 'FREE';
  const canAccess =
    video.accessLevel === 'PUBLIC' ||
    (video.accessLevel === 'PREMIUM' && (userTier === 'PREMIUM' || userTier === 'VIP')) ||
    (video.accessLevel === 'VIP' && userTier === 'VIP');

  const handleLike = () => {
    if (hasLiked) {
      setLikesCount((prev) => prev - 1);
      setHasLiked(false);
    } else {
      setLikesCount((prev) => prev + 1);
      setHasLiked(true);
      setHasDisliked(false);
    }
  };

  const handleDislike = () => {
    setHasDisliked((prev) => !prev);
    if (hasLiked) {
      setLikesCount((prev) => prev - 1);
      setHasLiked(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2500);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim() || !user) return;

    const newComment: CommentItem = {
      id: `c_${Date.now()}`,
      userName: user.name,
      userAvatar: user.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      userTier: user.tier,
      content: newCommentText,
      likesCount: 0,
      createdAt: 'Agora mesmo',
    };

    setComments([newComment, ...comments]);
    setNewCommentText('');
  };

  return (
    <div className="w-full max-w-[1700px] mx-auto p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* LEFT / MAIN COLUMN: PLAYER & METADATA */}
      <div className="lg:col-span-2 space-y-6">
        {/* HLS Video Player */}
        <CinePlayer video={video} />

        {/* Video Title & Badges */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {video.accessLevel === 'VIP' && (
              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-md shadow-amber-500/20">
                <Crown className="w-3.5 h-3.5 fill-black" />
                <span>VIP MASTER</span>
              </span>
            )}
            {video.accessLevel === 'PREMIUM' && (
              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md shadow-red-600/20">
                <Sparkles className="w-3.5 h-3.5 fill-white" />
                <span>PREMIUM</span>
              </span>
            )}
            <span className="px-2 py-0.5 rounded text-xs font-semibold bg-zinc-800 text-zinc-300">
              {video.resolution}
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight">
            {video.title}
          </h1>

          {/* Channel Info & Action Buttons Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-b border-zinc-800/80 pb-4">
            {/* Channel Avatar & Info */}
            <div className="flex items-center gap-3">
              <Link href={`/channel/${video.channel.slug}`}>
                <img
                  src={video.channel.avatarUrl}
                  alt={video.channel.name}
                  className="w-11 h-11 rounded-full object-cover border border-zinc-700 hover:ring-2 hover:ring-red-500 transition-all"
                />
              </Link>
              <div>
                <Link
                  href={`/channel/${video.channel.slug}`}
                  className="text-sm font-bold text-white hover:text-red-400 flex items-center gap-1.5 transition-colors"
                >
                  <span>{video.channel.name}</span>
                  {video.channel.isVerified && (
                    <Sparkles className="w-3.5 h-3.5 text-red-500" />
                  )}
                </Link>
                <div className="text-xs text-zinc-400">
                  {(video.channel.subscriberCount / 1000).toFixed(0)}k inscritos
                </div>
              </div>

              <button
                onClick={() => setIsSubscribed(!isSubscribed)}
                className={`ml-3 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  isSubscribed
                    ? 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                    : 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30'
                }`}
              >
                {isSubscribed ? 'Inscrito' : 'Inscrever-se'}
              </button>
            </div>

            {/* Action Buttons: Like, Share, Save, Download */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Like / Dislike Pill */}
              <div className="flex items-center rounded-xl bg-zinc-800/80 border border-zinc-700/60 overflow-hidden">
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold transition-colors ${
                    hasLiked ? 'text-red-500 bg-red-500/10' : 'text-zinc-200 hover:bg-zinc-700'
                  }`}
                >
                  <ThumbsUp className={`w-4 h-4 ${hasLiked ? 'fill-red-500' : ''}`} />
                  <span>{likesCount.toLocaleString()}</span>
                </button>
                <div className="w-[1px] h-4 bg-zinc-700" />
                <button
                  onClick={handleDislike}
                  className={`px-3 py-2 text-xs font-semibold transition-colors ${
                    hasDisliked ? 'text-red-500 bg-red-500/10' : 'text-zinc-200 hover:bg-zinc-700'
                  }`}
                >
                  <ThumbsDown className={`w-4 h-4 ${hasDisliked ? 'fill-red-500' : ''}`} />
                </button>
              </div>

              {/* Share Button */}
              <button
                onClick={() => setShowShareModal(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 border border-zinc-700/60 text-zinc-200 text-xs font-semibold transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>Compartilhar</span>
              </button>

              {/* Save / Favorite Button */}
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-zinc-700/60 text-xs font-semibold transition-colors ${
                  isSaved
                    ? 'bg-red-500/15 border-red-500/40 text-red-400'
                    : 'bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-red-400' : ''}`} />
                <span>{isSaved ? 'Salvo' : 'Salvar'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Video Description Box */}
        <div
          onClick={() => setIsDescExpanded(!isDescExpanded)}
          className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-colors cursor-pointer text-xs sm:text-sm"
        >
          <div className="flex items-center gap-3 font-semibold text-zinc-300 mb-1.5">
            <span>{(video.viewsCount).toLocaleString()} visualizações</span>
            <span>•</span>
            <span>Estreou em {new Date(video.createdAt).toLocaleDateString('pt-BR')}</span>
          </div>

          <p className={`text-zinc-400 leading-relaxed ${isDescExpanded ? '' : 'line-clamp-2'}`}>
            {video.description}
          </p>

          <span className="text-zinc-300 font-bold text-xs mt-2 block">
            {isDescExpanded ? 'Mostrar menos' : '...mais'}
          </span>
        </div>

        {/* Comments Section */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-red-500" />
              <span>Comentários ({comments.length + 12})</span>
            </h3>
          </div>

          {/* New Comment Input Box */}
          {user ? (
            <form onSubmit={handleAddComment} className="flex gap-3">
              <img
                src={user.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                alt=""
                className="w-10 h-10 rounded-full object-cover border border-zinc-700 flex-shrink-0"
              />
              <div className="flex-1 space-y-2">
                <textarea
                  rows={2}
                  placeholder="Adicione um comentário público..."
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700/80 rounded-2xl p-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 transition-colors"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setNewCommentText('')}
                    className="px-3 py-1.5 text-xs text-zinc-400 hover:text-zinc-200"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={!newCommentText.trim()}
                    className="px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-xs font-bold transition-colors"
                  >
                    Comentar
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800 text-center text-xs text-zinc-400">
              Faça login para participar da conversa e comentar.
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-4">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className={`p-4 rounded-2xl transition-colors ${
                  comment.isPinned
                    ? 'bg-amber-500/5 border border-amber-500/20'
                    : 'bg-zinc-900/30 border border-zinc-800/40'
                }`}
              >
                {comment.isPinned && (
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-400 mb-2">
                    <Pin className="w-3.5 h-3.5 fill-amber-400" />
                    <span>Fixado pelo Canal</span>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <img
                    src={comment.userAvatar}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover border border-zinc-700 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-white">{comment.userName}</span>
                      {comment.userTier === 'VIP' && (
                        <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                          VIP
                        </span>
                      )}
                      <span className="text-[10px] text-zinc-500">{comment.createdAt}</span>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed">{comment.content}</p>

                    <div className="flex items-center gap-4 mt-2 text-[11px] text-zinc-400">
                      <button className="flex items-center gap-1 hover:text-white transition-colors">
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{comment.likesCount}</span>
                      </button>
                      <button className="hover:text-white transition-colors font-semibold">
                        Responder
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: UP NEXT / RELATED VIDEOS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
          <h3 className="text-sm font-bold text-white">Próximos Vídeos</h3>
          <span className="text-xs text-zinc-400">Reprodução automática</span>
        </div>

        <div className="space-y-4">
          {relatedVideos.map((item) => (
            <VideoCard key={item.id} video={item} />
          ))}
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md p-6 rounded-3xl glass-modal border border-zinc-700 text-center space-y-4">
            <h3 className="text-lg font-bold text-white">Compartilhar Vídeo</h3>
            <p className="text-xs text-zinc-400">Copie o link direto para compartilhar com amigos:</p>

            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={typeof window !== 'undefined' ? window.location.href : ''}
                className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-300 focus:outline-none"
              />
              <button
                onClick={handleCopyLink}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5"
              >
                {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedUrl ? 'Copiado!' : 'Copiar'}</span>
              </button>
            </div>

            <button
              onClick={() => setShowShareModal(false)}
              className="w-full py-2 text-xs text-zinc-400 hover:text-zinc-200"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
