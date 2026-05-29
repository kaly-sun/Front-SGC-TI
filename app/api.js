// ============================================================
// SGC – TechFlow :: Camada de API
// ============================================================
// INTEGRAÇÃO: defina BASE_URL com a URL do back-end.
// Enquanto estiver vazia, o sistema usa os dados mock de data.js.
// Todos os endpoints esperados estão documentados abaixo.
// ============================================================
window.SGC = window.SGC || {};

(function () {
  const BASE_URL = ""; // TODO: "https://api.sgctechflow.com.br"

  // Token JWT guardado após login
  let _token = localStorage.getItem("sgc_token") || "";
  const setToken = (t) => { _token = t; localStorage.setItem("sgc_token", t); };
  const clearToken = () => { _token = ""; localStorage.removeItem("sgc_token"); };

  async function req(method, path, body) {
    if (!BASE_URL) return null; // modo mock — cai no fallback
    const res = await fetch(BASE_URL + path, {
      method,
      headers: {
        "Content-Type": "application/json",
        ..._token ? { Authorization: "Bearer " + _token } : {},
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) throw new Error(await res.text());
    if (res.status === 204) return null;
    return res.json();
  }

  const seed = () => window.SGC.seed;

  window.SGC.api = {

    // ── AUTH ──────────────────────────────────────────────────
    // POST /auth/login   body: { email, senha }
    //   → { token: string, usuario: { id, nome, nivel } }
    async login(email, senha) {
      const data = await req("POST", "/auth/login", { email, senha });
      if (data) { setToken(data.token); return data.usuario; }
      // fallback mock
      return seed().tecnicos.find(t => t.email.toLowerCase() === email.toLowerCase())
        || seed().tecnicos[0];
    },

    logout() { clearToken(); },

    // ── CHAMADOS ──────────────────────────────────────────────
    // GET    /chamados          → Chamado[]
    // POST   /chamados          body: Chamado  → Chamado (com id gerado)
    // PUT    /chamados/:id      body: Chamado  → Chamado
    // DELETE /chamados/:id      → 204
    async getChamados() {
      return (await req("GET", "/chamados")) ?? seed().chamados;
    },
    async createChamado(chamado) {
      return (await req("POST", "/chamados", chamado))
        ?? { ...chamado, id: Math.max(0, ...seed().chamados.map(c => c.id)) + 1 };
    },
    async updateChamado(id, chamado) {
      await req("PUT", "/chamados/" + id, chamado);
    },
    async deleteChamado(id) {
      await req("DELETE", "/chamados/" + id);
    },

    // ── PROBLEMAS ─────────────────────────────────────────────
    // GET    /problemas         → Problema[]
    // POST   /problemas         body: Problema → Problema (com id)
    // PUT    /problemas/:id     body: Problema → Problema
    // DELETE /problemas/:id     → 204
    async getProblemas() {
      return (await req("GET", "/problemas")) ?? seed().problemas;
    },
    async createProblema(problema) {
      return (await req("POST", "/problemas", problema))
        ?? { ...problema, id: Math.max(0, ...seed().problemas.map(p => p.id)) + 1 };
    },
    async updateProblema(id, problema) {
      await req("PUT", "/problemas/" + id, problema);
    },
    async deleteProblema(id) {
      await req("DELETE", "/problemas/" + id);
    },

    // ── SOLUÇÕES ──────────────────────────────────────────────
    // GET    /solucoes          → Solucao[]
    // POST   /solucoes          body: Solucao  → Solucao (com id)
    // PUT    /solucoes/:id      body: Solucao  → Solucao
    // DELETE /solucoes/:id      → 204
    async getSolucoes() {
      return (await req("GET", "/solucoes")) ?? seed().solucoes;
    },
    async createSolucao(solucao) {
      return (await req("POST", "/solucoes", solucao))
        ?? { ...solucao, id: Math.max(8999, ...seed().solucoes.map(s => s.id)) + 1 };
    },
    async updateSolucao(id, solucao) {
      await req("PUT", "/solucoes/" + id, solucao);
    },
    async deleteSolucao(id) {
      await req("DELETE", "/solucoes/" + id);
    },

    // ── TÉCNICOS ──────────────────────────────────────────────
    // GET    /tecnicos          → Tecnico[]
    // POST   /tecnicos          body: Tecnico  → Tecnico (com id)
    // PUT    /tecnicos/:id      body: Tecnico  → Tecnico
    // DELETE /tecnicos/:id      → 204
    async getTecnicos() {
      return (await req("GET", "/tecnicos")) ?? seed().tecnicos;
    },
    async createTecnico(tecnico) {
      return (await req("POST", "/tecnicos", tecnico))
        ?? { ...tecnico, id: Math.max(0, ...seed().tecnicos.map(t => t.id)) + 1 };
    },
    async updateTecnico(id, tecnico) {
      await req("PUT", "/tecnicos/" + id, tecnico);
    },
    async deleteTecnico(id) {
      await req("DELETE", "/tecnicos/" + id);
    },

    // ── CATEGORIAS ────────────────────────────────────────────
    // GET    /categorias        → Categoria[]
    // POST   /categorias        body: Categoria → Categoria (com id)
    // PUT    /categorias/:id    body: Categoria → Categoria
    // DELETE /categorias/:id    → 204
    async getCategorias() {
      return (await req("GET", "/categorias")) ?? seed().categorias;
    },
    async createCategoria(categoria) {
      return (await req("POST", "/categorias", categoria))
        ?? { ...categoria, id: Math.max(0, ...seed().categorias.map(c => c.id)) + 1 };
    },
    async updateCategoria(id, categoria) {
      await req("PUT", "/categorias/" + id, categoria);
    },
    async deleteCategoria(id) {
      await req("DELETE", "/categorias/" + id);
    },

    // ── DASHBOARD ─────────────────────────────────────────────
    // GET /dashboard/charts
    //   → { problemasPorCategoria: [{categoria, total}], chamadosPorMes: [{mes, total}] }
    async getCharts() {
      return (await req("GET", "/dashboard/charts")) ?? {
        problemasPorCategoria: seed().problemasPorCategoria,
        chamadosPorMes:        seed().chamadosPorMes,
      };
    },
  };
})();
