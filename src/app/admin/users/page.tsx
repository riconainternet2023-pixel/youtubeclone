'use client';

import React, { useState } from 'react';
import {
  Users,
  Shield,
  Crown,
  Sparkles,
  Ban,
  CheckCircle2,
  Search,
  MoreVertical,
} from 'lucide-react';

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'USER';
  tier: 'FREE' | 'PREMIUM' | 'VIP';
  isBanned: boolean;
  avatarUrl: string;
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRecord[]>([
    {
      id: 'usr-1',
      name: 'Diretor Supremo CineFlow',
      email: 'admin@cineflow.com',
      role: 'ADMIN',
      tier: 'VIP',
      isBanned: false,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      createdAt: '15/01/2026',
    },
    {
      id: 'usr-2',
      name: 'Lucas Brandão',
      email: 'vip@cineflow.com',
      role: 'USER',
      tier: 'VIP',
      isBanned: false,
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      createdAt: '20/02/2026',
    },
    {
      id: 'usr-3',
      name: 'Mariana Duarte',
      email: 'premium@cineflow.com',
      role: 'USER',
      tier: 'PREMIUM',
      isBanned: false,
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      createdAt: '02/03/2026',
    },
    {
      id: 'usr-4',
      name: 'Gabriel Costa',
      email: 'user@cineflow.com',
      role: 'USER',
      tier: 'FREE',
      isBanned: false,
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
      createdAt: '10/04/2026',
    },
  ]);

  const [search, setSearch] = useState('');

  const toggleBan = (id: string) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, isBanned: !u.isBanned } : u)));
  };

  const changeTier = (id: string, tier: 'FREE' | 'PREMIUM' | 'VIP') => {
    setUsers(users.map((u) => (u.id === id ? { ...u, tier } : u)));
  };

  const filtered = users.filter(
    (u) =>
      !search ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white">Gestão de Usuários & Assinantes</h1>
          <p className="text-xs text-zinc-400">
            Controle de permissões, concessão de planos VIP/Premium e moderação de contas.
          </p>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <input
          type="text"
          placeholder="Buscar por nome ou e-mail..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500"
        />
        <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
      </div>

      {/* Users Table */}
      <div className="overflow-x-auto rounded-3xl border border-zinc-800 bg-zinc-950">
        <table className="w-full text-left text-xs text-zinc-300">
          <thead className="bg-zinc-900 text-zinc-400 uppercase font-semibold text-[10px] border-b border-zinc-800">
            <tr>
              <th className="p-4">Usuário</th>
              <th className="p-4">Cargo</th>
              <th className="p-4">Plano / Tier</th>
              <th className="p-4">Cadastrado em</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Alterar Plano</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60">
            {filtered.map((user) => (
              <tr key={user.id} className="hover:bg-zinc-900/50">
                <td className="p-4 flex items-center gap-3">
                  <img
                    src={user.avatarUrl}
                    alt=""
                    className="w-9 h-9 rounded-full object-cover border border-zinc-700 flex-shrink-0"
                  />
                  <div>
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <span>{user.name}</span>
                      {user.role === 'ADMIN' && (
                        <Shield className="w-3.5 h-3.5 text-blue-400" />
                      )}
                    </div>
                    <div className="text-[10px] text-zinc-500">{user.email}</div>
                  </div>
                </td>

                <td className="p-4 font-semibold">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    user.role === 'ADMIN'
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      : 'bg-zinc-800 text-zinc-400'
                  }`}>
                    {user.role}
                  </span>
                </td>

                <td className="p-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold flex items-center gap-1 w-fit ${
                    user.tier === 'VIP'
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      : user.tier === 'PREMIUM'
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                      : 'bg-zinc-800 text-zinc-400'
                  }`}>
                    {user.tier === 'VIP' && <Crown className="w-3 h-3 fill-amber-400" />}
                    {user.tier === 'PREMIUM' && <Sparkles className="w-3 h-3 fill-red-400" />}
                    <span>{user.tier}</span>
                  </span>
                </td>

                <td className="p-4 font-mono text-zinc-400">{user.createdAt}</td>

                <td className="p-4">
                  {user.isBanned ? (
                    <span className="px-2 py-0.5 rounded-full bg-red-900/40 text-red-400 border border-red-800 text-[10px] font-bold">
                      BANIDO
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                      ATIVO
                    </span>
                  )}
                </td>

                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <select
                      value={user.tier}
                      onChange={(e) => changeTier(user.id, e.target.value as any)}
                      className="bg-zinc-900 border border-zinc-700 text-xs text-zinc-200 rounded-lg px-2 py-1 focus:outline-none"
                    >
                      <option value="VIP">Atribuir VIP Master</option>
                      <option value="PREMIUM">Atribuir Premium</option>
                      <option value="FREE">Atribuir Gratuito</option>
                    </select>

                    <button
                      onClick={() => toggleBan(user.id)}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        user.isBanned
                          ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                          : 'bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30'
                      }`}
                      title={user.isBanned ? 'Desbanir Usuário' : 'Banir Usuário'}
                    >
                      <Ban className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
