// ============================================================
// SGC – TechFlow :: Técnicos + Categorias
// ============================================================
(function () {
  const { useState } = React;
  const Icon = window.Icon;
  const { Button, IconButton, Modal, Field, Input, Textarea, Select, Card, PageHeader, LevelBadge, Confirm } = window;
  const fmt = window.SGC.fmtDate;
  const today = () => new Date().toISOString().slice(0, 10);

  // ================= TÉCNICOS =================
  function Tecnicos({ store }) {
    const { tecnicos, setTecnicos, api } = store;
    const [modal, setModal] = useState(null);
    const [del, setDel]     = useState(null);

    const blank = { nome: "", email: "", senha: "", nivel: "Colaborador", cadastro: today() };

    const save = async (form) => {
      if (form.id) {
        api.updateTecnico(form.id, form).catch(() => {});
        setTecnicos(ts => ts.map(t => t.id === form.id ? { ...t, ...form } : t));
      } else {
        const novo = await api.createTecnico(form).catch(() => null);
        const id = novo?.id ?? Math.max(0, ...tecnicos.map(t => t.id)) + 1;
        setTecnicos(ts => [...ts, { ...form, id }]);
      }
      setModal(null);
    };

    const remove = (t) => {
      api.deleteTecnico(t.id).catch(() => {});
      setTecnicos(ts => ts.filter(x => x.id !== t.id));
    };

    return React.createElement("div", null,
      PageHeader({ title: "Técnicos", subtitle: `${tecnicos.length} usuários com acesso ao sistema`,
        actions: React.createElement(Button, { icon: "plus", onClick: () => setModal({ mode: "new", data: blank }) }, "Novo Técnico") }),

      React.createElement(Card, { padding: "p-0" },
        React.createElement("div", { className: "overflow-x-auto" },
          React.createElement("table", { className: "w-full text-sm" },
            React.createElement("thead", null,
              React.createElement("tr", { className: "text-left text-xs uppercase tracking-wide text-slate-400 border-b border-slate-100" },
                ["Técnico", "E-mail", "Nível de acesso", "Cadastro", ""].map((h, i) =>
                  React.createElement("th", { key: i, className: "font-medium px-5 py-3 whitespace-nowrap" }, h)))),
            React.createElement("tbody", { className: "divide-y divide-slate-50" },
              tecnicos.map(t =>
                React.createElement("tr", { key: t.id, className: "hover:bg-slate-50/60 transition-colors group" },
                  React.createElement("td", { className: "px-5 py-3.5" },
                    React.createElement("div", { className: "flex items-center gap-3" },
                      React.createElement("div", { className: "w-9 h-9 rounded-full bg-navy/90 text-white flex items-center justify-center text-xs font-semibold shrink-0" },
                        t.nome.split(" ").map(p => p[0]).slice(0, 2).join("")),
                      React.createElement("span", { className: "font-medium text-slate-800" }, t.nome))),
                  React.createElement("td", { className: "px-5 py-3.5 text-slate-600" }, t.email),
                  React.createElement("td", { className: "px-5 py-3.5" }, React.createElement(LevelBadge, { value: t.nivel })),
                  React.createElement("td", { className: "px-5 py-3.5 text-slate-500 whitespace-nowrap" }, fmt(t.cadastro)),
                  React.createElement("td", { className: "px-3 py-3.5" },
                    React.createElement("div", { className: "flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" },
                      React.createElement(IconButton, { name: "edit", title: "Editar", tone: "brand", onClick: () => setModal({ mode: "edit", data: t }) }),
                      React.createElement(IconButton, { name: "trash", title: "Excluir", tone: "danger", onClick: () => setDel(t) }))))))))),

      React.createElement(TecnicoForm, { state: modal, onClose: () => setModal(null), onSave: save }),
      React.createElement(Confirm, { open: !!del, onClose: () => setDel(null), label: del && del.nome,
        onConfirm: () => remove(del) })
    );
  }

  function TecnicoForm({ state, onClose, onSave }) {
    const [form, setForm] = useState(null);
    React.useEffect(() => { setForm(state ? { ...state.data } : null); }, [state]);
    if (!state || !form) return null;
    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
    const valid = form.nome.trim() && form.email.trim() && (state.mode === "edit" || form.senha.trim());
    return React.createElement(Modal, {
      open: true, onClose, title: state.mode === "edit" ? "Editar técnico" : "Novo técnico",
      subtitle: state.mode === "edit" ? "Atualize os dados de acesso" : "Cadastre um novo usuário do sistema", width: "max-w-lg",
      footer: [
        React.createElement(Button, { key: "c", variant: "outline", onClick: onClose }, "Cancelar"),
        React.createElement(Button, { key: "s", disabled: !valid, onClick: () => onSave(form), icon: "check" }, "Salvar técnico"),
      ] },
      React.createElement("div", { className: "space-y-4" },
        React.createElement(Field, { label: "Nome completo" },
          React.createElement(Input, { value: form.nome, onChange: e => set("nome", e.target.value), placeholder: "Ex.: Carlos Mendes" })),
        React.createElement(Field, { label: "E-mail" },
          React.createElement(Input, { type: "email", value: form.email, onChange: e => set("email", e.target.value), placeholder: "carlos.mendes@empresa.com.br" })),
        React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
          React.createElement(Field, { label: "Senha", hint: state.mode === "edit" ? "Deixe em branco para manter a atual" : null },
            React.createElement(Input, { type: "password", value: form.senha, onChange: e => set("senha", e.target.value), placeholder: "••••••••" })),
          React.createElement(Field, { label: "Nível de acesso" },
            React.createElement(Select, { value: form.nivel, onChange: e => set("nivel", e.target.value) },
              ["Colaborador", "Admin"].map(s => React.createElement("option", { key: s, value: s }, s)))))));
  }

  // ================= CATEGORIAS =================
  function Categorias({ store }) {
    const { categorias, setCategorias, problemas, api } = store;
    const [modal, setModal] = useState(null);
    const [del, setDel]     = useState(null);

    const blank = { nome: "", descricao: "" };

    const save = async (form) => {
      if (form.id) {
        api.updateCategoria(form.id, form).catch(() => {});
        setCategorias(cs => cs.map(c => c.id === form.id ? { ...c, ...form } : c));
      } else {
        const novo = await api.createCategoria(form).catch(() => null);
        const id = novo?.id ?? Math.max(0, ...categorias.map(c => c.id)) + 1;
        setCategorias(cs => [...cs, { ...form, id }]);
      }
      setModal(null);
    };

    const remove = (c) => {
      api.deleteCategoria(c.id).catch(() => {});
      setCategorias(cs => cs.filter(x => x.id !== c.id));
    };

    const count = (nome) => problemas.filter(p => p.categoria === nome).length;

    return React.createElement("div", null,
      PageHeader({ title: "Categorias", subtitle: `${categorias.length} categorias de classificação`,
        actions: React.createElement(Button, { icon: "plus", onClick: () => setModal({ mode: "new", data: blank }) }, "Nova Categoria") }),

      React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4" },
        categorias.map(c =>
          React.createElement(Card, { key: c.id, className: "group flex flex-col" },
            React.createElement("div", { className: "flex items-start justify-between gap-3 mb-2" },
              React.createElement("div", { className: "flex items-center gap-2.5" },
                React.createElement("span", { className: "w-9 h-9 rounded-lg bg-navy/10 text-navy flex items-center justify-center" }, React.createElement(Icon, { name: "tag", size: 16 })),
                React.createElement("h3", { className: "font-semibold text-navy" }, c.nome)),
              React.createElement("div", { className: "flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" },
                React.createElement(IconButton, { name: "edit", title: "Editar", tone: "brand", onClick: () => setModal({ mode: "edit", data: c }) }),
                React.createElement(IconButton, { name: "trash", title: "Excluir", tone: "danger", onClick: () => setDel(c) }))),
            React.createElement("p", { className: "text-sm text-slate-500 leading-relaxed flex-1" }, c.descricao),
            React.createElement("div", { className: "mt-4 pt-3 border-t border-slate-100 text-xs text-slate-400 inline-flex items-center gap-1.5" },
              React.createElement(Icon, { name: "bug", size: 13 }), count(c.nome) + " problemas nesta categoria")))),

      React.createElement(CategoriaForm, { state: modal, onClose: () => setModal(null), onSave: save }),
      React.createElement(Confirm, { open: !!del, onClose: () => setDel(null), label: del && `a categoria "${del.nome}"`,
        onConfirm: () => remove(del) })
    );
  }

  function CategoriaForm({ state, onClose, onSave }) {
    const [form, setForm] = useState(null);
    React.useEffect(() => { setForm(state ? { ...state.data } : null); }, [state]);
    if (!state || !form) return null;
    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
    const valid = form.nome.trim();
    return React.createElement(Modal, {
      open: true, onClose, title: state.mode === "edit" ? "Editar categoria" : "Nova categoria",
      subtitle: "Classifique problemas e chamados", width: "max-w-md",
      footer: [
        React.createElement(Button, { key: "c", variant: "outline", onClick: onClose }, "Cancelar"),
        React.createElement(Button, { key: "s", disabled: !valid, onClick: () => onSave(form), icon: "check" }, "Salvar categoria"),
      ] },
      React.createElement("div", { className: "space-y-4" },
        React.createElement(Field, { label: "Nome" },
          React.createElement(Input, { value: form.nome, onChange: e => set("nome", e.target.value), placeholder: "Ex.: Telefonia" })),
        React.createElement(Field, { label: "Descrição" },
          React.createElement(Textarea, { value: form.descricao, onChange: e => set("descricao", e.target.value), placeholder: "Que tipos de problema entram nesta categoria?" }))));
  }

  Object.assign(window, { Tecnicos, Categorias });
})();
