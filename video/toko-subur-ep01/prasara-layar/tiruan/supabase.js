// Tiruan @/lib/supabase: klien PALSU di browser, tanpa jaringan dan tanpa akun sungguhan.
// Semua jawaban berasal dari DATA CONTOH (../data-contoh.js). Panggilan dicatat di window.__PANGGILAN__.
import { RPC, TABEL, SESI } from '../data-contoh.js';

export const configured = true;
const log = (x) => { (window.__PANGGILAN__ ||= []).push(x); };
const ok = (data, count) => Promise.resolve({ data, error: null, count: count ?? (Array.isArray(data) ? data.length : null) });

function builder(table) {
  const st = { table, filters: [], single: false };
  const b = {};
  const chain = ['select', 'eq', 'neq', 'in', 'is', 'not', 'or', 'gt', 'gte', 'lt', 'lte', 'like', 'ilike', 'order', 'limit', 'range', 'match', 'filter', 'contains', 'overlaps', 'textSearch', 'insert', 'update', 'upsert', 'delete', 'returns', 'abortSignal'];
  for (const m of chain) b[m] = (...a) => { st.filters.push([m, a]); return b; };
  b.single = () => { st.single = true; return b; };
  b.maybeSingle = () => { st.single = true; return b; };
  b.then = (res, rej) => {
    log({ table, filters: st.filters.map(([m, a]) => m + '(' + a.map((v) => JSON.stringify(v)).join(',').slice(0, 80) + ')').join('.') });
    const f = TABEL[table];
    let data = typeof f === 'function' ? f(st.filters) : (f ?? []);
    if (st.single) data = Array.isArray(data) ? (data[0] ?? null) : data;
    return ok(data).then(res, rej);
  };
  return b;
}

export const supabase = {
  rpc(name, args) {
    log({ rpc: name, args });
    const f = RPC[name];
    const data = typeof f === 'function' ? f(args || {}) : (f === undefined ? null : f);
    const hasil = data instanceof Error ? Promise.resolve({ data: null, error: { message: data.message } }) : ok(data);
    const b = { then: (a, c) => hasil.then(a, c), catch: (c) => hasil.catch(c), finally: (c) => hasil.finally(c) };
    for (const m of ['abortSignal', 'select', 'single', 'maybeSingle', 'limit', 'order', 'eq', 'returns']) b[m] = () => b;
    return b;
  },
  from: (t) => builder(t),
  auth: {
    getSession: () => ok({ session: SESI }),
    getUser: () => ok({ user: SESI.user }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
    signOut: () => ok(null),
    refreshSession: () => ok({ session: SESI }),
  },
  storage: { from: () => ({ getPublicUrl: () => ({ data: { publicUrl: '' } }), createSignedUrl: () => ok({ signedUrl: '' }), createSignedUrls: () => ok([]), upload: () => ok(null), remove: () => ok(null) }) },
  channel: () => { const c = { on: () => c, subscribe: () => c, unsubscribe() {} }; return c; },
  removeChannel() {},
  functions: { invoke: () => ok(null) },
};
export default supabase;
