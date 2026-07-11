import React, { useEffect, useState } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp, getDocs, deleteDoc, doc, query } from 'firebase/firestore';
import { Loader2, Plus, Trash2, Copy, LogOut, CheckCheck, Eye, EyeOff } from 'lucide-react';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';

// Admin password — change this to whatever you want
const ADMIN_PASSWORD = 'nexclass-admin-2024';
const SESSION_KEY = 'admin_session';

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [tokens, setTokens] = useState<{ id: string; createdAt: Date }[]>([]);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [bulkCount, setBulkCount] = useState(5);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [allCopied, setAllCopied] = useState(false);

  // Restore session on mount
  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === 'true') {
      setAuthed(true);
      fetchTokens();
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, 'true');
      setAuthed(true);
      setLoginError('');
      fetchTokens();
    } else {
      setLoginError('Password salah. Coba lagi.');
      setPassword('');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthed(false);
    setTokens([]);
  };

  const fetchTokens = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'tokens'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(d => ({
        id: d.id,
        createdAt: d.data().createdAt?.toDate() || new Date(),
      }));
      data.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      setTokens(data);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'tokens');
    } finally {
      setLoading(false);
    }
  };

  const generateTokens = async () => {
    setGenerating(true);
    const newIds: string[] = [];
    try {
      for (let i = 0; i < bulkCount; i++) {
        const ref = await addDoc(collection(db, 'tokens'), {
          createdAt: serverTimestamp(),
          createdBy: 'admin',
        });
        newIds.push(ref.id);
      }
      await fetchTokens();
    } catch (error) {
      alert('Gagal generate token. Cek Firestore rules.');
      handleFirestoreError(error, OperationType.CREATE, 'tokens');
      setGenerating(false);
      return;
    }
    setGenerating(false);

    // Auto-copy all newly generated links (non-blocking)
    try {
      const links = newIds.map(id => `${window.location.origin}/?token=${id}`).join('\n');
      await navigator.clipboard.writeText(links);
      setAllCopied(true);
      setTimeout(() => setAllCopied(false), 3000);
    } catch {
      // clipboard unavailable — silently skip
    }
  };

  const deleteToken = async (id: string) => {
    if (!confirm('Hapus link ini?')) return;
    try {
      await deleteDoc(doc(db, 'tokens', id));
      setTokens(prev => prev.filter(t => t.id !== id));
    } catch (error) {
      alert('Gagal hapus token.');
      handleFirestoreError(error, OperationType.DELETE, `tokens/${id}`);
    }
  };

  const copyLink = async (id: string) => {
    const url = `${window.location.origin}/?token=${id}`;
    await navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const copyAllLinks = async () => {
    if (tokens.length === 0) return;
    const links = tokens.map(t => `${window.location.origin}/?token=${t.id}`).join('\n');
    await navigator.clipboard.writeText(links);
    setAllCopied(true);
    setTimeout(() => setAllCopied(false), 3000);
  };

  // ── Login screen ──────────────────────────────────────────
  if (!authed) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-4">
        <form
          onSubmit={handleLogin}
          className="max-w-sm w-full bg-card border border-border p-8 rounded-2xl shadow-xl"
        >
          <h1 className="text-2xl font-bold mb-6 text-center text-card-foreground">Admin Portal</h1>

          <label className="block text-sm font-medium text-muted-foreground mb-1.5">Password</label>
          <div className="relative mb-2">
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={e => { setPassword(e.target.value); setLoginError(''); }}
              placeholder="Masukkan password admin"
              autoFocus
              className="w-full bg-background border border-border rounded-xl px-4 py-3 pr-10 text-foreground focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              type="button"
              onClick={() => setShowPass(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              tabIndex={-1}
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {loginError && (
            <p className="text-sm text-destructive mb-3">{loginError}</p>
          )}

          <button
            type="submit"
            className="mt-4 w-full py-3 rounded-xl font-medium text-white transition-transform active:scale-[0.98]"
            style={{ background: 'hsl(var(--brand-accent))' }}
          >
            Masuk
          </button>
        </form>
      </div>
    );
  }

  // ── Admin dashboard ───────────────────────────────────────
  return (
    <div className="min-h-screen bg-background text-foreground p-6 sm:p-10">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-3xl font-bold">Manage Access Links</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Keluar
          </button>
        </div>

        {/* Generate */}
        <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 mb-8 shadow-sm">
          <h2 className="text-lg font-semibold mb-1 text-card-foreground">Buat Link Invite</h2>
          <p className="text-sm text-muted-foreground mb-5">
            Setiap link hanya bisa dipakai 1 orang. Setelah dipakai, orang itu bisa akses tanpa link lagi.
          </p>
          <div className="flex flex-col sm:flex-row items-end gap-4">
            <div className="w-full sm:w-auto">
              <label className="block text-sm font-medium text-muted-foreground mb-1.5">Jumlah link</label>
              <input
                type="number"
                min="1"
                max="500"
                value={bulkCount}
                onChange={e => setBulkCount(Math.max(1, Number(e.target.value)))}
                className="w-full sm:w-32 bg-background border border-border rounded-xl px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <button
              onClick={generateTokens}
              disabled={generating}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-medium text-white transition-transform active:scale-[0.98] disabled:opacity-70"
              style={{ background: 'hsl(var(--brand-accent))' }}
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              {generating ? 'Membuat...' : `Buat ${bulkCount} Link`}
            </button>
          </div>
          {allCopied && (
            <div className="mt-4 flex items-center gap-2 text-sm text-green-400">
              <CheckCheck className="w-4 h-4" />
              Semua link berhasil disalin ke clipboard!
            </div>
          )}
        </div>

        {/* Token list */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-border bg-muted/30 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-card-foreground">
              Link Aktif ({tokens.length})
            </h2>
            {tokens.length > 0 && (
              <button
                onClick={copyAllLinks}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-foreground bg-muted hover:bg-muted/80 transition-colors"
              >
                {allCopied ? <CheckCheck className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                {allCopied ? 'Tersalin!' : 'Salin Semua'}
              </button>
            )}
          </div>

          {loading ? (
            <div className="p-10 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
            </div>
          ) : tokens.length === 0 ? (
            <div className="p-10 text-center text-muted-foreground">
              Belum ada link. Buat link di atas untuk mulai.
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {tokens.map(token => (
                <li
                  key={token.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:px-6 hover:bg-muted/10 transition-colors"
                >
                  <div className="mb-3 sm:mb-0">
                    <div className="font-mono text-xs text-muted-foreground break-all">
                      {window.location.origin}/?token={token.id}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      Dibuat: {token.createdAt.toLocaleString('id-ID')}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => copyLink(token.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-foreground bg-muted hover:bg-muted/80 transition-colors"
                    >
                      {copiedId === token.id
                        ? <CheckCheck className="w-4 h-4 text-green-400" />
                        : <Copy className="w-4 h-4" />}
                      {copiedId === token.id ? 'Disalin!' : 'Salin'}
                    </button>
                    <button
                      onClick={() => deleteToken(token.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      Hapus
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
