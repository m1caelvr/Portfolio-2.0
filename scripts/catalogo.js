// Os nomes e caminhos das capturas preservam os arquivos do portfólio original.
const galeria = (pasta, arquivos) =>
  arquivos.map(([arquivo, legenda]) => ({
    src: 'assets/projects/' + pasta + '/' + arquivo,
    legenda,
  }));

const arte = (arquivo, legenda) => ({
  src: 'assets/projects/art/' + arquivo + '.svg',
  legenda: 'Ilustração conceitual · ' + legenda,
});

const projetos = [
  {
    id: 'bot-cef',
    nome: 'BOT_CEF',
    tipo: 'Solução prática',
    area: 'Automação de dados',
    grupos: ['Automação', 'Dados'],
    tom: 'cobre',
    selo: 'PDF → CSV',
    resumo: 'De ordens de serviço em PDF a um painel de indicadores.',
    contexto:
      'Informações distribuídas em ordens de serviço precisam ser reunidas para que possam ser consultadas em conjunto.',
    abordagem:
      'A automação em Python usa Selenium na coleta, extrai os campos dos PDFs e organiza os dados com Pandas. A saída em CSV alimenta um dashboard em Streamlit, com indicadores e filtros. O fluxo integra o GitHub Actions.',
    tecnologias: ['Python', 'Selenium', 'Pandas', 'CSV', 'GitHub Actions', 'Streamlit'],
    midia: [
      arte('bot-cef', 'Camadas de documentos que representam a extração e a organização dos dados.'),
    ],
    links: [['GitHub', 'https://github.com/m1caelvr/BOT_CEF']],
  },
  {
    id: 'cleansheets',
    nome: 'CleanSheets-Flet',
    tipo: 'Solução prática',
    area: 'Aplicação desktop',
    grupos: ['Desktop', 'Dados'],
    tom: 'salvia',
    selo: 'XLSX',
    resumo: 'Limpeza e seleção de colunas em planilhas de grande volume.',
    contexto:
      'Uma empresa no Recife precisava tratar planilhas extensas em sua rotina. Em um dos casos de uso, apenas 10 das 46 colunas eram relevantes.',
    abordagem:
      'A interface desktop em Flet reúne configurações e predefinições para repetir o tratamento. Pandas e OpenPyXL fazem a leitura e a organização das planilhas. Um dos arquivos processados tinha aproximadamente 58 mil registros.',
    tecnologias: ['Python', 'Flet', 'Pandas', 'OpenPyXL'],
    midia: galeria('cleansheets', [
      ['Capturar1.PNG', 'Visão geral do editor de planilhas'],
      ['Capturar.PNG', 'Seleção do arquivo de entrada'],
      ['Capturar2.PNG', 'Parâmetros de tratamento'],
      ['Capturar3.PNG', 'Seleção de planilhas'],
      ['Capturar4.PNG', 'Configurações do aplicativo'],
    ]),
    links: [['GitHub', 'https://github.com/m1caelvr/CleanSheets']],
  },
  {
    id: 'pgrs',
    nome: 'BOT_PGRS_TELEFONICA',
    tipo: 'Solução prática',
    area: 'Automação web',
    grupos: ['Automação'],
    tom: 'lilas',
    selo: 'RPA',
    resumo: 'Ciclos de execução para o preenchimento e o fechamento de relatórios PGRS.',
    contexto:
      'O preenchimento de relatórios PGRS envolve atividades recorrentes de navegação e registro em uma plataforma web.',
    abordagem:
      'O bot em Python usa Selenium para conduzir a navegação e gerenciar ciclos de execução. O fluxo com GitHub Actions utiliza variáveis de ambiente e secrets, com tratamento de falhas e estratégias de recuperação.',
    tecnologias: ['Python', 'Selenium', 'GitHub Actions'],
    midia: [arte('pgrs', 'Um ciclo de execução com um ponto de verificação.')],
    links: [['GitHub', 'https://github.com/m1caelvr/BOT_PGRS_TELEFONICA']],
  },
  {
    id: 'os-bot',
    nome: 'OS_BOT',
    tipo: 'Solução prática',
    area: 'Automação desktop',
    grupos: ['Automação', 'Desktop'],
    tom: 'azul',
    selo: 'DESKTOP',
    resumo: 'Uma interface para acompanhar o tratamento e a finalização de ordens de serviço.',
    contexto:
      'O tratamento de ordens de serviço combina leitura de arquivos, organização de dados e ações repetidas no desktop.',
    abordagem:
      'A aplicação usa pdfplumber para ler PDFs e PyAutoGUI para automatizar ações. A interface em Flet permite acompanhar o progresso do processamento.',
    tecnologias: ['Python', 'Flet', 'PyAutoGUI', 'pdfplumber'],
    midia: [arte('os-bot', 'Um terminal portátil representa o processamento local de arquivos.')],
    links: [['GitHub', 'https://github.com/m1caelvr/OS_BOT']],
  },
  {
    id: 'cpor',
    nome: 'CPOR — Controle de Acesso',
    tipo: 'Proposta de solução',
    area: 'Aplicação web',
    grupos: ['Web'],
    tom: 'salvia',
    selo: 'WEB',
    resumo: 'Uma proposta de registro digital de entradas e saídas de pessoas e veículos.',
    contexto:
      'A proposta explora como substituir registros manuais em uma organização militar por uma consulta organizada de movimentações.',
    abordagem:
      'A interface reúne cadastro e consulta de pessoas e veículos, acompanhamento de entradas e saídas e histórico por data.',
    tecnologias: [],
    midia: [arte('cpor', 'Linhas de um registro genérico de entradas e saídas.')],
    links: [],
  },
  {
    id: 'grshop',
    nome: 'GRshop',
    tipo: 'Freelance',
    area: 'E-commerce',
    grupos: ['Web'],
    tom: 'areia',
    selo: 'WEB',
    resumo: 'Modelo de loja de roupas para a web, desenvolvido como projeto freelance.',
    contexto: 'O projeto apresenta uma vitrine de roupas em um modelo de e-commerce.',
    abordagem:
      'As capturas originais mostram o catálogo e o carrinho em diferentes tamanhos de tela. A interface foi construída em HTML, CSS e JavaScript.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    midia: galeria('grshop', [
      ['imgDesktop.png', 'Catálogo de roupas no desktop'],
      ['desk1.png', 'Carrinho aberto ao lado do catálogo'],
      ['desk2.png', 'Detalhe do rodapé da loja'],
      ['mob1.png', 'Abertura da loja no celular'],
      ['mob2.png', 'Vitrine no celular'],
      ['mob3.png', 'Produto no catálogo móvel'],
      ['mob4.png', 'Rodapé na versão móvel'],
    ]),
    links: [
      ['Site · Vercel', 'https://grshop.vercel.app'],
      ['Site · Netlify', 'https://grcloset.netlify.app'],
      ['GitHub', 'https://github.com/m1caelvr/GRshop'],
    ],
  },
  {
    id: 'calendschool',
    nome: 'CalendSchool',
    tipo: 'Projeto escolar',
    area: 'Aplicação web',
    grupos: ['Web'],
    tom: 'azul',
    selo: 'AGENDA',
    resumo: 'Agenda web criada para a Escola Técnica Gil Rodrigues, em Jaboatão (PE).',
    contexto:
      'O projeto nasceu no contexto da escola técnica e organiza a consulta da agenda em uma interface web.',
    abordagem:
      'HTML, CSS, JavaScript e PHP compõem a aplicação. O desenvolvimento envolveu a metodologia Scrum. A galeria reúne telas de acesso, calendário e administração.',
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Scrum'],
    midia: galeria('calendschool', [
      ['d.png', 'Tela de acesso da agenda'],
      ['a.png', 'Painel de administração'],
      ['b.png', 'Calendário na versão desktop'],
      ['c.png', 'Vista da interface no desktop'],
      ['e.png', 'Aviso de indisponibilidade'],
      ['f.png', 'Calendário na versão móvel'],
      ['g.png', 'Painel na versão móvel'],
    ]),
    links: [['GitHub', 'https://github.com/m1caelvr/CalendSchool']],
  },
  {
    id: 'weightcalculator',
    nome: 'Weight Calculator',
    tipo: 'Estudo pessoal',
    area: 'Interface web',
    grupos: ['Web'],
    tom: 'ardosia',
    selo: 'WEB',
    resumo: 'Estudo de interface para uma calculadora de índice de massa corporal.',
    contexto: 'Um projeto pessoal para explorar o cálculo e a apresentação do IMC na web.',
    abordagem:
      'A interface em HTML, CSS e JavaScript conduz da entrada de dados ao resultado. As capturas registram a apresentação no desktop e no celular.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    midia: galeria('weightcalculator', [
      ['image1.png', 'Capa original do Weight Calculator'],
      ['desk.png', 'Formulário no desktop'],
      ['deskResult.png', 'Resultado na versão desktop'],
      ['mobile.png', 'Resultado no celular'],
    ]),
    links: [
      ['Abrir site', 'https://weightcalculator-webmind.netlify.app'],
      ['GitHub', 'https://github.com/m1caelvr/pesoIdeal'],
    ],
  },
  {
    id: 'chat-design',
    nome: 'Chat Design',
    tipo: 'Estudo de interface',
    area: 'Front-end',
    grupos: ['Web'],
    tom: 'lilas',
    selo: 'UI',
    resumo: 'Interface de conversa criada para o desafio #boraCodar da Rocketseat.',
    contexto: 'O desafio propõe a construção visual de uma interface de chat.',
    abordagem:
      'O layout usa HTML e CSS para organizar o cabeçalho, as mensagens e o campo de composição em telas grandes e pequenas.',
    tecnologias: ['HTML', 'CSS'],
    midia: galeria('boracodar-chat', [
      ['Chat-template.PNG', 'Conversa na versão desktop'],
      ['Chat-template-mobile.PNG', 'Conversa na versão móvel'],
    ]),
    links: [['GitHub', 'https://github.com/m1caelvr/ChatDesign']],
  },
  {
    id: 'aesthetkit',
    nome: 'Aesthetkit',
    tipo: 'Experimento',
    area: 'Ferramentas de interface',
    grupos: ['Web'],
    tom: 'areia',
    selo: 'CSS / JS',
    resumo: 'Um experimento de framework CSS construído com JavaScript.',
    contexto: 'Uma exploração da relação entre estilos de interface e JavaScript.',
    abordagem:
      'O projeto investiga a construção de um framework CSS com JavaScript. A galeria inclui a imagem usada na ficha original.',
    tecnologias: ['JavaScript', 'CSS'],
    midia: [
      arte('aesthetkit', 'Formas e componentes que representam um kit visual.'),
      ...galeria('aesthetkit', [['me.jpg', 'Fotografia da capa original do Aesthetkit']]),
    ],
    links: [['GitHub', 'https://github.com/m1caelvr/Aesthetkit']],
  },
];

const habilidades = [
  {
    nome: 'Desenvolvimento web',
    simbolo: '</>',
    intro: 'Da estrutura da página ao comportamento da interface.',
    ferramentas: ['HTML', 'CSS', 'Sass', 'JavaScript', 'PHP', 'React'],
    projeto: 'grshop',
  },
  {
    nome: 'Automação de processos',
    icone: 'cycle',
    intro: 'Navegação automatizada, leitura de documentos e controle de ciclos de execução.',
    ferramentas: ['Python', 'Selenium', 'PyAutoGUI', 'pdfplumber', 'GitHub Actions'],
    projeto: 'bot-cef',
  },
  {
    nome: 'Aplicações desktop',
    icone: 'desktop',
    intro: 'Interfaces locais para processar arquivos e acompanhar o andamento de tarefas.',
    ferramentas: ['Python', 'Flet', 'PyAutoGUI'],
    projeto: 'os-bot',
  },
  {
    nome: 'Manipulação e análise de dados',
    icone: 'data',
    intro: 'Tratamento de planilhas, seleção de colunas e apresentação de informações em painéis.',
    ferramentas: ['Pandas', 'OpenPyXL', 'CSV', 'Streamlit'],
    projeto: 'cleansheets',
  },
  {
    nome: 'Banco de dados',
    icone: 'db',
    intro: 'Organização e consulta de informações em bases relacionais.',
    ferramentas: ['SQL', 'MySQL', 'PostgreSQL'],
  },
  {
    nome: 'Desenvolvimento de software',
    simbolo: '{ }',
    intro: 'Linguagens para estruturar lógica, transformar dados e desenvolver aplicações.',
    ferramentas: ['Python', 'Java', 'JavaScript', 'PHP'],
    projeto: 'aesthetkit',
  },
  {
    nome: 'Ferramentas e métodos',
    icone: 'git',
    intro:
      'Versionamento de código, execução de fluxos automatizados e organização do trabalho em equipe.',
    ferramentas: ['Git', 'GitHub', 'GitHub Actions', 'Scrum'],
    projeto: 'calendschool',
  },
];

const logos = {
  HTML: 'html',
  CSS: 'css',
  Sass: 'scss',
  JavaScript: 'js',
  PHP: 'php',
  React: 'react',
  Python: 'python',
  Java: 'java',
  Flet: 'flet',
  MySQL: 'mysql',
  PostgreSQL: 'postsql',
  GitHub: 'github',
  Scrum: 'scrum',
};
