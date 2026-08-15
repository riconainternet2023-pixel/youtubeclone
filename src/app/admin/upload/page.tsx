'use client';

import React from 'react';
import { UploadCloud, HardDrive, CheckCircle2, Shield } from 'lucide-react';
import { WasabiMassUploader } from '@/components/upload/WasabiMassUploader';

export default function AdminUploadPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <span>Centro Avançado de Upload — Wasabi S3</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
              S3 MULTIPART
            </span>
          </h1>
          <p className="text-xs text-zinc-400">
            Envio em massa com URLs pré-assinadas, paralelismo e geração inteligente de thumbnails multi-frame.
          </p>
        </div>
      </div>

      {/* Main Wasabi Uploader Component */}
      <WasabiMassUploader />
    </div>
  );
}
