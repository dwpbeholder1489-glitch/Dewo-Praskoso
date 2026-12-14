// Tiruan next/navigation: path dari URL harness, router tidak berpindah halaman.
const noop = () => {};
const router = { push: noop, replace: noop, back: noop, forward: noop, refresh: noop, prefetch: () => Promise.resolve() };
export const useRouter = () => router;
export const usePathname = () => window.location.pathname;
export const useSearchParams = () => new URLSearchParams(window.location.search);
export const useParams = () => { const m = window.location.pathname.match(/^\/tindak-lanjut\/([a-z_]+)$/); return m ? { kode: m[1] } : {}; };
export const redirect = noop;
export const notFound = noop;
