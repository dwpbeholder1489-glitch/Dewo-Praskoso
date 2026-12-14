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
import TindakLanjut from '@/app/(app)/tindak-lanjut/page.jsx';
import TindakLanjutDetail from '@/app/(app)/tindak-lanjut/[kode]/page.jsx';
import SaranBelanja from '@/app/(app)/belanja/saran/page.jsx';
import { KOS_ID } from './data-contoh.js';

const HALAMAN = { '/barang': Barang, '/kas': Kas, '/analisis': Analisis, '/tindak-lanjut': TindakLanjut, '/belanja/saran': SaranBelanja };
const kode = window.location.pathname.match(/^\/tindak-lanjut\/([a-z_]+)$/)?.[1];
if (kode) HALAMAN[window.location.pathname] = TindakLanjutDetail;

try { localStorage.setItem('prasara-kos', KOS_ID); } catch {}
// Seri "Di Balik Sebuah Bisnis" = TANPA merek aplikasi (keputusan pemilik 5 Des 2026, opsi A): logo disembunyikan di harness saja.
const tanpaMerek = document.createElement('style');
tanpaMerek.textContent = '.logomark{display:none!important}';
document.head.appendChild(tanpaMerek);
const Page = HALAMAN[window.location.pathname] || (() => <p>Halaman belum dipetakan di harness.</p>);

createRoot(document.getElementById('root')).render(
  <KosProvider>
    <AppLayout><Page /></AppLayout>
    <Toaster />
  </KosProvider>,
);
