import type { ArticleItem } from "./articleStore";

const mockArticleData: ArticleItem[] = [
  {
    id: 1,
    title:
      "Flexible perovskite/silicon tandem solar cells with 33.6% efficiency",
    authors: [
      "Shibo Wang",
      "Wenhua Li",
      "Cao Yu",
      "Stefan De Wolf",
      "Xiaohong Zhang",
      "Xiaozhong Zhang",
    ],
    abstract:
      "Flexible solar cells have transformative potential for niche applications, yet face fundamental challenges in efficiency and stability. Here, we demonstrate a flexible perovskite/silicon tandem solar cell with an efficiency of 33.6%, fabricated using a low-temperature process compatible with flexible substrates. Our device architecture incorporates a dual buffer layer that enhances charge extraction while maintaining mechanical flexibility. The tandem cells retain over 90% of their initial efficiency after 10,000 bending cycles, demonstrating excellent mechanical robustness suitable for portable and wearable electronics applications.",
    publishDate: "2024-11-01",
    journal: "Nature",
    type: "期刊论文",
    citations: 45,
    isFavorite: false,
    doi: "10.1038/s41586-024-07368-9",
    keywords: [
      "perovskite/silicon tandem solar cell",
      "dual buffer layer",
      "mechanical stress",
      "ion bombardment",
    ],
    imageUrl:
      "https://img.ixintu.com/download/jpg/201911/e25b904bc42a74d7d77aed81e66d772c.jpg!con",
    is_oa: true,
  },
  {
    id: 2,
    title:
      "Flexible perovskite/silicon tandem solar cell with a dual buffer layer",
    authors: [
      "Zheng Fang",
      "Lei Ding",
      "Ying Yong",
      "Yu Wang",
      "He He",
      "Jiang Liu",
      "Xiaohong Zhang",
    ],
    abstract:
      "Perovskite/silicon tandem solar cells have emerged as promising candidates for next-generation photovoltaics due to their potential for high efficiency and relatively low manufacturing costs. This work introduces a novel dual buffer layer architecture that significantly improves interface stability and charge carrier transport in flexible tandem devices. The incorporation of a nitrogen-doped silicon oxide layer between the perovskite and silicon components reduces interface recombination losses while maintaining device flexibility. Characterization results demonstrate that our optimized architecture achieves a power conversion efficiency of 32.1% with excellent stability under continuous illumination and mechanical deformation.",
    publishDate: "2024-11-02",
    journal: "Nature Energy",
    type: "期刊论文",
    citations: 32,
    isFavorite: true,
    doi: "10.1038/s41560-024-01356-w",
    keywords: [
      "sputtering deposition",
      "interfacial adhesion",
      "SnO₂",
      "ultra-thin silicon",
      "power conversion efficiency",
    ],
    imageUrl: true,
  },
  {
    id: 3,
    title: "Recent advances in perovskite solar cell stability",
    authors: ["Michael Johnson", "Sarah Chen", "David Miller"],
    abstract:
      "This review summarizes recent developments in improving the stability of perovskite solar cells, focusing on material engineering, interface passivation, and encapsulation strategies. The authors discuss the fundamental degradation mechanisms and present effective approaches to mitigate environmental factors such as moisture, oxygen, and temperature. Recent breakthroughs in composition engineering and novel additive strategies have significantly extended device lifetimes, bringing perovskite technology closer to commercial viability.",
    publishDate: "2024-10-29",
    journal: "Science",
    type: "综述",
    citations: 78,
    isFavorite: false,
    doi: "10.1126/science.adg2189",
    keywords: [
      "perovskite stability",
      "encapsulation",
      "interface engineering",
      "degradation mechanisms",
    ],
  },
  {
    id: 4,
    title: "Machine learning-assisted optimization of perovskite compositions",
    authors: ["Priya Sharma", "Akira Tanaka", "Elena Rodriguez"],
    abstract:
      "We present a comprehensive machine learning approach to accelerate the discovery of stable and efficient perovskite compositions. By training neural network models on a dataset of over 10,000 compositions with experimentally measured properties, we develop predictive models that guide the synthesis of novel perovskite materials with tailored bandgaps and improved stability. Our best-performing composition, identified through this ML-guided approach, demonstrates exceptional photovoltaic performance and stability under accelerated aging tests.",
    publishDate: "2024-10-27",
    journal: "Cell Reports Physical Science",
    type: "期刊论文",
    citations: 19,
    isFavorite: true,
    doi: "10.1016/j.xcrp.2024.102643",
    keywords: [
      "machine learning",
      "perovskite composition",
      "high-throughput screening",
      "bandgap engineering",
    ],
  },
  {
    id: 5,
    title: "Sustainable materials for next-generation batteries",
    authors: ["Olivia Kim", "Thomas Wright", "Nadia Patel", "Carlos Rodriguez"],
    abstract:
      "The development of sustainable battery technologies is critical for the transition to renewable energy. This article introduces novel eco-friendly materials that offer improved energy density, longer cycle life, and reduced environmental impact compared to conventional battery technologies. The authors discuss recent advances in organic electrode materials, biodegradable electrolytes, and recycling strategies that address both performance and sustainability challenges in energy storage.",
    publishDate: "2024-10-28",
    journal: "Advanced Materials",
    type: "期刊论文",
    citations: 24,
    isFavorite: true,
    doi: "10.1002/adma.202403492",
    keywords: ["sustainable materials", "battery technology", "energy density"],
  },
  {
    id: 6,
    title:
      "Artificial intelligence in drug discovery: Current challenges and future prospects",
    authors: ["James Wilson", "Sophia Zhang", "Ahmed Hassan", "Emily Clark"],
    abstract:
      "Artificial intelligence is revolutionizing the drug discovery process by accelerating target identification, lead optimization, and clinical trial design. This perspective discusses current limitations and future opportunities for AI-driven pharmaceutical research, highlighting successful applications and ongoing challenges in the field. The authors emphasize the importance of interdisciplinary collaboration between AI experts and medicinal chemists for maximizing the impact of these technologies on drug development timelines and success rates.",
    publishDate: "2024-10-25",
    journal: "Nature Reviews Drug Discovery",
    type: "综述",
    citations: 89,
    isFavorite: false,
    doi: "10.1038/s41573-024-00671-z",
    keywords: [
      "artificial intelligence",
      "drug discovery",
      "pharmaceutical research",
    ],
  },
];

export default mockArticleData;
