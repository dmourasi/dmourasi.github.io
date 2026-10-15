// Linha do tempo do About. Fontes: Lattes (formação) e CV em PDF (indústria).
// `side`: academia desce do eixo, indústria sobe.
// A ordem do array É a ordem cronológica de início: cada item ocupa o seu
// próprio ponto no eixo (a coluna é o índice) e, no mobile, tudo vira uma lista
// vertical nessa mesma ordem. Ao inserir um item, coloque-o na posição certa.

export type TimelineEntry = {
  side: "academia" | "industry";
  period: string;
  title: string;
  org: string;
  abroad?: string; // período sanduíche / intercâmbio
  ongoing?: boolean;
};

export const timeline: TimelineEntry[] = [
  {
    side: "academia",
    period: "2009 – 2014",
    title: "BSc, Biological Sciences",
    org: "Federal University of Pernambuco, Brazil",
    abroad: "Eötvös Loránd University, Hungary",
  },
  {
    side: "academia",
    period: "2015 – 2018",
    title: "MSc, Agro- and Environmental Nematology",
    org: "Ghent University, Belgium",
  },
  {
    side: "industry",
    period: "2019 – 2020",
    title: "Data Analyst",
    org: "ACT Cooperative Corporation, Norway",
  },
  {
    side: "academia",
    period: "2021",
    title: "Specialization, Bioinformatics",
    org: "Faculdade Unyleya, Brazil",
  },
  {
    side: "industry",
    period: "2021 – 2022",
    title: "Bioinformatics Scientist",
    org: "Albert Einstein Israelite Hospital, Brazil",
  },
  {
    side: "academia",
    period: "2023 – present",
    title: "PhD, Biometrics and Applied Statistics",
    org: "Federal Rural University of Pernambuco, Brazil",
    abroad: "Hokkaido University, Japan",
    ongoing: true,
  },
  {
    side: "industry",
    period: "2025 – 2026",
    title: "Data Scientist & Automation Specialist",
    org: "Word Aid, Brazil",
  },
  {
    side: "industry",
    period: "2026 – present",
    title: "Data Scientist",
    org: "Madeinweb, Brazil",
    ongoing: true,
  },
];
