// DATA CONTOH untuk layar PRASARA di video. Toko FIKTIF — bukan data pelanggan/akun sungguhan.
import { FEATURES } from '@/lib/plan';

export const KOS_ID = '00000000-0000-4000-8000-00000000c0de';
const USER_ID = '00000000-0000-4000-8000-0000000000aa';
// Seri "Di Balik Sebuah Bisnis": nama toko di layar NETRAL (bukan TOKO SUBUR) — naskah tidak menyatakan TOKO SUBUR memakai sistem ini.
export const NAMA_TOKO = 'Toko Contoh';

export const SESI = {
  access_token: 'contoh', token_type: 'bearer', expires_at: 4102444800,
  user: { id: USER_ID, email: 'contoh@contoh.invalid', user_metadata: { name: 'Pemilik Contoh' } },
};

const fitur = [...new Set(FEATURES.map((f) => f.code).filter(Boolean))];

const kos = {
  id: KOS_ID, name: NAMA_TOKO, address: 'Jl. Contoh No. 1', owner_id: USER_ID,
  plan: 'pro', paid_until: '2027-12-31', trial_until: null, effective_plan: 'pro', owner_is_admin: false,
  business_type: 'retail', setup_status: 'active', category_code: 'retail', template_code: null, subcategory_code: null,
  activated_at: '2026-01-05', profile: {}, closed_at: null, suspended_at: null, notify_email: false,
};

// ---------- Barang (generik, tanpa merek) ----------
const K = (n) => '00000000-0000-4000-8000-0000000c' + String(n).padStart(4, '0');
const P = (n) => '00000000-0000-4000-8000-0000000b' + String(n).padStart(4, '0');
const kat = [{ id: K(1), kos_id: KOS_ID, name: 'Sembako', sort: 1 }, { id: K(2), kos_id: KOS_ID, name: 'Minuman', sort: 2 }, { id: K(3), kos_id: KOS_ID, name: 'Kebutuhan rumah', sort: 3 }];
// [nama, satuan dasar, modal per satuan dasar, stok, minimum, kategori, [[satuan, isi, harga ecer, harga grosir]]]
const BARANG = [
  ['Mi Instan Goreng', 'bungkus', 2500, 12, 20, 1, [['bungkus', 1, 3000, 0], ['dus', 40, 112000, 108000]]],
  ['Mi Instan Kuah Ayam', 'bungkus', 2400, 18, 40, 1, [['bungkus', 1, 3000, 0], ['dus', 40, 110000, 106000]]],
  ['Beras Medium 5 kg', 'karung', 62000, 24, 10, 1, [['karung', 1, 70000, 68000]]],
  ['Gula Pasir 1 kg', 'pcs', 15500, 36, 12, 1, [['pcs', 1, 18000, 17000]]],
  ['Minyak Goreng 2 L', 'pcs', 32000, 9, 12, 1, [['pcs', 1, 36000, 35000]]],
  ['Telur Ayam', 'kg', 26000, 14, 5, 1, [['kg', 1, 30000, 29000]]],
  ['Teh Celup isi 25', 'kotak', 6500, 30, 10, 2, [['kotak', 1, 8000, 0]]],
  ['Kopi Bubuk 165 g', 'pcs', 11500, 22, 8, 2, [['pcs', 1, 14000, 0]]],
  ['Air Mineral 600 ml', 'botol', 2100, 96, 48, 2, [['botol', 1, 3500, 0], ['dus', 24, 52000, 50000]]],
  ['Sabun Cuci Piring 780 ml', 'pcs', 12500, 15, 6, 3, [['pcs', 1, 15000, 0]]],
];
const products = BARANG.map(([name, base_unit, cost, stock, min_stock, k], i) => ({
  id: P(i + 1), kos_id: KOS_ID, name, base_unit, cost, stock, min_stock, active: true, category_id: K(k), created_at: '2026-01-05T08:00:00+07:00',
}));
const product_units = BARANG.flatMap(([, , , , , , units], i) => units.map(([name, qty, price_retail, price_wholesale], j) => ({
  id: P(i + 1).slice(0, -2) + 'u' + j, product_id: P(i + 1), kos_id: KOS_ID, name, qty, price_retail, price_wholesale, sort: j,
})));

// ---------- Kas ----------
const C = (n) => '00000000-0000-4000-8000-0000000e' + String(n).padStart(4, '0');
const expense_categories = [{ id: C(1), kos_id: KOS_ID, name: 'Listrik & air' }, { id: C(2), kos_id: KOS_ID, name: 'Gaji karyawan' }, { id: C(3), kos_id: KOS_ID, name: 'Plastik & kemasan' }, { id: C(4), kos_id: KOS_ID, name: 'Transportasi' }];
const expenses = [
  { id: C(11), kos_id: KOS_ID, date: '2026-12-04', created_at: '2026-12-04T16:00:00+07:00', category_id: C(3), account: 'kas', amount: 85000, description: 'Kantong plastik' },
  { id: C(12), kos_id: KOS_ID, date: '2026-12-02', created_at: '2026-12-02T10:00:00+07:00', category_id: C(1), account: 'bank', amount: 640000, description: 'Listrik November' },
  { id: C(13), kos_id: KOS_ID, date: '2026-12-01', created_at: '2026-12-01T09:00:00+07:00', category_id: C(4), account: 'kas', amount: 120000, description: 'Bensin antar barang' },
];
const cash_entries = [
  { id: C(21), kos_id: KOS_ID, date: '2026-12-05', created_at: '2026-12-05T08:00:00+07:00', kind: 'setor_bank', account: 'kas', amount: 2000000, description: 'Setor hasil jualan' },
  { id: C(22), kos_id: KOS_ID, date: '2026-12-03', created_at: '2026-12-03T12:00:00+07:00', kind: 'pendapatan_lain', account: 'kas', amount: 150000, description: 'Titip jual pulsa' },
];
const debt_payments = [
  { id: C(31), kos_id: KOS_ID, date: '2026-12-03', created_at: '2026-12-03T15:00:00+07:00', kind: 'utang', account: 'bank', amount: 1500000, status: 'selesai', note: 'Distributor sembako' },
  { id: C(32), kos_id: KOS_ID, date: '2026-12-04', created_at: '2026-12-04T11:00:00+07:00', kind: 'piutang', account: 'kas', amount: 45000, status: 'selesai', note: 'Bu Contoh' },
];

export const TABEL = {
  kos: [kos],
  products, product_units, product_categories: kat, product_barcodes: [], product_variant_groups: [], price_breaks: [], product_brands: [],
  expenses, cash_entries, debt_payments, expense_categories,
};

// ---------- Analisis Bisnis (biz_intel) ----------
const BULAN = [ // pendapatan, hpp, biaya, transaksi (12 bulan s.d. bulan akhir periode)
  [36.2, 29.4, 4.9, 1010], [37.8, 30.5, 5.0, 1046], [38.5, 31.0, 5.1, 1070], [40.1, 32.2, 5.2, 1102], [41.0, 32.9, 5.2, 1130], [42.6, 34.0, 5.4, 1168],
  [43.9, 35.0, 5.4, 1190], [44.8, 35.6, 5.5, 1215], [46.0, 36.5, 5.6, 1240], [47.3, 37.4, 5.6, 1262], [48.9, 38.6, 5.7, 1290], [50.4, 39.7, 5.8, 1318],
].map(([p, h, b, t]) => ({ pendapatan: p * 1e6, hpp: h * 1e6, biaya: b * 1e6, transaksi: t }));
const fig = (x) => ({ ...x, laba: x.pendapatan - x.hpp - x.biaya, pelanggan: Math.round(x.transaksi * 0.18) });
const addM = (ym, k) => { const [y, m] = ym.split('-').map(Number); const d = new Date(Date.UTC(y, m - 1 + k, 1)); return d.toISOString().slice(0, 7); };
const days = (a, b) => { const out = []; for (let d = new Date(a + 'T00:00:00Z'); d <= new Date(b + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) out.push(d.toISOString().slice(0, 10)); return out; };

function bizIntel(a) {
  const to = a.p_to, from = a.p_from, m1 = to.slice(0, 7);
  const tren = BULAN.map((x, i) => ({ mulai: addM(m1, i - 11) + '-01', ...fig(x) }));
  const cur = fig(BULAN[11]);
  const cmp = a.p_cmp_from ? fig(BULAN[10]) : null;
  const hari = days(from, to);
  const harian = hari.map((d, i) => { const w = 0.85 + 0.3 * Math.abs(Math.sin(i * 1.7)); const f = w / hari.length;
    return { mulai: d, pendapatan: Math.round(cur.pendapatan * f), hpp: Math.round(cur.hpp * f), biaya: Math.round(cur.biaya * f), transaksi: Math.round(cur.transaksi * f), pelanggan: Math.round(cur.pelanggan * f) }; });
  const buckets = []; for (let i = 0; i < hari.length; i += 7) buckets.push({ mulai: hari[i], selesai: hari[Math.min(i + 6, hari.length - 1)], masuk: 11800000 + i * 90000, keluar: 10900000 + i * 60000 });
  const masuk = buckets.reduce((s, b) => s + b.masuk, 0), keluar = buckets.reduce((s, b) => s + b.keluar, 0);
  return {
    level: 'mendalam', jenis: 'retail', template: null, from, to, hari_ini: '2026-12-05', cmp_from: a.p_cmp_from || null, cmp_to: a.p_cmp_to || null,
    cmp_terkunci: false, branch: null, branch_name: null, category: null, category_name: null, multi_lokasi: false, lokasi: [],
    cur, cmp, tren, harian,
    kas: { grain: 'week', saldo_awal: 18400000, saldo_akhir: 18400000 + masuk - keluar, masuk, keluar, cocok: true, buckets },
    posisi: { per: to, kas: 18400000 + masuk - keluar, piutang: 640000, persediaan: 14250000, kewajiban: 3200000, kas_keluar_90: 135000000, hari_data: 330 },
    piutang_lewat: { nilai: 0, terbuka: 640000, dokumen: 0, sumber: 'kasbon' },
    per_akun: [
      { akun: 'Penjualan', id: 'a1', jenis: 'pendapatan', ini: cur.pendapatan, lalu: cmp?.pendapatan || 0 },
      { akun: 'Harga pokok penjualan', id: 'a2', jenis: 'hpp', ini: cur.hpp, lalu: cmp?.hpp || 0 },
      { akun: 'Gaji karyawan', id: 'a3', jenis: 'biaya', ini: 3000000, lalu: 3000000 },
      { akun: 'Listrik & air', id: 'a4', jenis: 'biaya', ini: 640000, lalu: 610000 },
      { akun: 'Sewa tempat', id: 'a5', jenis: 'biaya', ini: 1500000, lalu: 1500000 },
      { akun: 'Plastik & kemasan', id: 'a6', jenis: 'biaya', ini: 660000, lalu: 590000 },
    ],
    kategori: kat.map(({ id, name }) => ({ id, name })),
    produk: { total: cur.pendapatan, total_lalu: cmp?.pendapatan || 0, laba: cur.pendapatan - cur.hpp, jenis: 10, items: [
      ['Beras Medium 5 kg', 120, 8400000, 960000], ['Minyak Goreng 2 L', 190, 6840000, 760000], ['Mi Instan Goreng', 1880, 5640000, 940000], ['Telur Ayam', 160, 4800000, 640000],
      ['Gula Pasir 1 kg', 240, 4320000, 600000], ['Air Mineral 600 ml', 1100, 3850000, 1540000], ['Mi Instan Kuah Ayam', 1150, 3450000, 690000], ['Kopi Bubuk 165 g', 210, 2940000, 525000],
    ].map(([nama, jumlah, nilai, laba], i) => ({ id: P(i + 1), nama, jumlah, nilai, laba, nilai_lalu: Math.round(nilai * 0.95) })) },
    persediaan: tren.slice(-6).map((t) => ({ mulai: t.mulai, hpp: t.hpp, awal: 13800000, akhir: 14250000, perputaran: +(t.hpp / 14025000).toFixed(2) })),
    pelanggan: { baru: 14, setia: 22, kadang: 31, tidak_aktif: 9, aktif: 67, trx_kontak: 240, baru_lalu: 11, nilai_teratas: 2350000, daftar: [] },
    heatmap: { from: hari[0], to, sel: [] },
  };
}


// ---------- Tindak Lanjut (followup_list / followup_get) — selaras naskah adegan 5–6 ----------
const FU = [
  { code: 'stok_menipis', status: 'baru', priority: 'tinggi', count: 3,
    summary: { habis: 0, min_lo: 12, min_hi: 20, per_day: 4, days_min: 3, days_max: 5, dipesan: 0 },
    items: [
      { id: P(1), name: 'Mi Instan Goreng', unit: 'bungkus', stock: 12, min: 20, days_left: 3, on_order: 0 },
      { id: P(5), name: 'Minyak Goreng 2 L', unit: 'pcs', stock: 9, min: 12, days_left: 4, on_order: 0 },
      { id: P(2), name: 'Mi Instan Kuah Ayam', unit: 'bungkus', stock: 18, min: 20, days_left: 5, on_order: 0 },
    ] },
  { code: 'piutang_jatuh_tempo', status: 'baru', priority: 'tinggi', count: 2,
    summary: { total: 640000, lewat: 135000 },
    items: [
      { id: 'c-a', name: 'Pelanggan A', docs: 3, due: '2026-12-01', amount: 135000, late: 4 },
      { id: 'c-b', name: 'Pelanggan B', docs: 5, due: '2026-12-07', amount: 505000, late: 0 },
    ] },
  { code: 'utang_jatuh_tempo', status: 'baru', priority: 'tinggi', count: 1,
    summary: { total: 3200000, lewat: 0 },
    items: [{ id: 's-1', name: 'Distributor Sembako', docs: 2, due: '2026-12-06', amount: 3200000, late: 0 }] },
  { code: 'harga_bawah_modal', status: 'baru', priority: 'sedang', count: 1,
    summary: { baris: 1, rugi_max: 500 },
    items: [{ id: P(9), name: 'Air Mineral 600 ml', unit: 'botol', tier: 'eceran', price: 2000, modal: 2100 }] },
];
const followupGet = (a) => {
  const item = FU.find((f) => f.code === a.p_code) || null;
  return { item, state: { status: 'baru' }, history: [], log: [] };
};

// ---------- Saran Belanja (buy_plan_data) — Mi Instan Goreng: stok 12, laku 4/hari, kirim 5 hari ----------
const dem = (perHari) => ({ window_days: 28, empty_days: 0, exposure_days: 28, sold_gross: perHari * 28, returned: 0, sold_net: perHari * 28, sold_days: 28 });
const unitsOf = (i) => BARANG[i][6].map(([name, qty]) => ({ name, factor: qty, moq: null, price: name === BARANG[i][1] ? BARANG[i][2] : BARANG[i][2] * qty, price_source: 'supplier' }));
const RENCANA = [ // [indeks barang, laju/hari, waktu kirim, satuan pemasok]
  [0, 4, 5, 'dus'], [4, 2, 3, 'pcs'], [1, 3, 5, 'dus'], [2, 1, 2, 'karung'], [3, 2, 2, 'pcs'], [8, 6, 3, 'dus'],
];
const buyPlan = () => ({
  today: '2026-12-05', days: 28, from: '2026-11-07', to: '2026-12-04', location: null, location_id: null, saved: null, suppliers: [{ id: 's-1', name: 'Distributor Sembako' }],
  rows: RENCANA.map(([i, laju, lead, su]) => ({
    id: P(i + 1), name: BARANG[i][0], base_unit: BARANG[i][1], stock: products[i].stock, reserved: 0, held: 0,
    min_stock: products[i].min_stock, max_stock: null, lead, lead_source: 'supplier', lead_samples: [], supplier_unit: su,
    supplier: 'Distributor Sembako', supplier_id: 's-1', category: 'Sembako', units: unitsOf(i), inbound: [], demand28: dem(laju),
  })),
});

export const RPC = {
  my_roles: { [KOS_ID]: 'pemilik' },
  my_entitlements: { [KOS_ID]: { plan: 'pro', name: 'Pro', features: fitur, limits: {} } },
  my_modules: {},
  my_locations: {},
  my_access: {},
  my_experience: {},
  admin_me: null,
  is_admin: false,
  my_module_access: null,
  stock_avail: { products: [], levels: [] },
  kit_overview: [],
  retail_negative_stock: [],
  media_thumbs: [],
  retail_ledger: {
    kas: 6850000, bank: 11550000,
    kasbon: [{ id: 'k1', name: 'Pelanggan A', since: '2026-11-28', due: '2026-12-12', sisa: 135000 }, { id: 'k2', name: 'Pelanggan B', since: '2026-12-02', due: null, sisa: 505000 }],
    utang: [{ id: 'u1', name: 'Distributor Sembako', since: '2026-11-30', due: '2026-12-14', sisa: 3200000 }],
  },
  biz_intel: (a) => bizIntel(a),
  export_quota: { used: 0, limit: null },
  followup_list: { items: FU, selesai_7: 4 },
  followup_get: (a) => followupGet(a),
  followup_set: null,
  buy_plan_data: () => buyPlan(),
  buy_budget: { allowed: true, today: '2026-12-05', kas: 6850000, bank: 11550000, until: '2026-12-19', days: 14, kewajiban: { utang_usaha: 3200000, pinjaman: 0, pajak: 0, supplier: [{ id: 's-1', name: 'Distributor Sembako', amount: 3200000, due: '2026-12-06' }], loans: [] } },
};
