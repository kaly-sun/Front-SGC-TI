// ============================================================
// SGC – TechFlow :: UI primitives + global chrome
// ============================================================
(function () {
  const { useState, useEffect, useRef } = React;
  const Icon = window.Icon;

  // ---------- Button ----------
  function Button({ variant = "primary", size = "md", icon, children, className = "", ...rest }) {
    const base = "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap";
    const sizes = { sm: "text-[13px] px-3 py-1.5", md: "text-sm px-4 py-2.5", lg: "text-base px-5 py-3" };
    const variants = {
      primary: "bg-brand text-white hover:bg-brand-600 shadow-sm shadow-brand/20",
      navy: "bg-navy text-white hover:bg-navy-700 shadow-sm",
      ghost: "bg-transparent text-slate-600 hover:bg-slate-100",
      outline: "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50",
      danger: "bg-white text-red-600 border border-red-200 hover:bg-red-50",
      subtle: "bg-slate-100 text-slate-700 hover:bg-slate-200",
    };
    return React.createElement("button", { className: `${base} ${sizes[size]} ${variants[variant]} ${className}`, ...rest },
      icon ? React.createElement(Icon, { name: icon, size: size === "sm" ? 15 : 17 }) : null,
      children
    );
  }

  // ---------- Icon button ----------
  function IconButton({ name, title, onClick, tone = "slate" }) {
    const tones = {
      slate: "text-slate-400 hover:text-slate-700 hover:bg-slate-100",
      brand: "text-slate-400 hover:text-brand hover:bg-brand/10",
      danger: "text-slate-400 hover:text-red-600 hover:bg-red-50",
    };
    return React.createElement("button", {
      title, onClick, className: `inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors ${tones[tone]}`,
    }, React.createElement(Icon, { name, size: 16 }));
  }

  // ---------- Badges ----------
  const STATUS = {
    "Aberto":       { cls: "bg-red-50 text-red-700 ring-red-600/20",      dot: "bg-red-500" },
    "Em andamento": { cls: "bg-amber-50 text-amber-700 ring-amber-600/20", dot: "bg-amber-500" },
    "Resolvido":    { cls: "bg-emerald-50 text-emerald-700 ring-emerald-600/20", dot: "bg-emerald-500" },
  };
  const PRIO = {
    "Alta":  "bg-red-50 text-red-700 ring-red-600/20",
    "Média": "bg-orange-50 text-orange-700 ring-orange-600/20",
    "Baixa": "bg-slate-100 text-slate-600 ring-slate-500/20",
  };
  function StatusBadge({ value }) {
    const s = STATUS[value] || STATUS["Aberto"];
    return React.createElement("span", { className: `inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${s.cls}` },
      React.createElement("span", { className: `w-1.5 h-1.5 rounded-full ${s.dot}` }), value);
  }
  function PriorityBadge({ value }) {
    return React.createElement("span", { className: `inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${PRIO[value] || PRIO["Baixa"]}` }, value);
  }
  function CategoryBadge({ value }) {
    const colors = {
      "Rede": "bg-sky-50 text-sky-700 ring-sky-600/20",
      "Hardware": "bg-violet-50 text-violet-700 ring-violet-600/20",
      "Software": "bg-indigo-50 text-indigo-700 ring-indigo-600/20",
      "Acesso": "bg-teal-50 text-teal-700 ring-teal-600/20",
      "Outros": "bg-slate-100 text-slate-600 ring-slate-500/20",
    };
    return React.createElement("span", { className: `inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${colors[value] || colors["Outros"]}` }, value);
  }
  function LevelBadge({ value }) {
    const cls = value === "Admin" ? "bg-navy/10 text-navy ring-navy/20" : "bg-slate-100 text-slate-600 ring-slate-500/20";
    return React.createElement("span", { className: `inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${cls}` },
      value === "Admin" ? React.createElement(Icon, { name: "shield", size: 12 }) : null, value);
  }

  // ---------- Modal ----------
  function Modal({ open, onClose, title, subtitle, children, footer, width = "max-w-lg" }) {
    useEffect(() => {
      if (!open) return;
      const onKey = (e) => { if (e.key === "Escape") onClose(); };
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
      return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
    }, [open]);
    if (!open) return null;
    return React.createElement("div", { className: "fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 overflow-y-auto" },
      React.createElement("div", { className: "fixed inset-0 bg-navy/40 backdrop-blur-sm animate-[fadeIn_.15s_ease]", onClick: onClose }),
      React.createElement("div", { className: `relative w-full ${width} my-8 bg-white rounded-2xl shadow-2xl ring-1 ring-slate-900/5 animate-[pop_.18s_ease]` },
        React.createElement("div", { className: "flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-slate-100" },
          React.createElement("div", null,
            React.createElement("h3", { className: "text-lg font-semibold text-navy" }, title),
            subtitle ? React.createElement("p", { className: "text-sm text-slate-500 mt-0.5" }, subtitle) : null),
          React.createElement(IconButton, { name: "x", title: "Fechar", onClick: onClose })),
        React.createElement("div", { className: "px-6 py-5" }, children),
        footer ? React.createElement("div", { className: "flex items-center justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50/60 rounded-b-2xl" }, footer) : null
      )
    );
  }

  // ---------- Form fields ----------
  function Field({ label, children, hint }) {
    return React.createElement("label", { className: "block" },
      React.createElement("span", { className: "block text-[13px] font-medium text-slate-700 mb-1.5" }, label),
      children,
      hint ? React.createElement("span", { className: "block text-xs text-slate-400 mt-1" }, hint) : null);
  }
  const inputCls = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none transition";
  function Input(props) { return React.createElement("input", { className: inputCls, ...props }); }
  function Textarea(props) { return React.createElement("textarea", { className: inputCls + " resize-y min-h-[90px] leading-relaxed", ...props }); }
  function Select({ children, ...rest }) {
    return React.createElement("div", { className: "relative" },
      React.createElement("select", { className: inputCls + " appearance-none pr-9 cursor-pointer", ...rest }, children),
      React.createElement(Icon, { name: "chevronDown", size: 16, className: "absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" }));
  }

  // ---------- Card shell ----------
  function Card({ children, className = "", padding = "p-5" }) {
    return React.createElement("div", { className: `bg-white rounded-xl ring-1 ring-slate-900/5 shadow-sm ${padding} ${className}` }, children);
  }

  // ---------- Page header ----------
  function PageHeader({ title, subtitle, actions }) {
    return React.createElement("div", { className: "flex flex-wrap items-end justify-between gap-4 mb-6" },
      React.createElement("div", null,
        React.createElement("h1", { className: "text-2xl font-semibold text-navy tracking-tight" }, title),
        subtitle ? React.createElement("p", { className: "text-slate-500 mt-1" }, subtitle) : null),
      actions ? React.createElement("div", { className: "flex items-center gap-2" }, actions) : null);
  }

  // ---------- Empty state ----------
  function Empty({ icon = "search", title, hint }) {
    return React.createElement("div", { className: "flex flex-col items-center justify-center text-center py-16 px-6" },
      React.createElement("div", { className: "w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3" },
        React.createElement(Icon, { name: icon, size: 22 })),
      React.createElement("p", { className: "text-slate-700 font-medium" }, title),
      hint ? React.createElement("p", { className: "text-sm text-slate-400 mt-1 max-w-xs" }, hint) : null);
  }

  // ---------- Logo ----------
  function Logo({ size = 40, light = false }) {
    return React.createElement("div", { className: "flex items-center gap-3" },
      React.createElement("div", {
        className: `flex items-center justify-center rounded-full font-bold tracking-tight shadow-sm ${light ? "bg-white text-navy" : "bg-navy text-white"}`,
        style: { width: size, height: size, fontSize: size * 0.36 },
      }, "TF"),
      React.createElement("div", { className: "leading-tight" },
        React.createElement("div", { className: `font-semibold ${light ? "text-white" : "text-navy"}` }, "SGC"),
        React.createElement("div", { className: `text-[11px] ${light ? "text-white/70" : "text-slate-400"} -mt-0.5` }, "TechFlow")));
  }

  // ---------- Sidebar ----------
  const NAV = [
    { id: "dashboard",  label: "Dashboard",            icon: "dashboard" },
    { id: "chamados",   label: "Chamados",             icon: "ticket" },
    { id: "problemas",  label: "Problemas",            icon: "bug" },
    { id: "solucoes",   label: "Soluções",             icon: "lightbulb" },
    { id: "base",       label: "Base de Conhecimento", icon: "book" },
    { id: "tecnicos",   label: "Técnicos",             icon: "users" },
    { id: "categorias", label: "Categorias",           icon: "tag" },
  ];
  function Sidebar({ route, onNavigate, open, onClose }) {
    const item = (n) => {
      const active = route === n.id;
      return React.createElement("button", {
        key: n.id, onClick: () => { onNavigate(n.id); onClose && onClose(); },
        className: `group w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
          active ? "bg-brand/15 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"}`,
      },
        React.createElement("span", { className: active ? "text-brand-200" : "text-slate-400 group-hover:text-slate-200" },
          React.createElement(Icon, { name: n.icon, size: 19 })),
        React.createElement("span", null, n.label),
        active ? React.createElement("span", { className: "ml-auto w-1.5 h-1.5 rounded-full bg-brand" }) : null);
    };
    const panel = React.createElement("aside", {
      className: "flex flex-col w-64 shrink-0 bg-navy h-full",
    },
      React.createElement("div", { className: "px-5 h-16 flex items-center border-b border-white/10" }, React.createElement(Logo, { light: true })),
      React.createElement("nav", { className: "flex-1 px-3 py-4 space-y-1 overflow-y-auto" }, NAV.map(item)),
      React.createElement("div", { className: "px-3 pb-4" },
        React.createElement("div", { className: "rounded-xl bg-white/5 p-4 text-slate-300" },
          React.createElement("div", { className: "flex items-center gap-2 text-white text-sm font-medium" },
            React.createElement(Icon, { name: "sparkles", size: 16, className: "text-brand-200" }), "Busca com IA"),
          React.createElement("p", { className: "text-xs text-slate-400 mt-1.5 leading-relaxed" }, "Descreva um problema e a IA encontra soluções na base."),
          React.createElement("button", { onClick: () => { onNavigate("base"); onClose && onClose(); },
            className: "mt-3 w-full text-xs font-medium text-brand-200 hover:text-white inline-flex items-center gap-1" },
            "Abrir base", React.createElement(Icon, { name: "arrowRight", size: 13 })))));

    return React.createElement(React.Fragment, null,
      // desktop
      React.createElement("div", { className: "hidden lg:flex h-screen sticky top-0" }, panel),
      // mobile drawer
      open ? React.createElement("div", { className: "lg:hidden fixed inset-0 z-40" },
        React.createElement("div", { className: "absolute inset-0 bg-navy/50 backdrop-blur-sm", onClick: onClose }),
        React.createElement("div", { className: "absolute left-0 top-0 h-full animate-[slideIn_.2s_ease]" }, panel)) : null);
  }

  // ---------- Header ----------
  function Header({ user, onLogout, onMenu, title }) {
    return React.createElement("header", { className: "sticky top-0 z-30 h-16 bg-white/80 backdrop-blur border-b border-slate-200 flex items-center gap-3 px-4 sm:px-6" },
      React.createElement("button", { onClick: onMenu, className: "lg:hidden text-slate-500 p-2 -ml-2" }, React.createElement(Icon, { name: "menu", size: 22 })),
      React.createElement("div", { className: "hidden sm:block text-sm text-slate-400" }, title),
      React.createElement("div", { className: "ml-auto flex items-center gap-3" },
        React.createElement("div", { className: "text-right leading-tight hidden sm:block" },
          React.createElement("div", { className: "text-sm font-medium text-slate-800" }, user.nome),
          React.createElement("div", { className: "text-xs text-slate-400" }, user.nivel + " · TI")),
        React.createElement("div", { className: "w-9 h-9 rounded-full bg-navy text-white flex items-center justify-center text-sm font-semibold" },
          user.nome.split(" ").map(p => p[0]).slice(0,2).join("")),
        React.createElement(IconButton, { name: "logout", title: "Sair", onClick: onLogout })));
  }

  // ---------- Stat card ----------
  function StatCard({ label, value, icon, accent = "brand", trend }) {
    const accents = {
      brand: "bg-brand/10 text-brand", navy: "bg-navy/10 text-navy",
      emerald: "bg-emerald-50 text-emerald-600", amber: "bg-amber-50 text-amber-600",
    };
    return React.createElement(Card, { className: "relative overflow-hidden" },
      React.createElement("div", { className: "flex items-start justify-between" },
        React.createElement("div", null,
          React.createElement("div", { className: "text-sm text-slate-500 font-medium" }, label),
          React.createElement("div", { className: "text-3xl font-semibold text-navy mt-2 tracking-tight" }, value),
          trend ? React.createElement("div", { className: "mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-600" },
            React.createElement(Icon, { name: "trending", size: 13 }), trend) : null),
        React.createElement("div", { className: `w-11 h-11 rounded-xl flex items-center justify-center ${accents[accent]}` },
          React.createElement(Icon, { name: icon, size: 20 }))));
  }

  // ---------- Bar chart ----------
  function BarChart({ data }) {
    const max = Math.max(...data.map(d => d.total));
    return React.createElement("div", { className: "flex items-end gap-4 h-52 pt-4" },
      data.map((d, i) =>
        React.createElement("div", { key: i, className: "flex-1 flex flex-col items-center gap-2 group" },
          React.createElement("div", { className: "w-full flex-1 flex items-end" },
            React.createElement("div", {
              className: "w-full rounded-t-md bg-gradient-to-t from-navy to-brand transition-all duration-500 group-hover:opacity-90 relative",
              style: { height: `${(d.total / max) * 100}%` },
            },
              React.createElement("span", { className: "absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-semibold text-navy" }, d.total))),
          React.createElement("span", { className: "text-xs text-slate-500 font-medium" }, d.categoria))));
  }

  // ---------- Line chart (SVG) ----------
  function LineChart({ data }) {
    const W = 520, H = 180, pad = 28;
    const max = Math.max(...data.map(d => d.total)) * 1.15;
    const min = Math.min(...data.map(d => d.total)) * 0.8;
    const x = (i) => pad + (i * (W - pad * 2)) / (data.length - 1);
    const y = (v) => H - pad - ((v - min) / (max - min)) * (H - pad * 2);
    const pts = data.map((d, i) => [x(i), y(d.total)]);
    const path = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    const area = path + ` L ${x(data.length - 1)} ${H - pad} L ${x(0)} ${H - pad} Z`;
    return React.createElement("svg", { viewBox: `0 0 ${W} ${H}`, className: "w-full", style: { height: 200 } },
      React.createElement("defs", null,
        React.createElement("linearGradient", { id: "lcg", x1: 0, y1: 0, x2: 0, y2: 1 },
          React.createElement("stop", { offset: "0%", stopColor: "#3B82F6", stopOpacity: 0.25 }),
          React.createElement("stop", { offset: "100%", stopColor: "#3B82F6", stopOpacity: 0 }))),
      [0, 0.5, 1].map((t, i) => {
        const yy = pad + t * (H - pad * 2);
        return React.createElement("line", { key: i, x1: pad, y1: yy, x2: W - pad, y2: yy, stroke: "#E2E8F0", strokeWidth: 1 });
      }),
      React.createElement("path", { d: area, fill: "url(#lcg)" }),
      React.createElement("path", { d: path, fill: "none", stroke: "#3B82F6", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" }),
      pts.map((p, i) => React.createElement("circle", { key: i, cx: p[0], cy: p[1], r: 3.5, fill: "#fff", stroke: "#3B82F6", strokeWidth: 2 })),
      data.map((d, i) => React.createElement("text", { key: "t" + i, x: x(i), y: H - 8, textAnchor: "middle", fontSize: 11, fill: "#94A3B8" }, d.mes)));
  }

  Object.assign(window, {
    Button, IconButton, StatusBadge, PriorityBadge, CategoryBadge, LevelBadge,
    Modal, Field, Input, Textarea, Select, Card, PageHeader, Empty, Logo,
    Sidebar, Header, StatCard, BarChart, LineChart, NAV,
  });
})();
