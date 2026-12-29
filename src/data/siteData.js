// =========================================================================
// SITE DATA — ARQUIVO CENTRAL DE CONFIGURAÇÃO
//
// Este arquivo concentra TODAS as informações do site que podem
// mudar no futuro: dados da dentista, contatos, tratamentos,
// resultados, depoimentos e artigos.
//
// Você não precisa mexer em nenhum componente para atualizar o
// conteúdo do site — basta editar os valores abaixo.
// =========================================================================

// =====================================================
// DADOS DA DENTISTA
// Edite essas informações quando precisar atualizar
// nome, profissão, CRO ou a descrição profissional.
// =====================================================
export const dentist = {
  name: "Kaylane Lacerda",
  fullName: "Dra. Kaylane Lacerda",
  profession: "Cirurgiã-dentista",
  cro: "CRO-DF 17990",

  // Texto curto usado no Hero / Card flutuante.
  shortBio:
    "Atendimento humanizado com foco em avaliação clínica, diagnóstico e promoção integral da saúde bucal.",

  // Texto mais longo usado na seção "Sobre".
  // Preencha com formação, especialização e trajetória profissional.
  aboutText:
    "Cirurgiã-Dentista dedicada, com sólida formação acadêmica e busca constante por aprimoramento. Comprometida com a excelência clínica, o atendimento humanizado e a promoção da saúde bucal integral. Seu trabalho tem foco na avaliação clínica completa, com descrição do quadro de saúde bucal, odontograma e identificação da queixa principal. Atua em Dentística, com restaurações em resina composta abrangendo todas as classes de Black, além de diagnóstico de cárie, avaliação de exames complementares, como radiografias, e prescrição medicamentosa em atendimentos de urgência.",

  // Formação acadêmica — adicione quando disponível.
  // Exemplo: [{ label: "Graduação", value: "Universidade X, 2018" }]
  education: [
    {
      label: "Atuação clínica",
      value: "Avaliação clínica, Dentística, diagnóstico de cárie e atendimentos de urgência",
    },
  ],
};

// =====================================================
// CONTATO E REDES SOCIAIS
//
// IMPORTANTE: não invente nenhum valor. Deixe em branco ("")
// até que o dado real seja fornecido. Os componentes já estão
// preparados para não gerar links quebrados quando um campo
// estiver vazio.
// =====================================================
export const contact = {
  phone: "(61) 99264-9902", // Ex: "(61) 0000-0000"
  whatsapp: "5561992649902", // Apenas números com DDI. Ex: "5561999999999"
  whatsappMessage: "Olá! Gostaria de agendar uma avaliação com a Dra. Kaylane Lacerda.",
  instagram: "https://www.instagram.com/dra.kaylanelacerd/", // Ex: "https://instagram.com/seuusuario"
  instagramHandle: "@dra.kaylanelacerd", // Ex: "@kaylanevitoria.odonto"
  email: "kaylanevitoriaolacerda@gmail.com",
  address: "",
  city: "Brasília - DF",

  openingHours: [
    { day: "Segunda-feira", hours: "" },
    { day: "Terça-feira", hours: "" },
    { day: "Quarta-feira", hours: "" },
    { day: "Quinta-feira", hours: "" },
    { day: "Sexta-feira", hours: "" },
    { day: "Sábado", hours: "" },
  ],
};

// Monta o link do WhatsApp somente se o número estiver preenchido.
// Utilizado pelo botão flutuante, navbar, contato e footer.
export const whatsappLink = contact.whatsapp
  ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`
  : "";

// =====================================================
// IMAGENS
//
// Para trocar qualquer imagem do site:
// 1. Coloque o novo arquivo em public/assets/images/
// 2. Mantenha o mesmo nome de arquivo listado abaixo
//    (ou atualize o caminho aqui, se preferir outro nome).
// =====================================================
export const images = {
  // Recortes com fundo transparente (WebP)
  portrait: "/assets/images/kaylane-retrato-v3-1210.webp",
  // Mesma foto em vários tamanhos: o navegador usa o mais próximo da tela, sem serrilhar
  portraitSet: "/assets/images/kaylane-retrato-v3-400.webp 400w, /assets/images/kaylane-retrato-v3-520.webp 520w, /assets/images/kaylane-retrato-v3-660.webp 660w, /assets/images/kaylane-retrato-v3-810.webp 810w, /assets/images/kaylane-retrato-v3-1210.webp 1210w, /assets/images/kaylane-retrato-v3-1620.webp 1620w",
  cutout: "/assets/images/kaylane-jaleco-v2-590.webp",
  cutoutSet: "/assets/images/kaylane-jaleco-v2-400.webp 400w, /assets/images/kaylane-jaleco-v2-590.webp 590w, /assets/images/kaylane-jaleco-v2-885.webp 885w, /assets/images/kaylane-jaleco-v2-1180.webp 1180w",
  about: "/assets/images/kaylane-sobre-v2-853.webp",
  aboutSet: "/assets/images/kaylane-sobre-v2-480.webp 480w, /assets/images/kaylane-sobre-v2-853.webp 853w, /assets/images/kaylane-sobre-v2-1280.webp 1280w, /assets/images/kaylane-sobre-v2-1706.webp 1706w",
};

// =====================================================
// TRATAMENTOS
//
// Para adicionar, remover ou editar um tratamento,
// edite o array abaixo. Cada item vira automaticamente
// uma entrada na seção "Tratamentos".
//
// IMPORTANTE: não afirme especialização em algo que não
// foi confirmado pela profissional.
// =====================================================
export const treatments = [
  {
    number: "01",
    title: "Avaliação Clínica",
    description: "Descrição completa da saúde bucal, odontograma e investigação da queixa principal.",
  },
  {
    number: "02",
    title: "Dentística",
    description: "Restaurações em resina composta abrangendo todas as classes de Black.",
  },
  {
    number: "03",
    title: "Diagnóstico de Cárie",
    description: "Investigação clínica e avaliação de exames complementares, incluindo radiografias.",
  },
  {
    number: "04",
    title: "Atendimento de Urgência",
    description: "Avaliação do quadro e conhecimento em prescrição medicamentosa para situações de urgência.",
  },
  {
    number: "05",
    title: "Exames Complementares",
    description: "Leitura e avaliação de radiografias como apoio à investigação clínica.",
  },
  {
    number: "06",
    title: "Saúde Bucal Integral",
    description: "Cuidado humanizado e acompanhamento orientado à promoção da saúde bucal.",
  },
];

// =====================================================
// EXPERIÊNCIA / COMO FUNCIONA O ATENDIMENTO
// Etapas do atendimento, em ordem.
// =====================================================
export const experienceSteps = [
  {
    number: "01",
    title: "Primeiro contato",
    description: "Você entra em contato e entende como funciona o atendimento.",
  },
  {
    number: "02",
    title: "Avaliação",
    description: "Um olhar cuidadoso sobre o seu caso, sem pressa e sem julgamento.",
  },
  {
    number: "03",
    title: "Planejamento",
    description: "Um plano de tratamento claro, pensado para a sua realidade.",
  },
  {
    number: "04",
    title: "Tratamento",
    description: "Execução com precisão técnica e atenção a cada detalhe.",
  },
];

// =====================================================
// RESULTADOS (ANTES / DEPOIS)
//
// IMPORTANTE: não invente resultados. Adicione um caso
// somente quando houver imagens reais e autorização do
// paciente para publicação.
//
// Para adicionar um novo caso:
// 1. Coloque as fotos em public/assets/images/
//    com os nomes case-0X-before.jpeg e case-0X-after.jpeg
// 2. Adicione um novo objeto ao array abaixo.
// =====================================================
// Modelo:
// { title: "",
//   before: "/assets/images/caso-5-antes.webp",
//   after: "/assets/images/caso-5-depois.webp" }
// Enquanto a lista estiver vazia, a seção não aparece no site.
export const results = [
  {
    title: "Voltar a sorrir",
    before: "/assets/images/caso-1-antes.webp",
    after: "/assets/images/caso-1-depois.webp",
  },
  {
    title: "Viver uma nova fase",
    before: "/assets/images/caso-3-antes.webp",
    after: "/assets/images/caso-3-depois.webp",
  },
  {
    title: "Descobrir novas possibilidades",
    before: "/assets/images/caso-4-antes.webp",
    after: "/assets/images/caso-4-depois.webp",
  },
];

// =====================================================
// DEPOIMENTOS
//
// IMPORTANTE: substitua estes placeholders somente por
// depoimentos reais e autorizados para publicação.
// =====================================================
// Modelo: { name: "Nome", text: "Depoimento" }
// Enquanto a lista estiver vazia, a seção não aparece no site.
export const testimonials = [];

// =====================================================
// JOURNAL / CONTEÚDOS
//
// Para adicionar um novo artigo, adicione um objeto ao
// array abaixo. "excerpt" é o pequeno resumo mostrado no card.
// =====================================================
export const articles = [
  {
    id: 1,
    title: "Como escolher o clareamento ideal para você",
    excerpt: "Entenda as diferenças entre as técnicas disponíveis.",
    category: "Estética",
  },
  {
    id: 2,
    title: "Cuidados essenciais no dia a dia do sorriso",
    excerpt: "Hábitos simples que fazem diferença na saúde bucal.",
    category: "Prevenção",
  },
  {
    id: 3,
    title: "O que esperar da sua primeira avaliação",
    excerpt: "Um panorama do que acontece no primeiro atendimento.",
    category: "Atendimento",
  },
];

// =====================================================
// NAVEGAÇÃO
// Usado pela Navbar e pelo Footer.
// =====================================================
export const navLinks = [
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Resultados", href: "#resultados" },
  { label: "Atendimento", href: "#atendimento" },
  { label: "Contato", href: "#contato" },
];

// =====================================================
// CRÉDITO DE DESENVOLVIMENTO
// Exibido discretamente no rodapé. Para remover o crédito,
// basta apagar esta linha em Footer.jsx.
// =====================================================
export const credit = {
  agency: "Alea Tecnologia",
  url: "", // preencha para o crédito virar link
};

// =====================================================
// DOMÍNIO DO SITE
// Preencha com o endereço final, sem barra no fim.
// Ex.: "https://www.exemplo.com.br". É usado no build para gerar
// o link canônico, a imagem de compartilhamento e o sitemap.
// =====================================================
export const siteUrl = "";

// Turnos oferecidos como preferência no agendamento.
export const periods = ["Manhã", "Tarde", "Qualquer horário"];

// Monta um link de WhatsApp com mensagem própria.
export const whatsappWith = (text) =>
  contact.whatsapp ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}` : "";
