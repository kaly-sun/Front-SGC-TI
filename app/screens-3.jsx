// ============================================================
// SGC – TechFlow :: Soluções + Base de Conhecimento (IA)
// ============================================================
(function () {
  const { useState, useMemo } = React;
  const Icon = window.Icon;
  const { Button, IconButton, Modal, Field, Textarea, Select, Card, PageHeader,
    Empty, CategoryBadge, Confirm } = window;
  const fmt = window.SGC.fmtDate;
  const today = () => new Date().toISOString().slice(0, 10);

  // ================= SOLUÇÕES =================
  function Solucoes({ store }) {
    const { solucoes, setSolucoes, problemas, api } = store;
    const [modal, setModal] = useState(null);
    const [del, setDel]     = useState(null);
    const probById = (id) => problemas.find(p => p.id === id);

    const blank = { problemaId: problemas[0].id, descricao: "", resumoIA: "", data: today() };

    const save = async (form) => {
      if (form.id) {
        api.updateSolucao(form.id, form).catch(() => {});
        setSolucoes(ss => ss.map(s => s.id === form.id ? { ...s, ...form, problemaId: Number(form.problemaId) } : s));
      } else {
        const novo = await api.createSolucao({ ...form, problemaId: Number(form.problemaId) }).catch(() => null);
        const id = novo?.id ?? Math.max(8999, ...solucoes.map(s => s.id)) + 1;
        setSolucoes(ss => [{ ...form, id, problemaId: Number(form.problemaId) }, ...ss]);
      }
      setModal(null);
    };

    const remove = (s) => {
      api.deleteSolucao(s.id).catch(() => {});
      setSolucoes(ss => ss.filter(x => x.id !== s.id));
    };

    return React.createElement("div", null,
      PageHeader({ title: "Soluções", subtitle: `${solucoes.length} soluções documentadas na base`,
        actions: React.createElement(Button, { icon: "plus", onClick: () => setModal({ mode: "new", data: blank }) }, "Nova Solução") }),

      React.createElement(Card, { padding: "p-0" },
        React.createElement("div", { className: "overflow-x-auto" },
          React.createElement("table", { className: "w-full text-sm" },
            React.createElement("thead", null,
              React.createElement("tr", { className: "text-left text-xs uppercase tracking-wide text-slate-400 border-b border-slate-100" },
                ["ID", "Problema vinculado", "Resumo (IA)", "Data", ""].map((h, i) =>
                  React.createElement("th", { key: i, className: "font-medium px-5 py-3 whitespace-nowrap" }, h)))),
            React.createElement("tbody", { className: "divide-y divide-slate-50" },
              solucoes.map(s => {
                const p = probById(s.problemaId);
                return React.createElement("tr", { key: s.id, className: "hover:bg-slate-50/60 transition-colors group align-top" },
                  React.createElement("td", { className: "px-5 py-4 text-slate-400 font-mono text-xs whitespace-nowrap" }, "SOL-" + s.id),
                  React.createElement("td", { className: "px-5 py-4 min-w-[180px]" },
                    React.createElement("div", { className: "font-medium text-slate-800 leading-snug" }, p ? p.titulo : "—"),
                    p ? React.createElement("div", { className: "mt-1" }, React.createElement(CategoryBadge, { value: p.categoria })) : null),
                  React.createElement("td", { className: "px-5 py-4 max-w-md" },
                    React.createElement("div", { className: "flex items-start gap-2" },
                      React.createElement("span", { className: "mt-0.5 text-brand shrink-0" }, React.createElement(Icon, { name: "sparkles", size: 13 })),
                      React.createElement("p", { className: "text-slate-600 leading-relaxed" }, s.resumoIA || React.createElement("span", { className: "italic text-slate-400" }, "Sem resumo")))),
                  React.createElement("td", { className: "px-5 py-4 text-slate-500 whitespace-nowrap" }, fmt(s.data)),
                  React.createElement("td", { className: "px-3 py-4" },
                    React.createElement("div", { className: "flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" },
                      React.createElement(IconButton, { name: "edit", title: "Editar", tone: "brand", onClick: () => setModal({ mode: "edit", data: s }) }),
                      React.createElement(IconButton, { name: "trash", title: "Excluir", tone: "danger", onClick: () => setDel(s) }))));
              }))))),

      React.createElement(SolucaoForm, { state: modal, onClose: () => setModal(null), onSave: save, problemas }),
      React.createElement(Confirm, { open: !!del, onClose: () => setDel(null), label: del && `a solução SOL-${del.id}`,
        onConfirm: () => remove(del) })
    );
  }

  function SolucaoForm({ state, onClose, onSave, problemas }) {
    const [form, setForm]     = useState(null);
    const [loading, setLoading] = useState(false);
    const [err, setErr]       = useState("");
    React.useEffect(() => { setForm(state ? { ...state.data } : null); setErr(""); }, [state]);
    if (!state || !form) return null;
    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
    const prob = problemas.find(p => p.id === Number(form.problemaId));

    const gerarResumo = async () => {
      if (!form.descricao.trim()) return;
      setLoading(true); setErr("");
      try {
        const prompt = `Você é um analista de suporte de TI. Resuma a solução técnica abaixo em no máximo 3 linhas (uma frase corrida, em português, objetiva, sem listas e sem repetir "a solução foi").\n\nProblema: ${prob ? prob.titulo : ""}\nSolução aplicada: ${form.descricao}\n\nResponda APENAS com o resumo, sem rótulos.`;
        const out = await window.claude.complete(prompt);
        set("resumoIA", (out || "").trim());
      } catch (e) { setErr("Não foi possível gerar o resumo agora. Tente novamente."); }
      setLoading(false);
    };

    const valid = form.descricao.trim();
    return React.createElement(Modal, {
      open: true, onClose, title: state.mode === "edit" ? "Editar solução" : "Nova solução",
      subtitle: state.mode === "edit" ? "SOL-" + form.id : "Documente como o problema foi resolvido", width: "max-w-2xl",
      footer: [
        React.createElement(Button, { key: "c", variant: "outline", onClick: onClose }, "Cancelar"),
        React.createElement(Button, { key: "s", disabled: !valid, onClick: () => onSave(form), icon: "check" }, "Salvar solução"),
      ] },
      React.createElement("div", { className: "space-y-4" },
        React.createElement(Field, { label: "Problema vinculado" },
          React.createElement(Select, { value: form.problemaId, onChange: e => set("problemaId", e.target.value) },
            problemas.map(p => React.createElement("option", { key: p.id, value: p.id }, "#" + p.id + " · " + p.titulo)))),
        React.createElement(Field, { label: "Descrição completa da solução" },
          React.createElement(Textarea, { value: form.descricao, onChange: e => set("descricao", e.target.value), rows: 5,
            placeholder: "Passo a passo do diagnóstico e da correção aplicada..." })),

        React.createElement("div", { className: "rounded-xl border border-brand/20 bg-brand/[0.04] p-4" },
          React.createElement("div", { className: "flex items-center justify-between gap-3 mb-2" },
            React.createElement("div", { className: "flex items-center gap-2" },
              React.createElement("span", { className: "w-7 h-7 rounded-lg bg-brand/15 text-brand flex items-center justify-center" }, React.createElement(Icon, { name: "sparkles", size: 15 })),
              React.createElement("div", null,
                React.createElement("div", { className: "text-sm font-medium text-navy" }, "Resumo IA"),
                React.createElement("div", { className: "text-xs text-slate-400" }, "Gerado automaticamente · somente leitura"))),
            React.createElement(Button, { size: "sm", variant: "navy", icon: "sparkles", disabled: loading || !form.descricao.trim(), onClick: gerarResumo },
              loading ? "Gerando..." : "Gerar resumo com IA")),
          React.createElement("div", { className: "rounded-lg bg-white ring-1 ring-slate-200 px-3.5 py-3 min-h-[64px] text-sm text-slate-600 leading-relaxed" },
            loading ? React.createElement("span", { className: "inline-flex items-center gap-2 text-slate-400" },
                React.createElement("span", { className: "w-3.5 h-3.5 border-2 border-brand/30 border-t-brand rounded-full animate-spin" }), "Analisando a solução...")
              : (form.resumoIA || React.createElement("span", { className: "italic text-slate-400" }, "O resumo aparecerá aqui após a geração."))),
          err ? React.createElement("p", { className: "text-xs text-red-500 mt-2" }, err) : null)));
  }

  // ================= BASE DE CONHECIMENTO =================
  function Base({ store }) {
    const { problemas, solucoes, categorias } = store;
    const [q, setQ]           = useState("");
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState(null);
    const [err, setErr]       = useState("");
    const [fCat, setFCat]     = useState("");
    const [fPer, setFPer]     = useState("");

    const entries = useMemo(() => solucoes.map(s => ({ solucao: s, problema: problemas.find(p => p.id === s.problemaId) }))
      .filter(e => e.problema), [solucoes, problemas]);

    const buscar = async () => {
      if (!q.trim()) return;
      setLoading(true); setErr(""); setResults(null);
      const kb = entries.map(e => `ID ${e.problema.id} | ${e.problema.titulo} | Categoria: ${e.problema.categoria} | Solução: ${e.solucao.resumoIA}`).join("\n");
      try {
        const prompt = `Você é a busca inteligente de uma base de conhecimento de suporte de TI. O usuário descreveu um problema. Selecione, da base abaixo, os itens MAIS relevantes (no máximo 4), ordenados do mais relevante ao menos.\n\nBASE DE CONHECIMENTO:\n${kb}\n\nPROBLEMA DO USUÁRIO: "${q}"\n\nResponda APENAS com um JSON válido no formato: [{"id": <id>, "motivo": "<por que é relevante, 1 frase curta>"}]. Sem texto fora do JSON.`;
        const out = await window.claude.complete(prompt);
        const match = (out || "").match(/\[[\s\S]*\]/);
        let parsed = match ? JSON.parse(match[0]) : [];
        const mapped = parsed.map(r => {
          const e = entries.find(x => x.problema.id === Number(r.id));
          return e ? { ...e, motivo: r.motivo } : null;
        }).filter(Boolean);
        setResults(mapped.length ? mapped : fallback());
      } catch (e) {
        setResults(fallback());
      }
      setLoading(false);
    };
    const fallback = () => {
      const t = q.toLowerCase();
      return entries.filter(e => (e.problema.titulo + e.problema.descricao + e.solucao.resumoIA).toLowerCase().split(" ").some(w => w.length > 3 && t.includes(w)))
        .slice(0, 4).map(e => ({ ...e, motivo: "Correspondência por palavras-chave." }));
    };

    const shown = (results || []).filter(e =>
      (!fCat || e.problema.categoria === fCat) &&
      (!fPer || (fPer === "2026" ? e.solucao.data.startsWith("2026") : true)));

    const examples = ["Wi-Fi caindo no galpão", "impressora de etiquetas não imprime", "sem acesso ao financeiro"];

    return React.createElement("div", null,
      PageHeader({ title: "Base de Conhecimento", subtitle: "Encontre soluções já documentadas com busca inteligente" }),

      React.createElement("div", { className: "rounded-2xl bg-navy relative overflow-hidden p-6 sm:p-9 mb-6" },
        React.createElement("div", { className: "absolute inset-0 opacity-[0.08]", style: { backgroundImage: "radial-gradient(circle at 1px 1px,#fff 1px,transparent 0)", backgroundSize: "20px 20px" } }),
        React.createElement("div", { className: "absolute -right-16 -top-16 w-72 h-72 rounded-full bg-brand/25 blur-3xl" }),
        React.createElement("div", { className: "relative max-w-2xl" },
          React.createElement("div", { className: "inline-flex items-center gap-2 text-brand-200 text-sm font-medium mb-3" },
            React.createElement(Icon, { name: "sparkles", size: 16 }), "Busca com IA"),
          React.createElement("h2", { className: "text-2xl font-semibold text-white tracking-tight" }, "O que está acontecendo?"),
          React.createElement("p", { className: "text-slate-300 mt-1.5" }, "Descreva o sintoma em linguagem natural — a IA cruza com a base e traz as soluções mais relevantes."),
          React.createElement("div", { className: "mt-5 flex flex-col sm:flex-row gap-2" },
            React.createElement("div", { className: "relative flex-1" },
              React.createElement(Icon, { name: "search", size: 18, className: "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" }),
              React.createElement("input", { value: q, onChange: e => setQ(e.target.value), onKeyDown: e => e.key === "Enter" && buscar(),
                placeholder: "Descreva o problema que está enfrentando...",
                className: "w-full rounded-xl border-0 bg-white pl-11 pr-4 py-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-brand focus:outline-none shadow-lg" })),
            React.createElement(Button, { size: "lg", icon: "sparkles", disabled: loading || !q.trim(), onClick: buscar, className: "sm:w-auto" },
              loading ? "Buscando..." : "Buscar com IA")),
          React.createElement("div", { className: "flex flex-wrap items-center gap-2 mt-3 text-xs" },
            React.createElement("span", { className: "text-slate-400" }, "Tente:"),
            examples.map(ex => React.createElement("button", { key: ex, onClick: () => setQ(ex),
              className: "rounded-full bg-white/10 hover:bg-white/20 text-slate-200 px-3 py-1 transition-colors" }, ex))))),

      React.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6" },
        React.createElement("aside", { className: "space-y-4" },
          React.createElement(Card, null,
            React.createElement("div", { className: "flex items-center gap-2 text-sm font-medium text-navy mb-3" }, React.createElement(Icon, { name: "filter", size: 15 }), "Filtros"),
            React.createElement("div", { className: "space-y-1" },
              React.createElement("div", { className: "text-xs font-medium text-slate-400 uppercase tracking-wide mb-1" }, "Categoria"),
              React.createElement(FilterRadio, { value: fCat, onChange: setFCat, options: [["", "Todas"], ...categorias.map(c => [c.nome, c.nome])] })),
            React.createElement("div", { className: "mt-4 space-y-1" },
              React.createElement("div", { className: "text-xs font-medium text-slate-400 uppercase tracking-wide mb-1" }, "Período"),
              React.createElement(FilterRadio, { value: fPer, onChange: setFPer, options: [["", "Qualquer data"], ["2026", "Em 2026"]] })))),

        React.createElement("div", null,
          loading ? React.createElement(SearchSkeleton, null)
          : results === null ? React.createElement(Card, null, React.createElement(Empty, { icon: "book", title: "Sua busca aparecerá aqui", hint: "Descreva um problema acima e clique em Buscar com IA para ver soluções relevantes." }))
          : shown.length === 0 ? React.createElement(Card, null, React.createElement(Empty, { icon: "search", title: "Nenhuma solução encontrada", hint: "Tente outras palavras ou remova os filtros laterais." }))
          : React.createElement("div", null,
              React.createElement("div", { className: "flex items-center gap-2 text-sm text-slate-500 mb-3" },
                React.createElement(Icon, { name: "sparkles", size: 15, className: "text-brand" }),
                React.createElement("span", null, React.createElement("span", { className: "font-medium text-slate-700" }, shown.length), " soluções relevantes para "", q, """)),
              React.createElement("div", { className: "space-y-3" }, shown.map(e => React.createElement(ResultCard, { key: e.solucao.id, entry: e }))))))
    );
  }

  function FilterRadio({ value, onChange, options }) {
    return React.createElement("div", { className: "space-y-0.5" },
      options.map(([v, label]) =>
        React.createElement("button", { key: v, onClick: () => onChange(v),
          className: `w-full text-left text-sm px-2.5 py-1.5 rounded-md transition-colors ${value === v ? "bg-brand/10 text-brand font-medium" : "text-slate-600 hover:bg-slate-100"}` }, label)));
  }

  function ResultCard({ entry }) {
    const { problema, solucao, motivo } = entry;
    return React.createElement(Card, { className: "hover:ring-brand/30 transition-all" },
      React.createElement("div", { className: "flex items-start justify-between gap-3 mb-2" },
        React.createElement("h3", { className: "font-semibold text-navy leading-snug" }, problema.titulo),
        React.createElement(CategoryBadge, { value: problema.categoria })),
      motivo ? React.createElement("div", { className: "inline-flex items-start gap-1.5 text-xs text-brand bg-brand/[0.07] rounded-md px-2.5 py-1.5 mb-3" },
        React.createElement(Icon, { name: "sparkles", size: 12, className: "mt-0.5 shrink-0" }), motivo) : null,
      React.createElement("p", { className: "text-sm text-slate-600 leading-relaxed" }, solucao.resumoIA),
      React.createElement("div", { className: "flex items-center gap-4 mt-4 pt-3 border-t border-slate-100 text-xs text-slate-400" },
        React.createElement("span", { className: "inline-flex items-center gap-1.5" }, React.createElement(Icon, { name: "user", size: 13 }), problema.tecnico),
        React.createElement("span", { className: "inline-flex items-center gap-1.5" }, React.createElement(Icon, { name: "calendar", size: 13 }), fmt(solucao.data)),
        React.createElement("span", { className: "font-mono ml-auto" }, "SOL-" + solucao.id)));
  }

  function SearchSkeleton() {
    return React.createElement("div", { className: "space-y-3" },
      [0, 1, 2].map(i => React.createElement(Card, { key: i },
        React.createElement("div", { className: "animate-pulse space-y-3" },
          React.createElement("div", { className: "h-4 bg-slate-200 rounded w-2/3" }),
          React.createElement("div", { className: "h-3 bg-slate-100 rounded w-full" }),
          React.createElement("div", { className: "h-3 bg-slate-100 rounded w-5/6" })))));
  }

  Object.assign(window, { Solucoes, Base });
})();
