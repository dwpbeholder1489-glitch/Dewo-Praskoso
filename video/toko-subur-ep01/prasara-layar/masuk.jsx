// Titik masuk harness: komponen ASLI kos-hunian (KosProvider + layout aplikasi + halaman) dirender apa adanya.
import '@/app/globals.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import KosProvider from '@/components/KosProvider';
import { Toaster } from '@/components/ui';
import AppLayout from '@/app/(app)/layout.jsx';
import Barang from '@/app/(app)/barang/page.jsx';
import Kas from '@/app/(app)/kas/page.jsx';
import Analisis from '@/app/(app)/analisis/page.jsx';
import { KOS_ID } from './data-contoh.js';

const HALAMAN = { '/barang': Barang, '/kas': Kas, '/analisis': Analisis };

try { localStorage.setItem('prasara-kos', KOS_ID); } catch {}
const Page = HALAMAN[window.location.pathname] || (() => <p>Halaman belum dipetakan di harness.</p>);

createRoot(document.getElementById('root')).render(
  <KosProvider>
    <AppLayout><Page /></AppLayout>
    <Toaster />
  </KosProvider>,
);
