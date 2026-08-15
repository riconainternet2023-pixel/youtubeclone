import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { PlayerProvider } from '@/context/PlayerContext';
import { PaywallProvider } from '@/context/PaywallContext';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { Footer } from '@/components/layout/Footer';
import { FloatingMiniPlayer } from '@/components/layout/FloatingMiniPlayer';
import { PaywallModal } from '@/components/paywall/PaywallModal';

export const metadata: Metadata = {
  title: 'CineFlow | Streaming Cinematográfico & Conteúdo VIP',
  description: 'Plataforma de alta fidelidade para filmes 4K, séries exclusivas, shorts e ensaios VIP.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="bg-[#070709] text-zinc-100 antialiased selection:bg-red-600 selection:text-white min-h-screen flex flex-col">
        <AuthProvider>
          <PlayerProvider>
            <PaywallProvider>
              {/* Header Navbar */}
              <Navbar />

              {/* Main App Layout */}
              <div className="flex-1 flex w-full">
                {/* Collapsible Left Sidebar */}
                <Sidebar />

                {/* Page View Container */}
                <main className="flex-1 min-w-0 flex flex-col">
                  {children}
                  <Footer />
                </main>
              </div>

              {/* Global Floating Mini-Player */}
              <FloatingMiniPlayer />

              {/* Global Paywall Modal */}
              <PaywallModal />
            </PaywallProvider>
          </PlayerProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
