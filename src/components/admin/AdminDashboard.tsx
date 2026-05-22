import { useEffect, useState, useMemo, type ReactNode } from 'react'
import { supabase } from '../../lib/supabase'
import {
  Users, TrendingUp, CalendarDays, Download, Search,
  ChevronUp, ChevronDown, ChevronsUpDown, ChevronLeft, ChevronRight,
  Building2, Phone, BadgeDollarSign, Clock, Trash2, RefreshCw,
} from 'lucide-react'

interface Lead {
  id: string
  nome: string
  telefone: string
  empresa: string
  faturamento: string
  created_at: string
}

type SortKey = keyof Lead
type SortDir = 'asc' | 'desc'

const FAT_LABEL: Record<string, string> = {
  ate_10k: 'Ate R$ 10k',
  '10k_50k': 'R$ 10k - 50k',
  '50k_200k': 'R$ 50k - 200k',
  acima_200k: 'Acima de R$ 200k',
}

const FAT_COLOR: Record<string, string> = {
  ate_10k: '#6366f1',
  '10k_50k': '#e8a020',
  '50k_200k': '#22c55e',
  acima_200k: '#e8181a',
}

const PAGE_SIZE = 10

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  })
}

function fmtDateTime(iso: string) {
  return new Date(iso).toLocaleString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

function last7() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return d.toISOString().slice(0, 10)
  })
}

function buildPages(total: number, cur: number): (number | string)[] {
  const all = Array.from({ length: total }, (_, i) => i + 1)
    .filter((p) => p === 1 || p === total || Math.abs(p - cur) <= 1)
  const out: (number | string)[] = []
  all.forEach((p, i) => {
    if (i > 0 && p - (all[i - 1]) > 1) out.push('...')
    out.push(p)
  })
  return out
}

function BarChart({ leads }: { leads: Lead[] }) {
  const days = last7()
  const counts = days.map((d) => leads.filter((l) => l.created_at.slice(0, 10) === d).length)
  const max = Math.max(...counts, 1)
  const today = todayStr()
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '112px', width: '100%' }}>
      {days.map((d, i) => {
        const pct = (counts[i] / max) * 100
        const isToday = d === today
        const label = new Date(d + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')
        return (
          <div key={d} className="flex flex-col items-center gap-1 flex-1 group relative">
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-[#1a1a1a] border border-[#2a2a2a] text-white text-xs px-2 py-1 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
              {counts[i]} lead{counts[i] !== 1 ? 's' : ''}
            </div>
            <div className="w-full flex flex-col justify-end" style={{ height: '88px' }}>
              <div
                className="w-full rounded-t-sm transition-all duration-500"
                style={{
                  height: `${Math.max(pct, 4)}%`,
                  backgroundColor: isToday ? '#e8a020' : '#2a2a2a',
                  border: isToday ? '1px solid #e8a020' : '1px solid #333',
                }}
              />
            </div>
            <span className="text-[10px] font-medium capitalize" style={{ color: isToday ? '#e8a020' : '#444' }}>
              {label}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function DistBar({ leads }: { leads: Lead[] }) {
  const keys = ['ate_10k', '10k_50k', '50k_200k', 'acima_200k']
  const total = leads.length || 1
  return (
    <div className="space-y-3">
      {keys.map((k) => {
        const count = leads.filter((l) => l.faturamento === k).length
        const pct = Math.round((count / total) * 100)
        const color = FAT_COLOR[k] ?? '#888'
        return (
          <div key={k}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-[#777]">{FAT_LABEL[k]}</span>
              <span className="text-xs font-semibold text-white">
                {count} <span className="text-[#444] font-normal">({pct}%)</span>
              </span>
            </div>
            <div className="h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${pct}%`, backgroundColor: color }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

function KpiCard({ icon, label, value, sub, color = '#e8a020' }: {
  icon: ReactNode
  label: string
  value: string | number
  sub?: string
  color?: string
}) {
  return (
    <div className="bg-[#111] border border-[#1e1e1e] rounded-xl p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-[#444] text-xs font-medium uppercase tracking-wider">{label}</span>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: color + '1a' }}>
          <span style={{ color }}>{icon}</span>
        </div>
      </div>
      <div>
        <p className="text-3xl font-black text-white">{value}</p>
        {sub && <p className="text-xs text-[#555] mt-1">{sub}</p>}
      </div>
    </div>
  )
}

function SortBtn({ active, dir }: { active: boolean; dir: SortDir }) {
  if (!active) return <ChevronsUpDown size={12} className="text-[#333] ml-1 inline" />
  return dir === 'asc'
    ? <ChevronUp size={12} className="text-[#e8a020] ml-1 inline" />
    : <ChevronDown size={12} className="text-[#e8a020] ml-1 inline" />
}

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)
  const [search, setSearch] = useState('')
  const [fatFilter, setFatFilter] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('created_at')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [page, setPage] = useState(1)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function fetchLeads(silent = false) {
    if (silent) setRefreshing(true)
    else setLoading(true)
    setError(null)
    try {
      const { data, error: err } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false })
      if (err) throw err
      setLeads(data ?? [])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao carregar leads')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => { fetchLeads() }, [])

  async function handleDelete(id: string) {
    setDeletingId(id)
    const { error: err } = await supabase.from('leads').delete().eq('id', id)
    if (!err) setLeads((prev) => prev.filter((l) => l.id !== id))
    setDeletingId(null)
  }

  const today = todayStr()
  const leadsHoje = leads.filter((l) => l.created_at.slice(0, 10) === today).length

  const topFat = useMemo(() => {
    const cnt: Record<string, number> = {}
    leads.forEach((l) => { cnt[l.faturamento] = (cnt[l.faturamento] ?? 0) + 1 })
    const top = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0]
    return top ? (FAT_LABEL[top[0]] ?? top[0]) : '...'
  }, [leads])

  const filtered = useMemo(() => {
    let r = [...leads]
    if (search) {
      const q = search.toLowerCase()
      r = r.filter(
        (l) => l.nome.toLowerCase().includes(q)
          || l.empresa.toLowerCase().includes(q)
          || l.telefone.includes(q),
      )
    }
    if (fatFilter) r = r.filter((l) => l.faturamento === fatFilter)
    r.sort((a, b) => {
      const va = a[sortKey] ?? ''
      const vb = b[sortKey] ?? ''
      const c = va < vb ? -1 : va > vb ? 1 : 0
      return sortDir === 'asc' ? c : -c
    })
    return r
  }, [leads, search, fatFilter, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleSort(k: SortKey) {
    if (sortKey === k) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(k); setSortDir('asc') }
    setPage(1)
  }

  function exportCSV() {
    const bom = '﻿'
    const header = ['Nome', 'Telefone', 'Empresa', 'Faturamento', 'Data']
    const rows = filtered.map((l) => [
      l.nome, l.telefone, l.empresa,
      FAT_LABEL[l.faturamento] ?? l.faturamento,
      fmtDateTime(l.created_at),
    ])
    const csv = bom + [header, ...rows]
      .map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(','))
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'leads_' + today + '.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const cols: { key: SortKey; label: string; icon: ReactNode }[] = [
    { key: 'nome', label: 'Nome', icon: <Users size={12} /> },
    { key: 'telefone', label: 'Telefone', icon: <Phone size={12} /> },
    { key: 'empresa', label: 'Empresa', icon: <Building2 size={12} /> },
    { key: 'faturamento', label: 'Faturamento', icon: <BadgeDollarSign size={12} /> },
    { key: 'created_at', label: 'Data', icon: <CalendarDays size={12} /> },
  ]

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white">

      <nav className="sticky top-0 z-30 border-b border-[#1a1a1a] bg-[#0c0c0c]/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#e8181a] rounded-md flex items-center justify-center">
                <span className="text-white font-black text-sm">G</span>
              </div>
              <span className="text-sm font-bold tracking-tight text-white">
                {"Let's Grow "}
                <span className="text-[#e8a020] font-normal text-xs ml-1 tracking-widest uppercase">ABM</span>
              </span>
            </a>
            <span className="hidden sm:inline-block text-[10px] font-semibold tracking-widest uppercase text-[#e8a020] bg-[#e8a020]/10 px-2 py-0.5 rounded-full border border-[#e8a020]/20 ml-2">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchLeads(true)}
              disabled={refreshing}
              className="flex items-center gap-1.5 text-xs text-[#555] hover:text-white transition-colors px-3 py-1.5 rounded-lg border border-[#1e1e1e] hover:border-[#333]"
            >
              <RefreshCw size={12} className={refreshing ? 'animate-spin' : ''} />
              Atualizar
            </button>
            <a href="/" className="text-xs text-[#555] hover:text-white transition-colors">
              Landing page
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-white">Gestao de Leads</h1>
            <p className="text-[#555] text-sm mt-0.5">
              {loading ? 'Carregando...' : leads.length + ' lead' + (leads.length !== 1 ? 's' : '') + ' captado' + (leads.length !== 1 ? 's' : '') + ' no total'}
            </p>
          </div>
          <button
            onClick={exportCSV}
            disabled={filtered.length === 0}
            className="flex items-center gap-2 bg-[#e8a020] hover:bg-[#d4911c] disabled:opacity-30 disabled:cursor-not-allowed text-black font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors self-start sm:self-auto"
          >
            <Download size={15} />
            Exportar CSV
          </button>
        </div>

        {error && (
          <div className="bg-red-900/20 border border-red-800/40 rounded-xl p-4 text-sm text-red-400">
            Erro: {error} — Verifique as variaveis de ambiente do Supabase no .env
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard icon={<Users size={16} />} label="Total de Leads" value={loading ? '...' : leads.length} sub="todos os tempos" color="#e8a020" />
          <KpiCard icon={<CalendarDays size={16} />} label="Leads Hoje" value={loading ? '...' : leadsHoje} sub={fmtDate(today)} color="#22c55e" />
          <KpiCard icon={<BadgeDollarSign size={16} />} label="Faturamento Top" value={loading ? '...' : topFat} sub="segmento mais frequente" color="#6366f1" />
          <KpiCard icon={<Clock size={16} />} label="Ultimo Lead" value={loading || !leads[0] ? '...' : leads[0].nome.split(' ')[0]} sub={leads[0] ? fmtDateTime(leads[0].created_at) : 'nenhum ainda'} color="#e8181a" />
        </div>

        <div className="grid lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3 bg-[#111] border border-[#1e1e1e] rounded-xl p-5">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm font-semibold text-white">Leads por dia</p>
                <p className="text-xs text-[#444] mt-0.5">Ultimos 7 dias</p>
              </div>
              <TrendingUp size={16} className="text-[#e8a020]" />
            </div>
            {loading
              ? <div className="h-28 flex items-center justify-center"><span className="text-[#333] text-xs">Carregando...</span></div>
              : <BarChart leads={leads} />
            }
          </div>
          <div className="lg:col-span-2 bg-[#111] border border-[#1e1e1e] rounded-xl p-5">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm font-semibold text-white">Faturamento</p>
                <p className="text-xs text-[#444] mt-0.5">Distribuicao de leads</p>
              </div>
              <BadgeDollarSign size={16} className="text-[#e8a020]" />
            </div>
            {loading
              ? <div className="h-28 flex items-center justify-center"><span className="text-[#333] text-xs">Carregando...</span></div>
              : <DistBar leads={leads} />
            }
          </div>
        </div>

        <div className="bg-[#111] border border-[#1e1e1e] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#1a1a1a] flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#444]" />
              <input
                type="text"
                placeholder="Buscar por nome, empresa ou telefone..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1) }}
                className="w-full bg-[#0c0c0c] border border-[#1e1e1e] rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-[#333] focus:outline-none focus:border-[#e8a020]/50 transition-colors"
              />
            </div>
            <select
              value={fatFilter}
              onChange={(e) => { setFatFilter(e.target.value); setPage(1) }}
              className="bg-[#0c0c0c] border border-[#1e1e1e] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#e8a020]/50 transition-colors cursor-pointer"
            >
              <option value="">Todos os faturamentos</option>
              {Object.entries(FAT_LABEL).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            {(search || fatFilter) && (
              <button
                onClick={() => { setSearch(''); setFatFilter(''); setPage(1) }}
                className="text-xs text-[#555] hover:text-white transition-colors px-3 py-2 rounded-lg border border-[#1e1e1e] hover:border-[#333] whitespace-nowrap"
              >
                Limpar filtros
              </button>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1a1a1a]">
                  {cols.map(({ key, label, icon }) => (
                    <th
                      key={key}
                      onClick={() => handleSort(key)}
                      className="text-left px-5 py-3 text-xs text-[#444] font-medium cursor-pointer hover:text-[#777] transition-colors select-none whitespace-nowrap"
                    >
                      <span className="flex items-center gap-1">
                        {icon}{label}
                        <SortBtn active={sortKey === key} dir={sortDir} />
                      </span>
                    </th>
                  ))}
                  <th className="px-5 py-3 text-xs text-[#444] font-medium text-right">Acao</th>
                </tr>
              </thead>
              <tbody>
                {loading && Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-b border-[#141414]">
                    {Array.from({ length: 6 }).map((_, j) => (
                      <td key={j} className="px-5 py-4">
                        <div className="h-3 bg-[#1a1a1a] rounded animate-pulse w-3/4" />
                      </td>
                    ))}
                  </tr>
                ))}
                {!loading && paginated.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-16 text-center text-[#333] text-sm">
                      {leads.length === 0 ? 'Nenhum lead captado ainda.' : 'Nenhum lead encontrado com esses filtros.'}
                    </td>
                  </tr>
                )}
                {!loading && paginated.map((lead) => {
                  const fatColor = FAT_COLOR[lead.faturamento] ?? '#888'
                  const whatsapp = 'https://wa.me/55' + lead.telefone.replace(/\D/g, '')
                  return (
                    <tr key={lead.id} className="border-b border-[#141414] hover:bg-[#141414] transition-colors group">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-[#e8a020]/15 border border-[#e8a020]/20 flex items-center justify-center shrink-0">
                            <span className="text-[#e8a020] text-xs font-bold">{lead.nome.charAt(0).toUpperCase()}</span>
                          </div>
                          <span className="text-sm text-white font-medium">{lead.nome}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="text-sm text-[#555] hover:text-[#25d366] transition-colors">
                          {lead.telefone}
                        </a>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm text-[#777]">{lead.empresa}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                          style={{ backgroundColor: fatColor + '1a', color: fatColor, border: '1px solid ' + fatColor + '30' }}
                        >
                          {FAT_LABEL[lead.faturamento] ?? lead.faturamento}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm text-[#444]">{fmtDateTime(lead.created_at)}</span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          onClick={() => { if (window.confirm('Deletar lead de ' + lead.nome + '?')) handleDelete(lead.id) }}
                          disabled={deletingId === lead.id}
                          className="opacity-0 group-hover:opacity-100 text-[#333] hover:text-[#e8181a] transition-all disabled:opacity-50 p-1.5 rounded-md hover:bg-[#e8181a]/10"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {!loading && filtered.length > PAGE_SIZE && (
            <div className="px-5 py-3 border-t border-[#1a1a1a] flex items-center justify-between">
              <span className="text-xs text-[#444]">
                Mostrando {(page - 1) * PAGE_SIZE + 1} a {Math.min(page * PAGE_SIZE, filtered.length)} de {filtered.length}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-1.5 rounded-md text-[#444] hover:text-white hover:bg-[#1e1e1e] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={14} />
                </button>
                {buildPages(totalPages, page).map((p, i) => {
                  if (typeof p === 'string') {
                    return <span key={'d' + i} className="px-1 text-[#333] text-xs">...</span>
                  }
                  return (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className="w-7 h-7 rounded-md text-xs font-medium transition-colors"
                      style={{ backgroundColor: page === p ? '#e8a020' : 'transparent', color: page === p ? '#000' : '#555' }}
                    >
                      {p}
                    </button>
                  )
                })}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-1.5 rounded-md text-[#444] hover:text-white hover:bg-[#1e1e1e] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="text-center py-4 border-t border-[#1a1a1a]">
          <span className="text-xs text-[#2a2a2a]">{"Let's Grow ABM"} · Painel Administrativo</span>
        </div>

      </main>
    </div>
  )
}
