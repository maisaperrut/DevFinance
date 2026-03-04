import { useState, useCallback } from "react";

// ─── THEME ────────────────────────────────────────────────────────────────────
const C = {
  bg: "#0F1117",
  surface: "#1A1D27",
  card: "#21253A",
  accent: "#4F8EF7",
  accentSoft: "#2A3A5C",
  green: "#34D399",
  greenSoft: "#1A3A2F",
  red: "#F87171",
  redSoft: "#3A1F1F",
  yellow: "#FBBF24",
  yellowSoft: "#3A2F1A",
  text: "#E8ECF4",
  muted: "#7B829A",
  border: "#2A2F45",
};

const fmt = (v) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  }).format(v || 0);

const pct = (v) => (isNaN(v) || !isFinite(v) ? "0%" : `${v.toFixed(1)}%`);

// ─── STYLES ──────────────────────────────────────────────────────────────────
const s = {
  app: {
    background: C.bg,
    minHeight: "100vh",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    color: C.text,
    padding: "0",
  },
  header: {
    background: `linear-gradient(135deg, #1A1D27 0%, #21253A 100%)`,
    borderBottom: `1px solid ${C.border}`,
    padding: "28px 40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  logoTitle: {
    fontSize: 22,
    fontWeight: 700,
    color: C.text,
    letterSpacing: "-0.5px",
  },
  logoSub: { fontSize: 13, color: C.muted, fontWeight: 400 },
  badge: {
    background: C.accentSoft,
    color: C.accent,
    border: `1px solid ${C.accent}33`,
    borderRadius: 20,
    padding: "4px 14px",
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: "0.5px",
  },
  tabs: {
    display: "flex",
    gap: 0,
    padding: "0 40px",
    background: C.surface,
    borderBottom: `1px solid ${C.border}`,
    overflowX: "auto",
  },
  tab: (active) => ({
    padding: "14px 22px",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
    color: active ? C.accent : C.muted,
    borderBottom: active ? `2px solid ${C.accent}` : "2px solid transparent",
    whiteSpace: "nowrap",
    transition: "all 0.15s",
    background: "none",
    border: "none",
    borderBottomWidth: 2,
    borderBottomStyle: "solid",
    borderBottomColor: active ? C.accent : "transparent",
  }),
  main: { padding: "32px 40px", maxWidth: 1200, margin: "0 auto" },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 },
  grid3: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 },
  grid4: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 16,
    marginBottom: 28,
  },
  card: {
    background: C.card,
    border: `1px solid ${C.border}`,
    borderRadius: 16,
    padding: "24px",
  },
  kpiCard: (color) => ({
    background: C.card,
    border: `1px solid ${C.border}`,
    borderRadius: 16,
    padding: "20px 24px",
    borderLeft: `4px solid ${color || C.accent}`,
  }),
  sectionTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: C.text,
    marginBottom: 18,
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  label: {
    fontSize: 12,
    color: C.muted,
    fontWeight: 600,
    marginBottom: 6,
    letterSpacing: "0.3px",
  },
  input: {
    background: C.surface,
    border: `1px solid ${C.border}`,
    borderRadius: 10,
    padding: "10px 14px",
    color: C.text,
    fontSize: 14,
    width: "100%",
    boxSizing: "border-box",
    outline: "none",
    transition: "border 0.15s",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr auto",
    gap: 10,
    alignItems: "end",
    marginBottom: 10,
  },
  addBtn: {
    background: C.accentSoft,
    color: C.accent,
    border: `1px solid ${C.accent}44`,
    borderRadius: 10,
    padding: "10px 18px",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
    marginTop: 10,
  },
  delBtn: {
    background: "#3A1F1F",
    color: C.red,
    border: `1px solid ${C.red}44`,
    borderRadius: 8,
    padding: "10px 12px",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 700,
  },
  pill: (color, bg) => ({
    display: "inline-block",
    background: bg,
    color: color,
    borderRadius: 20,
    padding: "3px 12px",
    fontSize: 11,
    fontWeight: 700,
  }),
  progressBar: (pctVal, color) => ({
    height: 8,
    borderRadius: 99,
    background: C.border,
    overflow: "hidden",
    position: "relative",
    children: (
      <div
        style={{
          width: `${Math.min(pctVal, 100)}%`,
          height: "100%",
          background: color,
          borderRadius: 99,
          transition: "width 0.4s",
        }}
      />
    ),
  }),
};

// ─── INITIAL DATA ─────────────────────────────────────────────────────────────
const initProfile = {
  nome: "",
  idade: "",
  renda: "",
  meta: "",
  prazo: "",
  perfil: "Moderado",
};

const initReceitas = [
  { id: 1, desc: "Salário", valor: "" },
  { id: 2, desc: "Freelance", valor: "" },
];

const initDespesas = [
  { id: 1, desc: "Moradia (aluguel/financiamento)", cat: "Essencial", valor: "" },
  { id: 2, desc: "Alimentação", cat: "Essencial", valor: "" },
  { id: 3, desc: "Transporte", cat: "Essencial", valor: "" },
  { id: 4, desc: "Saúde", cat: "Essencial", valor: "" },
  { id: 5, desc: "Educação", cat: "Investimento", valor: "" },
  { id: 6, desc: "Lazer / Entretenimento", cat: "Variável", valor: "" },
  { id: 7, desc: "Assinaturas", cat: "Variável", valor: "" },
  { id: 8, desc: "Vestuário", cat: "Variável", valor: "" },
];

const initDividas = [
  { id: 1, desc: "", valor: "", juros: "", parcelas: "" },
];

const initMetas = [
  { id: 1, desc: "Reserva de Emergência", alvo: "", atual: "", prazo: "" },
  { id: 2, desc: "Aposentadoria", alvo: "", atual: "", prazo: "" },
];

const CAT_COLORS = {
  Essencial: [C.red, C.redSoft],
  Variável: [C.yellow, C.yellowSoft],
  Investimento: [C.green, C.greenSoft],
  Lazer: [C.accent, C.accentSoft],
};

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Input({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      {label && <div style={s.label}>{label}</div>}
      <input
        style={s.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || ""}
        type={type}
        onFocus={(e) => (e.target.style.borderColor = C.accent)}
        onBlur={(e) => (e.target.style.borderColor = C.border)}
      />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      {label && <div style={s.label}>{label}</div>}
      <select
        style={{ ...s.input, cursor: "pointer" }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function KpiCard({ label, value, sub, color }) {
  return (
    <div style={s.kpiCard(color)}>
      <div style={{ fontSize: 11, color: C.muted, fontWeight: 600, marginBottom: 6, letterSpacing: "0.5px", textTransform: "uppercase" }}>
        {label}
      </div>
      <div style={{ fontSize: 22, fontWeight: 800, color: color || C.text, letterSpacing: "-0.5px" }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function ProgressBar({ value, max, color }) {
  const p = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div style={{ height: 8, borderRadius: 99, background: C.border, overflow: "hidden" }}>
      <div style={{ width: `${p}%`, height: "100%", background: color || C.accent, borderRadius: 99, transition: "width 0.4s" }} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// TABS
// ══════════════════════════════════════════════════════════════════════════════

// ── TAB 1: Perfil ─────────────────────────────────────────────────────────────
function TabPerfil({ profile, setProfile }) {
  const set = (k) => (v) => setProfile((p) => ({ ...p, [k]: v }));
  return (
    <div>
      <div style={{ ...s.sectionTitle, marginBottom: 24 }}>
        <span>👤</span> Perfil Financeiro
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28 }}>
        <Input label="Nome completo" value={profile.nome} onChange={set("nome")} placeholder="Seu nome" />
        <Input label="Idade" value={profile.idade} onChange={set("idade")} placeholder="Ex: 32" type="number" />
        <Input label="Renda mensal bruta (R$)" value={profile.renda} onChange={set("renda")} placeholder="Ex: 8000" type="number" />
        <Select label="Perfil de investidor" value={profile.perfil} onChange={set("perfil")} options={["Conservador", "Moderado", "Arrojado"]} />
        <Input label="Objetivo principal (R$)" value={profile.meta} onChange={set("meta")} placeholder="Ex: 200000" type="number" />
        <Input label="Prazo para objetivo (meses)" value={profile.prazo} onChange={set("prazo")} placeholder="Ex: 60" type="number" />
      </div>

      <div style={s.card}>
        <div style={s.sectionTitle}><span>💡</span> Guia Rápido — Regra 50/30/20</div>
        {[
          ["50%", "Necessidades", "Moradia, alimentação, transporte, saúde", C.red],
          ["30%", "Desejos", "Lazer, assinaturas, vestuário, viagens", C.yellow],
          ["20%", "Poupança / Investimentos", "Reserva de emergência, aposentadoria, metas", C.green],
        ].map(([p, t, d, c]) => (
          <div key={p} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 14 }}>
            <div style={{ ...s.pill(c, C.bg), fontSize: 14, fontWeight: 800, minWidth: 48, textAlign: "center", padding: "6px 10px" }}>{p}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{t}</div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{d}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── TAB 2: Receitas & Despesas ────────────────────────────────────────────────
function TabOrcamento({ receitas, setReceitas, despesas, setDespesas, profile }) {
  const totalR = receitas.reduce((a, r) => a + (+r.valor || 0), 0);
  const totalD = despesas.reduce((a, d) => a + (+d.valor || 0), 0);
  const saldo = totalR - totalD;

  const addReceita = () =>
    setReceitas((r) => [...r, { id: Date.now(), desc: "", valor: "" }]);
  const updReceita = (id, k, v) =>
    setReceitas((r) => r.map((x) => (x.id === id ? { ...x, [k]: v } : x)));
  const delReceita = (id) => setReceitas((r) => r.filter((x) => x.id !== id));

  const addDespesa = () =>
    setDespesas((d) => [...d, { id: Date.now(), desc: "", cat: "Variável", valor: "" }]);
  const updDespesa = (id, k, v) =>
    setDespesas((d) => d.map((x) => (x.id === id ? { ...x, [k]: v } : x)));
  const delDespesa = (id) => setDespesas((d) => d.filter((x) => x.id !== id));

  // Regra 50/30/20
  const renda = +profile.renda || totalR;
  const limites = { Essencial: renda * 0.5, Variável: renda * 0.3, Investimento: renda * 0.2 };
  const gastosCat = despesas.reduce((acc, d) => {
    acc[d.cat] = (acc[d.cat] || 0) + (+d.valor || 0);
    return acc;
  }, {});

  return (
    <div>
      {/* KPIs */}
      <div style={s.grid4}>
        <KpiCard label="Total Receitas" value={fmt(totalR)} color={C.green} />
        <KpiCard label="Total Despesas" value={fmt(totalD)} color={C.red} />
        <KpiCard label="Saldo Mensal" value={fmt(saldo)} color={saldo >= 0 ? C.green : C.red} sub={saldo >= 0 ? "✅ Positivo" : "⚠️ Negativo"} />
        <KpiCard label="Taxa de Poupança" value={pct(renda > 0 ? (saldo / renda) * 100 : 0)} color={C.accent} sub="meta: ≥ 20%" />
      </div>

      <div style={s.grid2}>
        {/* Receitas */}
        <div style={s.card}>
          <div style={s.sectionTitle}><span>💰</span> Receitas</div>
          {receitas.map((r) => (
            <div key={r.id} style={s.row}>
              <Input value={r.desc} onChange={(v) => updReceita(r.id, "desc", v)} placeholder="Descrição" />
              <Input value={r.valor} onChange={(v) => updReceita(r.id, "valor", v)} placeholder="R$ 0,00" type="number" />
              <button style={s.delBtn} onClick={() => delReceita(r.id)}>✕</button>
            </div>
          ))}
          <button style={s.addBtn} onClick={addReceita}>+ Adicionar receita</button>
          <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 13, color: C.muted }}>Total</span>
            <span style={{ fontSize: 16, fontWeight: 800, color: C.green }}>{fmt(totalR)}</span>
          </div>
        </div>

        {/* Despesas */}
        <div style={s.card}>
          <div style={s.sectionTitle}><span>💸</span> Despesas</div>
          {despesas.map((d) => (
            <div key={d.id} style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr auto", gap: 8, alignItems: "end", marginBottom: 10 }}>
              <Input value={d.desc} onChange={(v) => updDespesa(d.id, "desc", v)} placeholder="Descrição" />
              <Select value={d.cat} onChange={(v) => updDespesa(d.id, "cat", v)} options={["Essencial", "Variável", "Investimento", "Lazer"]} />
              <Input value={d.valor} onChange={(v) => updDespesa(d.id, "valor", v)} placeholder="R$" type="number" />
              <button style={s.delBtn} onClick={() => delDespesa(d.id)}>✕</button>
            </div>
          ))}
          <button style={s.addBtn} onClick={addDespesa}>+ Adicionar despesa</button>
          <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 13, color: C.muted }}>Total</span>
            <span style={{ fontSize: 16, fontWeight: 800, color: C.red }}>{fmt(totalD)}</span>
          </div>
        </div>
      </div>

      {/* Análise 50/30/20 */}
      <div style={{ ...s.card, marginTop: 20 }}>
        <div style={s.sectionTitle}><span>📊</span> Análise 50/30/20</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          {[
            ["Essencial", "50%", C.red],
            ["Variável", "30%", C.yellow],
            ["Investimento", "20%", C.green],
          ].map(([cat, lim, color]) => {
            const gasto = gastosCat[cat] || 0;
            const limite = limites[cat];
            const ok = gasto <= limite;
            return (
              <div key={cat} style={{ background: C.surface, borderRadius: 12, padding: 16, border: `1px solid ${C.border}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{cat}</span>
                  <span style={s.pill(ok ? C.green : C.red, ok ? C.greenSoft : C.redSoft)}>{ok ? "OK" : "Alto"}</span>
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color, marginBottom: 4 }}>{fmt(gasto)}</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 8 }}>Limite recomendado: {fmt(limite)} ({lim})</div>
                <ProgressBar value={gasto} max={limite} color={ok ? color : C.red} />
                <div style={{ fontSize: 11, color: C.muted, marginTop: 6, textAlign: "right" }}>
                  {pct(limite > 0 ? (gasto / limite) * 100 : 0)} utilizado
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── TAB 3: Dívidas ────────────────────────────────────────────────────────────
function TabDividas({ dividas, setDividas }) {
  const add = () =>
    setDividas((d) => [...d, { id: Date.now(), desc: "", valor: "", juros: "", parcelas: "" }]);
  const upd = (id, k, v) =>
    setDividas((d) => d.map((x) => (x.id === id ? { ...x, [k]: v } : x)));
  const del = (id) => setDividas((d) => d.filter((x) => x.id !== id));

  const totalDivida = dividas.reduce((a, d) => a + (+d.valor || 0), 0);

  // Método bola de neve: ordenar por menor saldo
  const snowball = [...dividas]
    .filter((d) => d.desc && +d.valor > 0)
    .sort((a, b) => +a.valor - +b.valor);

  // Método avalanche: ordenar por maior juros
  const avalanche = [...dividas]
    .filter((d) => d.desc && +d.valor > 0)
    .sort((a, b) => +b.juros - +a.juros);

  return (
    <div>
      <div style={s.grid4}>
        <KpiCard label="Total em Dívidas" value={fmt(totalDivida)} color={C.red} sub="saldo devedor" />
        <KpiCard label="Nº de Dívidas" value={dividas.filter((d) => +d.valor > 0).length} color={C.yellow} />
        <KpiCard label="Maior Dívida" value={fmt(Math.max(...dividas.map((d) => +d.valor || 0)))} color={C.red} />
        <KpiCard label="Maior Juros" value={`${Math.max(...dividas.map((d) => +d.juros || 0)).toFixed(1)}% a.m.`} color={C.yellow} />
      </div>

      <div style={s.card}>
        <div style={s.sectionTitle}><span>💳</span> Cadastro de Dívidas</div>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr auto", gap: 10, marginBottom: 10 }}>
          {["Descrição", "Saldo (R$)", "Juros a.m. (%)", "Parcelas rest.", ""].map((h) => (
            <div key={h} style={{ fontSize: 11, color: C.muted, fontWeight: 700 }}>{h}</div>
          ))}
        </div>
        {dividas.map((d) => (
          <div key={d.id} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr auto", gap: 10, alignItems: "end", marginBottom: 10 }}>
            <Input value={d.desc} onChange={(v) => upd(d.id, "desc", v)} placeholder="Ex: Cartão de crédito" />
            <Input value={d.valor} onChange={(v) => upd(d.id, "valor", v)} placeholder="0" type="number" />
            <Input value={d.juros} onChange={(v) => upd(d.id, "juros", v)} placeholder="0.0" type="number" />
            <Input value={d.parcelas} onChange={(v) => upd(d.id, "parcelas", v)} placeholder="0" type="number" />
            <button style={s.delBtn} onClick={() => del(d.id)}>✕</button>
          </div>
        ))}
        <button style={s.addBtn} onClick={add}>+ Adicionar dívida</button>
      </div>

      {snowball.length > 0 && (
        <div style={{ ...s.grid2, marginTop: 20 }}>
          {/* Bola de Neve */}
          <div style={s.card}>
            <div style={s.sectionTitle}><span>⛄</span> Estratégia: Bola de Neve</div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 14 }}>
              Quitar primeiro as <strong style={{ color: C.text }}>menores dívidas</strong> — motivação psicológica e momentum.
            </div>
            {snowball.map((d, i) => (
              <div key={d.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.accentSoft, color: C.accent, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, flexShrink: 0 }}>
                  {i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{d.desc}</div>
                  <ProgressBar value={i + 1} max={snowball.length} color={C.accent} />
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: C.red }}>{fmt(+d.valor)}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{d.juros}% a.m.</div>
                </div>
              </div>
            ))}
          </div>

          {/* Avalanche */}
          <div style={s.card}>
            <div style={s.sectionTitle}><span>🏔️</span> Estratégia: Avalanche</div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 14 }}>
              Quitar primeiro as <strong style={{ color: C.text }}>maiores taxas de juros</strong> — economiza mais dinheiro no longo prazo.
            </div>
            {avalanche.map((d, i) => (
              <div key={d.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.redSoft, color: C.red, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, flexShrink: 0 }}>
                  {i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{d.desc}</div>
                  <ProgressBar value={i + 1} max={avalanche.length} color={C.red} />
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: C.red }}>{fmt(+d.valor)}</div>
                  <div style={{ fontSize: 11, color: C.yellow }}>{d.juros}% a.m.</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── TAB 4: Metas & Reserva ────────────────────────────────────────────────────
function TabMetas({ metas, setMetas, receitas, despesas }) {
  const totalR = receitas.reduce((a, r) => a + (+r.valor || 0), 0);
  const totalD = despesas.reduce((a, d) => a + (+d.valor || 0), 0);
  const saldo = totalR - totalD;
  const reservaIdeal = totalD * 6;

  const add = () =>
    setMetas((m) => [...m, { id: Date.now(), desc: "", alvo: "", atual: "", prazo: "" }]);
  const upd = (id, k, v) =>
    setMetas((m) => m.map((x) => (x.id === id ? { ...x, [k]: v } : x)));
  const del = (id) => setMetas((m) => m.filter((x) => x.id !== id));

  return (
    <div>
      <div style={s.grid4}>
        <KpiCard label="Saldo Disponível" value={fmt(saldo)} color={saldo >= 0 ? C.green : C.red} />
        <KpiCard label="Reserva de Emergência Ideal" value={fmt(reservaIdeal)} sub="6× despesas mensais" color={C.yellow} />
        <KpiCard label="Meses de segurança" value={saldo > 0 ? `${(reservaIdeal / saldo).toFixed(0)} meses` : "—"} sub="para atingir reserva" color={C.accent} />
        <KpiCard label="Total de Metas" value={metas.length} color={C.green} />
      </div>

      <div style={s.card}>
        <div style={s.sectionTitle}><span>🎯</span> Minhas Metas Financeiras</div>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr auto", gap: 10, marginBottom: 10 }}>
          {["Descrição da Meta", "Valor Alvo (R$)", "Valor Atual (R$)", "Prazo (meses)", ""].map((h) => (
            <div key={h} style={{ fontSize: 11, color: C.muted, fontWeight: 700 }}>{h}</div>
          ))}
        </div>
        {metas.map((m) => {
          const prog = +m.alvo > 0 ? Math.min(((+m.atual) / (+m.alvo)) * 100, 100) : 0;
          const faltam = (+m.alvo || 0) - (+m.atual || 0);
          const mesesRestantes = saldo > 0 ? Math.ceil(faltam / saldo) : null;
          return (
            <div key={m.id}>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr auto", gap: 10, alignItems: "end", marginBottom: 6 }}>
                <Input value={m.desc} onChange={(v) => upd(m.id, "desc", v)} placeholder="Ex: Viagem à Europa" />
                <Input value={m.alvo} onChange={(v) => upd(m.id, "alvo", v)} placeholder="0" type="number" />
                <Input value={m.atual} onChange={(v) => upd(m.id, "atual", v)} placeholder="0" type="number" />
                <Input value={m.prazo} onChange={(v) => upd(m.id, "prazo", v)} placeholder="Ex: 24" type="number" />
                <button style={s.delBtn} onClick={() => del(m.id)}>✕</button>
              </div>
              {m.desc && +m.alvo > 0 && (
                <div style={{ background: C.surface, borderRadius: 10, padding: "12px 16px", marginBottom: 14, border: `1px solid ${C.border}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{m.desc}</span>
                    <span style={{ fontSize: 13, fontWeight: 800, color: C.green }}>{pct(prog)}</span>
                  </div>
                  <ProgressBar value={+m.atual} max={+m.alvo} color={prog >= 100 ? C.green : C.accent} />
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11, color: C.muted }}>
                    <span>Atual: {fmt(+m.atual)}</span>
                    <span>Faltam: {fmt(Math.max(faltam, 0))}</span>
                    <span>Alvo: {fmt(+m.alvo)}</span>
                    {mesesRestantes && mesesRestantes > 0 && <span>~{mesesRestantes} meses com saldo atual</span>}
                  </div>
                </div>
              )}
            </div>
          );
        })}
        <button style={s.addBtn} onClick={add}>+ Adicionar meta</button>
      </div>
    </div>
  );
}

// ── TAB 5: Diagnóstico ────────────────────────────────────────────────────────
function TabDiagnostico({ profile, receitas, despesas, dividas, metas }) {
  const totalR = receitas.reduce((a, r) => a + (+r.valor || 0), 0);
  const totalD = despesas.reduce((a, d) => a + (+d.valor || 0), 0);
  const saldo = totalR - totalD;
  const totalDiv = dividas.reduce((a, d) => a + (+d.valor || 0), 0);
  const taxaPoupanca = totalR > 0 ? (saldo / totalR) * 100 : 0;
  const reservaIdeal = totalD * 6;
  const metaReserva = metas.find((m) => m.desc?.toLowerCase().includes("reserva"));
  const reservaAtual = +(metaReserva?.atual || 0);

  const scoreItems = [
    { label: "Saldo positivo", ok: saldo > 0, peso: 20 },
    { label: "Taxa de poupança ≥ 20%", ok: taxaPoupanca >= 20, peso: 20 },
    { label: "Sem dívidas de alto custo", ok: !dividas.some((d) => +d.juros > 3), peso: 20 },
    { label: "Reserva de emergência iniciada", ok: reservaAtual > 0, peso: 20 },
    { label: "Possui metas definidas", ok: metas.filter((m) => m.desc && +m.alvo > 0).length > 0, peso: 20 },
  ];
  const score = scoreItems.reduce((a, i) => a + (i.ok ? i.peso : 0), 0);
  const scoreColor = score >= 80 ? C.green : score >= 60 ? C.yellow : C.red;
  const scoreLabel = score >= 80 ? "Excelente" : score >= 60 ? "Em evolução" : "Atenção necessária";

  const recomendacoes = [];
  if (saldo <= 0) recomendacoes.push({ tipo: "🔴 Urgente", msg: "Seu saldo é negativo. Revise suas despesas e corte o que não é essencial imediatamente." });
  if (taxaPoupanca < 20 && saldo > 0) recomendacoes.push({ tipo: "🟡 Importante", msg: `Sua taxa de poupança é ${pct(taxaPoupanca)}. Tente chegar a pelo menos 20% da renda.` });
  if (dividas.some((d) => +d.juros > 3)) recomendacoes.push({ tipo: "🔴 Urgente", msg: "Você tem dívidas com juros acima de 3% a.m. (ex: cartão de crédito). Priorize quitar essas dívidas AGORA." });
  if (reservaAtual < reservaIdeal * 0.5) recomendacoes.push({ tipo: "🟡 Importante", msg: `Sua reserva de emergência está abaixo de 50% do ideal (${fmt(reservaIdeal)}). Foque em construí-la.` });
  if (metas.filter((m) => m.desc && +m.alvo > 0).length === 0) recomendacoes.push({ tipo: "🔵 Sugestão", msg: "Defina pelo menos 3 metas financeiras concretas na aba Metas." });
  if (recomendacoes.length === 0) recomendacoes.push({ tipo: "🟢 Parabéns", msg: "Sua situação financeira está saudável! Continue mantendo a disciplina e revise mensalmente." });

  return (
    <div>
      {/* Score */}
      <div style={{ ...s.card, marginBottom: 24, display: "flex", alignItems: "center", gap: 32 }}>
        <div style={{ textAlign: "center", flexShrink: 0 }}>
          <div style={{ fontSize: 56, fontWeight: 900, color: scoreColor, lineHeight: 1 }}>{score}</div>
          <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>/ 100 pontos</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: scoreColor, marginBottom: 8 }}>{scoreLabel}</div>
          <ProgressBar value={score} max={100} color={scoreColor} />
          <div style={{ display: "flex", gap: 16, marginTop: 14, flexWrap: "wrap" }}>
            {scoreItems.map((i) => (
              <div key={i.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                <span style={{ color: i.ok ? C.green : C.red, fontSize: 14 }}>{i.ok ? "✓" : "✗"}</span>
                <span style={{ color: i.ok ? C.text : C.muted }}>{i.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KPIs diagnóstico */}
      <div style={s.grid4}>
        <KpiCard label="Renda Mensal" value={fmt(totalR)} color={C.green} />
        <KpiCard label="Despesas" value={fmt(totalD)} color={C.red} sub={pct(totalR > 0 ? (totalD / totalR) * 100 : 0) + " da renda"} />
        <KpiCard label="Taxa de Poupança" value={pct(taxaPoupanca)} color={taxaPoupanca >= 20 ? C.green : C.yellow} />
        <KpiCard label="Total em Dívidas" value={fmt(totalDiv)} color={totalDiv > 0 ? C.red : C.green} />
      </div>

      {/* Recomendações */}
      <div style={s.card}>
        <div style={s.sectionTitle}><span>📋</span> Plano de Ação Personalizado</div>
        {recomendacoes.map((r, i) => (
          <div key={i} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 18px", marginBottom: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{r.tipo}</div>
            <div style={{ fontSize: 13, color: C.muted }}>{r.msg}</div>
          </div>
        ))}
      </div>

      {/* Projeção simples */}
      {saldo > 0 && +profile.prazo > 0 && (
        <div style={{ ...s.card, marginTop: 20 }}>
          <div style={s.sectionTitle}><span>📈</span> Projeção de Patrimônio</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              ["Poupança (0,5% a.m.)", 0.005],
              ["CDB/Tesouro (~0,8% a.m.)", 0.008],
              ["Investimentos (~1,2% a.m.)", 0.012],
            ].map(([label, taxa]) => {
              const n = +profile.prazo;
              const futuro = saldo * ((Math.pow(1 + taxa, n) - 1) / taxa);
              return (
                <div key={label} style={{ background: C.surface, borderRadius: 12, padding: 16, border: `1px solid ${C.border}`, textAlign: "center" }}>
                  <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>{label}</div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: C.green }}>{fmt(futuro)}</div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>em {n} meses</div>
                </div>
              );
            })}
          </div>
          <div style={{ fontSize: 12, color: C.muted, marginTop: 12, padding: "10px 14px", background: C.surface, borderRadius: 8 }}>
            ⚠️ Projeções baseadas no saldo mensal atual de {fmt(saldo)} aplicado mensalmente. Valores ilustrativos — rentabilidades passadas não garantem futuras.
          </div>
        </div>
      )}
    </div>
  );
}

// ── TAB 6: Acompanhamento ─────────────────────────────────────────────────────
function TabAcompanhamento({ receitas, despesas }) {
  const meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
  const totalR = receitas.reduce((a, r) => a + (+r.valor || 0), 0);
  const totalD = despesas.reduce((a, d) => a + (+d.valor || 0), 0);
  const saldo = totalR - totalD;

  const [historico, setHistorico] = useState(() =>
    meses.map((m, i) => ({ mes: m, receita: "", despesa: "", nota: "" }))
  );

  const upd = (i, k, v) =>
    setHistorico((h) => h.map((x, j) => (j === i ? { ...x, [k]: v } : x)));

  const mesAtual = new Date().getMonth();

  return (
    <div>
      <div style={s.grid4}>
        <KpiCard label="Receita base (mês atual)" value={fmt(totalR)} color={C.green} />
        <KpiCard label="Despesa base (mês atual)" value={fmt(totalD)} color={C.red} />
        <KpiCard label="Saldo base" value={fmt(saldo)} color={saldo >= 0 ? C.green : C.red} />
        <KpiCard label="Mês atual" value={meses[mesAtual]} color={C.accent} sub={new Date().getFullYear()} />
      </div>

      <div style={s.card}>
        <div style={s.sectionTitle}><span>📅</span> Histórico Mensal — {new Date().getFullYear()}</div>
        <div style={{ display: "grid", gridTemplateColumns: "80px 1fr 1fr 1fr 2fr", gap: 10, marginBottom: 10 }}>
          {["Mês", "Receita (R$)", "Despesa (R$)", "Saldo", "Observação"].map((h) => (
            <div key={h} style={{ fontSize: 11, color: C.muted, fontWeight: 700 }}>{h}</div>
          ))}
        </div>
        {historico.map((h, i) => {
          const r = +h.receita || 0;
          const d = +h.despesa || 0;
          const sal = r - d;
          const isCurrent = i === mesAtual;
          return (
            <div key={h.mes} style={{ display: "grid", gridTemplateColumns: "80px 1fr 1fr 1fr 2fr", gap: 10, alignItems: "center", marginBottom: 8, background: isCurrent ? C.accentSoft : "transparent", borderRadius: 8, padding: isCurrent ? "4px 8px" : 0 }}>
              <div style={{ fontSize: 13, fontWeight: isCurrent ? 800 : 600, color: isCurrent ? C.accent : C.text }}>{h.mes}{isCurrent ? " ◀" : ""}</div>
              <Input value={h.receita} onChange={(v) => upd(i, "receita", v)} placeholder={fmt(totalR)} type="number" />
              <Input value={h.despesa} onChange={(v) => upd(i, "despesa", v)} placeholder={fmt(totalD)} type="number" />
              <div style={{ fontSize: 14, fontWeight: 700, color: r > 0 || d > 0 ? (sal >= 0 ? C.green : C.red) : C.muted, textAlign: "center" }}>
                {r > 0 || d > 0 ? fmt(sal) : "—"}
              </div>
              <Input value={h.nota} onChange={(v) => upd(i, "nota", v)} placeholder="Observação..." />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// APP ROOT
// ══════════════════════════════════════════════════════════════════════════════

const TABS = [
  { id: "perfil", label: "👤 Perfil" },
  { id: "orcamento", label: "📊 Orçamento" },
  { id: "dividas", label: "💳 Dívidas" },
  { id: "metas", label: "🎯 Metas" },
  { id: "diagnostico", label: "🩺 Diagnóstico" },
  { id: "acompanhamento", label: "📅 Acompanhamento" },
];

export default function App() {
  const [tab, setTab] = useState("perfil");
  const [profile, setProfile] = useState(initProfile);
  const [receitas, setReceitas] = useState(initReceitas);
  const [despesas, setDespesas] = useState(initDespesas);
  const [dividas, setDividas] = useState(initDividas);
  const [metas, setMetas] = useState(initMetas);

  return (
    <div style={s.app}>
      {/* Header */}
      <div style={s.header}>
        <div style={s.logo}>
          <div style={s.logoTitle}>💼 Planejamento Financeiro Pessoal</div>
          <div style={s.logoSub}>Organização · Consciência · Liberdade Financeira</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={s.badge}>PRO</div>
          {profile.nome && (
            <div style={{ fontSize: 13, color: C.muted }}>Olá, <strong style={{ color: C.text }}>{profile.nome}</strong> 👋</div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div style={s.tabs}>
        {TABS.map((t) => (
          <button key={t.id} style={s.tab(tab === t.id)} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={s.main}>
        {tab === "perfil" && <TabPerfil profile={profile} setProfile={setProfile} />}
        {tab === "orcamento" && <TabOrcamento receitas={receitas} setReceitas={setReceitas} despesas={despesas} setDespesas={setDespesas} profile={profile} />}
        {tab === "dividas" && <TabDividas dividas={dividas} setDividas={setDividas} />}
        {tab === "metas" && <TabMetas metas={metas} setMetas={setMetas} receitas={receitas} despesas={despesas} />}
        {tab === "diagnostico" && <TabDiagnostico profile={profile} receitas={receitas} despesas={despesas} dividas={dividas} metas={metas} />}
        {tab === "acompanhamento" && <TabAcompanhamento receitas={receitas} despesas={despesas} />}
      </div>
    </div>
  );
}
