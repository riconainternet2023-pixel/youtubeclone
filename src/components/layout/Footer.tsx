import React from 'react';
import Link from 'next/link';
import { Film, ShieldCheck, Lock, CreditCard, Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-[#060608] border-t border-zinc-800/80 text-zinc-400 text-xs py-10 px-4 lg:px-8 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
        {/* Brand Col */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white">
              <Film className="w-4 h-4" />
            </div>
            <span className="text-lg font-black text-white tracking-wider">CINE<span className="text-red-500">FLOW</span></span>
          </div>
          <p className="text-zinc-500 leading-relaxed text-[11px]">
            A mais avançada plataforma de streaming cinematográfico e conteúdo VIP. Qualidade 4K Ultra HD com entrega de baixa latência em HLS.
          </p>
          <div className="flex items-center gap-3 text-zinc-400">
            <span className="flex items-center gap-1 text-[11px]"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> SSL Seguro</span>
            <span className="flex items-center gap-1 text-[11px]"><CreditCard className="w-3.5 h-3.5 text-blue-400" /> Mercado Pago</span>
          </div>
        </div>

        {/* Navigation Col */}
        <div>
          <h4 className="text-zinc-200 font-semibold mb-3 uppercase tracking-wider text-[11px]">Explorar</h4>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-white transition-colors">Início</Link></li>
            <li><Link href="/shorts" className="hover:text-white transition-colors">Shorts & Bastidores</Link></li>
            <li><Link href="/channels" className="hover:text-white transition-colors">Canais Oficiais</Link></li>
            <li><Link href="/galleries" className="hover:text-white transition-colors">Galerias de Fotos VIP</Link></li>
            <li><Link href="/plans" className="hover:text-amber-400 transition-colors">Planos & Assinaturas</Link></li>
          </ul>
        </div>

        {/* Categories Col */}
        <div>
          <h4 className="text-zinc-200 font-semibold mb-3 uppercase tracking-wider text-[11px]">Categorias</h4>
          <ul className="space-y-2">
            <li><Link href="/search?category=movies" className="hover:text-white transition-colors">Filmes & Cinema 4K</Link></li>
            <li><Link href="/search?category=series" className="hover:text-white transition-colors">Séries Exclusivas</Link></li>
            <li><Link href="/search?category=vip" className="hover:text-amber-400 transition-colors">Conteúdo VIP Master</Link></li>
            <li><Link href="/search?category=docs" className="hover:text-white transition-colors">Documentários</Link></li>
            <li><Link href="/search?category=music" className="hover:text-white transition-colors">Música & Shows</Link></li>
          </ul>
        </div>

        {/* Admin & Security Col */}
        <div>
          <h4 className="text-zinc-200 font-semibold mb-3 uppercase tracking-wider text-[11px]">Segurança & Admin</h4>
          <ul className="space-y-2">
            <li><Link href="/admin" className="hover:text-red-400 flex items-center gap-1.5 transition-colors"><Lock className="w-3 h-3 text-red-500" /> Painel de Controle</Link></li>
            <li><Link href="/admin/upload" className="hover:text-white transition-colors">Upload Wasabi S3</Link></li>
            <li><Link href="/billing" className="hover:text-white transition-colors">Gerenciar Pagamentos</Link></li>
            <li><Link href="/plans" className="hover:text-white transition-colors">Termos de Uso & Privacidade</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-zinc-850 border-zinc-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-500 text-[11px]">
        <div>
          © 2026 CineFlow Inc. Todos os direitos reservados.
        </div>
        <div className="flex items-center gap-4">
          <span>Wasabi S3 Powered</span>
          <span>•</span>
          <span>Mercado Pago Oficial</span>
          <span>•</span>
          <span className="text-amber-400 font-semibold">VIP Master Edition</span>
        </div>
      </div>
    </footer>
  );
}
