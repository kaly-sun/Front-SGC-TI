// ============================================================
// SGC – TechFlow :: Login + Dashboard
// ============================================================
(function () {
  const { useState } = React;
  const Icon = window.Icon;
  const { Button, Field, Input, Card, StatCard, BarChart, LineChart, Logo, StatusBadge, PriorityBadge } = window;
  const fmt = window.SGC.fmtDate;

  // ---------------- LOGIN ----------------
  function Login({ onLogin }) {
    const [email, setEmail] = useState("ana.costa@techflow.com.br");
    const [senha, setSenha] = useState("techflow");
    const [show, setShow] = useState(false);
    const submit = (e) => { e.preventDefault(); onLogin(email); };

    return React.createElement("div", { className: "min-h-screen grid lg:grid-cols-2 bg-slate-50" },
      // Left brand panel
      React.createElement("div", { className: "relative hidden lg:flex flex-col justify-between p-12 bg-navy overflow-hidden" },
        React.createElement("div", { className: "absolute inset-0 opacity-[0.07]", style: {
          backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "22px 22px" } }),
        React.createElement("div", { className: "absolute -right-24 -top-24 w-96 h-96 rounded-full bg-brand/20 blur-3xl" }),
        React.createElement("div", { className: "relative" }, React.createElement(Logo, { light: true, size: 48 })),
        React.createElement("div", { className: "relative max-w-md" },
          React.createElement("h2", { className: "text-3xl font-semibold text-white leading-tight tracking-tight" },
            "Conhecimento de TI que ", React.createElement("span", { className: "text-brand-200" }, "não se perde"), "."),
          React.createElement("p", { className: "text-slate-300 mt-4 leading-relaxed" },
            "Centralize chamados, problemas e soluções da TechFlow Soluções. Encontre respostas com busca inteligente e mantenha a operação logística rodando."),
          React.createElement("div", { className: "flex items-center gap-6 mt-8 text-slate-400 text-sm" },
            React.createElement("div", null, React.createElement("div", { className: "text-2xl font-semibold text-white" }, "248"), "soluções"),
            React.createElement("div", { className: "w-px h-8 bg-white/15" }),
            React.createElement("div", null, React.createElement("div", { className: "text-2xl font-semibold text-white" }, "1.4k"), "chamados"),
            React.createElement("div", { className: "w-px h-8 bg-white/15" }),
            React.createElement("div", null, React.createElement("div", { className: "text-2xl font-semibold text-white" }, "12"), "técnicos"))),
        React.createElement("div", { className: "relative text-xs text-slate-500" }, "© 2026 TechFlow Soluções Ltda. · Logística inteligente")),

      // Right form
      React.createElement("div", { className: "flex items-center justify-center p-6 sm:p-12" },
        React.createElement("div", { className: "w-full max-w-sm" },
          React.createElement("div", { className: "lg:hidden mb-8 flex justify-center" }, React.createElement(Logo, { size: 48 })),
          React.createElement("h1", { className: "text-2xl font-semibold text-navy tracking-tight" }, "Bem-vindo de volta"),
          React.createElement("p", { className: "text-slate-500 mt-1" }, "Entre com suas credenciais para acessar o SGC."),
          React.createElement("form", { onSubmit: submit, className: "mt-8 space-y-4" },
            React.createElement(Field, { label: "E-mail corporativo" },
              React.createElement("div", { className: "relative" },
                React.createElement(Icon, { name: "mail", size: 17, className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" }),
                React.createElement("input", { type: "email", required: true, value: email, onChange: e => setEmail(e.target.value),
                  className: "w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3.5 py-2.5 text-sm focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none",
                  placeholder: "voce@techflow.com.br" }))),
            React.createElement(Field, { label: "Senha" },
              React.createElement("div", { className: "relative" },
                React.createElement(Icon, { name: "lock", size: 17, className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" }),
                React.createElement("input", { type: show ? "text" : "password", required: true, value: senha, onChange: e => setSenha(e.target.value),
                  className: "w-full rounded-lg border border-slate-300 bg-white pl-10 pr-10 py-2.5 text-sm focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none",
                  placeholder: "••••••••" }),
                React.createElement("button", { type: "button", onClick: () => setShow(s => !s),
                  className: "absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600" },
                  React.createElement(Icon, { name: "eye", size: 17 })))),
            React.createElement("div", { className: "flex items-center justify-between text-sm" },
              React.createElement("label", { className: "flex items-center gap-2 text-slate-500 cursor-pointer" },
                React.createElement("input", { type: "checkbox", className: "rounded border-slate-300 text-brand focus:ring-brand/30" }), "Lembrar-me"),
              React.createElement("a", { href: "#", onClick: e => e.preventDefault(), className: "text-brand font-medium hover:text-brand-600" }, "Esqueci minha senha")),
            React.createElement(Button, { type: "submit", size: "lg", className: "w-full mt-2" }, "Entrar",
              React.createElement(Icon, { name: "arrowRight", size: 17 }))),
          React.createElement("p", { className: "text-xs text-slate-400 text-center mt-6" }, "Acesso restrito à equipe de TI · TechFlow Soluções Ltda."))));
  }

  // ---------------- DASHBOARD ----------------
  function Dashboard({ store, go }) {
    const { chamados, problemas, solucoes, seedCharts } = store;
    const abertos = chamados.filter(c => c.status !== "Resolvido").length;
    const resolvidosMes = chamados.filter(c => c.status === "Resolvido" && c.data.startsWith("2026-05")).length;
    const recentes = [...chamados].sort((a, b) => b.data.localeCompare(a.data)).slice(0, 5);

    return React.createElement("div", null,
      window.PageHeader({ title: "Dashboard", subtitle: "Visão geral do suporte de TI · TechFlow Soluções" }),
      // stat cards
      React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4" },
        React.createElement(StatCard, { label: "Problemas cadastrados", value: problemas.length, icon: "bug", accent: "navy", trend: "+3 este mês" }),
        React.createElement(StatCard, { label: "Chamados abertos", value: abertos, icon: "ticket", accent: "amber" }),
        React.createElement(StatCard, { label: "Resolvidos em maio", value: resolvidosMes, icon: "checkCircle", accent: "emerald", trend: "+18% vs. abril" }),
        React.createElement(StatCard, { label: "Soluções na base", value: solucoes.length, icon: "lightbulb", accent: "brand" })),

      // charts
      React.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4" },
        React.createElement(Card, null,
          React.createElement("div", { className: "flex items-center justify-between mb-1" },
            React.createElement("h3", { className: "font-semibold text-navy" }, "Problemas por categoria"),
            React.createElement(Icon, { name: "barChart", size: 18, className: "text-slate-300" })),
          React.createElement("p", { className: "text-sm text-slate-400 mb-2" }, "Distribuição acumulada"),
          React.createElement(BarChart, { data: seedCharts.problemasPorCategoria })),
        React.createElement(Card, null,
          React.createElement("div", { className: "flex items-center justify-between mb-1" },
            React.createElement("h3", { className: "font-semibold text-navy" }, "Evolução de chamados"),
            React.createElement(Icon, { name: "trending", size: 18, className: "text-slate-300" })),
          React.createElement("p", { className: "text-sm text-slate-400 mb-2" }, "Últimos 6 meses"),
          React.createElement(LineChart, { data: seedCharts.chamadosPorMes }))),

      // recent table
      React.createElement(Card, { className: "mt-4", padding: "p-0" },
        React.createElement("div", { className: "flex items-center justify-between px-5 py-4 border-b border-slate-100" },
          React.createElement("h3", { className: "font-semibold text-navy" }, "Últimos chamados registrados"),
          React.createElement("button", { onClick: () => go("chamados"), className: "text-sm font-medium text-brand hover:text-brand-600 inline-flex items-center gap-1" },
            "Ver todos", React.createElement(Icon, { name: "arrowRight", size: 14 }))),
        React.createElement("div", { className: "overflow-x-auto" },
          React.createElement("table", { className: "w-full text-sm" },
            React.createElement("thead", null,
              React.createElement("tr", { className: "text-left text-xs uppercase tracking-wide text-slate-400 border-b border-slate-100" },
                ["Título", "Técnico", "Status", "Prioridade", "Data"].map((h, i) =>
                  React.createElement("th", { key: i, className: "font-medium px-5 py-3" }, h)))),
            React.createElement("tbody", { className: "divide-y divide-slate-50" },
              recentes.map(c =>
                React.createElement("tr", { key: c.id, className: "hover:bg-slate-50/60 transition-colors" },
                  React.createElement("td", { className: "px-5 py-3.5" },
                    React.createElement("div", { className: "font-medium text-slate-800" }, c.titulo),
                    React.createElement("div", { className: "text-xs text-slate-400" }, "#" + c.id)),
                  React.createElement("td", { className: "px-5 py-3.5 text-slate-600 whitespace-nowrap" }, c.tecnico),
                  React.createElement("td", { className: "px-5 py-3.5" }, React.createElement(StatusBadge, { value: c.status })),
                  React.createElement("td", { className: "px-5 py-3.5" }, React.createElement(PriorityBadge, { value: c.prioridade })),
                  React.createElement("td", { className: "px-5 py-3.5 text-slate-500 whitespace-nowrap" }, fmt(c.data))))))))
    );
  }

  Object.assign(window, { Login, Dashboard });
})();
