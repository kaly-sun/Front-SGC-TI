// ============================================================
// SGC – TechFlow :: Mock data layer
// ============================================================
window.SGC = window.SGC || {};

(function () {
  const tecnicos = [
    { id: 1, nome: "João Silva",  email: "joao.silva@techflow.com.br",  nivel: "Admin",       cadastro: "2024-02-12" },
    { id: 2, nome: "Maria Souza", email: "maria.souza@techflow.com.br", nivel: "Colaborador", cadastro: "2024-05-03" },
    { id: 3, nome: "Pedro Lima",  email: "pedro.lima@techflow.com.br",  nivel: "Colaborador", cadastro: "2024-08-21" },
    { id: 4, nome: "Ana Costa",   email: "ana.costa@techflow.com.br",   nivel: "Admin",       cadastro: "2025-01-09" },
  ];

  const categorias = [
    { id: 1, nome: "Rede",     descricao: "Conectividade, Wi-Fi, switches, links de internet e VPN." },
    { id: 2, nome: "Hardware", descricao: "Computadores, impressoras, coletores e periféricos físicos." },
    { id: 3, nome: "Software", descricao: "Sistemas internos (WMS/ERP), aplicativos e licenças." },
    { id: 4, nome: "Acesso",   descricao: "Permissões, contas de usuário, senhas e autenticação." },
    { id: 5, nome: "Outros",   descricao: "Solicitações que não se enquadram nas demais categorias." },
  ];

  const problemas = [
    { id: 1, titulo: "Lentidão no Wi-Fi do galpão de expedição", categoria: "Rede", tecnico: "João Silva", data: "2026-04-18",
      descricao: "Coletores de código de barras perdem conexão de forma intermitente no setor de expedição, atrasando o faturamento de cargas. Sinal cai principalmente nos horários de pico (14h–17h)." },
    { id: 2, titulo: "Impressora térmica de etiquetas não imprime", categoria: "Hardware", tecnico: "Maria Souza", data: "2026-04-22",
      descricao: "Impressora Zebra ZT411 da doca 3 recebe o job mas não imprime; LED de status pisca em vermelho. Etiquetas saem em branco quando força a impressão pelo painel." },
    { id: 3, titulo: "WMS trava ao gerar relatório de inventário", categoria: "Software", tecnico: "Pedro Lima", data: "2026-05-02",
      descricao: "Ao gerar o relatório de inventário cíclico com mais de 10 mil SKUs, o módulo de relatórios do WMS congela e o usuário precisa encerrar o processo manualmente." },
    { id: 4, titulo: "Usuário sem acesso ao módulo financeiro", categoria: "Acesso", tecnico: "Ana Costa", data: "2026-05-08",
      descricao: "Analista recém-transferido para o financeiro recebe erro 'permissão negada' ao abrir contas a pagar, mesmo após reset de senha." },
    { id: 5, titulo: "Computador do PCP não liga", categoria: "Hardware", tecnico: "João Silva", data: "2026-05-14",
      descricao: "Desktop Dell do planejamento (PCP) não dá sinal de vídeo ao ligar; ventoinhas giram por 2 segundos e desligam. Sem POST e sem beep." },
    { id: 6, titulo: "Outlook não sincroniza e-mails corporativos", categoria: "Software", tecnico: "Maria Souza", data: "2026-05-20",
      descricao: "Vários usuários relatam que o Outlook fica preso em 'Atualizando caixa de entrada' e não recebe novas mensagens, embora o webmail funcione normalmente." },
  ];

  const chamados = [
    { id: 101, problemaId: 1, titulo: "Coletores caindo na expedição", status: "Em andamento", prioridade: "Alta",  tecnico: "João Silva",  data: "2026-05-26",
      descricao: "Equipe da expedição não consegue bipar volumes; conexão dos coletores cai a cada poucos minutos." },
    { id: 102, problemaId: 2, titulo: "Etiquetas saindo em branco na doca 3", status: "Aberto", prioridade: "Alta", tecnico: "Maria Souza", data: "2026-05-27",
      descricao: "Impressora Zebra da doca 3 não imprime etiquetas de despacho; cargas paradas aguardando." },
    { id: 103, problemaId: 3, titulo: "Relatório de inventário travando", status: "Em andamento", prioridade: "Média", tecnico: "Pedro Lima", data: "2026-05-25",
      descricao: "Inventário cíclico mensal não conclui; WMS congela na geração do relatório." },
    { id: 104, problemaId: 4, titulo: "Acesso negado ao contas a pagar", status: "Resolvido", prioridade: "Média", tecnico: "Ana Costa", data: "2026-05-21",
      descricao: "Analista do financeiro sem permissão no módulo de contas a pagar." },
    { id: 105, problemaId: 5, titulo: "Desktop do PCP sem vídeo", status: "Aberto", prioridade: "Baixa", tecnico: "João Silva", data: "2026-05-27",
      descricao: "Máquina do planejamento não liga; provável falha de fonte ou memória." },
    { id: 106, problemaId: 6, titulo: "Outlook travado em atualização", status: "Em andamento", prioridade: "Média", tecnico: "Maria Souza", data: "2026-05-24",
      descricao: "Setor administrativo sem recebimento de e-mails no Outlook desde a manhã." },
    { id: 107, problemaId: 1, titulo: "Queda de sinal no mezanino", status: "Resolvido", prioridade: "Baixa", tecnico: "Pedro Lima", data: "2026-05-12",
      descricao: "Sinal fraco de Wi-Fi reportado no mezanino do estoque; reposicionado AP." },
    { id: 108, problemaId: 3, titulo: "Lentidão geral no WMS à tarde", status: "Resolvido", prioridade: "Alta", tecnico: "Ana Costa", data: "2026-05-09",
      descricao: "Usuários relatam lentidão no WMS no período da tarde; investigada carga do banco." },
  ];

  const solucoes = [
    { id: 9001, problemaId: 1, data: "2026-05-13",
      descricao: "Identificado canal Wi-Fi congestionado (canal 6) compartilhado com a operação vizinha. Reconfigurados os access points do galpão para canais 1 e 11 com largura de 20 MHz, adicionado um AP extra próximo às docas e habilitado band steering para 5 GHz. Atualizado o firmware das controladoras. Após o ajuste, a perda de pacotes caiu de 12% para menos de 1%.",
      resumoIA: "Congestionamento de canal Wi-Fi resolvido reconfigurando APs para canais 1/11, adicionando um AP nas docas e priorizando 5 GHz, eliminando a perda de pacotes." },
    { id: 9002, problemaId: 2, data: "2026-05-23",
      descricao: "O LED vermelho indicava cabeçote sujo e ribbon mal posicionado. Foi feita a limpeza do cabeçote térmico com caneta de limpeza, recolocação correta do ribbon e calibração de mídia pelo Zebra Setup Utilities. O driver foi reinstalado apontando para a porta USB correta. Impressão de teste validada com sucesso.",
      resumoIA: "Impressora Zebra restabelecida após limpeza do cabeçote, recolocação do ribbon, calibração de mídia e reinstalação do driver na porta correta." },
    { id: 9003, problemaId: 3, data: "2026-05-06",
      descricao: "O travamento ocorria por timeout de consulta no banco ao processar grandes volumes. Criados índices nas colunas de SKU e data de movimentação, ajustado o parâmetro de timeout do relatório para 180s e habilitada a paginação no módulo. Recomendado agendar o relatório completo fora do horário de pico via job noturno.",
      resumoIA: "Travamento do relatório de inventário eliminado com novos índices no banco, aumento do timeout, paginação e agendamento do relatório completo em horário noturno." },
    { id: 9004, problemaId: 4, data: "2026-05-21",
      descricao: "O usuário continuava vinculado ao grupo de permissões do setor anterior. Removido do grupo 'Operações' e incluído no grupo 'Financeiro - Contas a Pagar' no AD. Sincronizado o ERP e validado o acesso com o próprio usuário. Documentado o procedimento de troca de setor no checklist de RH/TI.",
      resumoIA: "Acesso liberado movendo o usuário do grupo de permissões antigo para o grupo do Financeiro no AD e sincronizando com o ERP." },
    { id: 9005, problemaId: 5, data: "2026-05-16",
      descricao: "Diagnóstico apontou fonte de alimentação defeituosa (sem 12V estável). Substituída a fonte por uma de 500W homologada, testado o POST e reassentados os módulos de memória por precaução. Máquina voltou a ligar normalmente e passou no teste de estresse de 30 minutos.",
      resumoIA: "Desktop do PCP recuperado com a troca da fonte de alimentação defeituosa e reassentamento das memórias; POST e teste de estresse aprovados." },
    { id: 9006, problemaId: 6, data: "2026-05-25",
      descricao: "O perfil OST estava corrompido após uma queda de conexão. Criado novo perfil do Outlook, reconstruído o arquivo OST e ajustado o modo cache para 3 meses. Verificada a conectividade com o servidor Exchange e aplicada atualização pendente do Office. Sincronização normalizada para todos os usuários afetados.",
      resumoIA: "Sincronização do Outlook normalizada recriando o perfil/OST corrompido, ajustando o modo cache e atualizando o Office." },
  ];

  // chart data
  const problemasPorCategoria = [
    { categoria: "Rede", total: 14 },
    { categoria: "Hardware", total: 22 },
    { categoria: "Software", total: 18 },
    { categoria: "Acesso", total: 9 },
    { categoria: "Outros", total: 5 },
  ];

  const chamadosPorMes = [
    { mes: "Dez", total: 38 },
    { mes: "Jan", total: 44 },
    { mes: "Fev", total: 41 },
    { mes: "Mar", total: 52 },
    { mes: "Abr", total: 47 },
    { mes: "Mai", total: 58 },
  ];

  window.SGC.seed = { tecnicos, categorias, problemas, chamados, solucoes, problemasPorCategoria, chamadosPorMes };

  // helpers
  window.SGC.fmtDate = function (iso) {
    if (!iso) return "—";
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
  };
})();
