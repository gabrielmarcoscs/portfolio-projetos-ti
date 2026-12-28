'use strict';

const projects = [
  {
    "id": "bipagem",
    "area": "ERP e integrações",
    "type": "Ambiente de teste",
    "title": "Alteração de pedidos após a bipagem",
    "description": "Inclusão e troca de produtos no Sankhya com aproveitamento das leituras já feitas.",
    "context": "Quando o cliente pede uma troca no caixa, a equipe precisa atualizar o pedido e conferir o novo item. Antes, isso exigia cancelar a conferência e bipar todos os produtos novamente.",
    "approach": "Desenvolvi uma ação para incluir ou substituir um item no pedido, preservando as leituras válidas dos produtos que permanecem na conferência.",
    "deliverable": "Protótipo com componentes em JavaScript e Java para alteração de itens e proteção das leituras já realizadas.",
    "tools": "Sankhya · JavaScript · Java · Gradle",
    "example": "O pedido tem dois frascos de fluido e um filtro já conferidos. O cliente troca o filtro. A equipe mantém as duas leituras do fluido e precisa bipar somente o novo filtro."
  },
  {
    "id": "jornada",
    "area": "Dados e relatórios",
    "type": "Relatório",
    "title": "Jornada do vendedor externo",
    "description": "Relatório em SQL e Excel para consultar entrada, intervalo e saída por vendedor e período.",
    "context": "A leitura da jornada dependia de identificar o vendedor e interpretar as datas corretamente.",
    "approach": "A consulta padroniza as datas dos filtros, aceita a seleção de um vendedor ou de todos e exibe o nome quando o código tem um cadastro inequívoco.",
    "deliverable": "Consulta SQL revisada e planilha com os horários de entrada, intervalo e saída.",
    "tools": "SQL · Excel",
    "example": "Filtrar a semana de 5 a 9 de outubro pelo código 123 retorna as jornadas desse vendedor, com o nome ao lado do código quando houver uma correspondência única."
  },
  {
    "id": "treinamento-copilot",
    "area": "IA aplicada",
    "type": "Capacitação",
    "title": "Treinamento de Copilot para vendas internas",
    "description": "Treinamento para organizar informações de ligações e revisar cotações com o Microsoft 365 Copilot.",
    "context": "O atendimento comercial precisava organizar as informações da ligação antes do repasse ao vendedor e revisar as cotações produzidas com apoio de IA.",
    "approach": "Criei um roteiro para separar o que o cliente confirmou das perguntas em aberto. Na cotação, o vendedor usa a tabela vigente do Sankhya e a ficha técnica do produto para revisar o rascunho do Copilot antes do envio.",
    "deliverable": "Roteiro de treinamento com prompts, mapa das telas do ERP e exercícios de triagem e cotação, preparado para aplicação com a equipe.",
    "tools": "Microsoft 365 Copilot · SharePoint · Sankhya · Excel",
    "example": "Uma oficina pede 12 litros de óleo 5W-30. A aprendiz registra o volume e a viscosidade, mas ainda precisa perguntar em qual veículo o óleo será usado. O vendedor recebe essa pendência junto com o pedido de cotação."
  },
  {
    "id": "plugins-ti",
    "area": "IA aplicada",
    "type": "Ferramenta local",
    "title": "Documentação e demonstrações com IA",
    "description": "Dois fluxos no Codex para documentar entregas de TI e preparar casos de teste demonstráveis.",
    "context": "Consultas SQL, planilhas e código precisam de contexto para que outra pessoa entenda a entrega e consiga conferir o comportamento esperado.",
    "approach": "Um fluxo orienta a escrita do case a partir dos arquivos de referência e sinaliza atribuições e resultados que dependem de confirmação. O outro define dados fictícios, regras do cenário e saídas esperadas para revisão.",
    "deliverable": "Dois plugins locais com instruções reutilizáveis, um para documentação e outro para demonstrações de ERP, SQL, inventário e painéis.",
    "tools": "Codex · Skills · Dados fictícios · Revisão humana",
    "example": "Na jornada comercial, uma demonstração usa três linhas fictícias: uma dentro do período para o vendedor selecionado, uma fora do período e uma de outro vendedor. O resultado esperado contém apenas a primeira linha."
  },
  {
    "id": "coletores",
    "area": "Operações de TI",
    "type": "Controle de ativos",
    "title": "Inventário de coletores",
    "description": "Controle de aquisição e distribuição de equipamentos por lote.",
    "context": "Cada coletor precisava ser relacionado a um patrimônio e a um destino.",
    "approach": "A planilha registra patrimônio, número de série, situação e destino, incluindo itens que aguardam confirmação.",
    "deliverable": "Planilhas de inventário e acompanhamento da distribuição.",
    "tools": "Excel · Gestão de ativos",
    "example": "O coletor de patrimônio DEMO-001 pode ser registrado no recebimento com destino pendente e receber a indicação de unidade após a confirmação da distribuição."
  },
  {
    "id": "parceiros",
    "area": "ERP e integrações",
    "type": "Estudo",
    "title": "Consulta de parceiros no Sankhya",
    "description": "Estudo de integração em Java para consultar parceiros em um ambiente de testes.",
    "context": "Era preciso praticar o fluxo de consulta ao ERP em um ambiente separado da produção.",
    "approach": "O roteiro descreve a ligação de uma API local em Java a um sandbox e os passos previstos para verificar a consulta.",
    "deliverable": "Descrição técnica do fluxo de consulta; código e registro de teste não estão disponíveis neste portfólio.",
    "tools": "Java · Maven · API · Sankhya"
  },
  {
    "id": "visitas",
    "area": "Dados e relatórios",
    "type": "Relatório",
    "title": "Agendamentos e visitas realizadas",
    "description": "Relatórios para acompanhar visitas planejadas e registradas pela equipe comercial.",
    "context": "Agendamentos e visitas realizadas respondem a perguntas diferentes sobre a rotina de campo.",
    "approach": "O material reúne os campos, filtros e consultas usados para analisar cada visão no MaxInsights.",
    "deliverable": "Documentação técnica dos relatórios.",
    "tools": "MaxInsights · SQL"
  },
  {
    "id": "desempenho",
    "area": "Dados e relatórios",
    "type": "Estudo",
    "title": "Desempenho de produtos",
    "description": "Análise de produto com filtros voltados à leitura comercial.",
    "context": "A área comercial precisa comparar o desempenho em recortes úteis para cada análise.",
    "approach": "O estudo organiza os recortes desejados, como período, vendedor e região, e prevê exportação para planilha.",
    "deliverable": "Registro da proposta de relatório; consulta executável não está disponível neste portfólio.",
    "tools": "MaxInsights · SQL · Excel"
  },
  {
    "id": "oportunidades",
    "area": "Dados e relatórios",
    "type": "Estudo",
    "title": "Oportunidades comerciais",
    "description": "Documentação de uma visão de oportunidades nos relatórios do MaxInsights.",
    "context": "O acompanhamento de oportunidades exige uma consulta e uma apresentação que facilitem a leitura pela área comercial.",
    "approach": "O material documenta a etapa de consulta, os filtros e a organização da apresentação no Designer.",
    "deliverable": "Registro da estrutura proposta para o relatório; consulta executável não está disponível neste portfólio.",
    "tools": "MaxInsights · SQL"
  },
  {
    "id": "carteira",
    "area": "Operações de TI",
    "type": "Protótipo",
    "title": "Painel da carteira de projetos",
    "description": "Acompanhamento de entregas, prazos e responsáveis em uma visão de gestão.",
    "context": "Projetos paralelos exigem visibilidade sobre entregas em risco ou bloqueadas.",
    "approach": "O painel propõe uma visão por entrega e um filtro para destacar itens que precisam de atenção.",
    "deliverable": "Protótipo navegável com dados ilustrativos.",
    "tools": "HTML · Painel · Gestão de projetos"
  },
  {
    "id": "reforma",
    "area": "Operações de TI",
    "type": "Proposta",
    "title": "Governança e reforma tributária",
    "description": "Projeto piloto para organizar a análise de cenários de preço e margem.",
    "context": "A avaliação de cenários exige reunir informações operacionais e contábeis para compará-las.",
    "approach": "A proposta usa uma base de referência, define entregas de validação e prevê conciliar divergências entre as áreas envolvidas.",
    "deliverable": "Painel ilustrativo e documentação das etapas.",
    "tools": "Governança de dados · Gestão de projetos"
  },
  {
    "id": "evolucao",
    "area": "Operações de TI",
    "type": "Análise",
    "title": "Evolução dos projetos de inovação",
    "description": "Comparação da evolução de iniciativas ao longo de diferentes anos.",
    "context": "A leitura isolada de cada iniciativa dificulta perceber como os projetos amadurecem.",
    "approach": "A análise compara o ponto de partida e os avanços descritos na documentação de cada exemplo.",
    "deliverable": "Resumo consolidado com os exemplos e as referências analisados.",
    "tools": "Análise documental · Gestão de projetos"
  },
  {
    "id": "java",
    "area": "Estudos e ferramentas",
    "type": "Estudo",
    "title": "Fundamentos de programação em Java",
    "description": "Exercícios de lógica e sintaxe para praticar Java no VS Code.",
    "context": "A trilha começou pela estrutura de programas simples e pela prática com exemplos curtos.",
    "approach": "Os exercícios abordam estrutura do programa, variáveis e tipos antes de tópicos mais avançados.",
    "deliverable": "Resumo de estudo com exemplos para revisão.",
    "tools": "Java · VS Code"
  }
];

const showcase = document.querySelector('#featured-list');
const catalog = document.querySelector('.catalog');
const filters = catalog.querySelector('.filters');
const search = catalog.querySelector('input');
const results = document.querySelector('#results');
const list = document.querySelector('#project-list');
const clear = catalog.querySelector('.clear');
const heading = document.querySelector('#work-title');
const toggle = document.querySelector('.catalog-toggle');
const dialog = document.querySelector('#project');
const menu = document.querySelector('#nav');
const menuButton = document.querySelector('.menu-button');
const areas = {
  'ERP e integrações': 'code',
  'Dados e relatórios': 'data',
  'IA aplicada': 'ai',
  'Operações de TI': 'monitor',
  'Estudos e ferramentas': 'folder'
};
let selectedArea = 'Todos';
let opener;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  svg.setAttribute('aria-hidden', 'true');
  use.setAttribute('href', '#' + name);
  svg.append(use);
  return svg;
}

function normalize(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('pt-BR');
}

function feature(project) {
  const article = element('article', '', 'feature');
  article.dataset.area = areas[project.area];
  const link = element('a');
  link.href = '#' + project.id;
  const cover = element('div', '', 'cover');
  const image = element('img');
  image.width = 830;
  image.height = 465;
  image.alt = '';
  image.src = 'assets/' + project.id + '.webp';
  cover.append(image);
  const content = element('div', '', 'feature-content');
  content.append(
    element('p', project.area, 'eyebrow'),
    element('h3', project.title),
    element('p', project.description),
    element('span', 'Ver projeto', 'view-case')
  );
  link.append(cover, content);
  article.append(link);
  return article;
}

function catalogRow(project) {
  const row = element('a', '', 'project-row');
  row.href = '#' + project.id;
  row.dataset.area = areas[project.area];
  const symbol = element('span', '', 'list-icon');
  symbol.append(icon(row.dataset.area));
  const name = element('div');
  name.append(element('h3', project.title), element('p', project.tools));
  const plus = element('span', '', 'row-plus');
  plus.setAttribute('aria-hidden', 'true');
  row.append(symbol, name, element('span', project.type, 'type'), plus);
  return row;
}

const index = projects.map(project => ({
  project,
  words: normalize(Object.values(project).join(' '))
}));

function renderCatalog() {
  const words = normalize(search.value).split(/\s+/).filter(Boolean);
  const matches = index.filter(entry =>
    (selectedArea === 'Todos' || entry.project.area === selectedArea) &&
    words.every(word => entry.words.includes(word))
  );
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.textContent === selectedArea));
  }
  list.replaceChildren(...matches.map(entry => catalogRow(entry.project)));
  results.textContent = matches.length
    ? matches.length + (matches.length === 1 ? ' projeto' : ' projetos')
    : 'Nenhum projeto encontrado. Tente outro termo ou área.';
  clear.hidden = matches.length > 0;
}

function setCatalog(showAll) {
  catalog.hidden = !showAll;
  showcase.hidden = showAll;
  heading.textContent = showAll ? 'Projetos e estudos' : 'Projetos em destaque';
  toggle.href = showAll ? '#destaques' : '#projetos';
  toggle.querySelector('span').textContent = showAll ? 'Ver destaques' : 'Ver todos os projetos';
}

function openProject(project) {
  dialog.dataset.area = areas[project.area];
  dialog.querySelector('.case-area').textContent = project.area + ' · ' + project.type;
  dialog.querySelector('#case-title').textContent = project.title;
  dialog.querySelector('.case-tools').textContent = project.tools;
  const body = dialog.querySelector('.case-body');
  body.replaceChildren();
  for (const [label, value] of [
    ['Contexto', project.context],
    ['Abordagem', project.approach],
    ['Entrega', project.deliverable],
    ['Exemplo ilustrativo', project.example]
  ]) {
    if (!value) continue;
    const section = element('section');
    if (label === 'Exemplo ilustrativo') section.className = 'case-example';
    section.append(element('h3', label), element('p', value));
    body.append(section);
  }
  if (project.id === 'plugins-ti') {
    const cover = element('div', '', 'cover');
    const img = element('img');
    img.alt = '';
    img.src = 'assets/plugins-ti.webp';
    cover.append(img);
    body.prepend(cover);
  }
  dialog.showModal();
  dialog.scrollTop = 0;
}

function showLocation() {
  const id = location.hash.slice(1);
  const project = projects.find(item => item.id === id);
  if (project) {
    openProject(project);
    return;
  }
  if (dialog.open) {
    dialog.close();
    opener?.focus({ preventScroll: true });
    opener = null;
    return;
  }
  if (id === 'projetos' || id === 'destaques') {
    setCatalog(id === 'projetos');
    document.querySelector('#destaques').scrollIntoView({block: 'start'});
  }
}

function closeProject() {
  if (history.state?.openedProject) {
    history.back();
  } else {
    history.replaceState(null, '', '#destaques');
    showLocation();
    document.querySelector('#destaques').scrollIntoView();
    heading.focus({ preventScroll: true });
  }
}

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

for (const area of ['Todos', ...Object.keys(areas)]) {
  const button = element('button', area, 'filter');
  button.type = 'button';
  button.addEventListener('click', () => {
    selectedArea = area;
    renderCatalog();
  });
  filters.append(button);
}
search.addEventListener('input', renderCatalog);
clear.addEventListener('click', () => {
  selectedArea = 'Todos';
  search.value = '';
  renderCatalog();
  search.focus();
});
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!menuButton.contains(event.target)) setMenu(false);
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const id = link.hash.slice(1);
  const project = projects.find(item => item.id === id);
  if (project) {
    event.preventDefault();
    opener = link;
    history.pushState({ openedProject: true }, '', link.hash);
    openProject(project);
  } else if (id === 'destaques' || id === 'projetos') {
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    showLocation();
    if (link === toggle) heading.focus({ preventScroll: true });
  }
});
dialog.querySelector('.close-case').addEventListener('click', closeProject);
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeProject();
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) closeProject();
});

showcase.replaceChildren(...projects.slice(0, 3).map(feature));
renderCatalog();
window.addEventListener('popstate', showLocation);
showLocation();

