// Membundel masuk.jsx dengan esbuild. Kode kos-hunian dibaca dari KOS_HUNIAN (bawaan /home/user/kos-hunian), tidak diubah.
import * as esbuild from 'esbuild';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const KH = process.env.KOS_HUNIAN || path.resolve(here, '../../../../kos-hunian');
const t = (f) => path.join(here, 'tiruan', f);
const alias = {
  'next/link': t('next-link.jsx'), 'next/image': t('next-image.jsx'), 'next/navigation': t('next-navigation.js'), 'next/dynamic': t('next-dynamic.js'),
  '@supabase/supabase-js': t('supabase.js'),
};

const tiruanSupabase = {
  name: 'tiruan',
  setup(b) {
    b.onResolve({ filter: /^@\/lib\/supabase(\.js)?$/ }, () => ({ path: t('supabase.js') }));
    b.onResolve({ filter: /^@\// }, async (a) => {
      const r = await b.resolve('./' + a.path.slice(2), { resolveDir: KH, kind: a.kind });
      return r.errors.length ? { errors: r.errors } : { path: r.path };
    });
    b.onResolve({ filter: /^(react|react-dom)(\/.*)?$/ }, (a) => ({ path: require_(a.path) }));
  },
};
import { createRequire } from 'node:module';
const require_ = createRequire(import.meta.url).resolve;

await esbuild.build({
  entryPoints: [path.join(here, 'masuk.jsx')],
  bundle: true, outdir: path.join(here, 'dist'), format: 'esm', target: 'es2022', sourcemap: false, logLevel: 'warning',
  jsx: 'automatic', loader: { '.js': 'jsx', '.module.css': 'local-css', '.png': 'file', '.webp': 'file', '.svg': 'file', '.woff2': 'file', '.jpg': 'file' },
  alias, plugins: [tiruanSupabase], nodePaths: [path.join(here, 'node_modules')],
  define: { 'process.env.NODE_ENV': '"production"', 'process.env.NEXT_PUBLIC_SITE_URL': '""', 'process.env.NEXT_PUBLIC_SUPABASE_URL': '"https://contoh.invalid"', 'process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY': '"contoh"' },
  external: ['node:*', '@zxing/library', 'pdf-lib', 'tesseract.js', 'tesseract.js-core', 'sharp', 'nodemailer', 'crypto', 'fs', 'path'],
});
console.log('bundel siap:', path.join(here, 'dist'));
