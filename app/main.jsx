// ============================================================
// SGC – TechFlow :: App shell (state, routing, layout)
// ============================================================
(function () {
  const { useState, useEffect } = React;
  const { Sidebar, Header, Login, Dashboard, Chamados, Problemas, Solucoes, Base, Tecnicos, Categorias, NAV } = window;
  const seed = window.SGC.seed;
  const api  = window.SGC.api;

  const LS = "sgc_techflow_v1";

  function App() {
    const [authed, setAuthed]       = useState(() => localStorage.getItem(LS + "_auth") === "1");
    const [userName, setUserName]   = useState(() => localStorage.getItem(LS + "_user") || "Ana Costa");
    const [route, setRoute]         = useState(() => localStorage.getItem(LS + "_route") || "dashboard");
    const [drawer, setDrawer]       = useState(false);

    const [chamados, setChamados]     = useState(seed.chamados);
    const [problemas, setProblemas]   = useState(seed.problemas);
    const [solucoes, setSolucoes]     = useState(seed.solucoes);
    const [tecnicos, setTecnicos]     = useState(seed.tecnicos);
    const [categorias, setCategorias] = useState(seed.categorias);
    const [charts, setCharts]         = useState({
      problemasPorCategoria: seed.problemasPorCategoria,
      chamadosPorMes:        seed.chamadosPorMes,
    });

    // Carrega dados do back-end ao montar (substitui o mock se BASE_URL estiver configurada)
    useEffect(() => {
      Promise.all([
        api.getChamados().then(setChamados).catch(() => {}),
        api.getProblemas().then(setProblemas).catch(() => {}),
        api.getSolucoes().then(setSolucoes).catch(() => {}),
        api.getTecnicos().then(setTecnicos).catch(() => {}),
        api.getCategorias().then(setCategorias).catch(() => {}),
        api.getCharts().then(setCharts).catch(() => {}),
      ]);
    }, []);

    useEffect(() => { localStorage.setItem(LS + "_route", route); }, [route]);

    const user = tecnicos.find(t => t.nome === userName) || { nome: userName, nivel: "Admin" };

    const login = async (email, senha) => {
      const u = await api.login(email, senha);
      const name = u ? u.nome : "Ana Costa";
      setUserName(name);
      localStorage.setItem(LS + "_user", name);
      localStorage.setItem(LS + "_auth", "1");
      setAuthed(true);
    };

    const logout = () => {
      api.logout();
      localStorage.removeItem(LS + "_auth");
      setAuthed(false);
    };

    if (!authed) return React.createElement(Login, { onLogin: login });

    const store = {
      chamados, setChamados, problemas, setProblemas, solucoes, setSolucoes,
      tecnicos, setTecnicos, categorias, setCategorias, seedCharts: charts,
      api,
    };
    const go = (r) => { setRoute(r); window.scrollTo(0, 0); };

    const screens = {
      dashboard: () => React.createElement(Dashboard, { store, go }),
      chamados:  () => React.createElement(Chamados,  { store }),
      problemas: () => React.createElement(Problemas, { store }),
      solucoes:  () => React.createElement(Solucoes,  { store }),
      base:      () => React.createElement(Base,      { store }),
      tecnicos:  () => React.createElement(Tecnicos,  { store }),
      categorias:() => React.createElement(Categorias,{ store }),
    };
    const navLabel = (NAV.find(n => n.id === route) || {}).label || "";

    return React.createElement("div", { className: "flex min-h-screen bg-slate-50" },
      React.createElement(Sidebar, { route, onNavigate: go, open: drawer, onClose: () => setDrawer(false) }),
      React.createElement("div", { className: "flex-1 min-w-0 flex flex-col" },
        React.createElement(Header, { user, onLogout: logout, onMenu: () => setDrawer(true), title: navLabel }),
        React.createElement("main", { className: "flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1500px] w-full mx-auto" },
          (screens[route] || screens.dashboard)())));
  }

  ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
})();
