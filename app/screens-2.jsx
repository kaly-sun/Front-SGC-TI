// ============================================================
// SGC – TechFlow :: Chamados + Problemas
// ============================================================
(function () {
  const { useState, useMemo } = React;
  const Icon = window.Icon;
  const { Button, IconButton, Modal, Field, Input, Textarea, Select, Card, PageHeader,
    Empty, StatusBadge, PriorityBadge, CategoryBadge } = window;
  const fmt = window.SGC.fmtDate;
  const today = () => new Date().toISOString().slice(0, 10);

  // ---------- Shared confirm ----------
  function Confirm({ open, onClose, onConfirm, label }) {
    return React.createElement(Modal, { open, onClose, title: "Confirmar exclusão", width: "max-w-md",
      footer: [
        React.createElement(Button, { key: "c", variant: "outline", onClick: onClose }, "Cancelar"),
        React.createElement(Button, { key: "d", variant: "primary", className: "!bg-red-600 hover:!bg-red-700", onClick: () => { onConfirm(); onClose(); } }, "Excluir"),
      ] },
      React.createElement("div", { className: "flex items-start gap-3" },
        React.createElement("div", { className: "w-10 h-10 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0" },
          React.createElement(Icon, { name: "alert", size: 18 })),
        React.createElement("p", { className: "text-sm text-slate-600 leading-relaxed pt-1.5" },
          "Tem certeza que deseja excluir ", React.createElement("span", { className: "font-medium text-slate-800" }, label),
          "? Essa ação não pode ser desfeita.")));
  }
  window.Confirm = Confirm;

  // ---------- Filter select (compact) ----------
  function FilterSelect({ value, onChange, children }) {
    return React.createElement("div", { className: "relative" },
      React.createElement("select", { value, onChange,
        className: "appearance-none rounded-lg border border-slate-300 bg-white pl-3 pr-8 py-2 text-sm text-slate-700 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none cursor-pointer" },
        children),
      React.createElement(Icon, { name: "chevronDown", size: 15, className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" }));
  }

  // ================= CHAMADOS =================
  function Chamados({ store }) {
    const { chamados, setChamados, problemas, tecnicos, api } = store;
    const [fStatus, setFStatus] = useState("");
    const [fPrio, setFPrio]     = useState("");
    const [fTec, setFTec]       = useState("");
    const [q, setQ]             = useState("");
    const [modal, setModal]     = useState(null);
    const [del, setDel]         = useState(null);

    const rows = useMemo(() => chamados.filter(c =>
      (!fStatus || c.status === fStatus) &&
      (!fPrio   || c.prioridade === fPrio) &&
      (!fTec    || c.tecnico === fTec) &&
      (!q       || (c.titulo + c.descricao).toLowerCase().includes(q.toLowerCase()))
    ).sort((a, b) => b.data.localeCompare(a.data)), [chamados, fStatus, fPrio, fTec, q]);

    const blank = { titulo: "", descricao: "", prioridade: "Média", status: "Aberto",
      tecnico: tecnicos[0].nome, problemaId: problemas[0].id, data: today() };

    const save = async (form) => {
      if (form.id) {
        api.updateChamado(form.id, form).catch(() => {});
        setChamados(cs => cs.map(c => c.id === form.id ? { ...c, ...form, problemaId: Number(form.problemaId) } : c));
      } else {
        const novo = await api.createChamado({ ...form, problemaId: Number(form.problemaId) }).catch(() => null);
        const id = novo?.id ?? Math.max(0, ...chamados.map(c => c.id)) + 1;
        setChamados(cs => [{ ...form, id, problemaId: Number(form.problemaId) }, ...cs]);
      }
      setModal(null);
    };

    const remove = (c) => {
      api.deleteChamado(c.id).catch(() => {});
      setChamados(cs => cs.filter(x => x.id !== c.id));
    };

    return React.createElement("div", null,
      PageHeader({ title: "Chamados", subtitle: `${chamados.length} chamados registrados no sistema`,
        actions: React.createElement(Button, { icon: "plus", onClick: () => setModal({ mode: "new", data: blank }) }, "Novo Chamado") }),

      React.createElement("div", { className: "flex flex-wrap items-center gap-2 mb-4" },
        React.createElement("div", { className: "relative flex-1 min-w-[200px]" },
          React.createElement(Icon, { name: "search", size: 16, className: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" }),
          React.createElement("input", { value: q, onChange: e => setQ(e.target.value), placeholder: "Buscar por título ou descrição...",
            className: "w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none" })),
        React.createElement(FilterSelect, { value: fStatus, onChange: e => setFStatus(e.target.value) },
          React.createElement("option", { value: "" }, "Todos os status"),
          ["Aberto", "Em andamento", "Resolvido"].map(s => React.createElement("option", { key: s, value: s }, s))),
        React.createElement(FilterSelect, { value: fPrio, onChange: e => setFPrio(e.target.value) },
          React.createElement("option", { value: "" }, "Toda prioridade"),
          ["Alta", "Média", "Baixa"].map(s => React.createElement("option", { key: s, value: s }, s))),
        React.createElement(FilterSelect, { value: fTec, onChange: e => setFTec(e.target.value) },
          React.createElement("option", { value: "" }, "Todos os técnicos"),
          tecnicos.map(t => React.createElement("option", { key: t.id, value: t.nome }, t.nome)))),

      React.createElement(Card, { padding: "p-0" },
        React.createElement("div", { className: "overflow-x-auto" },
          React.createElement("table", { className: "w-full text-sm" },
            React.createElement("thead", null,
              React.createElement("tr", { className: "text-left text-xs uppercase tracking-wide text-slate-400 border-b border-slate-100" },
                ["ID", "Chamado", "Status", "Prioridade", "Técnico", "Abertura", ""].map((h, i) =>
                  React.createElement("th", { key: i, className: "font-medium px-5 py-3 whitespace-nowrap" }, h)))),
            React.createElement("tbody", { className: "divide-y divide-slate-50" },
              rows.map(c =>
                React.createElement("tr", { key: c.id, className: "hover:bg-slate-50/60 transition-colors group" },
                  React.createElement("td", { className: "px-5 py-3.5 text-slate-400 font-mono text-xs" }, "#" + c.id),
                  React.createElement("td", { className: "px-5 py-3.5 max-w-md" },
                    React.createElement("div", { className: "font-medium text-slate-800" }, c.titulo),
                    React.createElement("div", { className: "text-xs text-slate-400 truncate" }, c.descricao)),
                  React.createElement("td", { className: "px-5 py-3.5" }, React.createElement(StatusBadge, { value: c.status })),
                  React.createElement("td", { className: "px-5 py-3.5" }, React.createElement(PriorityBadge, { value: c.prioridade })),
                  React.createElement("td", { className: "px-5 py-3.5 text-slate-600 whitespace-nowrap" }, c.tecnico),
                  React.createElement("td", { className: "px-5 py-3.5 text-slate-500 whitespace-nowrap" }, fmt(c.data)),
                  React.createElement("td", { className: "px-3 py-3.5" },
                    React.createElement("div", { className: "flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" },
                      React.createElement(IconButton, { name: "edit", title: "Editar", tone: "brand", onClick: () => setModal({ mode: "edit", data: c }) }),
                      React.createElement(IconButton, { name: "trash", title: "Excluir", tone: "danger", onClick: () => setDel(c) }))))))),
          rows.length === 0 ? React.createElement(Empty, { icon: "ticket", title: "Nenhum chamado encontrado", hint: "Ajuste os filtros ou registre um novo chamado." }) : null)),

      React.createElement(ChamadoForm, { state: modal, onClose: () => setModal(null), onSave: save, problemas, tecnicos }),
      React.createElement(Confirm, { open: !!del, onClose: () => setDel(null), label: del && `o chamado "${del.titulo}"`,
        onConfirm: () => remove(del) })
    );
  }

  function ChamadoForm({ state, onClose, onSave, problemas, tecnicos }) {
    const [form, setForm] = useState(null);
    React.useEffect(() => { setForm(state ? { ...state.data } : null); }, [state]);
    if (!state || !form) return null;
    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
    const valid = form.titulo.trim() && form.descricao.trim();
    return React.createElement(Modal, {
      open: true, onClose, title: state.mode === "edit" ? "Editar chamado" : "Novo chamado",
      subtitle: state.mode === "edit" ? "#" + form.id : "Registre uma nova solicitação de suporte", width: "max-w-xl",
      footer: [
        React.createElement(Button, { key: "c", variant: "outline", onClick: onClose }, "Cancelar"),
        React.createElement(Button, { key: "s", disabled: !valid, onClick: () => onSave(form), icon: "check" }, "Salvar chamado"),
      ] },
      React.createElement("div", { className: "space-y-4" },
        React.createElement(Field, { label: "Título" },
          React.createElement(Input, { value: form.titulo, onChange: e => set("titulo", e.target.value), placeholder: "Ex.: Coletores caindo na expedição" })),
        React.createElement(Field, { label: "Descrição" },
          React.createElement(Textarea, { value: form.descricao, onChange: e => set("descricao", e.target.value), placeholder: "Descreva o ocorrido, impacto e contexto..." })),
        React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
          React.createElement(Field, { label: "Prioridade" },
            React.createElement(Select, { value: form.prioridade, onChange: e => set("prioridade", e.target.value) },
              ["Alta", "Média", "Baixa"].map(s => React.createElement("option", { key: s, value: s }, s)))),
          React.createElement(Field, { label: "Status" },
            React.createElement(Select, { value: form.status, onChange: e => set("status", e.target.value) },
              ["Aberto", "Em andamento", "Resolvido"].map(s => React.createElement("option", { key: s, value: s }, s))))),
        React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
          React.createElement(Field, { label: "Técnico responsável" },
            React.createElement(Select, { value: form.tecnico, onChange: e => set("tecnico", e.target.value) },
              tecnicos.map(t => React.createElement("option", { key: t.id, value: t.nome }, t.nome)))),
          React.createElement(Field, { label: "Problema relacionado" },
            React.createElement(Select, { value: form.problemaId, onChange: e => set("problemaId", e.target.value) },
              problemas.map(p => React.createElement("option", { key: p.id, value: p.id }, "#" + p.id + " · " + p.titulo)))))));
  }

  // ================= PROBLEMAS =================
  function Problemas({ store }) {
    const { problemas, setProblemas, solucoes, categorias, tecnicos, api } = store;
    const [modal, setModal] = useState(null);
    const [del, setDel]     = useState(null);
    const [view, setView]   = useState(null);

    const blank = { titulo: "", descricao: "", categoria: categorias[0].nome, tecnico: tecnicos[0].nome, data: today() };

    const save = async (form) => {
      if (form.id) {
        api.updateProblema(form.id, form).catch(() => {});
        setProblemas(ps => ps.map(p => p.id === form.id ? { ...p, ...form } : p));
      } else {
        const novo = await api.createProblema(form).catch(() => null);
        const id = novo?.id ?? Math.max(0, ...problemas.map(p => p.id)) + 1;
        setProblemas(ps => [{ ...form, id }, ...ps]);
      }
      setModal(null);
    };

    const remove = (p) => {
      api.deleteProblema(p.id).catch(() => {});
      setProblemas(ps => ps.filter(x => x.id !== p.id));
    };

    return React.createElement("div", null,
      PageHeader({ title: "Problemas", subtitle: `${problemas.length} problemas catalogados`,
        actions: React.createElement(Button, { icon: "plus", onClick: () => setModal({ mode: "new", data: blank }) }, "Novo Problema") }),

      React.createElement(Card, { padding: "p-0" },
        React.createElement("div", { className: "overflow-x-auto" },
          React.createElement("table", { className: "w-full text-sm" },
            React.createElement("thead", null,
              React.createElement("tr", { className: "text-left text-xs uppercase tracking-wide text-slate-400 border-b border-slate-100" },
                ["ID", "Problema", "Categoria", "Registrado por", "Data", ""].map((h, i) =>
                  React.createElement("th", { key: i, className: "font-medium px-5 py-3 whitespace-nowrap" }, h)))),
            React.createElement("tbody", { className: "divide-y divide-slate-50" },
              problemas.map(p => {
                const nSol = solucoes.filter(s => s.problemaId === p.id).length;
                return React.createElement("tr", { key: p.id, className: "hover:bg-slate-50/60 transition-colors group cursor-pointer", onClick: () => setView(p) },
                  React.createElement("td", { className: "px-5 py-3.5 text-slate-400 font-mono text-xs" }, "#" + p.id),
                  React.createElement("td", { className: "px-5 py-3.5 max-w-md" },
                    React.createElement("div", { className: "font-medium text-slate-800 flex items-center gap-2" }, p.titulo,
                      nSol ? React.createElement("span", { className: "inline-flex items-center gap-1 text-[11px] font-medium text-brand bg-brand/10 rounded-full px-2 py-0.5" },
                        React.createElement(Icon, { name: "lightbulb", size: 11 }), nSol) : null),
                    React.createElement("div", { className: "text-xs text-slate-400 truncate" }, p.descricao)),
                  React.createElement("td", { className: "px-5 py-3.5" }, React.createElement(CategoryBadge, { value: p.categoria })),
                  React.createElement("td", { className: "px-5 py-3.5 text-slate-600 whitespace-nowrap" }, p.tecnico),
                  React.createElement("td", { className: "px-5 py-3.5 text-slate-500 whitespace-nowrap" }, fmt(p.data)),
                  React.createElement("td", { className: "px-3 py-3.5", onClick: e => e.stopPropagation() },
                    React.createElement("div", { className: "flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" },
                      React.createElement(IconButton, { name: "edit", title: "Editar", tone: "brand", onClick: () => setModal({ mode: "edit", data: p }) }),
                      React.createElement(IconButton, { name: "trash", title: "Excluir", tone: "danger", onClick: () => setDel(p) }))));
              }))))),

      React.createElement(ProblemaForm, { state: modal, onClose: () => setModal(null), onSave: save, categorias, tecnicos }),
      React.createElement(ProblemaView, { problema: view, onClose: () => setView(null), solucoes, onEdit: (p) => { setView(null); setModal({ mode: "edit", data: p }); } }),
      React.createElement(Confirm, { open: !!del, onClose: () => setDel(null), label: del && `o problema "${del.titulo}"`,
        onConfirm: () => remove(del) })
    );
  }

  function ProblemaForm({ state, onClose, onSave, categorias, tecnicos }) {
    const [form, setForm] = useState(null);
    React.useEffect(() => { setForm(state ? { ...state.data } : null); }, [state]);
    if (!state || !form) return null;
    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
    const valid = form.titulo.trim() && form.descricao.trim();
    return React.createElement(Modal, {
      open: true, onClose, title: state.mode === "edit" ? "Editar problema" : "Novo problema",
      subtitle: state.mode === "edit" ? "#" + form.id : "Catalogue um problema recorrente de TI", width: "max-w-xl",
      footer: [
        React.createElement(Button, { key: "c", variant: "outline", onClick: onClose }, "Cancelar"),
        React.createElement(Button, { key: "s", disabled: !valid, onClick: () => onSave(form), icon: "check" }, "Salvar problema"),
      ] },
      React.createElement("div", { className: "space-y-4" },
        React.createElement(Field, { label: "Título" },
          React.createElement(Input, { value: form.titulo, onChange: e => set("titulo", e.target.value), placeholder: "Ex.: Lentidão no Wi-Fi do galpão" })),
        React.createElement(Field, { label: "Descrição detalhada" },
          React.createElement(Textarea, { value: form.descricao, onChange: e => set("descricao", e.target.value), placeholder: "Sintomas, frequência, equipamentos e impacto na operação..." })),
        React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
          React.createElement(Field, { label: "Categoria" },
            React.createElement(Select, { value: form.categoria, onChange: e => set("categoria", e.target.value) },
              categorias.map(c => React.createElement("option", { key: c.id, value: c.nome }, c.nome)))),
          React.createElement(Field, { label: "Técnico responsável" },
            React.createElement(Select, { value: form.tecnico, onChange: e => set("tecnico", e.target.value) },
              tecnicos.map(t => React.createElement("option", { key: t.id, value: t.nome }, t.nome)))))));
  }

  function ProblemaView({ problema, onClose, solucoes, onEdit }) {
    if (!problema) return null;
    const sols = solucoes.filter(s => s.problemaId === problema.id);
    return React.createElement(Modal, { open: true, onClose, title: problema.titulo, subtitle: "#" + problema.id + " · Problema", width: "max-w-2xl",
      footer: [
        React.createElement(Button, { key: "c", variant: "outline", onClick: onClose }, "Fechar"),
        React.createElement(Button, { key: "e", icon: "edit", onClick: () => onEdit(problema) }, "Editar problema"),
      ] },
      React.createElement("div", { className: "space-y-5" },
        React.createElement("div", { className: "flex flex-wrap items-center gap-3 text-sm" },
          React.createElement(CategoryBadge, { value: problema.categoria }),
          React.createElement("span", { className: "text-slate-400" }, "Registrado por ", React.createElement("span", { className: "text-slate-600 font-medium" }, problema.tecnico)),
          React.createElement("span", { className: "text-slate-300" }, "·"),
          React.createElement("span", { className: "text-slate-400 inline-flex items-center gap-1" }, React.createElement(Icon, { name: "calendar", size: 13 }), fmt(problema.data))),
        React.createElement("p", { className: "text-sm text-slate-600 leading-relaxed bg-slate-50 rounded-lg p-4 ring-1 ring-slate-100" }, problema.descricao),
        React.createElement("div", null,
          React.createElement("div", { className: "flex items-center gap-2 mb-3" },
            React.createElement(Icon, { name: "lightbulb", size: 16, className: "text-brand" }),
            React.createElement("h4", { className: "font-semibold text-navy" }, "Soluções vinculadas"),
            React.createElement("span", { className: "text-xs text-slate-400" }, "(" + sols.length + ")")),
          sols.length ? React.createElement("div", { className: "space-y-3" },
            sols.map(s => React.createElement("div", { key: s.id, className: "rounded-lg border border-slate-200 p-4" },
              React.createElement("div", { className: "flex items-center justify-between mb-1.5" },
                React.createElement("span", { className: "text-xs font-mono text-slate-400" }, "SOL-" + s.id),
                React.createElement("span", { className: "text-xs text-slate-400" }, fmt(s.data))),
              React.createElement("div", { className: "flex items-start gap-2 mb-2" },
                React.createElement("span", { className: "mt-0.5 text-brand" }, React.createElement(Icon, { name: "sparkles", size: 13 })),
                React.createElement("p", { className: "text-sm text-slate-700 font-medium leading-snug" }, s.resumoIA)),
              React.createElement("p", { className: "text-sm text-slate-500 leading-relaxed" }, s.descricao))))
            : React.createElement("p", { className: "text-sm text-slate-400 italic" }, "Nenhuma solução vinculada a este problema ainda."))));
  }

  Object.assign(window, { Chamados, Problemas });
})();
