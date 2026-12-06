// Public research projection: all 425 owner-authorized articles. Internal editorial register is not included.
export type PublicInvestigation = { id: string; country: string; topic: string; title: string; thesis: string; facts: string; context: string; sources: { url: string; publisher: string }[]; evidenceNote: string; };
export const paradoxes: PublicInvestigation[] = [
  {
    "id": "de-justice",
    "country": "Germany",
    "topic": "Social justice",
    "title": "Who carries the tax burden?",
    "thesis": "How should a country balance the tax burden on work with relief for large transfers of business wealth?",
    "facts": "Germany's Federal Ministry of Finance reports a 49.3% tax wedge for a single childless average-wage worker in 2025, including employer contributions. On 8 October 2026 the Bundestag rejected proposals to remove the special inheritance-tax needs assessment for transfers above €26 million and strengthen action against Cum-Ex and Cum-Cum. The latter proposal received 132 votes in favour and 446 against.",
    "context": "Social contributions fund benefits; business-transfer relief is defended on continuity and employment grounds. A rejected motion does not itself establish support for tax fraud.",
    "sources": [
      {
        "publisher": "OECD",
        "url": "https://www.oecd.org/en/publications/taxing-wages-2026_3a5169ef-en/full-report/overview_d93131c3.html"
      },
      {
        "publisher": "Bundestag",
        "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw41-de-steuersystem-1217522"
      },
      {
        "publisher": "Federal Ministry of Finance, July 2026",
        "url": "https://www.bundesfinanzministerium.de/Monatsberichte/Ausgabe/2026/07/Inhalte/Kapitel-2-Analysen/2-3-steuern-im-internationalen-vergleich-2025.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-income",
    "country": "United States",
    "topic": "Income",
    "title": "Projected resource losses for lower-income households",
    "thesis": "How should policymakers weigh average resource gains against projected losses for lower-income households?",
    "facts": "CBO's analysis projects reduced resources for the lowest income tenth under the 2025 reconciliation law, principally through reductions in in-kind benefits. The average resource effect has not been independently reconciled in this review.",
    "context": "The estimates compare projected resources with a baseline rather than observed household outcomes. Resource changes include taxes and benefits, not simply wages. The analysis does not identify individual voters. Editorial evidence disposition (5 December 2026): prior claim-specific receipt retained; unreconciled details not certified.",
    "sources": [
      {
        "publisher": "CBO distributional analysis",
        "url": "https://www.cbo.gov/publication/61367"
      },
      {
        "publisher": "CBO budget outlook 2026",
        "url": "https://www.cbo.gov/publication/62105/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-wealth",
    "country": "France",
    "topic": "Social justice",
    "title": "Wealth protection and public funding",
    "thesis": "How should public services be financed when taxing large fortunes may also affect investment and capital mobility?",
    "facts": "The French National Assembly adopted a proposed minimum wealth tax in February 2025; the Senate rejected it on 12 June. The Senate's official explanation identifies a threshold of net wealth exceeding €100 million and a 2% minimum for the combined specified taxes. The debate explicitly addressed the distribution of tax burdens and the mobility of wealth.",
    "context": "Supporters frame the proposal as improving tax equity; opponents raise liquidity, investment, tax mobility and competitiveness concerns. The proposal was not enacted by the June 2025 Senate vote; its projected consequences are not observed outcomes.",
    "sources": [
      {
        "publisher": "French Senate legislative dossier",
        "url": "https://www.senat.fr/dossier-legislatif/ppl24-380.html"
      },
      {
        "publisher": "French Senate committee report",
        "url": "https://www.senat.fr/rap/l24-689/l24-689_mono.html"
      },
      {
        "publisher": "French Senate recorded vote",
        "url": "https://www.senat.fr/scrutin-public/2024/scr2024-322.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-representation",
    "country": "Cameroon",
    "topic": "Representation",
    "title": "Anglophone grievances and institutional responses",
    "thesis": "What can announced legal and language reforms establish about the response to Anglophone grievances?",
    "facts": "International Crisis Group's August 2017 report records the creation of Common Law benches, recruitment of Anglophone magistrates and bilingual teachers, and new departments at the national magistracy school. These measures address institutional grievances; they do not establish the motives of officeholders.",
    "context": "The announced measures do not establish implementation or resolution of grievances. The original draft's claim about elite loyalty remains an unverified research lead, not a conclusion. Anglophone political positions vary.",
    "sources": [
      {
        "publisher": "International Crisis Group",
        "url": "https://crisisgroup-staging.sbx.so/rpt/africa/cameroon/250-cameroons-anglophone-crisis-crossroads"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-freedom",
    "country": "Türkiye",
    "topic": "Freedom",
    "title": "Competitive elections and unequal freedoms",
    "thesis": "Can voters have meaningful electoral choices even when candidates compete under unequal conditions?",
    "facts": "The OSCE-led observation mission found that Türkiye's May 2023 presidential runoff offered genuine alternatives and was well administered, while the incumbent benefited from unequal campaign conditions and biased media coverage. Its final report reaffirmed the broader findings.",
    "context": "The observation findings concern electoral administration and campaign conditions, not individual voter motives or overseas voting patterns. Competitive choice and equality of campaigning are separate dimensions.",
    "sources": [
      {
        "publisher": "OSCE preliminary findings",
        "url": "https://odihr.osce.org/odihr/elections/turkiye/544723"
      },
      {
        "publisher": "OSCE final report announcement",
        "url": "https://odihr.osce.org/odihr/elections/turkiye/553963"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-sovereignty",
    "country": "United Kingdom",
    "topic": "Sovereignty",
    "title": "Autonomy and economic integration",
    "thesis": "What economic costs might a country accept in exchange for greater control over its own rules?",
    "facts": "The UK Office for Budget Responsibility assumes the trading relationship established by the EU–UK Trade and Cooperation Agreement effective 1 January 2021 will lower long-run productivity by 4% relative to continued EU membership. Its central trade assumption is a 15% reduction in trade intensity. The OBR's March 2024 forecast specifies a 15-year period for the full productivity effect.",
    "context": "These are counterfactual forecast assumptions, not measured losses or a claim that leaving the EU was an irrational choice. Regulatory autonomy, migration policy and democratic control may be valued independently of productivity.",
    "sources": [
      {
        "publisher": "OBR Brexit analysis",
        "url": "https://obr.uk/forecasts-in-depth/the-economy-forecast/brexit-analysis/"
      },
      {
        "publisher": "OBR March 2024 forecast",
        "url": "https://obr.uk/efo/economic-and-fiscal-outlook-march-2024/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-self",
    "country": "Universal",
    "topic": "Self-determination",
    "title": "When do principles apply consistently?",
    "thesis": "How should self-determination and territorial integrity be interpreted in different legal and historical circumstances?",
    "facts": "Article 1 of the UN Charter recognises self-determination of peoples, while Article 2 prohibits threats or use of force against states' territorial integrity or political independence. General Assembly resolution ES-11/4 reaffirms Ukraine's territorial integrity within its internationally recognised borders.",
    "context": "Self-determination and territorial integrity are distinct legal principles whose application depends on the circumstances. The Charter does not establish that every claim to secession is legally equivalent to another, or demonstrate inconsistent conduct by a particular actor.",
    "sources": [
      {
        "publisher": "United Nations Charter",
        "url": "https://www.un.org/about-us/un-charter/chapter-1"
      },
      {
        "publisher": "UN General Assembly resolution",
        "url": "https://digitallibrary.un.org/record/3990400?ln=en"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-income",
    "country": "Universal",
    "topic": "Income",
    "title": "Redistribution and persistent income inequality",
    "thesis": "Why can redistribution reduce inequality while leaving substantial differences in disposable income?",
    "facts": "The OECD's Government at a Glance 2025 report finds that taxes and transfers reduce measured income inequality in every OECD country with available data. Average post-tax-and-transfer inequality was 0.32 in both 2012 and 2021.",
    "context": "The results describe redistribution, not individual voting motives. Comparisons depend on the income measure and available country data; they do not establish support for specific tax programmes.",
    "sources": [
      {
        "publisher": "OECD Government at a Glance 2025",
        "url": "https://www.oecd.org/en/publications/2025/06/government-at-a-glance-2025_70e14c6c/full-report/poverty-and-inequality_5f7b56a0.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-literacy",
    "country": "Universal",
    "topic": "Political literacy",
    "title": "Same label, different meaning",
    "thesis": "Can people meaningfully agree or disagree about an ideology if they use the same word to mean different things?",
    "facts": "Pew Research Center’s 2019 open-ended US survey found that respondents associated socialism with different ideas, including public programs, equality and dependence on government. Its separate survey found a quarter viewed both socialism and capitalism positively.",
    "context": "This demonstrates variation in meanings, not ignorance or contradiction by any particular political group. Public services alone do not define socialism.",
    "sources": [
      {
        "publisher": "Pew",
        "url": "https://www.pewresearch.org/politics/2019/10/07/in-their-own-words-behind-americans-views-of-socialism-and-capitalism/"
      },
      {
        "publisher": "Pew",
        "url": "https://www.pewresearch.org/short-reads/2019/06/25/stark-partisan-divisions-in-americans-views-of-socialism-capitalism/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-environment",
    "country": "Universal",
    "topic": "Environment",
    "title": "Climate goals and energy prices",
    "thesis": "How can governments reconcile climate goals with affordable energy and unpriced environmental costs?",
    "facts": "The IMF estimates global fossil fuel subsidies, including implicit subsidies, at $7.4 trillion in 2024. The IPCC identifies substantial reductions in fossil fuel use as a feature of net-zero energy systems.",
    "context": "Most of the IMF total represents unpriced social costs, not direct government payments. Affordable energy and transition costs are competing concerns.",
    "sources": [
      {
        "publisher": "IMF 2025 subsidy update",
        "url": "https://www.imf.org/en/publications/wp/issues/2025/12/20/underpriced-and-overused-fossil-fuel-subsidies-data-2025-update-572729"
      },
      {
        "publisher": "IPCC AR6 energy systems",
        "url": "https://www.ipcc.ch/report/ar6/wg3/chapter/chapter-6/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-equality",
    "country": "Universal",
    "topic": "Unpaid care and economic participation",
    "title": "Economic participation and unpaid care responsibilities",
    "thesis": "How can economies recognise the value of unpaid care while expanding opportunities for paid employment?",
    "facts": "ILO estimates published in October 2024 indicate that 708 million women and 40 million men were outside the labour force because of care responsibilities in 2023. In June 2024 the International Labour Conference adopted a resolution on decent work and the care economy.",
    "context": "The estimates concern reported reasons for labour-force inactivity, not unemployment or individual preferences. Care work has social value; access to services, household choices and labour demand affect participation. The resolution is not evidence of subsequent implementation.",
    "sources": [
      {
        "publisher": "ILO global estimates",
        "url": "https://www.ilo.org/resource/news/unpaid-care-work-prevents-708-million-women-participating-labour-market"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-taxation",
    "country": "Universal",
    "topic": "Taxation",
    "title": "Tax reductions and public service financing",
    "thesis": "How can lower taxes and improved services be financed together?",
    "facts": "OECD research distinguishes the revenue and distributional effects of different tax sources and identifies potential long-term income gains from infrastructure and education spending. Reductions in revenue without offsetting changes constrain funding.",
    "context": "Tax cuts can alter behaviour and growth; financing can also change through other revenues, borrowing or spending priorities. No single outcome follows from every tax reduction.",
    "sources": [
      {
        "publisher": "OECD",
        "url": "https://www.oecd.org/en/publications/public-finance-economic-growth-and-inequality_094bdaa5-en.html"
      },
      {
        "publisher": "OECD",
        "url": "https://www.oecd.org/en/publications/the-effects-of-the-tax-mix-on-inequality-and-growth_c57eaa14-en.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-wealth",
    "country": "Universal",
    "topic": "Wealth",
    "title": "Politicians' wealth and redistributive policy",
    "thesis": "What does research on politicians' wealth establish about redistributive preferences, and what remains unknown?",
    "facts": "A British Journal of Political Science article on public perceptions of politicians' wealth reviews earlier studies linking affluent politicians with more economically conservative policies and less redistribution. The cited literature concerns associations and political representation, not a universal rule about wealthy officeholders.",
    "context": "Personal wealth does not establish financial independence, conflicts of interest, or policy motives. The prior draft's separate German comparison was not independently revalidated and is not asserted here.",
    "sources": [
      {
        "publisher": "BJPS",
        "url": "https://www.cambridge.org/core/journals/british-journal-of-political-science/article/like-em-rich-public-perceptions-and-opinions-of-politicians-wealth/D45108E3B9EEF3DB8005191975914729"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-loyalty",
    "country": "Universal",
    "topic": "Leadership and loyalty",
    "title": "Can voters be persuaded despite opposing party leadership cues?",
    "thesis": "How receptive were US partisans to policy arguments when their own party leaders took an opposing position?",
    "facts": "A 2023 survey experiment using 24 policy issues tested whether messages from Donald Trump or Joe Biden diminished American partisans' receptivity to arguments and evidence. The authors report that receptivity to persuasive messages was not diminished by countervailing cues from their party leader.",
    "context": "The study does not demonstrate that voters ignore leaders or that every political environment behaves similarly. It tests a particular experimental mechanism.",
    "sources": [
      {
        "publisher": "PubMed indexed research article",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36864137/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-representation",
    "country": "Universal",
    "topic": "Representation",
    "title": "Women's representation and village policy decisions",
    "thesis": "What can randomized reservations for women in Indian village councils reveal about representation and policy priorities?",
    "facts": "Chattopadhyay and Duflo's NBER Working Paper 8615 examines reserved leadership positions for women in Indian village councils through a randomized policy experiment. The research provides a case for studying whether descriptive representation changes participation and policy priorities.",
    "context": "The study's full findings were not independently inspected in this round; no precise effect size or causal result beyond its experimental design is asserted. The separate Cameroon comparison is retained under cm-representation.",
    "sources": [
      {
        "publisher": "NBER working paper",
        "url": "https://www.nber.org/papers/w8615"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-freedom",
    "country": "Universal",
    "topic": "Freedom",
    "title": "Freedom for ideas we dislike",
    "thesis": "Do people distinguish between protecting speech in principle and protecting speech they find objectionable?",
    "facts": "Pew's 2015 cross-national survey separately asked about criticism of government, offensive statements about religions and minorities, and calls for violent protests. Its 35-country survey published in 2025 found broad support for speech freedom and differing perceptions of its implementation.",
    "context": "Free expression is not an unlimited right to threaten or incite violence. Aggregate answers do not establish that the same individual applies inconsistent standards.",
    "sources": [
      {
        "publisher": "Pew 2015",
        "url": "https://www.pewresearch.org/global/feature/free-speech/"
      },
      {
        "publisher": "Pew 2025",
        "url": "https://www.pewresearch.org/global/2025/04/24/free-expression-seen-as-important-globally-but-not-everyone-thinks-their-country-has-press-speech-and-internet-freedoms/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-religion",
    "country": "Universal",
    "topic": "Religion",
    "title": "Religious freedom for whom?",
    "thesis": "How consistently is freedom of belief protected when religious communities disagree?",
    "facts": "Article 18 of the Universal Declaration of Human Rights protects the freedom to choose and practise a religion or belief. Pew's global monitoring distinguishes government restrictions on religion from restrictions arising through social hostility; its 2023 data show that harassment of religious communities remains common.",
    "context": "Legal rules, enforcement and social attitudes differ. The existence of restrictions does not identify which believers personally support them.",
    "sources": [
      {
        "publisher": "UN",
        "url": "https://www.un.org/en/about-us/universal-declaration-of-human-rights"
      },
      {
        "publisher": "Pew",
        "url": "https://www.pewresearch.org/religion/2026/06/15/more-countries-had-elevated-levels-of-social-hostilities-involving-religion-in-2023/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-democracy",
    "country": "Universal",
    "topic": "Democracy and voting rights",
    "title": "Elections versus democratic safeguards",
    "thesis": "How do voters weigh democratic safeguards against preferred political outcomes?",
    "facts": "Graham and Svolik's 2020 US study combined candidate-choice experiments with evidence from Montana's 2017 special election. It examined whether voters trade democratic principles for party affiliation, ideology and preferred policies.",
    "context": "Experimental choices are not a complete measure of real-world electoral behaviour. Electoral administration and institutional safeguards should be assessed against their actual effects and legal context.",
    "sources": [
      {
        "publisher": "Yale",
        "url": "https://isps.yale.edu/resource/democracy-in-america-partisanship-polarization-and-the-robustness-of-support-for-democracy"
      },
      {
        "publisher": "APSR",
        "url": "https://www.cambridge.org/core/journals/american-political-science-review/article/abs/democracy-in-america-partisanship-polarization-and-the-robustness-of-support-for-democracy-in-the-united-states/C7C72745B1AD1FF9E363BBFBA9E18867"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-diaspora",
    "country": "Universal",
    "topic": "External voting",
    "title": "Citizenship across borders and access to the ballot",
    "thesis": "How should electoral systems balance citizenship-based participation with practical barriers to voting from abroad?",
    "facts": "International IDEA's Voting from Abroad Database covers 216 countries and territories and documents variation in external voting arrangements, including postal, personal and electronic methods, as well as absence of external voting provisions in some jurisdictions.",
    "context": "Eligibility, election type and reference year vary. Residence abroad does not establish a voter's preferences or exposure to domestic policies. Administrative feasibility and equal political participation are competing considerations.",
    "sources": [
      {
        "publisher": "International IDEA database",
        "url": "https://www.idea.int/data-tools/data/voting-abroad-database"
      },
      {
        "publisher": "International IDEA voting methods",
        "url": "https://www.idea.int/data-tools/data/question?database_theme=326&question_id=9377"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-corruption",
    "country": "Universal",
    "topic": "Anti-corruption",
    "title": "Different standards for political allies?",
    "thesis": "Does party affiliation change how people evaluate the same alleged misconduct?",
    "facts": "Anduiza, Gallego and Muñoz's 2013 Spanish survey experiment found evidence of partisan bias in evaluations of corruption scenarios. The study also reports that political sophistication affects the degree of partisan bias.",
    "context": "This is evidence from a particular experiment, not evidence of wrongdoing by named politicians. The abstract does not establish the size or direction of the moderation effect for every subgroup.",
    "sources": [
      {
        "publisher": "Comparative Political Studies",
        "url": "https://doi.org/10.1177/0010414013489081"
      },
      {
        "publisher": "CSIC",
        "url": "https://ipp.csic.es/en/node/327886"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-market",
    "country": "Universal",
    "topic": "Agricultural export competition",
    "title": "Export subsidy commitments and the limits of trade reform",
    "thesis": "How far does eliminating export subsidies address unequal competitive conditions in agricultural markets?",
    "facts": "At the 2015 Nairobi ministerial conference WTO members agreed to eliminate agricultural export subsidies subject to specified transition arrangements and disciplines on equivalent export measures. The WTO reports notified export subsidies fell from nearly US$6.7 billion in 1999 to about US$70 million in 2021.",
    "context": "Export subsidies are a narrower category than total domestic agricultural support. The decline predates and spans the Nairobi decision; it cannot all be attributed to that decision. Domestic support is governed by separate commitments.",
    "sources": [
      {
        "publisher": "WTO Nairobi decision",
        "url": "https://www-server1.wto.org/english/thewto_e/minist_e/mc10_e/l980_e.htm"
      },
      {
        "publisher": "WTO agriculture briefing",
        "url": "https://www.wto.org/english/thewto_e/minist_e/mc14_e/briefing_notes_e/agriculture_e.htm"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-sovereignty",
    "country": "Universal",
    "topic": "Sovereignty and nationalism",
    "title": "Independence in an interdependent world",
    "thesis": "How much policy autonomy is possible when essential resources depend on other countries?",
    "facts": "The IEA reports that Russia supplied approximately 45% of EU natural gas imports and nearly 40% of EU gas consumption in 2021. Its 2022 plan examined options to reduce that dependence, including associated energy trade-offs.",
    "context": "Economic dependence does not erase legal sovereignty. Diversification can improve resilience but may entail costs; the relevant comparison is between concrete alternatives.",
    "sources": [
      {
        "publisher": "IEA ten-point plan",
        "url": "https://www.iea.org/reports/a-10-point-plan-to-reduce-the-european-unions-reliance-on-russian-natural-gas"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-workers",
    "country": "Universal",
    "topic": "Workers",
    "title": "Worker protection and bargaining power",
    "thesis": "How do labour-market flexibility and workers' bargaining power affect the distribution of wages?",
    "facts": "ILO Working Paper 167 uses international survey data from 2006–2022 to examine labour-market concentration and wage inequality. It finds that institutions including collective bargaining and minimum wages appear to mitigate adverse distributional patterns.",
    "context": "The research is descriptive rather than a universal causal estimate. Workers and governments may also prioritize employment flexibility, productivity or business survival.",
    "sources": [
      {
        "publisher": "ILO",
        "url": "https://www.ilo.org/publications/labour-market-concentration-and-wage-inequality-cross-country-descriptive"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-fiscal",
    "country": "Universal",
    "topic": "Fiscal responsibility",
    "title": "Budget discipline during elections",
    "thesis": "Why can promises of fiscal restraint coexist with greater borrowing around elections?",
    "facts": "The IMF's April 2024 Fiscal Monitor estimates election-year deficits are on average 0.3 percentage points of GDP greater than deficits in other years, with actual deficits exceeding year-ahead forecasts by 0.4 percentage points of GDP.",
    "context": "These are cross-country averages, not a finding of misconduct by every incumbent. Recessions, emergencies and automatic stabilizers can justify borrowing; assess individual budgets in context.",
    "sources": [
      {
        "publisher": "IMF",
        "url": "https://www.elibrary.imf.org/display/book/9798400255632/CH001.xml"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-peace",
    "country": "Universal",
    "topic": "Peace",
    "title": "Collective security and the power to block it",
    "thesis": "How can an institution charged with collective security act when its permanent members disagree?",
    "facts": "The UN Charter assigns the Security Council primary responsibility for international peace and security while giving China, France, Russia, the United Kingdom and the United States permanent-member veto power. The UN publishes a historical record of vetoes.",
    "context": "The veto was designed to retain major-power participation. Its use may reflect disagreement over a resolution's terms, legality or consequences, not necessarily opposition to peace itself.",
    "sources": [
      {
        "publisher": "UN Charter",
        "url": "https://www.un.org/en/about-us/un-charter/full-text"
      },
      {
        "publisher": "UN voting system",
        "url": "https://main.un.org/securitycouncil/en/content/voting-system"
      },
      {
        "publisher": "UN veto records",
        "url": "https://ask.un.org/faq/14353"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-abortion",
    "country": "Universal",
    "topic": "Abortion",
    "title": "Moral principles and public health",
    "thesis": "How should public policy reconcile conflicting moral convictions with autonomy and health?",
    "facts": "Pew's 2022 US survey found variation in views on abortion exceptions, including among religious groups. WHO's abortion fact sheet separately identifies barriers to safe, timely and affordable care as factors that can lead to unsafe abortion.",
    "context": "Moral concern for fetal life and autonomy or health can conflict. Public-health findings do not settle moral disagreements, and country-level laws cannot establish an individual's consistency.",
    "sources": [
      {
        "publisher": "Pew",
        "url": "https://www.pewresearch.org/religious-landscape-study/2022/05/06/americans-views-on-whether-and-in-what-circumstances-abortion-should-be-legal/"
      },
      {
        "publisher": "WHO",
        "url": "https://www.who.int/news-room/fact-sheets/detail/abortion"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-income",
    "country": "Germany",
    "topic": "Income",
    "title": "When tax preferences cross income brackets",
    "thesis": "Why might low-income and high-income voters prefer tax programmes that offer their own group less direct relief?",
    "facts": "ZEW's January 2025 modelling of federal election programmes found that proposed FDP, CDU/CSU and AfD tax changes particularly benefited higher earners, while SPD, Greens, Die Linke and BSW proposals concentrated relief on lower and middle incomes. This creates a potential trade-off both for a low-income FDP supporter and a high-income SPD supporter.",
    "context": "These are illustrative voter situations, not documented individual voting decisions. The modelling concerns proposals, not enacted policy. Public services, fiscal sustainability and growth expectations may matter more than immediate disposable income.",
    "sources": [
      {
        "publisher": "ZEW",
        "url": "https://www.zew.de/en/press/latest-press-releases/who-would-benefit-from-the-parties-relief-plans"
      },
      {
        "publisher": "ZEW fiscal analysis",
        "url": "https://www.zew.de/en/press/latest-press-releases/fiscal-effects-of-federal-election-manifestos"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-inheritance",
    "country": "Germany",
    "topic": "Inherited wealth",
    "title": "When large transfers qualify for tax relief",
    "thesis": "How should tax law balance equal treatment of wealth transfers with continuity of family businesses?",
    "facts": "Section 28a ErbStG provides a mechanism for conditional relief for qualifying large transfers of business assets. The Bundestag rejected an October 2026 proposal to abolish the needs assessment. The investigation concerns the statutory mechanism and parliamentary debate, not the tax liability of an individual taxpayer.",
    "context": "The conditions for relief and individual tax assessments are distinct. Lawful relief is not tax evasion. Business continuity, liquidity and tax equity are competing considerations.",
    "sources": [
      {
        "publisher": "German statute",
        "url": "https://www.gesetze-im-internet.de/erbstg_1974/__28a.html"
      },
      {
        "publisher": "Bundestag October vote",
        "url": "https://www.bundestag.de/parlament/plenum/abstimmung/abstimmung?id=1026"
      },
      {
        "publisher": "Bundestag November motion summary",
        "url": "https://www.bundestag.de/presse/hib/kurzmeldungen-1238176"
      },
      {
        "publisher": "Tagesschau",
        "url": "https://www.tagesschau.de/inland/innenpolitik/doepfner-erbschaftssteuer-100.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-market",
    "country": "United States",
    "topic": "Free market",
    "title": "Protection at the border, costs at home",
    "thesis": "Can protecting domestic producers also increase the costs paid by domestic buyers?",
    "facts": "The USITC's 2023 retrospective analysis covered tariffs under sections 232 and 301 that remained active on 15 March 2022. It found import prices rose approximately in proportion to tariffs, so US importers bore nearly their entire cost. In the semiconductor sector, section 301 tariffs reduced imports by an estimated 72.3%, increased US prices by 4.1% and increased the value of domestic production by 6.4%. This illustrates the simultaneous protection and cost effects of tariff policy.",
    "context": "These are estimates for affected sectors, not total economy-wide or household impacts. Domestic production gains and strategic supply resilience may justify costs; importer incidence is distinct from consumer incidence. The study does not estimate later tariffs.",
    "sources": [
      {
        "publisher": "USITC independent retrospective analysis",
        "url": "https://www.usitc.gov/press_room/news_release/2023/er0315_63679.htm"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-literacy",
    "country": "United States",
    "topic": "Political literacy",
    "title": "One word, several meanings: socialism",
    "thesis": "What does opposition to or support for socialism mean when Americans define the term differently?",
    "facts": "Gallup's September 2018 open-ended survey found that 17% of American adults described socialism in terms of government ownership or control of productive resources, compared with 34% in 1949. Other answers referred to equality, benefits or other concepts.",
    "context": "An open-ended definition question measures expressed meanings, not a political literacy test. Differences can reflect historical and ideological traditions; the survey cannot establish which definition is objectively understood by an individual.",
    "sources": [
      {
        "publisher": "Gallup",
        "url": "https://news.gallup.com/opinion/polling-matters/243362/meaning-socialism-americans-today.aspx"
      },
      {
        "publisher": "Brookings",
        "url": "https://www.brookings.edu/articles/socialism-a-short-primer/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-health",
    "country": "United States",
    "topic": "Healthcare",
    "title": "Tax relief and the cost of health coverage",
    "thesis": "How should tax reductions be weighed against projected changes in access to health insurance?",
    "facts": "CBO's 2026 outlook estimates the Medicaid changes in the 2025 reconciliation law will reduce Medicaid enrolment by 12.9 million and increase the uninsured population by 7.5 million in 2034. The enrolment estimate includes approximately 1.5 million duplicate records for people expected to retain eligibility in their state of residence. The law also contains tax provisions; their distributional effects are treated separately in us-income.",
    "context": "These are modelled changes relative to baseline, not actual observed losses. Some enrolment changes involve duplicate records or continued eligibility in another state. Tax relief, programme integrity and coverage are distinct policy objectives.",
    "sources": [
      {
        "publisher": "CBO 2026 budget outlook",
        "url": "https://www.cbo.gov/publication/62105/"
      },
      {
        "publisher": "CBO Medicaid chapter estimate",
        "url": "https://www.cbo.gov/publication/61837"
      },
      {
        "publisher": "CBO household resources analysis",
        "url": "https://www.cbo.gov/publication/61367"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-education",
    "country": "France",
    "topic": "Education and equality",
    "title": "Equal opportunity and unequal learning outcomes",
    "thesis": "How can a commitment to equal opportunity coexist with persistent differences in learning outcomes?",
    "facts": "INSEE reports PISA 2022 mathematics scores of 422 and 535 for the lowest and highest socioeconomic quarters in France, a difference of 113 points. The OECD-wide comparator has not been independently reconciled.",
    "context": "Socioeconomic status is associated with educational outcomes but does not establish a single causal mechanism. Family circumstances, prior learning and school conditions may contribute. These are historical 2022 results, not current attainment estimates. Editorial evidence disposition (5 December 2026): prior claim-specific receipt retained; unreconciled details not certified.",
    "sources": [
      {
        "publisher": "INSEE",
        "url": "https://www.insee.fr/fr/statistiques/8612522"
      },
      {
        "publisher": "OECD PISA 2022 country note",
        "url": "https://www.oecd.org/en/publications/pisa-2022-results-volume-i-and-ii-country-notes_ed6fbcc5-en/france_8008535b-en.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-tax-vote",
    "country": "France",
    "topic": "Wealth taxation",
    "title": "Property wealth taxation and the distribution of assets",
    "thesis": "How should a tax system balance the treatment of property wealth and other forms of household assets?",
    "facts": "France's tax administration reported approximately 193,600 tax households assessed for real-estate wealth tax (IFI) in 2025, representing €2.3 billion in assessments. INSEE reports that the wealthiest tenth of ordinary households in France excluding Mayotte held 47.9% of gross household wealth in early 2024.",
    "context": "IFI applies to qualifying real-estate assets rather than all wealth. Tax households and survey households are distinct populations; assessed tax is not necessarily collected revenue. These figures do not establish the distributional effect of alternative taxes.",
    "sources": [
      {
        "publisher": "DGFiP",
        "url": "https://www.impots.gouv.fr/dgfip-statistiques-limpot-sur-la-fortune-immobiliere-en-2025"
      },
      {
        "publisher": "INSEE",
        "url": "https://www.insee.fr/en/statistiques/8683606"
      },
      {
        "publisher": "DGFiP asset scope",
        "url": "https://www.impots.gouv.fr/particulier/questions/quels-biens-dois-je-declarer-limpot-sur-la-fortune-immobiliere-ifi"
      },
      {
        "publisher": "INSEE wealth distribution",
        "url": "https://www.insee.fr/fr/statistiques/2502915"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-growth",
    "country": "Cameroon",
    "topic": "Growth and jobs",
    "title": "Growth without sufficient employment",
    "thesis": "Why might an expanding economy fail to generate enough productive jobs?",
    "facts": "The World Bank's 2026 update estimates 3.4% growth in 2025, insufficient for substantial poverty reduction and enough quality jobs.",
    "context": "Growth and distribution are different measures; population growth and job quality matter.",
    "sources": [
      {
        "publisher": "World Bank 2026 economic update",
        "url": "https://www.worldbank.org/en/news/press-release/2026/11/19/cameroon-economic-update-2026-fiscal-and-debt-management-financing-for-development"
      },
      {
        "publisher": "World Bank macro poverty outlook October 2026",
        "url": "https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099648010232677089"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-debt",
    "country": "Cameroon",
    "topic": "Debt management",
    "title": "Below the debt ceiling, yet fiscally constrained",
    "thesis": "Can a government remain within a debt ceiling while struggling to meet its financing needs?",
    "facts": "The 2026 update reports debt below the regional ceiling alongside refinancing pressure, rising interest and arrears that restrict development spending.",
    "context": "A debt ratio does not measure near-term liquidity; maturity and interest costs matter.",
    "sources": [
      {
        "publisher": "World Bank 2026 development update",
        "url": "https://www.worldbank.org/en/news/press-release/2026/11/19/cameroon-economic-update-2026-fiscal-and-debt-management-financing-for-development"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-fuel",
    "country": "Cameroon",
    "topic": "Energy affordability",
    "title": "Cheap fuel and constrained budgets",
    "thesis": "How should affordable fuel be balanced against the cost of subsidies to public finances?",
    "facts": "The IMF's 2025 review records fuel subsidies of 3.4% of GDP in 2022. Subsequent price adjustment measures are distinct from demonstrated fiscal savings.",
    "context": "Subsidies cushion price shocks; compensation and distributional effects require assessment. Editorial evidence disposition (5 December 2026): prior claim-specific receipt retained; unreconciled details not certified.",
    "sources": [
      {
        "publisher": "IMF country report 25/222",
        "url": "https://www.elibrary.imf.org/view/journals/002/2025/222/article-A001-en.xml"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-oil",
    "country": "Cameroon",
    "topic": "Resource transparency",
    "title": "Oil receipts and treasury accountability",
    "thesis": "How can public resource revenue be made accountable when spending occurs outside ordinary treasury channels?",
    "facts": "The IMF 2025 review describes a commitment to transfer hydrocarbon receipts from SNH to the treasury after production costs and disclose expenditure formerly financed through direct interventions.",
    "context": "This is a reform commitment, not proof of theft or completed implementation.",
    "sources": [
      {
        "publisher": "IMF country report 25/222",
        "url": "https://www.elibrary.imf.org/view/journals/002/2025/222/article-A001-en.xml"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-forest",
    "country": "Cameroon",
    "topic": "Environment",
    "title": "Forest wealth and development",
    "thesis": "Can natural wealth support development without eroding the ecosystems on which it depends?",
    "facts": "The World Bank's 2025 forest-focused update proposes preserving vulnerable ecosystems while developing forest services and ecotourism.",
    "context": "Conservation can impose local opportunity costs; community rights and benefit sharing matter.",
    "sources": [
      {
        "publisher": "World Bank forest update",
        "url": "https://www.worldbank.org/en/news/press-release/2025/07/15/cameroon-economic-update-harnessing-forests-and-natural-wealth-for-sustainable-growth"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-textbooks",
    "country": "Cameroon",
    "topic": "Education",
    "title": "School access and learning resources",
    "thesis": "Can improvements in classroom resources coexist with barriers to attending school?",
    "facts": "The World Bank country overview reports textbook availability improving from one per 17 pupils before 2017 to one package of three essential textbooks per two pupils in 2022. Its February 2024 dedicated results article instead reports a baseline of 12 pupils per textbook in 2016 and the same improved package ratio in 2023. The sources describe different reporting dates; the country overview also describes continuing insecurity and fragility.",
    "context": "The different baseline ratios and reporting years are not reconciled; do not combine them or calculate a precise improvement factor. Project textbook provision is not a nationwide attendance, safety or learning outcome.",
    "sources": [
      {
        "publisher": "World Bank country overview",
        "url": "https://www.worldbank.org/ext/en/country/cameroon"
      },
      {
        "publisher": "World Bank project results February 2024",
        "url": "https://www.worldbank.org/en/results/2024/02/01/turning-pages-transforming-lives-cameroon-textbook-revolution"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-work",
    "country": "Cameroon",
    "topic": "Structural transformation",
    "title": "Leaving farming without higher productivity",
    "thesis": "Does a shift away from agriculture necessarily create more productive jobs?",
    "facts": "The World Bank describes labour moving out of agriculture into low-productivity urban services.",
    "context": "Urban employment can still improve opportunities; sector changes alone do not measure household welfare.",
    "sources": [
      {
        "publisher": "World Bank country overview",
        "url": "https://www.worldbank.org/ext/en/country/cameroon"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-exports",
    "country": "Cameroon",
    "topic": "Economic diversification",
    "title": "Agricultural exports and oil exposure",
    "thesis": "Does a change in the composition of exports demonstrate lasting economic diversification?",
    "facts": "The World Bank's country overview reports that stronger agricultural exports and softer imports helped narrow the current-account deficit in 2024 despite weaker oil production. Its updated country profile reports a widening deficit in 2025, reflecting weaker oil and log exports and higher imports despite strong cocoa exports.",
    "context": "Different World Bank releases revise historical deficit estimates; the direction of change is more robust than a cross-vintage numerical comparison. Agricultural export gains do not establish durable diversification or declining dependence on oil.",
    "sources": [
      {
        "publisher": "World Bank historical overview",
        "url": "https://www.worldbank.org/en/counTry/cameroon/overview"
      },
      {
        "publisher": "World Bank updated profile",
        "url": "https://www.worldbank.org/ext/en/country/cameroon"
      },
      {
        "publisher": "African Development Bank",
        "url": "https://www.afdb.org/en/countries-central-africa-republic-cameroun/cameroon-economic-outlook"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-arrears",
    "country": "Cameroon",
    "topic": "Public contracts",
    "title": "Public investment and unpaid obligations",
    "thesis": "How can public investment be sustained when government payment obligations accumulate?",
    "facts": "The IMF's July 2025 review describes a targeted net reduction in payment arrears of CFAF 233 billion for 2025 and reports domestic arrears clearance through bond issuance of CFAF 233 billion by end-March. The latter is a clearance flow, not proof of achieving the net annual target.",
    "context": "Gross clearance through bond issuance and net reduction in arrears over the year are distinct. Bond issuance changes the financing form; the review does not establish final net clearance or creditor-level outcomes. Editorial evidence disposition (5 December 2026): prior claim-specific receipt retained; unreconciled details not certified.",
    "sources": [
      {
        "publisher": "IMF country report 25/222",
        "url": "https://www.elibrary.imf.org/view/journals/002/2025/222/article-A001-en.xml"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-pension",
    "country": "France",
    "topic": "Pensions",
    "title": "Retirement protection and fiscal pressure",
    "thesis": "How can pension adequacy be protected while financing an ageing population?",
    "facts": "The OECD 2026 survey notes postponement of pension reform and recommends resuming implementation to address ageing pressures.",
    "context": "Retirement age changes have unequal effects by occupation and health.",
    "sources": [
      {
        "publisher": "OECD France 2026",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/executive-summary_54991856.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-spending",
    "country": "France",
    "topic": "Public expenditure",
    "title": "High spending and service efficiency",
    "thesis": "Does spending more on public programmes necessarily deliver better services?",
    "facts": "The OECD reports public spending reached 57.2% of GDP in 2025, 7.4 percentage points above the euro-area average.",
    "context": "Spending levels alone do not establish service quality or waste.",
    "sources": [
      {
        "publisher": "OECD public finances",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/putting-public-finances-on-a-sustainable-path-while-boosting-long-term-growth_a7381159.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-climate",
    "country": "France",
    "topic": "Climate policy",
    "title": "Climate targets and policy uncertainty",
    "thesis": "How do changes in policy design affect the credibility of long-term climate commitments?",
    "facts": "The OECD 2026 survey reports delays and repeated design changes in energy and climate strategy.",
    "context": "Policy revisions can reflect changing circumstances; measure actual emissions separately.",
    "sources": [
      {
        "publisher": "OECD France 2026",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/executive-summary_54991856.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-employment",
    "country": "France",
    "topic": "Employment",
    "title": "Improving employment with a remaining international gap",
    "thesis": "Why can employment improve while remaining below the OECD average?",
    "facts": "The OECD reports 69.4% employment among people aged 15–64 in 2025 versus 70.4% across the OECD.",
    "context": "Employment rates depend on education, demographics and institutions.",
    "sources": [
      {
        "publisher": "OECD France 2026",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/executive-summary_54991856.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-industry",
    "country": "France",
    "topic": "Industrial policy",
    "title": "Competitiveness and the cost of support",
    "thesis": "How should public support for industry be judged against the economic benefits it produces?",
    "facts": "The OECD's 2026 France survey finds that private R&D remains relatively modest despite comparatively generous support schemes. It recommends improving the effectiveness of innovation and competitiveness measures.",
    "context": "R&D support levels and realised productivity gains are different measures. The OECD's assessment does not establish that individual schemes fail or that all industrial support is inefficient.",
    "sources": [
      {
        "publisher": "OECD France 2026",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/executive-summary_54991856.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-debt",
    "country": "France",
    "topic": "Fiscal responsibility",
    "title": "Fiscal consolidation and coalition constraints",
    "thesis": "How can fiscal commitments be implemented when legislators disagree about who should bear the adjustment?",
    "facts": "The OECD describes political uncertainty since 2024 and difficulty building agreement on fiscal measures in a hung parliament.",
    "context": "Parliamentary disagreement is legitimate; fiscal choices involve distribution and timing.",
    "sources": [
      {
        "publisher": "OECD public finances",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/putting-public-finances-on-a-sustainable-path-while-boosting-long-term-growth_a7381159.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-housing",
    "country": "France",
    "topic": "Housing finance",
    "title": "Access to credit and financial resilience",
    "thesis": "How can households gain access to housing finance without taking on excessive debt?",
    "facts": "The OECD discusses broadening prudential rules to account for renovation and other loans in housing debt-to-income assessments.",
    "context": "Tighter credit assessment can protect borrowers but restrict financing; the recommendation is not enacted law.",
    "sources": [
      {
        "publisher": "OECD public finances",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/putting-public-finances-on-a-sustainable-path-while-boosting-long-term-growth_a7381159.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-inflation",
    "country": "Türkiye",
    "topic": "Inflation",
    "title": "Price stability and tight policy",
    "thesis": "Why might households still experience rising prices when inflation has fallen?",
    "facts": "The IMF reports annual inflation fell from 49.4% in September 2024 to 30.9% in December 2025 under tighter policy.",
    "context": "Falling inflation does not mean falling prices; distributional outcomes differ.",
    "sources": [
      {
        "publisher": "IMF Türkiye 2025 consultation",
        "url": "https://www.imf.org/en/news/articles/2026/02/13/pr-26047-turkiye-imf-executive-board-concludes-2025-article-iv-consultation"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-credit",
    "country": "Türkiye",
    "topic": "Monetary policy",
    "title": "Affordable borrowing and disinflation",
    "thesis": "How can policymakers reduce inflation without making borrowing prohibitively expensive?",
    "facts": "The IMF's 2025 Article IV consultation published in February 2026 identifies high interest rates and continuing financial-sector pressures associated with elevated inflation.",
    "context": "High real rates and persistent inflation present distinct financial pressures. The IMF findings do not establish that high interest rates alone caused financial-sector difficulties.",
    "sources": [
      {
        "publisher": "IMF staff report publication",
        "url": "https://www.imf.org/en/publications/cr/issues/2026/02/13/republic-of-trkiye-2025-article-iv-consultation-press-release-staff-report-and-statement-573962"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-deposits",
    "country": "Türkiye",
    "topic": "Currency protection",
    "title": "Currency stabilization and special guarantees",
    "thesis": "What happens when currency stabilization measures create special financial guarantees?",
    "facts": "The IMF records termination of new and renewed FX-protected deposit accounts for individuals in August 2025 except YUVAM accounts for eligible citizens abroad.",
    "context": "Different deposit schemes have different purposes; assess fiscal exposure and exchange risk.",
    "sources": [
      {
        "publisher": "IMF staff report",
        "url": "https://www.elibrary.imf.org/view/journals/002/2026/043/article-A001-en.xml"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-reconstruction",
    "country": "Türkiye",
    "topic": "Fiscal policy",
    "title": "Fiscal tightening and earthquake recovery",
    "thesis": "How can a government restrain spending while meeting urgent reconstruction needs?",
    "facts": "The IMF staff report recommends additional fiscal savings while protecting earthquake reconstruction spending.",
    "context": "This is an IMF recommendation, not an implemented budget; reconstruction is an essential competing priority.",
    "sources": [
      {
        "publisher": "IMF staff report",
        "url": "https://www.elibrary.imf.org/view/journals/002/2026/043/article-A001-en.xml"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-pensions",
    "country": "United Kingdom",
    "topic": "Pensions",
    "title": "Pension security and fiscal sustainability",
    "thesis": "How can pension incomes be protected without creating unsustainable future obligations?",
    "facts": "The OBR 2025 fiscal-risk report identifies the triple lock and population ageing as major drivers of projected pension expenditure.",
    "context": "Projections depend on assumptions; pension adequacy is a separate objective.",
    "sources": [
      {
        "publisher": "OBR fiscal risks 2025",
        "url": "https://obr.uk/frs/fiscal-risks-and-sustainability-july-2025/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-housing",
    "country": "United Kingdom",
    "topic": "Housing",
    "title": "Housing costs and future pensioner support",
    "thesis": "How can retirement income protection be effective when housing costs remain high?",
    "facts": "The OBR identifies high housing costs relative to pensioner incomes as a risk for housing-benefit spending.",
    "context": "Housing tenure and regional rents vary; projections are conditional.",
    "sources": [
      {
        "publisher": "OBR fiscal risks 2025",
        "url": "https://obr.uk/frs/fiscal-risks-and-sustainability-july-2025/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-fuel",
    "country": "United Kingdom",
    "topic": "Motoring taxes",
    "title": "Affordable motoring and public revenue",
    "thesis": "What is the budgetary cost of protecting motorists from fuel-tax increases?",
    "facts": "The OBR outlook estimates continued fuel-duty freezes through 2029–30 would increase borrowing by £4.3 billion.",
    "context": "The OBR estimate is a conditional scenario against its forecast baseline, not a realised cost. The exact edition and table locator have not yet been established in the editorial evidence record.",
    "sources": [
      {
        "publisher": "OBR economic outlooks",
        "url": "https://obr.uk/economic-and-fiscal-outlooks/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-climate",
    "country": "United Kingdom",
    "topic": "Climate",
    "title": "Climate commitments and fiscal costs",
    "thesis": "How should the near-term costs of climate action be weighed against future damage?",
    "facts": "The OBR 2025 report examines long-run fiscal costs from climate damage and mitigation.",
    "context": "Mitigation spending may avoid future damage; timing and uncertainty matter.",
    "sources": [
      {
        "publisher": "OBR fiscal risks 2025",
        "url": "https://obr.uk/frs/fiscal-risks-and-sustainability-july-2025/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-immigration",
    "country": "United States",
    "topic": "Immigration",
    "title": "Immigration as an electoral priority",
    "thesis": "How important is immigration to voters, and what can issue salience actually tell us about their preferences?",
    "facts": "Pew's September 2024 survey found 82% of Trump supporters called immigration very important to their vote, up 21 points from 2020.",
    "context": "The survey measures issue salience, not immigration histories or support for every specific policy.",
    "sources": [
      {
        "publisher": "Pew election issues 2024",
        "url": "https://www.pewresearch.org/politics/2024/09/09/issues-and-the-2024-election/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-abortion",
    "country": "United States",
    "topic": "Abortion",
    "title": "Religious diversity in US abortion attitudes",
    "thesis": "How much variation in abortion attitudes exists across religious affiliations in the United States?",
    "facts": "Pew's US abortion survey reports variation in abortion views across religious affiliations.",
    "context": "Group averages do not identify an individual's moral position or voting decision.",
    "sources": [
      {
        "publisher": "Pew abortion survey",
        "url": "https://www.pewresearch.org/religion/fact-sheet/public-opinion-on-abortion/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-pensions",
    "country": "Germany",
    "topic": "Gender and pensions",
    "title": "Equal rights and unequal retirement income",
    "thesis": "Why might equal formal pension rules produce different retirement incomes?",
    "facts": "The OECD reports women's average pensions were 26% below men's in 2024, with a larger gap in western Germany.",
    "context": "Lifetime earnings, care breaks and pension rules all contribute; the statistic is not a causal estimate.",
    "sources": [
      {
        "publisher": "OECD pensions Germany 2025",
        "url": "https://www.oecd.org/en/publications/pensions-at-a-glance-2025-country-notes_8a53ef12-en/germany_c480c8fa-en.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-retirement",
    "country": "Germany",
    "topic": "Retirement incentives",
    "title": "Working longer without additional pension rights",
    "thesis": "How can retirement rules encourage continued employment while limiting new pension entitlements?",
    "facts": "Sections 5(4) and 172 SGB VI provide for insurance exemption for employees receiving a full old-age pension after reaching the statutory retirement age, continued employer contributions and a written or electronic waiver of the exemption.",
    "context": "The exemption is not universal for everyone beyond retirement age. Eligible employees may waive it to accrue additional pension rights; employer contributions in exempt employment support system financing. Editorial evidence disposition (5 December 2026): targeted official source retrieved; only supported core claim retained; other details remain unverified.",
    "sources": [
      {
        "publisher": "OECD Germany pension note",
        "url": "https://www.oecd.org/en/publications/pensions-at-a-glance-2025-country-notes_8a53ef12-en/germany_c480c8fa-en.html"
      },
      {
        "publisher": "SGB VI section 5",
        "url": "https://www.gesetze-im-internet.de/sgb_6/__5.html"
      },
      {
        "publisher": "SGB VI section 172",
        "url": "https://www.gesetze-im-internet.de/sgb_6/__172.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-growth",
    "country": "Brazil",
    "topic": "Growth",
    "title": "Economic expansion and household pressure",
    "thesis": "Why can economic growth coexist with financial pressure on households?",
    "facts": "The World Bank reports Brazilian real GDP grew 2.3% in 2025. Its country outlook projects slower growth and private consumption in 2026 amid high interest rates, a cooling labour market and rising household debt.",
    "context": "The 2025 growth estimate and the 2026 outlook refer to different periods. Forecast consumption developments are not final outcomes.",
    "sources": [
      {
        "publisher": "World Bank Brazil overview",
        "url": "https://www.worldbank.org/ext/en/country/brazil"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-trade",
    "country": "Brazil",
    "topic": "Trade",
    "title": "Domestic industry and openness",
    "thesis": "How should domestic industrial protection be balanced against opportunities from international competition?",
    "facts": "The World Bank identifies gradual trade openness and business-environment improvements as potential growth priorities.",
    "context": "This is policy advice, not evidence that every protection measure is harmful.",
    "sources": [
      {
        "publisher": "World Bank Brazil overview",
        "url": "https://www.worldbank.org/ext/en/country/brazil"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-tax",
    "country": "Brazil",
    "topic": "Tax reform",
    "title": "Simplification and transition costs",
    "thesis": "How can simpler tax rules improve productivity while creating adjustment costs?",
    "facts": "The World Bank expects indirect-tax reform to support medium-term productivity.",
    "context": "Expected gains are forecasts; transition and distributional impacts need assessment.",
    "sources": [
      {
        "publisher": "World Bank Brazil overview",
        "url": "https://www.worldbank.org/ext/en/country/brazil"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-religion",
    "country": "United States",
    "topic": "Religion",
    "title": "Religious values and government neutrality",
    "thesis": "How do voters distinguish religious influence on public values from government establishment of religion?",
    "facts": "Pew's survey published in June 2024 found 56% of Trump supporters preferred separating religion from government policy, while 59% supported promoting Christian moral values without establishing Christianity as the official religion.",
    "context": "These questions measure different aspects of church-state relations. Aggregate shares do not reveal which individuals gave both answers; promoting values is not necessarily establishing religion.",
    "sources": [
      {
        "publisher": "Pew",
        "url": "https://www.pewresearch.org/politics/2024/06/06/religious-values-and-the-2024-election/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-voting",
    "country": "United States",
    "topic": "Voting rights",
    "title": "Equal participation and federal oversight",
    "thesis": "How should equal voting access be protected while respecting constitutional limits on federal oversight?",
    "facts": "On 25 June 2013 the Supreme Court invalidated the Section 4(b) coverage formula of the Voting Rights Act. The Department of Justice explains that formerly covered jurisdictions no longer automatically require Section 5 preclearance, unless subject to a separate court order under Section 3(c).",
    "context": "The Court's constitutional reasoning and the continuing role of other voting-rights protections must be distinguished from the effects of individual state election laws.",
    "sources": [
      {
        "publisher": "DOJ",
        "url": "https://www.justice.gov/crt/about-section-5-voting-rights-act"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-fiscal",
    "country": "United States",
    "topic": "Fiscal responsibility",
    "title": "Fiscal priorities and mounting interest costs",
    "thesis": "How do mounting interest payments affect the ability to finance other public priorities?",
    "facts": "GAO's 2026 fiscal health report finds that federal net interest spending exceeded national defense spending in fiscal 2025. Publicly held debt reached $31.3 trillion in April 2026.",
    "context": "Debt reflects decisions spanning administrations, economic shocks and interest rates; the aggregate cannot be assigned to a single president or party.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-26-108610"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-maternal",
    "country": "United States",
    "topic": "Maternal health",
    "title": "Protecting life and unequal maternal outcomes",
    "thesis": "How should policies concerning fetal life and maternal health be evaluated against distinct health outcomes?",
    "facts": "The 2022 Dobbs ruling overturned Roe and Casey. CDC's 2024 maternal mortality report presents rates by age and race or Hispanic origin. These are descriptive statistics, not an estimate of the effect of abortion law changes.",
    "context": "Maternal mortality data alone cannot establish the effect of Dobbs or specific abortion restrictions. The legal and ethical interests involved differ; state-level causal research is needed. Editorial evidence disposition (5 December 2026): targeted official source retrieved; only supported core claim retained; other details remain unverified.",
    "sources": [
      {
        "publisher": "Supreme Court opinion via Cornell",
        "url": "https://www.law.cornell.edu/supremecourt/text/19-1392"
      },
      {
        "publisher": "CDC",
        "url": "https://www.cdc.gov/nchs/data/hestat/hestat113.htm"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-debt",
    "country": "Germany",
    "topic": "Fiscal discipline",
    "title": "Debt limits and exceptional borrowing",
    "thesis": "When is exceptional borrowing compatible with a commitment to fiscal discipline?",
    "facts": "On 18 March 2025 the outgoing Bundestag approved a constitutional amendment introduced by SPD and CDU/CSU, with 512 votes in favour and 206 against. It enabled a €500 billion infrastructure and climate fund outside ordinary debt-brake limits.",
    "context": "Investment borrowing can be reconciled with debt discipline under a revised rule. The vote itself does not establish that promised investments have been delivered.",
    "sources": [
      {
        "publisher": "Bundestag debate",
        "url": "https://www.bundestag.de/dokumente/textarchiv/2025/kw12-de-sondersitzung-1056916"
      },
      {
        "publisher": "Bundestag recorded vote",
        "url": "https://www.bundestag.de/parlament/plenum/abstimmung/abstimmung?id=951"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-housing",
    "country": "Germany",
    "topic": "Housing",
    "title": "Affordable housing and household budgets",
    "thesis": "What does the burden of rent reveal about the gap between housing affordability goals and household budgets?",
    "facts": "Destatis's initial 2022 microcensus housing results, published on 31 March 2023, reported that main tenant households spent an average of 27.8% of household net income on rent including cold ancillary costs but excluding heating. Around 3.1 million households faced a rental burden of at least 40%.",
    "context": "Rent regulation, construction incentives and income support can affect tenants and supply differently. The statistics alone do not attribute affordability problems to a party.",
    "sources": [
      {
        "publisher": "Destatis release 129",
        "url": "https://www.destatis.de/DE/Presse/Pressemitteilungen/2023/03/PD23_129_12_63.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-migration",
    "country": "Germany",
    "topic": "Immigration and labour",
    "title": "Restricting immigration while recruiting workers",
    "thesis": "How can restrictions on some kinds of migration coexist with efforts to recruit skilled workers?",
    "facts": "Germany's Skilled Immigration Act provides a framework for skilled migration. The cited OECD and Federal Employment Agency assessments discuss workforce shortages; specific sector findings were not independently verified in this pass.",
    "context": "Skilled migration, asylum and irregular migration are distinct legal categories. Supporting restrictions in one category can coexist with recruitment in another. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "OECD",
        "url": "https://www.oecd.org/en/publications/international-migration-outlook-2026_a9eab36b-en/full-report/germany_2268e3e8.html"
      },
      {
        "publisher": "Federal Employment Agency",
        "url": "https://www.arbeitsagentur.de/en/press/2026-32-specialists-remain-in-short-supply-immigration-continues-to-grow-in-importance"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-pay",
    "country": "Germany",
    "topic": "Gender equality",
    "title": "Equal opportunity and unequal hourly earnings",
    "thesis": "Why can formal equality coexist with differences in average hourly earnings?",
    "facts": "Destatis reports that in 2025 women's average gross hourly earnings were €22.81 compared with €27.05 for men, an unadjusted gap of 16%.",
    "context": "The unadjusted gap is not a measure of discrimination in equal work. Occupational mix, working arrangements, experience and other factors contribute. Regional details remain a research lead rather than a revalidated finding.",
    "sources": [
      {
        "publisher": "Destatis December 2025 press release",
        "url": "https://www.destatis.de/DE/Presse/Pressemitteilungen/2025/12/PD25_453_621.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-emissions",
    "country": "Germany",
    "topic": "Environment",
    "title": "Assessing sectoral emissions trends",
    "thesis": "Can major reductions in one sector coexist with continuing emissions challenges elsewhere?",
    "facts": "The European Commission's Germany climate factsheet is cited for sectoral emissions changes. The original PDF figures were not independently verified in this review; the numerical comparison is withheld.",
    "context": "Sector shares are not sectoral target violations. Changes in electricity, transport and industrial demand must be assessed separately. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "European Commission",
        "url": "https://climate.ec.europa.eu/document/download/994aa301-59ec-4237-b5d2-981c27fc8704_en?filename=de_2025_factsheet_en.pdf"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-diaspora",
    "country": "Türkiye",
    "topic": "Diaspora",
    "title": "Political preferences across borders",
    "thesis": "How do Turkish overseas voting patterns differ, and what can they tell us about political preferences abroad?",
    "facts": "Al Jazeera's May 2023 reporting describes differences in overseas voting preferences in Türkiye's presidential runoff. The precise country percentages have not been independently verified in this review.",
    "context": "Reported results concern participating voters, not all residents of Turkish origin. They do not establish motives or attitudes to civil liberties; demographics, turnout and migration histories may differ. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Al Jazeera",
        "url": "https://www.aljazeera.com/news/2023/5/29/how-did-turks-living-abroad-vote-in-turkeys-run-off-election"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-women",
    "country": "Türkiye",
    "topic": "Women's protection",
    "title": "Domestic protection and international commitments",
    "thesis": "What does leaving an international protection treaty change when domestic protections remain in place?",
    "facts": "Türkiye withdrew from the Istanbul Convention in July 2021. The cited European Commission assessment discusses domestic protection and violence against women; its specific 2026 findings remain unverified in this review.",
    "context": "Leaving the treaty is distinct from abolishing national protection legislation. The Commission assessment was retrieved as indexed text; specific service-level gaps were not independently established. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Council of Europe PACE report",
        "url": "https://pace.coe.int/en/files/30242/html"
      },
      {
        "publisher": "European Commission",
        "url": "https://publications.europa.eu/resource/cellar/4394204a-d86a-11f1-8501-01aa75ed71a1.0001.03/DOC_1"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-justice",
    "country": "Türkiye",
    "topic": "Judicial independence",
    "title": "Treaty membership and execution of judgments",
    "thesis": "How can membership of an international rights system coexist with disputes over implementing its judgments?",
    "facts": "The cited Council of Europe execution record concerns implementation of European Court of Human Rights judgments in the Kavala case. Specific structural findings and current execution status were not independently verified in this review.",
    "context": "The record concerns specific judicial decisions and institutional obligations, not the motives of all judges or Turkish citizens. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Council of Europe",
        "url": "https://hudoc.exec.coe.int/?i=004-55161"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-employment",
    "country": "Türkiye",
    "topic": "Women's employment",
    "title": "Economic participation and unpaid care",
    "thesis": "How do unpaid care responsibilities interact with goals of higher women's employment?",
    "facts": "The cited OECD 2025 survey discusses barriers to women's labour participation in Türkiye. The precise TurkStat housework percentage was not independently verified and is withheld.",
    "context": "Care preferences, childcare access and employment opportunities interact. A survey response does not imply coercion or opposition to women's employment. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "OECD",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-turkiye-2025_d01c660f-en/full-report/removing-the-barriers-to-female-labour-market-participation_e6095292.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-refugees",
    "country": "Türkiye",
    "topic": "Migration",
    "title": "Refugee protection and integration",
    "thesis": "How can a country host a large refugee population while managing long-term integration and migration?",
    "facts": "UNHCR's Türkiye country profile describes refugee protection, including temporary protection for Syrians. The end-2025 population totals were not independently verified in this review.",
    "context": "UNHCR's country profile reports rounded figures for end-2025; other statistical series may use different definitions of refugee and protection status. Hosting refugees, future admissions and integration are distinct policy questions. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "UNHCR",
        "url": "https://www.unhcr.org/countries/republic-tuerkiye"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-rwanda",
    "country": "United Kingdom",
    "topic": "Asylum and accountability",
    "title": "Deterrence ambitions and uncertain value for money",
    "thesis": "How should a proposed deterrence policy be evaluated when its expected impact is uncertain?",
    "facts": "The UK's Rwanda partnership faced a Supreme Court ruling in 2023. The cited Public Accounts Committee report concerns value-for-money and deterrence evidence; its precise findings were not independently verified in this review.",
    "context": "The government's subsequent treaty and legislation sought to address the court's concerns. Deterrence effects cannot be isolated from other border policies; the scheme was subsequently discontinued. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "UK Parliament",
        "url": "https://publications.parliament.uk/pa/cm5804/cmselect/cmpubacc/639/report.html"
      },
      {
        "publisher": "UK legislation",
        "url": "https://www.legislation.gov.uk/ukpga/2025/31/notes/division/3/index.htm"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-migration",
    "country": "United Kingdom",
    "topic": "Migration and education",
    "title": "Migration categories and policy objectives",
    "thesis": "How can a country attract international students and workers while pursuing lower migration?",
    "facts": "The cited ONS provisional release classifies arrivals by migration purpose. The precise June 2026 percentages and trends were not independently verified and are withheld.",
    "context": "Arrivals are not net migration, and international students can later change visa category. Education exports and migration controls can involve competing objectives. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "ONS",
        "url": "https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-nhs",
    "country": "United Kingdom",
    "topic": "Healthcare",
    "title": "Universal access and waiting times",
    "thesis": "How can a commitment to universal healthcare coexist with lengthy waits for treatment?",
    "facts": "The Institute for Government's 2026 tracker reports that England's elective waiting list fell from 7.6 million at the 2024 election to 7.1 million in March 2026 before rising to 7.4 million in August.",
    "context": "Waiting-list entries are not unique people. Performance depends on demand, staffing and capacity; the sequence does not establish a single government's causal responsibility.",
    "sources": [
      {
        "publisher": "Institute for Government",
        "url": "https://www.instituteforgovernment.org.uk/publication/performance-tracker-2026/nhs"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-water",
    "country": "United Kingdom",
    "topic": "Public utilities",
    "title": "Private operation and environmental obligations",
    "thesis": "How should private utility operators be held accountable for public environmental obligations?",
    "facts": "Ofwat's wastewater investigation register records closed enforcement cases and published final decisions for Thames Water and Severn Trent, including breaches of wastewater obligations.",
    "context": "The findings concern specific companies and legal obligations, not all private operators or the causal effect of privatisation. Remedial actions and subsequent compliance require separate evaluation.",
    "sources": [
      {
        "publisher": "Ofwat",
        "url": "https://www.ofwat.gov.uk/investigation-into-sewage-treatment-works-and-networks/"
      },
      {
        "publisher": "Ofwat Severn Trent",
        "url": "https://www.ofwat.gov.uk/ofwat-finds-severn-trent-water-in-breach-of-wastewater-obligations/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-aviation",
    "country": "United Kingdom",
    "topic": "Aviation",
    "title": "Expanding mobility and decarbonising flight",
    "thesis": "How can expanding air travel be reconciled with commitments to reduce aviation emissions?",
    "facts": "The Climate Change Committee's 2025 report found aviation emissions in 2024 above the trajectory expected in the 2022 Jet Zero Strategy and recommended stronger sectoral mitigation policy.",
    "context": "Air connectivity provides economic benefits. Cleaner fuels and technology may reduce emissions, but their deployment and lifecycle effects need assessment.",
    "sources": [
      {
        "publisher": "Climate Change Committee",
        "url": "https://www.theccc.org.uk/publication/progress-in-reducing-emissions-2025-report-to-parliament/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-oil",
    "country": "Brazil",
    "topic": "Environment and extraction",
    "title": "Protecting the Amazon while expanding oil production",
    "thesis": "How can forest conservation coexist with plans to develop additional fossil fuel resources?",
    "facts": "The Congressional Research Service's October 2026 report describes the Lula administration's support for environmental protection alongside oil and gas expansion, including prospective Amazon Basin production. Brazil's official inventory release reports a 27% reduction in net greenhouse gas emissions from 2022 to 2024.",
    "context": "Net national emissions are not the same as deforestation-only emissions. Exploration differs from production, and the figures do not establish the effects of individual oil projects.",
    "sources": [
      {
        "publisher": "CRS report, October 29 2026",
        "url": "https://www.everycrsreport.com/files/2026-10-29_R46236_423f4844cafb269256f325c62aa917910f1254d1.html"
      },
      {
        "publisher": "Brazil government inventory release",
        "url": "https://www.gov.br/secom/pt-br/acompanhe-a-secom/noticias/2026/11/brasil-reduz-em-27-as-emissoes-de-gases-de-efeito-estufa-entre-2022-e-2024/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-electricity",
    "country": "Brazil",
    "topic": "Energy transition",
    "title": "Clean electricity and fossil-dependent transport",
    "thesis": "Why does a largely renewable electricity supply not guarantee low-carbon transport?",
    "facts": "Brazil's Energy Research Office reports renewables supplied 88.2% of electricity in 2024, compared with 22.5% of transport energy.",
    "context": "Electricity and transport energy have different denominators. Biofuel, electrification and infrastructure policies face different constraints; clean electricity alone does not mean a fully decarbonised economy.",
    "sources": [
      {
        "publisher": "EPE",
        "url": "https://www.epe.gov.br/en/press-room/news/epe-publishes-the-summary-report-brazilian-energy-balance-2025"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-poverty",
    "country": "Brazil",
    "topic": "Social protection",
    "title": "Reducing poverty while relying on transfers",
    "thesis": "How should immediate poverty relief through transfers be distinguished from durable improvements in earning opportunities?",
    "facts": "IBGE estimates that 4.4% of Brazil's population lived in extreme poverty in 2023, compared with a hypothetical 11.2% if federal social programmes had not been included in measured household resources.",
    "context": "The counterfactual removes transfers mechanically and is not a full behavioural model. Employment, productivity and programme design also influence long-term poverty.",
    "sources": [
      {
        "publisher": "IBGE",
        "url": "https://agenciadenoticias.ibge.gov.br/en/agencia-news/2184-news-agency/news/42113-in-2023-poverty-in-the-country-drops-to-lowest-level-since-2012"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-quotas",
    "country": "Brazil",
    "topic": "Equal opportunity",
    "title": "Universal educational opportunity and targeted admissions",
    "thesis": "How can universal equal opportunity be pursued through targeted admissions rules?",
    "facts": "Law 14.723 of November 2023 updated federal university quota rules, including provisions for quilombola students and other specified groups linked to population proportions.",
    "context": "Supporters emphasize remediation of structural barriers; objections may concern how individual disadvantage is measured. The law itself is not evidence that any beneficiary opposes the programme.",
    "sources": [
      {
        "publisher": "Brazil federal law",
        "url": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14723.htm"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-sanitation",
    "country": "Brazil",
    "topic": "Public infrastructure",
    "title": "Household facilities and shared sanitation",
    "thesis": "Why does widespread access to household bathrooms not guarantee access to collective sanitation networks?",
    "facts": "IBGE's 2022 census found 97.8% of residents lived in homes with at least one exclusive-use bathroom, while 62.5% of the population had sewage collection.",
    "context": "Private bathroom access and sewer networks measure different services; alternative treatment systems can also be appropriate. The gap indicates a need to examine infrastructure access.",
    "sources": [
      {
        "publisher": "IBGE",
        "url": "https://educa.ibge.gov.br/jovens/materias-especiais/22064-caracteristicas-dos-domicilios-censo-2022.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-women",
    "country": "Brazil",
    "topic": "Political representation",
    "title": "Political equality and parliamentary representation",
    "thesis": "How can equal political rights coexist with unequal representation in parliament?",
    "facts": "IPU historical data report women held 18.1% of seats in Brazil's Chamber of Deputies in December 2024 and 17.2% in December 2025.",
    "context": "These are lower-chamber figures at specified dates, not the share across both parliamentary houses. Representation and policy influence are distinct.",
    "sources": [
      {
        "publisher": "IPU Chamber of Deputies historical representation",
        "url": "https://data.ipu.org/parliament/BR/BR-LC01/data-on-women/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-carbon",
    "country": "Brazil",
    "topic": "Climate regulation",
    "title": "Carbon pricing and uneven emissions coverage",
    "thesis": "How can carbon pricing address emissions when sectors face different regulatory and practical constraints?",
    "facts": "Brazil enacted Law 15.042 on 11 December 2024 establishing a regulated emissions trading framework. Its official 2024 emissions inventory separately covers energy, industry, agriculture, land use and waste.",
    "context": "The law establishes a regulatory framework, not immediate universal pricing. Sector-specific coverage and implementation outcomes require separate assessment.",
    "sources": [
      {
        "publisher": "Brazil Law 15.042",
        "url": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l15042.htm"
      },
      {
        "publisher": "Brazil government",
        "url": "https://www.gov.br/secom/en/latest-news/2026-1/brazil-cuts-greenhouse-gas-emissions-by-27-from-2022-to-2024/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-central-bank",
    "country": "Argentina",
    "topic": "Campaign pledge and monetary policy",
    "title": "Dollarisation objectives and exchange-rate transition",
    "thesis": "How should a conditional long-term currency objective be evaluated alongside interim exchange-rate arrangements?",
    "facts": "Documented: Buenos Aires Times reports that Javier Milei reaffirmed his campaign promise to dollarise and that his government's stated end goal since taking office is to shut the central bank, after first clearing its balance sheet. In April 2025, alongside an IMF programme, the government moved to a crawling band for the peso (PIIE). In December 2025 the central bank announced that from January 2026 the band limits would track inflation and that it would begin 'a phase of remonetisation and reserve accumulation' (Buenos Aires Times).",
    "context": "Counterargument to weigh: the blueprint made dollarisation conditional on first clearing the bank's balance sheet, so a sequencing gap, not abandonment, may explain the difference. Limit: no cited source says the band 'replaced' dollarisation, and no primary document (campaign platform, central-bank or IMF text) was retrieved; the closure pledge is attributed here to the government's stated end goal, not a campaign slogan.",
    "sources": [
      {
        "publisher": "Buenos Aires Times",
        "url": "https://batimes.com.ar/news/economy/milei-lays-out-blueprint-toward-dollarisation.phtml"
      },
      {
        "publisher": "Peterson Institute for International Economics",
        "url": "https://www.piie.com/blogs/realtime-economics/2026/argentinas-fragile-monetary-framework-risks-renewed-volatility"
      },
      {
        "publisher": "Buenos Aires Times",
        "url": "https://batimes.com.ar/news/economy/argentina-to-adjust-pesos-exchange-rate-bands-in-line-with-inflation.phtml"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-treasury-swap",
    "country": "Argentina",
    "topic": "Market doctrine and official support",
    "title": "A US Treasury swap line and the 'bailout' label",
    "thesis": "How should cross-border official support be described when the US Treasury and independent analysts disagree on whether it is a bailout?",
    "facts": "NBC News reported that the US Treasury finalised a $20 billion currency swap framework with Argentina's central bank in October 2025 and purchased pesos. The Council on Foreign Relations described the swap as support through the Exchange Stabilization Fund and discussed whether it constituted a bailout. Treasury Secretary Scott Bessent disputed that characterization.",
    "context": "A currency swap framework is distinct from a grant or direct government credit line. The drawn amount, subsequent repayment and current status are not established here.",
    "sources": [
      {
        "publisher": "NBC News",
        "url": "https://www.nbcnews.com/business/economy/us-buys-argentine-pesos-finalizes-20-billion-currency-swap-rcna236781"
      },
      {
        "publisher": "Council on Foreign Relations",
        "url": "https://www.cfr.org/article/will-trumps-20-billion-backing-help-milei-change-argentinas-fortunes"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-imf-reserves",
    "country": "Argentina",
    "topic": "IMF commitments",
    "title": "A reserve-building promise to the IMF",
    "thesis": "When a government commits to a creditor on a policy rule, how should a missed target be weighed against stated priorities such as price stability?",
    "facts": "The IMF's July 2025 first programme review confirmed that Argentina missed its mid-June net international reserves accumulation target and described corrective measures. Its May 2026 second review confirmed that the end-December 2025 reserves target was also missed, while most key performance criteria and indicative targets were met.",
    "context": "A missed programme target is not necessarily deliberate breach. The reviews identify external pressures, corrective measures and progress in fiscal and other reforms. Net international reserves differ from gross reserves.",
    "sources": [
      {
        "publisher": "IMF first review",
        "url": "https://www.imf.org/en/news/articles/2025/07/31/pr25272-argentina-imf-completes-first-review-of-the-extended-arrangement-under-the-eff"
      },
      {
        "publisher": "IMF second review",
        "url": "https://www.imf.org/en/news/articles/2026/05/21/pr26165-argentina-imf-completes-2nd-rev-of-extended-arr-under-eff-concludes-2026-aiv-consultation"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-vip-vaccine",
    "country": "Argentina",
    "topic": "Early vaccine access",
    "title": "An early vaccination disclosure and ministerial resignation",
    "thesis": "How should a vaccination priority order be protected from informal exceptions?",
    "facts": "Documented: Argentine journalist Horacio Verbitsky said on radio that, owing to his long friendship with Health Minister Gines Gonzalez Garcia, he had been vaccinated at the ministry ahead of the general population (Buenos Aires Times). Gonzalez Garcia resigned on 19 February 2021 at the president's request, and President Alberto Fernandez called his conduct 'unforgivable' and said he had refused invitations to skip the queue (Buenos Aires Times; Al Jazeera). Local media reported that prosecutors opened an investigation. The ministry's successor, Carla Vizzotti, said there was no VIP immunisation programme and that it involved a small number of people.",
    "context": "Counterargument to weigh: the ministry said it was not a policy of reserving vaccines for the privileged; the scale of out-of-turn vaccination was disputed at the time. Limit: the sources do not report the outcome of the investigation; no wrongdoing by any named person other than what the sources attribute is asserted here.",
    "sources": [
      {
        "publisher": "Buenos Aires Times",
        "url": "https://www.batimes.com.ar/news/amp/argentina/fernandez-slams-unforgivable-vaccine-line-jump-scandal.phtml"
      },
      {
        "publisher": "Al Jazeera (AFP)",
        "url": "https://www.aljazeera.com/news/2021/2/21/argentina-president-decries-unforgivable-vaccine-scandal"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-macri-zero-poverty",
    "country": "Argentina",
    "topic": "Poverty and a campaign pledge",
    "title": "'Zero poverty': a 2015 pledge and the poverty data that followed",
    "thesis": "How should a headline goal with no timetable be judged against the poverty data recorded during the term?",
    "facts": "Chequeado and the Wilson Center discuss Mauricio Macri's stated zero-poverty objective during the 2015 campaign and the absence of a firm timetable. Chequeado compares subsequent poverty estimates; the exact historical series were not independently reconciled in this review.",
    "context": "Counterargument to weigh: the pledge named no date, so some observers read it as a long-term aim; Chequeado also notes that INDEC data from 2007 to 2015 was published with reservations after the statistics office was intervened, which limits comparison with the pre-2015 baseline. Limit: the figures are for the first half of 2019 and are not later data; Chequeado's own rating is an editorial judgment and this record does not assign blame between policies, the 2018 currency crisis or the global environment. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Chequeado",
        "url": "https://chequeado.com/ultimas-noticias/macri-tenemos-como-objetivo-lograr-una-argentina-con-pobreza-cero-2019/"
      },
      {
        "publisher": "Wilson Center",
        "url": "https://www.wilsoncenter.org/article/pobreza-cero-dream-deferred"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-olivos-party",
    "country": "Argentina",
    "topic": "Public-health rules and officials' own conduct",
    "title": "Lockdown restrictions and accountability at the presidential residence",
    "thesis": "How should officials' compliance with public restrictions be assessed when alleged violations are addressed through court-approved reparations?",
    "facts": "Argentina's federal prosecution service records a gathering at the Olivos presidential residence on 14 July 2020 during pandemic restrictions. On 23 May 2022 a federal judge approved financial reparation agreements of ARS 1.6 million from Alberto Fernández and ARS 1.4 million from Fabiola Yáñez, with closure of the criminal case conditional on compliance. The cited announcement does not establish a subsequent final closure order.",
    "context": "Approval of the agreements is not a criminal conviction or proof of a later dismissal. The investigation concerns consistency between public restrictions and officials' conduct, not the merits of pandemic policy.",
    "sources": [
      {
        "publisher": "Argentine federal prosecution service",
        "url": "https://www.fiscales.gob.ar/fiscalias/san-isidro-el-juez-homologo-los-acuerdos-de-la-fiscalia-con-el-presidente-y-la-primera-dama-para-reparar-economicamente-el-dano-por-la-violacion-de-las-medidas-sanitarias/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-libra",
    "country": "Argentina",
    "topic": "Anti-establishment rhetoric and accountability",
    "title": "The $LIBRA inquiry and a president's ethics obligations",
    "thesis": "How should an allegation by a parliamentary minority be reported when it concerns a president's promotion of a private venture?",
    "facts": "Allegation, not a court finding: in November 2025 a Chamber of Deputies investigative commission, with a report signed by 15 opposition deputies, concluded that President Milei may have breached the Public Ethics Law (25.188) by promoting a private crypto venture, $LIBRA, without consulting state technical or legal bodies (MercoPress). The Buenos Aires Herald notes the report is not a criminal investigation and cannot make direct affirmations, and that Milei faces a separate judicial investigation. Milei later denied involvement in the project, saying he did not endorse it but merely 'shared' it and that the post was personal, not institutional.",
    "context": "Limit: the report is a political document, not a criminal or judicial conclusion, and no wrongdoing is established by this record. The Herald indicates that some commission members questioned its conclusions, and the case status as of November 2026 was not checked. Counterargument to weigh: members voting against the report can state legal or procedural reasons.",
    "sources": [
      {
        "publisher": "MercoPress",
        "url": "https://en.mercopress.com/2025/11/19/argentina-s-libra-scandal-report-says-milei-promoted-private-scheme-violated-ethics-rules"
      },
      {
        "publisher": "Buenos Aires Herald",
        "url": "https://buenosairesherald.com/politics/libra-crypto-scandal-milei-used-presidential-role-to-spread-alleged-scam-congress-report-concludes"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-andis-audios",
    "country": "Argentina",
    "topic": "Allegations around a disability agency",
    "title": "Disability procurement investigation and contested recordings",
    "thesis": "How should allegations in leaked recordings be weighed before any court finding?",
    "facts": "In August 2025 Argentina dismissed the head of disability agency ANDIS following leaked recordings and allegations concerning procurement, which prompted a criminal investigation. Reporting on 29 October 2026 describes a forensic examination challenging the authenticity of recordings attributed to the former agency head. The underlying forensic report and final judicial findings were not independently obtained.",
    "context": "The original allegations were contested. Later reporting calls the recordings' authenticity into question; neither the recordings nor press accounts establish individual guilt. The evidentiary status and final judicial disposition remain unresolved. Do not publish named allegations as established findings.",
    "sources": [
      {
        "publisher": "Buenos Aires Times",
        "url": "https://www.batimes.com.ar/news/argentina/disabled-body-chief-fired-after-audios-allege-government-corruption.phtml"
      },
      {
        "publisher": "Chequeado",
        "url": "https://chequeado.com/el-explicador/presuntas-coimas-en-discapacidad-todas-las-respuestas-para-entender-la-causa-sobre-los-audios-atribuidos-a-spagnuolo/"
      },
      {
        "publisher": "Infobae October 2026 forensic reporting",
        "url": "https://www.infobae.com/politica/2026/10/29/causa-andis-el-peritaje-tecnico-determino-que-los-audios-de-spagnuolo-no-son-autenticos/?outputType=amp-type"
      },
      {
        "publisher": "Noticias Argentinas October 2026",
        "url": "https://noticiasargentinas.com/politica/judiciales/andis--un-peritaje-de-gendarmeria-determino-que-los-audios-de-spagnuolo-no-son-autenticos_a6ae33a5683a79a91f38a15af?output=amp"
      }
    ],
    "evidenceNote": "Research article: evidence is contested or incomplete. Allegations are not established findings; no final certification."
  },
  {
    "id": "ar-kirchner-vialidad",
    "country": "Argentina",
    "topic": "A final court ruling and a claim of political motive",
    "title": "The Vialidad conviction: a final ruling and a claim of political motive",
    "thesis": "How should a final conviction be weighed when the convicted leader calls it politically motivated?",
    "facts": "On 10 June 2025 Argentina's Supreme Court upheld former president Cristina Fernández de Kirchner's six-year prison sentence and public-office ban in the Vialidad public-works case, according to contemporary reporting by the Associated Press and Buenos Aires Herald. The latter also reported that her acquittal on the criminal-association charge remained in place.",
    "context": "Fernández de Kirchner disputed the prosecution as politically motivated. This record reports the judicial outcome and her response, not an independent evaluation of the underlying evidence or later custody arrangements.",
    "sources": [
      {
        "publisher": "Al Jazeera",
        "url": "https://www.aljazeera.com/news/2025/6/11/argentinas-top-court-upholds-fernandez-de-kirchners-prison-sentence"
      },
      {
        "publisher": "Buenos Aires Herald",
        "url": "https://buenosairesherald.com/politics/supreme-court-upholds-cristina-kirchners-6-year-jail-term-and-ban-from-public-office"
      },
      {
        "publisher": "NBC News (Associated Press)",
        "url": "https://www.nbcnews.com/world/latin-america/argentinas-top-court-upholds-6-year-prison-sentence-ex-president-ferna-rcna212242"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-ndc-vaca-muerta",
    "country": "Argentina",
    "topic": "Climate targets and fossil expansion",
    "title": "Climate commitments and accounting comparability",
    "thesis": "How should a climate target be read when the new ceiling is described both as a modest cut and as roughly equal to the earlier one?",
    "facts": "Enerdata reports Argentina's third NDC specifies a net emissions ceiling through 2035. Climate Action Tracker discusses differences in accounting conventions. The precise numerical comparison was not independently reconciled.",
    "context": "Counterargument to weigh: Argentina's government presents the target as Paris-compatible; CAT's rating is an independent assessment, not an official finding. Limit: no cited page documents Argentina's fossil-fuel expansion plans, so this record makes no claim about them; projected emissions paths are modelling outputs. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Enerdata",
        "url": "https://www.enerdata.net/publications/daily-energy-news/argentinas-ndc-30-caps-net-emissions-375-mtco2eq-2030-through-2035.html"
      },
      {
        "publisher": "Climate Action Tracker",
        "url": "https://climateactiontracker.org/countries/argentina/2035-ndc/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-electoral-bonds",
    "country": "India",
    "topic": "Political finance",
    "title": "Anonymous donations and the right to information",
    "thesis": "When a funding scheme is defended as a reform, how should courts weigh anonymity against the public's right to know?",
    "facts": "On 15 February 2024 India's Supreme Court held the electoral bond scheme unconstitutional, finding that anonymous political funding under the scheme infringed the right to information. The Court directed the State Bank of India to stop issuing electoral bonds.",
    "context": "Donor privacy and public transparency are competing considerations. Disclosure of donations does not establish an exchange of favours. The detailed separate opinions are outside this investigation's scope.",
    "sources": [
      {
        "publisher": "Supreme Court Observer",
        "url": "https://www.scobserver.in/reports/electoral-bonds-constitution-bench-judgement-summary/"
      },
      {
        "publisher": "The News Minute",
        "url": "https://www.thenewsminute.com/news/supreme-court-strikes-down-electoral-bond-scheme-calls-it-unconstitutional"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-women-reservation",
    "country": "India",
    "topic": "Women's representation",
    "title": "A women's quota passed, but seats wait for delimitation",
    "thesis": "A policy tension: how should a quota law be judged when its first reserved seats depend on later procedural steps?",
    "facts": "India's Press Information Bureau confirms that the Constitution (132nd Amendment) Bill passed the Lok Sabha on 1 December 2026 and the Rajya Sabha on 3 December 2026. Associated delimitation and union-territory bills also passed. The amendment seeks to advance one-third reservation through delimitation.",
    "context": "Passage of legislation is distinct from commencement, delimitation completion and actual allocation of reserved seats. No implementation date or final enacted text is asserted. Editorial evidence disposition (5 December 2026): targeted official source retrieved; only supported core claim retained; other details remain unverified.",
    "sources": [
      {
        "publisher": "India PIB April parliamentary session",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2253254&lang=1&reg=3"
      },
      {
        "publisher": "India PIB December parliamentary passage",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2345197&lang=1&reg=48"
      },
      {
        "publisher": "India Press Information Bureau",
        "url": "https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160988&lang=1&reg=3"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-farm-laws",
    "country": "India",
    "topic": "Agriculture and consultation",
    "title": "Farm laws passed, then withdrawn",
    "thesis": "What does the withdrawal of legislation after sustained protest show about how reforms are consulted on and communicated?",
    "facts": "India's government confirms that Parliament passed three farm laws in September 2020 and subsequently passed the Farm Laws Repeal Bill in November 2021 following protests. On 19 November 2021 Prime Minister Narendra Modi announced the withdrawal and a proposed committee on minimum support prices, as reported by The Tribune.",
    "context": "The repeal and earlier enactment are documented. Supporters and opponents differed on market access and price protection; the scale of protest and economic effects are not quantified here.",
    "sources": [
      {
        "publisher": "India Press Information Bureau",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1784165&lang=2&reg=48"
      },
      {
        "publisher": "The Tribune",
        "url": "https://www.tribuneindia.com/news/nation/govt-to-form-committee-to-make-msp-system-effective-promote-natural-farming-pm-modi-340283/amp"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-shutdowns",
    "country": "India",
    "topic": "Digital connectivity and democratic freedoms",
    "title": "India's internet shutdown count",
    "thesis": "How should the frequency of internet shutdowns in a large democracy be weighed against public-order justifications?",
    "facts": "Documented: Access Now's KeepItOn report recorded 84 internet shutdowns in India in 2024; Myanmar led the global list (Scroll; Business Standard). Access Now counted 296 shutdowns in 54 countries in 2024, a record, and its own words place India far ahead of any other democratic government (Access Now).",
    "context": "Counterargument to weigh: authorities cite public order and security, and some shutdowns responded to violence. Limit: Access Now is an advocacy organisation counting publicly reported shutdowns; the legality of each order is not assessed here, no official Indian statement or legal framework is cited, and the record pairs no stated government commitment with the outcome.",
    "sources": [
      {
        "publisher": "Scroll.in",
        "url": "https://scroll.in/latest/1079557/scroll_in"
      },
      {
        "publisher": "Business Standard",
        "url": "https://www.business-standard.com/industry/news/cutting-the-cord-296-internet-shutdowns-hit-54-countries-in-2024-125022401053_1.html"
      },
      {
        "publisher": "Access Now",
        "url": "https://www.accessnow.org/press-release/asia-pacific-keepiton-internet-shutdowns-2024-en/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-dpdp-exemptions",
    "country": "India",
    "topic": "Digital privacy",
    "title": "A data protection law with state exemptions",
    "thesis": "How can a law protecting personal data also give the state broad powers to exempt its own agencies?",
    "facts": "Contemporary reporting and LiveLaw commentary discuss state exemptions under India's Digital Personal Data Protection Act 2023 and constitutional privacy concerns. The exact statutory scope and current litigation status were not independently verified in this review.",
    "context": "Counterargument to weigh: the government defended the law when it passed (Al Jazeera), and security-related exemptions exist in many data-protection regimes. Opinion, not fact: whether the exemptions meet the Puttaswamy proportionality standard is argued by commentators and in litigation and is undecided in the sources cited. Limit: LiveLaw is an author-argued commentary; the current status of the court challenge was not verified. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Al Jazeera",
        "url": "https://www.aljazeera.com/economy/2023/8/9/india-passes-data-protection-bill-amid-surveillance-concerns"
      },
      {
        "publisher": "LiveLaw",
        "url": "https://www.livelaw.in/articles/digital-personal-data-protection-act-state-processing-without-consent-proportionality-537036"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-coal-net-zero",
    "country": "India",
    "topic": "Climate and coal",
    "title": "A 2070 net-zero pledge and record coal output",
    "thesis": "A policy tension: how should a long-dated net-zero pledge be read alongside near-term expansion of coal output?",
    "facts": "Documented: at COP26 in November 2021 India presented five 'Panchamrit' elements including 500GW of non-fossil capacity by 2030 and net zero emissions by 2070 (PIB, Ministry of Environment). The Ministry of Coal reported that India's coal production surpassed one billion tonnes on 20 March 2025, eleven days earlier in the fiscal year than the previous year's total of 997.83 million tonnes was reached (PIB, Ministry of Coal).",
    "context": "Counterargument to weigh: India's pledge has a 2070 horizon and is paired with a call for climate finance from developed countries (PIB), and coal supports energy supply. Limit: rising coal output does not by itself breach a 2070 target; no cited source gives the coal share of India's power mix, so none is asserted. This is a tension between near-term trajectory and long-term pledge, not a violation.",
    "sources": [
      {
        "publisher": "Press Information Bureau (MoEFCC)",
        "url": "https://pib.gov.in/PressReleasePage.aspx?PRID=1795071"
      },
      {
        "publisher": "Ministry of Coal (PIB)",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2113669"
      },
      {
        "publisher": "World Nuclear News",
        "url": "https://www.world-nuclear-news.org/Articles/India-sets-target-for-net-zero"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-demonetisation",
    "country": "India",
    "topic": "Cash ban and black-money goals",
    "title": "Demonetisation: a 2016 cash ban and the notes that came back",
    "thesis": "What can the proportion of withdrawn banknotes returned to banks establish, and what does it leave unanswered?",
    "facts": "The Reserve Bank of India reports that withdrawal of legal tender status for specified ₹500 and ₹1,000 notes in November 2016 affected nearly 86% of the value of banknotes in circulation. Its 2017–18 annual report records ₹15,310.73 billion in returned specified notes. A separate RBI bulletin identifies the original affected value at approximately ₹15.4 trillion.",
    "context": "The percentage concerns value rather than number of notes. Returned notes do not establish that all funds were legitimate or that demonetisation achieved or failed every objective. Later tax compliance and digital payment outcomes are not assessed.",
    "sources": [
      {
        "publisher": "RBI annual report 2016–17",
        "url": "https://www.rbi.org.in/scripts/AnnualReportPublications.aspx?Id=1208"
      },
      {
        "publisher": "RBI annual report 2017–18",
        "url": "https://rbi.org.in/Scripts/AnnualReportPublications.aspx?Id=1239"
      },
      {
        "publisher": "RBI bulletin",
        "url": "https://www.rbi.org.in/Scripts/BS_ViewBulletin.aspx?Id=17201"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-caste-census",
    "country": "India",
    "topic": "Caste and public policy",
    "title": "OBC enumeration and the later caste census decision",
    "thesis": "How should changes in census scope and administrative feasibility be evaluated when earlier and later proposals differ?",
    "facts": "In September 2021 the Union government described an OBC-specific census exercise as administratively difficult in the context of a Maharashtra petition, according to contemporary reporting. On 30 April 2025 the Cabinet Committee on Political Affairs decided to include caste enumeration in the next census. A June 2025 government announcement confirms Census 2027 will include caste enumeration.",
    "context": "Counterargument to weigh: a government may revise a view after states' surveys and political debate. Opinion, not fact: The Wire's headline links the 2025 decision to the Bihar polls; no source cited establishes any motive. Limit: the 2021 position concerned an OBC-specific count in the context of a Maharashtra petition, and the actual census timing and design were not verified.",
    "sources": [
      {
        "publisher": "Scroll.in (2021)",
        "url": "https://scroll.in/latest/1006099/scroll_in"
      },
      {
        "publisher": "Onmanorama (2025)",
        "url": "https://www.onmanorama.com/news/india/2025/04/30/caste-census-cabinet-approval-ashwini-vaishnaw.html"
      },
      {
        "publisher": "The Wire",
        "url": "https://thewire.in/government/eyeing-bihar-polls-cabinet-approves-caste-census-in-next-population-count-but-gives-no-timeline"
      },
      {
        "publisher": "India Press Information Bureau",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2133845&lang=1&reg=3"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-caa-religion",
    "country": "India",
    "topic": "Religion in citizenship law",
    "title": "Religion as a criterion in citizenship law",
    "thesis": "How does a constitution that guarantees equality before the law interact with a statute that names particular religions in a fast-track route to citizenship?",
    "facts": "India's Citizenship Amendment Act 2019 provides a facilitated route to citizenship for specified eligible members of Hindu, Sikh, Buddhist, Jain, Parsi and Christian communities from Afghanistan, Bangladesh and Pakistan who entered India by the statutory cutoff date of 31 December 2014. Rules were notified in March 2024. Contemporary reporting describes constitutional challenges to the scheme.",
    "context": "The classification concerns a specified citizenship route, not every refugee or migrant. Critics raise equality concerns; supporters view the measure as targeted protection. The final outcome of the cited litigation has not been established in this record.",
    "sources": [
      {
        "publisher": "Scroll.in",
        "url": "https://scroll.in/latest/1065427/sc-refuses-to-stay-caa-asks-centre-to-respond-to-pleas-challenging-the-law"
      },
      {
        "publisher": "The Tribune",
        "url": "https://www.tribuneindia.com/news/india/supreme-court-agrees-to-hear-237-petitions-against-caa-on-tuesday-600866/amp"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-namami-gange",
    "country": "India",
    "topic": "River-cleaning pledge",
    "title": "Namami Gange: a river-cleaning mission, a 2020 spending window and the audit findings",
    "thesis": "How should a flagship environmental mission be assessed when its spending window closes before its goals are met?",
    "facts": "Mongabay and The Tribune report parliamentary committee concerns about implementation and planning of the Namami Gange programme in 2019 and 2024. Exact expenditure and project completion counts were not independently reconciled.",
    "context": "Counterargument to weigh: the programme was approved as Mission-I and Mission-II with outlays of Rs 20,000 crore and Rs 22,500 crore (The Tribune), so the 2020 window was not the end of the programme, and the committees urged completion of sanctioned projects within schedule. Gulf News headlined that Modi 'fails to keep pledge', which is that outlet's judgment. Limit: the sources are parliamentary-committee findings reported by the press; river-water quality measurements were not retrieved, so this record does not assess whether the Ganga is cleaner. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Mongabay India",
        "url": "https://india.mongabay.com/2019/12/slow-pace-of-ganga-cleanup-comes-under-parliamentary-committee-scanner/"
      },
      {
        "publisher": "The Tribune (India)",
        "url": "https://www.tribuneindia.com/news/india/absence-of-long-term-plan-unutilised-funds-hampering-rejuvenation-of-ganga-644273/amp"
      },
      {
        "publisher": "Gulf News",
        "url": "https://gulfnews.com/news/asia/india/narendra-modi-says-mother-ganges-calls-but-fails-to-keep-pledge-to-make-her-pure-again-1.2284868"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-electricity-access",
    "country": "South Africa",
    "topic": "Electricity access and reliability",
    "title": "Expanded household electricity access and the question of reliability",
    "thesis": "A policy tension: how should progress in household electricity access be assessed alongside supply reliability, which this record does not measure?",
    "facts": "SAnews's Census 2022 summary reports that the share of households with electricity for lighting rose from 58.1% in 1996 to 94.7% in 2022. A separate General Household Survey series reported by SAnews documents improved access over 2002–2025.",
    "context": "Census lighting and survey electricity-access measures may use different definitions. Neither establishes outage frequency or generation reliability. The original title's implication of declining supply is removed.",
    "sources": [
      {
        "publisher": "SAnews Census 2022 summary",
        "url": "https://www.sanews.gov.za/index.php/south-africa/census-2022-results-show-sas-development-1994"
      },
      {
        "publisher": "SAnews (Stats SA)",
        "url": "https://www.sanews.gov.za/node/81705"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-inequality-gini",
    "country": "South Africa",
    "topic": "Constitutional equality and inequality",
    "title": "A World Bank report ranking South Africa most unequal in 2022",
    "thesis": "A policy tension: what does persistent extreme inequality say about the distance between constitutional ideals and economic outcomes?",
    "facts": "A World Bank report released on 9 March 2022 described South Africa as ranking first in inequality among 164 countries in its global poverty database. The report assesses household income generation and inequality in the Southern African Customs Union.",
    "context": "This is a historical comparative ranking using the report's available data, not a claim about the current ranking. Data coverage, historical inequality and the distinction between legal equality and outcomes matter.",
    "sources": [
      {
        "publisher": "World Bank primary report release",
        "url": "https://www.worldbank.org/en/news/press-release/2022/03/09/new-world-bank-report-assesses-sources-of-inequality-in-five-countries-in-southern-africa"
      },
      {
        "publisher": "Daily Maverick (reporting World Bank)",
        "url": "https://www.dailymaverick.co.za/article/2022-03-13-south-africa-the-worlds-most-unequal-country-world-bank-report/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-state-capture",
    "country": "South Africa",
    "topic": "Accountability for state capture",
    "title": "The Zondo recommendations and the pace of prosecution",
    "thesis": "When judicial findings lead to criminal referrals, how should progress be assessed when the reported measures count different things at different dates?",
    "facts": "The cited October 2025 government speech and July 2026 reporting discuss progress on State Capture Commission referrals and subsequent cases. Exact counts were not independently reconciled in this review.",
    "context": "Counterargument to weigh: complex prosecutions are slow, and an investigation count is not a measure of delay. Limit: this record sets no benchmark for what pace would be adequate, and does not assess any individual's guilt beyond court outcomes reported. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Daily Maverick",
        "url": "https://www.dailymaverick.co.za/article/2026-07-09-state-capture-update-progress-on-government-response-to-zondo-recommendations/"
      },
      {
        "publisher": "South African Government",
        "url": "https://www.gov.za/news/speeches/deputy-minister-andries-nel-response-hon-ma-maimane-mp-national-assembly-21-oct-2025"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-phala-phala",
    "country": "South Africa",
    "topic": "Executive accountability",
    "title": "The Phala Phala vote and the court that set it aside",
    "thesis": "How should a legislature exercise its duty to scrutinise the head of state when a court later finds the process it used defective?",
    "facts": "South Africa's Parliament confirmed on 11 May 2026 that the Speaker had determined the process following the Constitutional Court's 8 May judgment concerning Rule 129I and the independent panel report. Parliament identified further impeachment committee arrangements. The procedural development is not a finding of personal guilt.",
    "context": "Allegation, not a finding: the panel's conclusion was only that the president may have breached the provisions; no court has found wrongdoing by him in the sources reviewed. Limit: this record reports vote and court outcomes only and attributes no motive to any member or party. Editorial evidence disposition (5 December 2026): targeted official source retrieved; only supported core claim retained; other details remain unverified.",
    "sources": [
      {
        "publisher": "SAnews (South African Government)",
        "url": "https://www.sanews.gov.za/node/61182"
      },
      {
        "publisher": "TimesLIVE (Dec 2022)",
        "url": "https://www.timeslive.co.za/politics/2022-12-14-phala-phala-who-voted-yes-who-voted-no-and-who-was-just-confused/"
      },
      {
        "publisher": "TimesLIVE (May 2026)",
        "url": "https://www.timeslive.co.za/politics/2026-05-08-breaking-concourt-rules-phala-phala-impeachment-vote-unconstitutional/"
      },
      {
        "publisher": "Parliament of South Africa",
        "url": "https://www.parliament.gov.za/press-releases/speaker-determines-process-be-followed-national-assembly-following-constitutional-court-judgment"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-expropriation-act",
    "country": "South Africa",
    "topic": "Land reform and property rights",
    "title": "The Expropriation Act and the dispute over what it permits",
    "thesis": "How should a contested land-redress law be described when a foreign leader and the president give opposing accounts of what it does?",
    "facts": "Documented: President Cyril Ramaphosa signed the Expropriation Act into law on 24 January 2025 (VOA). US President Donald Trump said on 2 February 2025 that the law had led South African authorities to confiscate land; Ramaphosa denied this on 3 February, saying his government had not confiscated land (VOA). VOA's reporting at the time discussed whether land had been taken under the new law; later implementation is not established by that report.",
    "context": "Counterargument to weigh: supporters argue the Act provides a lawful framework for redress of historical dispossession; critics argue it could threaten property rights and investment. Limit: the cited sources do not address the Act's compensation provisions in detail, food-security effects or named domestic critics, so this record makes no claim on them; the dispute is a disagreement over characterisation, not a demonstrated contradiction.",
    "sources": [
      {
        "publisher": "Voice of America",
        "url": "https://www.voanews.com/a/south-african-president-misleads-on-land-confiscation-law/7967064.html"
      },
      {
        "publisher": "Daily Maverick",
        "url": "https://www.dailymaverick.co.za/article/2025-02-03-the-big-lie-of-the-land-terrible-things-trump-on-sas-land-reform"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-jetp-coal",
    "country": "South Africa",
    "topic": "Climate commitments and coal",
    "title": "Transition financing pledges and implementation",
    "thesis": "A policy tension: how should a transition pledge be evaluated when pledged totals differ between sources and the grid still depends mainly on coal?",
    "facts": "South Africa's Just Energy Transition Partnership was announced in 2021 with an initial international financing pledge reported at $8.5 billion. Subsequent reporting and the UK government's 2025 update describe evolving funding commitments and participation. The sources report different totals, which are not treated as interchangeable.",
    "context": "Counterargument to weigh: a phased transition necessarily leaves coal in the mix for years, and a pledge is not the same as disbursement; no cited source gives disbursed amounts. Limit: individual plant retirement dates were not retrieved.",
    "sources": [
      {
        "publisher": "Africa.com",
        "url": "https://africa.com/how-south-africas-shift-from-coal-to-renewables-is-going-in-2025/"
      },
      {
        "publisher": "UK Government",
        "url": "https://www.gov.uk/government/news/12-month-just-energy-transition-partnership-leaders-update-2025"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-icc-bashir-icj",
    "country": "South Africa",
    "topic": "International law and human rights",
    "title": "Two documented positions on international legal institutions",
    "thesis": "How should a state's use of international courts be assessed alongside its own compliance record, when the matters differ in law and context?",
    "facts": "Amnesty International reported a South African court ruling concerning failure to arrest Omar al-Bashir in 2016. The cited ICJ case concerns separate proceedings instituted by South Africa in 2023. The original domestic judgment was not independently reviewed in this pass.",
    "context": "Counterargument to weigh: the two matters involve different courts and legal questions (an ICC arrest obligation versus a state-to-state ICJ case) and different governments' contexts; the 2015 non-arrest involved a head-of-state immunity argument that this record does not summarise from a source. Limit: this record does not establish an inconsistency of principle and does not evaluate the merits of the ICJ case; it sets out two documented positions for readers to assess. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Amnesty International",
        "url": "https://www.amnesty.org/en/latest/news/2016/03/south-africa-supreme-court-ruling-shows-there-can-be-no-impunity-for-alleged-war-criminals/"
      },
      {
        "publisher": "International Court of Justice",
        "url": "https://icj-cij.org/CASE/192"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-reading-pirls",
    "country": "South Africa",
    "topic": "Basic education",
    "title": "The right to basic education and reading for meaning",
    "thesis": "A policy tension: how should the constitutional right to basic education be measured against what children can demonstrably do?",
    "facts": "South Africa's Parliament reported that PIRLS 2021 found 81% of Grade 4 learners could not read for meaning.",
    "context": "The assessment concerns reading comprehension during a historical period affected by pandemic disruption. It does not measure every aspect of education or establish the causal impact of a particular government.",
    "sources": [
      {
        "publisher": "Daily Maverick",
        "url": "https://www.dailymaverick.co.za/article/2023-05-16-international-study-shows-81-of-grade-4s-in-south-africa-cannot-read-for-meaning/"
      },
      {
        "publisher": "Parliament of South Africa",
        "url": "https://www.parliament.gov.za/press-releases/media-statement-basic-education-portfolio-committee-briefed-reading-and-literacy-study"
      },
      {
        "publisher": "South African Government (Constitution)",
        "url": "https://www.gov.za/documents/constitution/chapter-2-bill-rights"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-municipal-audits",
    "country": "South Africa",
    "topic": "Public-sector performance",
    "title": "Municipal audit outcomes and accountability",
    "thesis": "What should voters and parties do with consistent audit evidence on how local public money is managed?",
    "facts": "The cited reporting discusses clean municipal audit outcomes for 2023–24 and 2024–25. Exact counts and comparable municipality coverage were not independently reconciled in this review.",
    "context": "Counterargument to weigh: audit outcomes measure financial reporting and compliance rather than service quality, and municipalities differ widely in capacity and resources. Limit: this record does not rank political parties; the sources do not establish causes at the level of any individual municipality. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Daily Maverick",
        "url": "https://www.dailymaverick.co.za/article/2025-05-28-auditor-general-sounds-alarm-on-governance-crisis-in-sas-biggest-cities-gives-cape-town-the-thumbs-up"
      },
      {
        "publisher": "SAnews",
        "url": "https://www.sanews.gov.za/node/82413"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-starlink-bbbee",
    "country": "South Africa",
    "topic": "Empowerment policy and market access",
    "title": "Ownership rules for satellite internet providers",
    "thesis": "A policy tension: how should empowerment requirements be designed so that they advance redress without blocking services that could widen access?",
    "facts": "Late-2025 reporting describes a dispute over South African ownership requirements for satellite internet services and proposed equity-equivalent programmes. In December 2025 the communications minister issued an instruction asking ICASA to consider alignment with national ICT sector codes. The cited reporting does not establish a final licensing decision.",
    "context": "Ownership requirements seek to address historical exclusion, while proponents of alternatives argue that equivalent programmes can broaden access. The subsequent regulatory and licensing outcome has not been verified.",
    "sources": [
      {
        "publisher": "ITWeb",
        "url": "https://www.itweb.co.za/article/starlink-eyes-bee-company-in-licensing-bid/GxwQDM1Dgmr7lPVo"
      },
      {
        "publisher": "EWN",
        "url": "https://ewn.co.za/2025/12/17/ministers-directive-could-clear-path-for-starlink-and-other-foreign-tech-firms"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-cohesion-suspension",
    "country": "Hungary",
    "topic": "EU funds and rule-of-law conditions",
    "title": "Suspended cohesion funds and the procurement safeguards",
    "thesis": "A policy tension: how should a government's reliance on EU funding be weighed against the conditions the EU attaches to protecting that money?",
    "facts": "Documented: the Council decided in December 2022 to suspend EU payments of 55% of the commitments for three Hungarian cohesion-policy operational programmes, about €6.3 billion, until remedial measures were implemented, citing the risk of misappropriation of funds through corruption and improper procurement; the Commission had proposed €7.5 billion (65%) and the Council reduced the amount in view of Hungary's efforts and degree of cooperation (EUCRIM).",
    "context": "Counterargument to weigh: the Council reduced the amount from the Commission's proposal citing Hungary's efforts and degree of cooperation (EUCRIM), which indicates remedial steps were under way. Limit: no cited source documents the Hungarian government's own position on the mechanism, so none is asserted; Agence Europe is a pre-vote report and the adopted decision text and later decisions on the funds were not verified. No wrongdoing by any named person is alleged.",
    "sources": [
      {
        "publisher": "EUCRIM",
        "url": "https://eucrim.eu/news/council-adopted-historic-decision-on-budget-protection-vis-a-vis-hungary-conditions-also-for-rrf-payments/"
      },
      {
        "publisher": "Agence Europe",
        "url": "https://agenceurope.eu/en/bulletin/article/13084/19/eu-council-could-adopt-on-thursday-15-december-decision-suspending-55-of-cohesion-policy-funds-for-hungary"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-article7-vote",
    "country": "Hungary",
    "topic": "Electoral mandate and institutional safeguards",
    "title": "The European Parliament's Article 7 vote on Hungary",
    "thesis": "How should external institutions assess claims that rule-of-law safeguards have weakened when the government rejects the assessment?",
    "facts": "On 12 September 2018 the European Parliament adopted a resolution proposing an Article 7(1) procedure concerning Hungary by 448 votes to 197, with 48 abstentions. Hungary challenged the exclusion of abstentions from votes cast. On 3 June 2021 the Court of Justice dismissed Hungary's action in Case C-650/18.",
    "context": "The judgment resolves the challenge to the resolution's voting procedure. It does not adjudicate every substantive allegation concerning Hungarian rule-of-law conditions or establish the outcome of subsequent Article 7 proceedings.",
    "sources": [
      {
        "publisher": "Al Jazeera",
        "url": "https://www.aljazeera.com/amp/news/2018/09/eu-lawmakers-disciplinary-action-hungary-180912112849564.html"
      },
      {
        "publisher": "Statewatch",
        "url": "https://statewatch.org/news/2018/september/eu-rule-of-law-in-hungary-parliament-calls-on-the-eu-to-act"
      },
      {
        "publisher": "Court of Justice judgment",
        "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62018CJ0650"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-births-family-policy",
    "country": "Hungary",
    "topic": "Family policy and demography",
    "title": "Record-low births and the family-policy debate",
    "thesis": "How should family policies be evaluated when fertility rises and subsequently falls?",
    "facts": "Documented: Hungary's Central Statistical Office (KSH) data, reported by OSW, show 77,500 live births in 2024, more than 7,000 fewer than in 2023, and a total fertility rate of 1.38, against 1.61 in 2021 and 1.23 in 2011 (OSW Commentary). Telex reports preliminary figures of about 72,000 births in 2025, the lowest since records began in 1949. OSW notes that the government cites the earlier fertility rise as evidence its family policy works.",
    "context": "Counterargument to weigh: OSW's author attributes the recent fall mainly to macroeconomic factors and sentiment (GDP, inflation and wage purchasing power) and notes it occurred without major policy changes. Limit: this record documents no specific family-support scheme or spending figure and does not evaluate any measure; correlation between policy and birth rates is not causation.",
    "sources": [
      {
        "publisher": "OSW Centre for Eastern Studies",
        "url": "https://www.osw.waw.pl/en/publikacje/osw-commentary/2025-04-14/hungarys-ongoing-demographic-decline-increase-birth-rates-only"
      },
      {
        "publisher": "Telex",
        "url": "https://telex.hu/english/2026/01/30/number-of-births-in-hungary-at-lowest-since-1949"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-guest-workers",
    "country": "Hungary",
    "topic": "Immigration policy and labour supply",
    "title": "Guest-worker permits: a cap for 2025, an end to new permits in 2026",
    "thesis": "A policy tension: how should a government weigh restrictions on foreign workers against employers' demand for labour?",
    "facts": "CMS legal commentary describes changes to Hungarian employment and guest-worker residence permits in 2025 and 2026. Exact decree scope and permit limits were not independently checked against the statutory text.",
    "context": "Counterargument to weigh: a capped, employer-sponsored, time-limited permit system is a managed temporary-labour policy distinct from settlement. Limit: no count of permits actually issued and no government statement on immigration were retrieved, so this record documents rule changes only; policy ownership may have changed after the 2026 election and was not verified. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "CMS Law (permit changes)",
        "url": "https://cms.law/en/hun/legal-updates/hungary-makes-changes-to-employment-and-guest-worker-residence-permits"
      },
      {
        "publisher": "CMS Law (June 2026)",
        "url": "https://cms.law/en/hun/legal-updates/hungary-stops-guest-worker-residence-permits-what-does-this-mean-for-employers"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-russian-energy",
    "country": "Hungary",
    "topic": "Energy security and dependence",
    "title": "Oil dependence on Russia and the EU exemption",
    "thesis": "How should a government's energy-security case be assessed against evidence that its dependence on Russian oil increased?",
    "facts": "Atlatszo reported that Hungary's reliance on Russian oil rose from 61% before the war to 86% in 2024. Associated Press reporting describes the EU exemption for pipeline oil supplies to Hungary and other landlocked member states.",
    "context": "Hungary cited pipeline capacity constraints, which Croatia disputed. The reported percentages concern oil, not natural gas or electricity. This record does not establish the adequacy of alternative supply routes or any alleged windfall profit.",
    "sources": [
      {
        "publisher": "Atlatszo",
        "url": "https://english.atlatszo.hu/2025/10/08/russian-roulette-in-energy-security-hungary-ukraine-and-russian-dependence/"
      },
      {
        "publisher": "AP (via ClickOrlando)",
        "url": "https://www.clickorlando.com/business/2025/10/04/hungary-clings-to-russian-oil-and-gas-as-eu-and-nato-push-to-cut-supplies/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-china-investment",
    "country": "Hungary",
    "topic": "Sovereignty and foreign investment",
    "title": "China as Hungary's biggest investor in 2023: EV plants and public infrastructure spending",
    "thesis": "A policy tension: how should public support for large foreign-owned plants be weighed against local environmental concerns?",
    "facts": "CEPA's 2024 analysis reports that China was Hungary's largest investor in 2023, with €10.7 billion in investment. It discusses battery and vehicle projects and associated public infrastructure commitments.",
    "context": "Counterargument to weigh: foreign investment can raise employment, exports and technology transfer, and many governments court it. Limit: all figures come from one 2024 analysis (CEPA) and projects have since changed; no sourced government statement on sovereignty was retrieved, so none is attributed; the quoted remark concerns decoupling from China.",
    "sources": [
      {
        "publisher": "Center for European Policy Analysis",
        "url": "https://cepa.org/article/xi-and-china-electric-cars-drive-into-hungary/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-pegasus",
    "country": "Hungary",
    "topic": "Surveillance and official explanations",
    "title": "Pegasus acquisition and competing assessments of surveillance oversight",
    "thesis": "How should statutory authorization and the adequacy of surveillance oversight be assessed separately?",
    "facts": "Documented: Direkt36 reports that after the 2021 Pegasus Project revelations the Orbán government first denied everything and then tried to keep silent, until senior Fidesz MP Lajos Kósa said after a closed committee meeting that the Interior Ministry had bought the spyware; officials from Interior Minister Sándor Pintér to Prime Minister Viktor Orbán consistently claimed that all the surveillance was completely legal (Direkt36). The Associated Press reported on 5 November 2021 that Kosa, chairman of parliament's defence and law-enforcement committee, confirmed the purchase of the Pegasus spyware made by NSO Group and said every case was authorised by courts or the Ministry of Justice (SecurityWeek, citing AP). CPJ reports that Amnesty International's tech team confirmed Direkt36 journalist Szabolcs Panyi's phone had been infiltrated, and that the Hungarian data-protection authority issued a 55-page report concluding that all legal criteria for use of the spyware were met in the cases it examined.",
    "context": "Counterargument to weigh: officials and the data-protection authority state that the surveillance met the legal criteria and protected national interests. The critics' view, in the words of Panyi as quoted by CPJ, is that the surveillance laws are so broadly formulated that anyone can legally be surveilled, that there is no independent oversight, and that 'legal' means only that the paperwork and stamps are in order; this is his opinion, not a finding. Limit: Direkt36 notes the purchase was made by an intelligence service overseen by the ministry; the lawfulness of individual cases was not independently assessed here, and later developments such as a European Parliament inquiry were not retrieved from a fetched source.",
    "sources": [
      {
        "publisher": "Direkt36",
        "url": "https://www.direkt36.hu/en/?p=8577"
      },
      {
        "publisher": "SecurityWeek (Associated Press)",
        "url": "https://www.securityweek.com/hungarian-official-government-bought-used-pegasus-spyware/"
      },
      {
        "publisher": "Committee to Protect Journalists",
        "url": "https://cpj.org/2022/10/hungarian-journalists-spyware-eu/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-media-concentration",
    "country": "Hungary",
    "topic": "Media pluralism",
    "title": "Media pluralism indices and a foundation holding about 500 outlets",
    "thesis": "How can media pluralism be assessed when a single foundation consolidates hundreds of outlets?",
    "facts": "Reporters Without Borders and the Media Pluralism Monitor assess media concentration and pluralism in Hungary. Exact index rankings, scores and outlet counts were not independently verified for the stated vintages.",
    "context": "Counterargument to weigh: indices are composite assessments built on expert judgement, and foundation ownership may be defended as a private business arrangement. Limit: no statement by the government or KESMA was retrieved, no stated pluralism commitment is contrasted with the findings, and this record does not evaluate individual outlets' reporting. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Reporters Without Borders",
        "url": "https://rsf.org/en/hungary"
      },
      {
        "publisher": "EUI Centre for Media Pluralism and Media Freedom",
        "url": "https://cmpf.eui.eu/country/hungary/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-deficit-targets",
    "country": "Hungary",
    "topic": "Fiscal commitments",
    "title": "Deficit targets and outcomes",
    "thesis": "A commitment-versus-outcome gap: how should a deficit target agreed with the EU be assessed when the outcome exceeds it?",
    "facts": "The cited KSH notification and Portfolio reporting discuss Hungary's preliminary 2025 deficit and the earlier fiscal target. The exact numerical comparison was not independently reconciled.",
    "context": "Counterargument to weigh: preliminary data can be revised, and shocks affected budgets across Europe; no cited source gives the Hungarian government's explanation of the gap. Limit: the 2024 outcome was not retrieved and no source documents revisions of the targets. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Hungarian Central Statistical Office (KSH)",
        "url": "https://www.ksh.hu/s/en/publications/notification-of-balance-and-debt-of-the-general-government-sector-first-edp-notification-in-2026/index.html"
      },
      {
        "publisher": "Portfolio.hu",
        "url": "https://www.portfolio.hu/en/eu-funds/20250117/hungarian-govt-and-ec-reach-agreement-on-the-excessive-deficit-procedure-735283"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-ukraine-accession",
    "country": "Hungary",
    "topic": "Veto power and decision-making",
    "title": "A veto threat and an empty chair on Ukraine's accession talks",
    "thesis": "How should a stated intention to block a decision be assessed when the same actor steps aside to let it pass?",
    "facts": "Documented: Portfolio reports that Prime Minister Viktor Orban had promised before the 14 December 2023 European Council summit to veto the opening of accession talks with Ukraine, and that he then backed down by not taking part in the vote and leaving the room while the other 26 leaders approved; diplomats said German Chancellor Olaf Scholz suggested he leave, and an EU source called it a pre-agreed and constructive step (Portfolio). Orban called the decision pointless and irrational (Portfolio) and said Ukraine's EU membership is a bad decision (Kyiv Independent).",
    "context": "Counterargument to weigh: not taking part in the vote allowed Hungary to record disagreement without blocking the decision; the sources do not say how Hungary will vote on later steps. Limit: the sources describe the sequence of events, not motives; some accounts call the exit pre-arranged and others a concession.",
    "sources": [
      {
        "publisher": "Portfolio.hu",
        "url": "https://www.portfolio.hu/en/eu-funds/20231215/viktor-orban-does-not-veto-eu-accession-talks-with-ukraine-can-begin-657919"
      },
      {
        "publisher": "Kyiv Independent",
        "url": "https://kyivindependent.com/orban-doesnt-block-accession-talks-still-says-eu-membership-of-ukraine-is-a-bad-decision/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "no-climate-petroleum",
    "country": "Norway",
    "topic": "Climate leadership and petroleum",
    "title": "A 70-75% emissions pledge and a continuing oil and gas shelf",
    "thesis": "How should a country's own emissions targets be read alongside the production and export of the fossil fuels burned elsewhere?",
    "facts": "Climate Action Tracker discusses Norway's 2035 climate commitment, including land-use accounting and international credits. Reuters reporting discusses offshore production projections. The exact target and modeled comparisons were not independently reconciled.",
    "context": "Counterargument to weigh: because the NDC target can be met in part through international credits, the gap between current domestic policies and the target is not purely a domestic shortfall (CAT); emissions from burning exported oil and gas are counted by importing countries under UNFCCC rules, a point not made by the cited sources. Limit: no cited source quotes a Norwegian 'climate leadership' pledge, so that framing is the editor's; CAT's projections are independent estimates, not official forecasts. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Climate Action Tracker",
        "url": "https://climateactiontracker.org/countries/norway/2025-12-18/2035-ndc/"
      },
      {
        "publisher": "Reuters (via Baird Maritime)",
        "url": "https://www.bairdmaritime.com/offshore/drilling-production/norways-oil-and-gas-regulator-says-output-will-fall-towards-2030"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "no-pension-fund-ethics",
    "country": "Norway",
    "topic": "Ethical investment and portfolio exposure",
    "title": "Norway's interim ethical framework for its sovereign wealth fund",
    "thesis": "How should an ethical-investment framework be reviewed, and by whom, when its application could affect large holdings?",
    "facts": "Following Parliament's November 2025 decision to review the ethical framework, Norway's Ministry of Finance established interim guidelines on 7 November. The Council on Ethics continued monitoring investments. Norges Bank temporarily ceased formal observation and exclusion decisions, instead following up companies through ordinary ownership activities.",
    "context": "The interim framework changes the decision mechanism rather than suspending all ethical monitoring. The review does not itself establish that ethical considerations have been abandoned or that any individual company's conduct has changed.",
    "sources": [
      {
        "publisher": "Norwegian Ministry of Finance",
        "url": "https://www.regjeringen.no/en/whats-new/the-government-follows-up-on-the-parliaments-decision-regarding-the-ethical-framework-for-the-pension-fund/id3136331/"
      },
      {
        "publisher": "Norwegian Ministry of Finance — Council on Ethics",
        "url": "https://www.regjeringen.no/en/topics/the-economy/the-government-pension-fund/responsible-management/the-council-on-ethics-for-the-government/id447010/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "no-wealth-tax",
    "country": "Norway",
    "topic": "Equality and wealth accumulation",
    "title": "A wealth tax and the wealthy who left",
    "thesis": "A policy tension: how should an egalitarian tax policy be assessed if some of the people it targets relocate?",
    "facts": "A 2026 NBER working paper examines responses to Norwegian entrepreneurial wealth-tax reforms during 2021–2025. It reports responses concentrated among the wealthiest taxpayers. Contemporary reporting also identifies changes to exit taxation and taxation of dividends and capital gains.",
    "context": "Concurrent changes complicate causal attribution to wealth taxation alone. The paper is a working paper, not a definitive assessment of all migration or revenue effects. Exact tax thresholds and the aggregate departure estimate are not independently established in this record.",
    "sources": [
      {
        "publisher": "Working With Norwegians",
        "url": "https://workingwithnorwegians.com/norway-wealth-tax-explained"
      },
      {
        "publisher": "NBER (working paper w35854)",
        "url": "https://www.nber.org/index%2ephp/papers/w35854"
      },
      {
        "publisher": "The Local Norway",
        "url": "https://www.thelocal.no/20251023/how-norways-wealth-tax-drove-out-the-rich-without-breaking-the-bank"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "no-centre-exit",
    "country": "Norway",
    "topic": "Sovereignty and a coalition split",
    "title": "A coalition ends over EU energy directives",
    "thesis": "How should a non-EU member weigh adopting EU energy rules against national control?",
    "facts": "Reuters and other contemporary reporting describe the Centre Party's January 2025 departure from Norway's governing coalition over EU energy directives. Cabinet counts and detailed directive scope were not independently checked.",
    "context": "Counterargument to weigh: Life in Norway reports that Labour argued adopting parts of the package was necessary for Norway's economic stability and continued strong relations with the EU, and that Støre said 'This is not the outcome I wanted'. Reuters notes Norwegians narrowly rejected EU membership in 1972 and 1994. Limit: the sources do not analyse the legal obligations of rejecting the directives or the electricity-price effects the Centre Party predicted; Life in Norway quotes the party's stated aim of 'lower and more stable electricity prices', which is an aim and not a finding. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "BusinessDay (Reuters)",
        "url": "https://www.businessday.co.za/bd/world/europe/2025-01-30-norway-coalition-government-collapses-over-eu-energy-policy/"
      },
      {
        "publisher": "The Barents Observer",
        "url": "https://www.thebarentsobserver.com/news/government-collapse-in-norway-as-antieu-party-leaves-stores-cabinet/423918"
      },
      {
        "publisher": "Life in Norway",
        "url": "https://www.lifeinnorway.net/norway-government-splits-over-eu-energy-policy-dispute"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "no-deep-sea-mining",
    "country": "Norway",
    "topic": "Environment and extraction",
    "title": "Deep-sea mining licensing postponed twice",
    "thesis": "A policy tension: how should a state weigh the economic case for seabed minerals against environmental precaution when licensing is repeatedly delayed by budget negotiations?",
    "facts": "Mining Technology and Mongabay report postponements of proposed Norwegian seabed mining licensing. The exact budget agreements and later developments were not independently verified.",
    "context": "Counterargument to weigh: supporters point to critical-mineral demand, while opponents, including the Socialist Left Party, cite environmental risk; the postponement is a political compromise rather than a ban. Limit: the 2024 parliamentary approval itself was not documented in the fetched sources, 2026 developments were not verified, and this record does not assess the environmental evidence. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Mongabay",
        "url": "https://news.mongabay.com/short-article/2025/12/norway-pauses-deep-sea-mining-for-four-years-in-policy-u-turn/"
      },
      {
        "publisher": "Mining Technology",
        "url": "https://www.mining-technology.com/news/norway-halts-initial-deep-sea-permits/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "no-fosen-sami",
    "country": "Norway",
    "topic": "Sami rights and renewable energy",
    "title": "Wind turbines that a court found violated Sami rights",
    "thesis": "How should renewable-energy goals be reconciled with indigenous rights when a court rules a project unlawful after it is built?",
    "facts": "Norway's government confirms an agreement between Nord-Fosen siida and Roan Vind intended to secure continued reindeer herding and mitigate operational disadvantages. The cited earlier reporting describes the 2021 Supreme Court ruling. The detailed settlement terms and original judgment were not independently checked in this pass.",
    "context": "Counterargument to weigh: the 2024 agreements describe compensation and shared arrangements agreed with the herding groups. Limit: two of the sources are the operator and an investor-oriented case study and are flagged as interested; whether the state's response adequately remedied the violation is contested and not decided here; developments after March 2024 were not verified. Editorial evidence disposition (5 December 2026): targeted official source retrieved; only supported core claim retained; other details remain unverified.",
    "sources": [
      {
        "publisher": "Swissinfo (Reuters)",
        "url": "https://swissinfo.ch/eng/norway-ends-dispute-with-reindeer-herders-over-wind-farm/73410608"
      },
      {
        "publisher": "ANEO (operator)",
        "url": "https://www.aneo.com/en/news/facts-about-fosen"
      },
      {
        "publisher": "US SIF case study",
        "url": "https://www.ussif.org/research/case-studies/storheia-and-roan-wind-farms-case-study"
      },
      {
        "publisher": "Norwegian government",
        "url": "https://www.regjeringen.no/en/whats-new/agreement-between-nord-fosen-siida-and-roan-vind/id3028614/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "no-arms-exports",
    "country": "Norway",
    "topic": "Arms exports and export-control policy",
    "title": "Arms export reporting and accountability",
    "thesis": "A policy tension: how should rising arms exports be assessed when most go to allied states but destinations and drivers can change?",
    "facts": "Statistics Norway's cited customs release discusses record weapons and ammunition exports in 2024. Exact values and destination shares were not independently reconciled in this review.",
    "context": "Counterargument to weigh: exports concentrated among NATO allies are consistent with allied defence supply. Limit: no cited source documents a Norwegian principle or export-control criterion set against these figures, so no contradiction is shown; SSB's customs-declaration series excludes warships and combat aircraft and differs from the government's licensing white paper, which was not retrieved; no specific improper export is alleged. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Statistics Norway (SSB)",
        "url": "https://www.ssb.no/utenriksokonomi/utenrikshandel/statistikk/utenrikshandel-med-varer/artikler/rekordh%C3%B8y-v%C3%A5peneksport-for-tredje-%C3%A5r-p%C3%A5-rad"
      },
      {
        "publisher": "Teknisk Ukeblad",
        "url": "https://www.tu.no/vapen/ny-rekord-for-norsk-vapeneksport-i-2024/858395"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "no-norgespris",
    "country": "Norway",
    "topic": "Electricity price scheme and its cost",
    "title": "Fixed electricity prices and fiscal exposure",
    "thesis": "How should a popular price guarantee be weighed against a budget estimate that proved too low?",
    "facts": "Store norske leksikon and technical press reporting describe Norway's fixed electricity-price scheme and changing fiscal estimates. Exact cost figures and proposed future rates were not independently reconciled.",
    "context": "Counterargument to weigh: the government says the scheme gives households security over a key everyday expense, and Støre promised the state would keep paying the bill (tu.no); SNL reports that the ministry's consultation paper accepted that effects such as less electricity saving could arise but judged them small or uncertain. Critics' view: the union Tekna says Norgespris will be record-expensive and undermine the government's energy and climate aims (tu.no); SNL lists objections including less saving and a higher spot price. Limit: the NOK 16.4 billion figure combines two schemes; final 2026 cost outcomes were not retrieved; this record does not judge whether the scheme is good policy. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Store norske leksikon",
        "url": "https://snl.no/norgespris"
      },
      {
        "publisher": "Teknisk Ukeblad (tu.no), April 2026",
        "url": "https://www.tu.no/artikler/store-erkjenner-kostnadssprekk-pa-norgespris-blir-dyrere-enn-planlagt/570874"
      },
      {
        "publisher": "Teknisk Ukeblad (tu.no), October 2026",
        "url": "https://www.tu.no/energi/norgespris-oker-til-45-ore-per-kilowattime-i-2027/7143743"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "no-solberg-shares",
    "country": "Norway",
    "topic": "Conflict-of-interest rules and conduct",
    "title": "Reported share trading and conflict-of-interest safeguards",
    "thesis": "How should leaders be held to conflict-of-interest rules when a spouse's trading was unknown to them?",
    "facts": "Contemporary reporting describes former prime minister Erna Solberg's disclosure concerning her husband's share trading and her stated lack of knowledge of its extent. The trading totals and investigation decision were not independently verified in this review.",
    "context": "Counterargument to weigh: Solberg maintains she was not aware of her husband's trading and says she was under the impression he had ceased trading; Finnes said he tried to follow the rules in the handbook for political leadership (News in English Norway). The economic crime unit's decision not to open an investigation means none was opened; it neither proves nor disproves wrongdoing, and insider trading was not established. Limit: the sources fetched here do not include the parliamentary committee's assessment, and the record does not cover Solberg's later political decisions. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "News in English Norway",
        "url": "https://www.newsinenglish.no/2023/09/15/ernas-husband-lands-her-in-trouble/"
      },
      {
        "publisher": "The Local Norway",
        "url": "https://www.thelocal.no/20231107/whats-the-latest-in-the-scandal-thats-engulfed-norwegian-politics"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "no-board-quota",
    "country": "Norway",
    "topic": "Gender equality and economic outcomes",
    "title": "What the 40% board quota did and did not change",
    "thesis": "A policy tension: when a law secures equal representation on boards, what should be expected of women's wider labour-market outcomes?",
    "facts": "Norway adopted a law in 2003 requiring 40% representation of each gender on boards of public limited liability companies. NBER Working Paper 20256 found little discernible impact on women in business beyond the direct effect on women entering boardrooms, seven years after the quota fully took effect.",
    "context": "The study addresses a defined historical observation period, not all subsequent effects. Board representation and broader labour-market outcomes are distinct objectives.",
    "sources": [
      {
        "publisher": "National Bureau of Economic Research",
        "url": "https://www.nber.org/papers/20256"
      },
      {
        "publisher": "Chicago Booth Review",
        "url": "https://www.chicagobooth.edu/review/do-quotas-for-corporate-boards-help-women-advance"
      },
      {
        "publisher": "NBER working paper 20256",
        "url": "https://www.nber.org/papers/w20256"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-immigration-housing",
    "country": "Canada",
    "topic": "Immigration and housing capacity",
    "title": "The 2025-2027 immigration plan and its housing-gap projection",
    "thesis": "A policy tension: how should a government's own projection of housing relief be weighed against independent estimates of the housing shortfall?",
    "facts": "Canada's October 2024 immigration plan introduced temporary-resident targets and reduced planned permanent admissions to 395,000 in 2025, 380,000 in 2026 and 365,000 in 2027, with later years notional. IRCC projected a reduction in the housing supply gap of approximately 670,000 units by end-2027. In a separate analysis, the Parliamentary Budget Officer estimated a reduction of 534,000 units by 2030, conditional on the government's population projection.",
    "context": "The two estimates use different horizons and assumptions and are not directly comparable or observed outcomes. Immigration supports labour supply and affects housing demand; housing construction also influences affordability. Subsequent plans supersede the historical targets.",
    "sources": [
      {
        "publisher": "Immigration, Refugees and Citizenship Canada",
        "url": "https://www.canada.ca/en/immigration-refugees-citizenship/news/2024/10/20252027-immigration-levels-plan.html"
      },
      {
        "publisher": "IRCC (supplementary information)",
        "url": "https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/supplementary-immigration-levels-2025-2027.html"
      },
      {
        "publisher": "Parliamentary Budget Officer",
        "url": "https://www.pbo-dpb.ca/en/additional-analyses--analyses-complementaires/BLOG-2425-006--impact-2025-2027-immigration-levels-plan-canada-housing-gap--repercussions-plan-niveaux-immigration-2025-2027-ecart-offre-logement-canada"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-emissions-cap",
    "country": "Canada",
    "topic": "Climate policy and oil production",
    "title": "Federal–Alberta climate policy commitments",
    "thesis": "How should a net-zero commitment be assessed when a sector-specific emissions cap is withdrawn in return for other measures?",
    "facts": "Documented: under an agreement between Prime Minister Mark Carney and Alberta signed on Thursday 27 November 2025, the federal government will scrap a planned emissions cap on the oil and gas sector and drop clean-electricity rules, in exchange for Alberta's commitment to strengthen industrial carbon pricing (targeted for April 2026) and support a carbon capture-and-storage project; the agreement encourages construction of a new oil pipeline to the West Coast, and Al Jazeera notes that no private-sector company has committed to build one. Carney reaffirmed a commitment to net-zero emissions by 2050. Reuters describes the deal as hailed by the country's oil industry and panned by environmentalists.",
    "context": "The cited publications reproduce the same Reuters report and are not independent corroboration. The agreement describes proposed policy changes and commitments, rather than verified emissions outcomes. The original agreement and subsequent implementation remain outside the verified evidence in this record.",
    "sources": [
      {
        "publisher": "Al Jazeera (Reuters)",
        "url": "https://www.aljazeera.com/economy/2025/11/27/canada-rolls-back-climate-rules-to-boost-investments"
      },
      {
        "publisher": "Hydrocarbon Processing (Reuters)",
        "url": "https://hydrocarbonprocessing.com/news/2025/12/canada-rolls-back-climate-rules-in-energy-deal-with-alberta/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-bill-c5-reconciliation",
    "country": "Canada",
    "topic": "Reconciliation and resource development",
    "title": "Fast-tracking projects and the UNDRIP Act",
    "thesis": "How can a government accelerate major projects while meeting commitments to consult and obtain the consent of Indigenous peoples?",
    "facts": "The Canadian Bar Association and BC Assembly of First Nations raised concerns about consultation in connection with Bill C-5. The enacted text and subsequent litigation were not independently verified in this review.",
    "context": "Counterargument to weigh: the government's stated aim is to accelerate national-interest projects, and CBC reports the Prime Minister's stated commitment to consultation with Indigenous peoples. Limit: the sources are news, advocacy and legal commentary; the outcome of any court challenge was not verified, and the Act's provisions on exemptions from other laws were not summarised here. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "CBC News",
        "url": "https://www.cbc.ca/lite/story/1.7574871"
      },
      {
        "publisher": "BC Assembly of First Nations",
        "url": "https://www.bcafn.ca/node/4543"
      },
      {
        "publisher": "Canadian Bar Association",
        "url": "https://cba.org/our-impact/submissions/bill-c-5-one-canadian-economy-act/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-wait-times",
    "country": "Canada",
    "topic": "Universal healthcare and access",
    "title": "Higher surgical volumes and persistent waits",
    "thesis": "A policy tension: how should a system that guarantees coverage be judged when access to timely care falls short of its own benchmarks?",
    "facts": "CIHI's June 2025 release reports that Canada performed 26% more hip replacements and 21% more knee replacements in 2024 than in 2019, while patients still waited longer for priority procedures including hip and knee replacements than before the pandemic.",
    "context": "Procedure volumes are not access for all eligible patients. Provincial differences, demand and capacity matter; the 2024 comparison is historical. The earlier 2023 benchmark figures remain in the archived draft and are not represented as current.",
    "sources": [
      {
        "publisher": "CIHI 2025 priority procedures",
        "url": "https://www.cihi.ca/en/wait-times-for-priority-procedures-in-canada-2025"
      },
      {
        "publisher": "CIHI June 2025 release",
        "url": "https://www.cihi.ca/en/news/longer-wait-times-for-surgeries-and-diagnostic-imaging-persist-across-canada-compared-with-the-pre"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-electoral-reform",
    "country": "Canada",
    "topic": "Electoral reform pledge",
    "title": "'2015 will be the last election under first-past-the-post': the pledge dropped in 2017",
    "thesis": "What does it show about a campaign pledge when its sponsor later concludes that the conditions for keeping it do not exist?",
    "facts": "CBC and Global News report the Liberals' 2015 electoral reform commitment and the government's 2017 decision not to proceed, citing lack of broad support. The original platform and mandate letter were not independently inspected.",
    "context": "Counterargument to weigh: the government said major electoral reform should not proceed without broad public support and pointed to a special House of Commons committee and public engagement (CBC); the committee's own recommendation was not summarised here. Limit: this record documents the shift in position, not a judgment on which voting system is better; the prime minister's later remarks were not retrieved from a fetched source. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "CBC News",
        "url": "https://www.cbc.ca/lite/story/1.3961736"
      },
      {
        "publisher": "Global News",
        "url": "https://globalnews.ca/news/3220253/justin-trudeau-electoral-reform-broken-promise-backlash-criticism/amp/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-seats-votes-2025",
    "country": "Canada",
    "topic": "Representation and electoral outcomes",
    "title": "Vote shares and parliamentary representation",
    "thesis": "How well does a first-past-the-post system translate voters' choices into parliamentary representation?",
    "facts": "Elections Canada's official results tables are cited for the 2025 federal election. The exact party vote shares and seat counts were not independently reconciled in this review.",
    "context": "Single-member plurality converts geographically distributed votes into constituency seats. National vote shares are not a direct allocation formula. The results describe the election, not subsequent parliamentary membership. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Elections Canada table 7",
        "url": "https://www.elections.ca/res/rep/off/ovrGE45/62/table7E.html"
      },
      {
        "publisher": "Elections Canada table 9",
        "url": "https://www.elections.ca/res/rep/off/ovrGE45/62/table9E.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-fiscal-anchors",
    "country": "Canada",
    "topic": "Fiscal responsibility and obligations",
    "title": "A $78 billion deficit and a redefined fiscal anchor",
    "thesis": "How should fiscal anchors be assessed when a new budget changes the measure used to judge them?",
    "facts": "The PBO's Budget 2025 analysis and cited financial commentary discuss revised fiscal anchors and deficit projections. Exact forecast periods and values were not independently reconciled.",
    "context": "Counterargument to weigh: the government argues the operating-balance anchor separates day-to-day spending from capital investment; RBC says buffers against both anchors are slim. Limit: projections are uncertain, no prior fiscal promise is quoted here, and this records a change of measure rather than a broken pledge. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "Parliamentary Budget Officer",
        "url": "https://www.pbo-dpb.ca/en/publications/RP-2526-017-S--budget-2025-issues-parlementaires"
      },
      {
        "publisher": "Deloitte Canada",
        "url": "https://www.deloitte.com/ca/en/our-thinking/future-of-canada-center/federal-budget-2025.html"
      },
      {
        "publisher": "RBC Economics",
        "url": "https://www.rbc.com/en/thought-leadership/economics/provincial-outlook-fiscal-analysis/budget-analysis/high-stakes-narrow-margins-canadas-federal-budget-bets-on-investment-led-growth/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-grocery-concentration",
    "country": "Canada",
    "topic": "Competition and market concentration",
    "title": "Three grocers and the property-control barrier",
    "thesis": "A market-structure question: how should competition policy respond when a study finds concentration and contractual barriers to entry?",
    "facts": "Canada's Competition Bureau records that on 12 June 2025 it was monitoring Loblaw's publicly announced commitment to change property-control practices. Its cited grocery market study discusses barriers to entry. The precise market shares were not independently checked.",
    "context": "Counterargument to weigh: a market study is not a finding of unlawful conduct; grocers may argue that lease terms are ordinary commercial practice and that retail competition is active. Limit: this record makes no allegation of illegality against any company and later enforcement matters were not verified. Editorial evidence disposition (5 December 2026): targeted official source retrieved; only supported core claim retained; other details remain unverified.",
    "sources": [
      {
        "publisher": "Competition Bureau Canada",
        "url": "https://www.canada.ca/en/competition-bureau/news/2025/06/competition-bureau-monitors-loblaws-commitment-to-end-property-controls.html"
      },
      {
        "publisher": "Global News",
        "url": "https://globalnews.ca/news/9796699/competition-bureau-canada-grocery-study-takeaways/"
      },
      {
        "publisher": "Competition Bureau",
        "url": "https://competition-bureau.canada.ca/en/restrictive-trade-practices/cases-and-outcomes/restrictive-trade-practices-cases-and-outcomes"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-housing-gap-estimates",
    "country": "Canada",
    "topic": "Housing supply and affordability",
    "title": "Competing estimates of the housing gap",
    "thesis": "A policy tension: how should governments set housing targets when official estimates of the shortfall differ widely?",
    "facts": "Documented: the Parliamentary Budget Officer's August 2025 report estimates Canada needs 3.2 million net new housing units by 2035 to close its housing gap, and projects 2.5 million units will be added under its baseline, leaving about 690,000 short (PBO; CBC). CMHC's analysis, reported by CBC, says up to 4.8 million new homes would need to be built over the next ten years to restore affordability levels last seen in 2019 (CBC); the two estimates use different benchmarks, which accounts for much of the difference.",
    "context": "The estimates use distinct benchmarks and time horizons. PBO baseline construction is a projection; CMHC's affordability requirement is an estimate of needed construction. Rounded totals need not reproduce the reported shortfall exactly. The original CMHC report has not been independently inspected.",
    "sources": [
      {
        "publisher": "Parliamentary Budget Officer",
        "url": "https://www.pbo-dpb.ca/en/publications/RP-2526-007-S--household-formation-housing-stock-estimating-housing-gap-in-2035--formation-menages-stock-logements-estimation-ecart-offre-logements-2035"
      },
      {
        "publisher": "CBC News (PBO)",
        "url": "https://www.cbc.ca/lite/story/1.7617849"
      },
      {
        "publisher": "CBC News (CMHC)",
        "url": "https://www.cbc.ca/lite/story/1.7565525"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-saudi-lav",
    "country": "Canada",
    "topic": "Human rights and foreign-policy trade-offs",
    "title": "Armoured vehicles for Saudi Arabia and the export-permit review",
    "thesis": "How should a state weigh human-rights criteria against contractual and economic commitments in arms-export decisions?",
    "facts": "Global Affairs Canada's cited records describe Canada's Saudi Arabian export permit review and revised permit arrangements in 2020. Exact contract and permit values were not independently verified in this review.",
    "context": "Counterargument to weigh: Global Affairs Canada gave financial penalties and jobs as reasons for continuing and described a new case-by-case permit review; critics argued exports should not continue. Limit: the conclusions of the 2018 review were not summarised from a retrieved source here; this record does not judge compliance with Canada's export-control criteria, and no government statement of a rights principle is quoted. Editorial evidence disposition (5 December 2026): bounded verification not completed for remaining claims; public-source confirmation not established in this review. Retained statements are attributed to cited research and not independently certified.",
    "sources": [
      {
        "publisher": "CBC News (2016 permits)",
        "url": "https://www.cbc.ca/lite/story/1.3533082"
      },
      {
        "publisher": "Global Affairs Canada (review)",
        "url": "https://international.gc.ca/trade-commerce/controls-controles/memo/annex-a-ksa.aspx?lang=eng"
      },
      {
        "publisher": "Global Affairs Canada (2020)",
        "url": "https://www.canada.ca/en/global-affairs/news/2020/04/canada-improves-terms-of-light-armored-vehicles-contract-putting-in-place-a-new-robust-permits-review-process.html"
      },
      {
        "publisher": "Al Jazeera",
        "url": "https://www.aljazeera.com/news/2020/04/canada-lifts-freeze-arms-exports-saudi-arabia-200409193841254.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-pensions-fiscal",
    "country": "Italy",
    "topic": "Fiscal responsibility and pensions",
    "title": "Pension expenditure and proposed early-retirement funding",
    "thesis": "A policy tension: how should a government with high public spending on pensions weigh new early-retirement options against fiscal pressure?",
    "facts": "Prior research reports (not independently rechecked): Il Sole 24 Ore reported in October 2026 that Italian pension expenditure already exceeds 15% of GDP, at 366.54 billion, and that, on current legislation and absent new reforms, the Public Finance Planning Document (DPFP) estimates it will rise by more than 14.7 billion by 2027. Il Foglio reported on 29 October 2026 that the budget, as then proposed, provides a fund of nearly a billion euro for new early retirements, a scaled-down version of 'Quota 100', which its columnist links to the Lega's demands; the same opinion column (by Marco Leonardi) says the European Commission and the IMF have for years called on Italy to curb pension expenditure.",
    "context": "Counterargument to weigh: early-retirement schemes respond to workers in arduous jobs and to demands for flexibility. Limit: the Il Foglio claim about the Commission and the IMF is an opinion column's statement and was not checked against a Commission or IMF document; no dated government pledge is set against the measure, so this is a trade-off rather than a documented contradiction, and the final budget law was not verified. Editorial disposition (5 December 2026): Check DPFP figures and budget proposal; column's IMF/EC claim not independently verified. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Il Sole 24 Ore",
        "url": "https://en.ilsole24ore.com/art/manovra-pensioni-banche-corsa-salita-la-caccia-risorse-AJo1CsgB"
      },
      {
        "publisher": "Il Foglio",
        "url": "https://www.ilfoglio.it/en/economy/2026/10/29/news/a-new-quota-100-scheme-satisfies-the-lega-but-in-the-short-term-it-will-place-a-burden-on-pensioners--411973"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-flussi-labour",
    "country": "Italy",
    "topic": "Immigration restriction and labour shortages",
    "title": "About 165,000 work-entry places a year under the 2026-2028 flows decree",
    "thesis": "A policy tension: how should a coalition reconcile demand for foreign workers with disagreement over how widely to open legal channels?",
    "facts": "Documented: the Ministry of Labour reports that a Prime Ministerial Decree of 15 October 2025, published in the Official Gazette, sets entry quotas totaling 497,550 non-EU workers over 2026-2028 (about 165,000 a year): 164,850 in 2026, 165,850 in 2027 and 166,850 in 2028. Il Sole 24 Ore reports a dispute inside the government: Undersecretary Alfredo Mantovano wanted out-of-quota channels strengthened, especially for family carers, while League members objected to 'indiscriminate opening', and the compromise limits an experiment to 2026-28.",
    "context": "Counterargument to weigh: quota decrees are a long-standing instrument and respond to sectoral shortages in agriculture, tourism and care. Limit: no dated public statement on migration by a named minister was retrieved, so this record does not claim a contradiction with any public message; it documents the quota and a reported internal dispute only. Editorial disposition (5 December 2026): Quota arithmetic reconciles to 497550; verify decree and reported coalition dispute. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Ministry of Labour and Social Policies",
        "url": "https://lavoro.gov.it/priorita/pagine/flussi-2026-2028-pubblicato-il-decreto-da-oltre-497mila-ingressi"
      },
      {
        "publisher": "Il Sole 24 Ore",
        "url": "https://en.ilsole24ore.com/art/flows-decree-heres-what-changes-AHpSv7wC"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-birth-rate",
    "country": "Italy",
    "topic": "Family support and birth rate",
    "title": "Italy's fertility decline and family-policy priorities",
    "thesis": "How should family-policy outcomes be assessed alongside demographic trends?",
    "facts": "Prior research reports (not independently rechecked): ISTAT counts 369,944 births in Italy in 2024, almost 10,000 fewer than in 2023, and a total fertility rate of 1.18 children per woman, an all-time low (ISTAT). Reuters wrote that Prime Minister Giorgia Meloni and her predecessors had pledged to make the birth rate a priority but none had so far halted the decline (Reuters via Yahoo).",
    "context": "Counterargument to weigh: fertility is driven by many factors including housing, employment and the size of the cohort of childbearing age, and policy effects may emerge slowly; ISTAT's later provisional estimate for early 2025 was lower still. Limit: the pledge is Reuters' paraphrase of repeated government statements, with no dated quote or named measure and no spending figure; the record does not evaluate specific family measures. Editorial disposition (5 December 2026): Check ISTAT figures; attributed political priority not dated pledge. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "ISTAT",
        "url": "https://www.istat.it/en/press-release/births-and-fertility-of-the-resident-population-year-2024/"
      },
      {
        "publisher": "Reuters (via Yahoo)",
        "url": "https://www.yahoo.com/news/italys-demographic-crisis-worsens-births-121241749.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-esm-ratification",
    "country": "Italy",
    "topic": "EU integration and sovereignty",
    "title": "Italy's Chamber declines to ratify the ESM reform",
    "thesis": "How should a parliament's refusal to ratify a shared treaty be weighed when it leaves one member state as the only one outstanding?",
    "facts": "Prior research reports (not independently rechecked): on 21 December 2023 Italy's Chamber of Deputies rejected ratification of the reform of the European Stability Mechanism by 184 votes to 72, with 44 abstentions (Eunews); Eunews adds that Italy was the only EU member whose approval was still missing. The ESM's managing director said that without ratification by all members the ESM cannot provide the common backstop to the banking union's Single Resolution Fund (ESM). Prime Minister Meloni said in January 2024 that the decision could become an opportunity to transform the reform into something more effective (ANSA). Note that it was the Chamber that voted, not the government.",
    "context": "Counterargument to weigh: a parliament declining to ratify a treaty is an exercise of its constitutional powers, and the government said the reform could be made more effective. Limit: developments after June 2024 were not verified, no cited source links the vote to EU recovery funds or fiscal-rule reform, and Eunews' headline ('risks paying dearly') is interpretive. Editorial disposition (5 December 2026): Verify parliamentary tally and ESM statement; historical position only. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Eunews",
        "url": "https://www.eunews.it/en/2023/12/21/esm-house-rejects-ratification-league-rejoices-but-italy-risks-paying-dearly/"
      },
      {
        "publisher": "European Stability Mechanism",
        "url": "https://www.esm.europa.eu/press-releases/statement-esm-managing-director-pierre-gramegna-decision-italian-parliament-not"
      },
      {
        "publisher": "ANSA",
        "url": "https://ansa.it/english/news/2024/01/04/rejection-of-esm-chance-to-make-it-more-effective-meloni_cc22bd38-17f8-4a70-a7fa-8839a6e7603a.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-autonomy-law",
    "country": "Italy",
    "topic": "Development and regional inequality",
    "title": "Differentiated autonomy and the Constitutional Court",
    "thesis": "A policy tension: how can greater regional autonomy be reconciled with national solidarity and equal service levels across regions?",
    "facts": "Prior research reports (not independently rechecked): Italy's Constitutional Court rejected the challenge to the Calderoli law on differentiated autonomy as a whole but found parts of it illegitimate, including the updating of minimum service levels by prime-ministerial decree and an optional contribution to public-finance goals, leaving the matter to Parliament (ANSA; Il Sole 24 Ore, which counts seven provisions struck down). Party statements: Calderoli said the law as a whole complies with the Constitution; Puglia governor Michele Emiliano said it had been 'completely deconstructed' (Il Sole 24 Ore).",
    "context": "Judgment 192/2024 is located in the official court register; the entire operative text was not rechecked in this execution. The ruling is not wholesale invalidation of differentiated autonomy. Subsequent referendum and implementation developments are not asserted. Editorial disposition (5 December 2026): Check operative judgment; no wholesale invalidation implied. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "ANSA",
        "url": "https://ansa.it/english/news/2024/11/14/some-parts-of-autonomy-law-unconstitutional-top-court_6fa823c0-20d5-41cc-9f32-f0765c451a8c.html"
      },
      {
        "publisher": "Il Sole 24 Ore",
        "url": "https://en.ilsole24ore.com/art/consulta-illegitimate-some-provisions-of-differentiated-autonomy-law-AG207u8"
      },
      {
        "publisher": "Italian Constitutional Court judgment 192/2024",
        "url": "https://www.cortecostituzionale.it/scheda-pronuncia/2024/192"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-fuel-excise",
    "country": "Italy",
    "topic": "Fuel taxes and an opposition-era pledge",
    "title": "Fuel excise: criticism of a past stance when the temporary discount ended",
    "thesis": "How should a politician's earlier support for a tax cut be weighed against the budget constraints met in office?",
    "facts": "Prior research reports (not independently rechecked): from 1 January 2023 fuel prices at the pump rose by about 18 cents for diesel and petrol after the temporary excise discount introduced by the Draghi government in March 2022 ended (Pagella Politica). Opposition figures Stefano Bonaccini and Luigi Marattin criticised the government, with Marattin claiming that Salvini and Meloni had promised from opposition to abolish excise duties (their claims, reported by Pagella Politica). Prime Minister Meloni said she was 'still persuaded, as in 2019' that cutting excise would be a good idea, that she had not guaranteed a cut, and that the government had not raised the tax but let the temporary measure lapse; she put the annual cost at 10 billion, to be found by cutting other measures (9Colonne; Il Post).",
    "context": "Counterargument to weigh: the government said extending the discount would have meant cutting other programmes, and that a structural reduction might be possible later. Limit: Pagella Politica fact-checks the terminology (excise is a single duty, not several) and treats the political judgment as separate; this record does not independently verify the content of past campaign videos, and the figure of 10 billion is Meloni's statement. Editorial disposition (5 December 2026): Verify price effect and expiry; opposition allegation is not established campaign pledge. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Pagella Politica",
        "url": "https://pagellapolitica.it/articoli/aumento-benzina-gennaio-2023"
      },
      {
        "publisher": "9Colonne",
        "url": "https://www.9colonne.it/394719/meloni-fuel-duty-cut-we-must-face-reality"
      },
      {
        "publisher": "Il Post",
        "url": "https://www.ilpost.it/2023/01/11/giorgia-meloni-taglio-accise-video/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-female-employment",
    "country": "Italy",
    "topic": "Women's equality and labour participation",
    "title": "Italy's female employment gap relative to the EU",
    "thesis": "Which factors might explain differences in female employment rates between Italy and the EU average?",
    "facts": "Prior research reports (not independently rechecked): Eurostat data reported by ANSA put Italy's female employment rate for ages 15 to 64 at 53.1% in the fourth quarter of 2024, against an EU average of 66.3%, a gap of 13.2 points, widened from 12.8 a year earlier (ANSA). Il Sole 24 Ore reports that over the last fifteen years Italy's female employment rate rose by 6 percentage points compared with 9 points on average across the EU.",
    "context": "Counterargument to weigh: regional variation is large, and childcare provision and part-time patterns are cited as factors. Limit: ANSA's headline about last place refers to the overall employment rate, so this record does not claim a female-rate rank; the fifteen-year trend spans many governments, no equality commitment is set against the figures, and this is a data note rather than a paradox. Editorial disposition (5 December 2026): Check Eurostat denominator and trend; question implies equality commitment not documented. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "ANSA",
        "url": "https://ansa.it/english/news/2025/03/16/employment-up-yr-on-yr-but-italy-has-last-spot-in-eu_43fb6b12-79f0-4f49-918f-cd8323ec0d3b.html"
      },
      {
        "publisher": "Il Sole 24 Ore",
        "url": "https://en.ilsole24ore.com/art/female-employment-italy-cultural-and-infrastructural-challenge-numbers-AHLEOhpB"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-ilva-taranto",
    "country": "Italy",
    "topic": "Environment and industry",
    "title": "Taranto steelworks and the Strasbourg judgments",
    "thesis": "How should a state balance a strategic industrial site against residents' right to a healthy environment when a court finds the protection inadequate?",
    "facts": "The Council of Europe's execution record confirms that the European Court of Human Rights found violations of Articles 8 and 13 in Cordella and Others v. Italy on 24 January 2019, concerning pollution from the former ILVA steelworks and the lack of an effective remedy. The execution record also refers to subsequent legal and regulatory developments.",
    "context": "The judgment establishes specific Convention violations, not the present emissions level, employment impact or completion of remediation. Industrial and employment considerations do not erase the legal obligations. Editorial disposition (5 December 2026): Check Council of Europe execution record; historical rights violation not current pollution level. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Council of Europe execution record",
        "url": "https://hudoc.exec.coe.int/FRE?i=004-52515"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-reform-stability",
    "country": "Italy",
    "topic": "Political stability and institutional reform",
    "title": "Judicial career separation and Italy's justice referendum",
    "thesis": "How should judicial independence and institutional accountability be balanced when considering separation of judicial and prosecutorial careers?",
    "facts": "ANSA and Reuters reported that Italy's 22–23 March 2026 referendum on judicial reform was rejected by approximately 54% to 46%. The proposed separation of judicial and prosecutorial careers was distinct from other constitutional and electoral reform proposals.",
    "context": "The referendum was on judicial reform, not the entire government's agenda. Supporters and opponents differed on accountability and judicial independence. The precise final official tally and later reform outcomes are not established here. Editorial disposition (5 December 2026): Question about government powers mismatched to judicial career reform; replace with judicial independence and accountability question. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "ANSA March 23 2026",
        "url": "https://www.ansa.it/english/news/politics/2026/03/23/no-vote-wins-justice-reform-referendum_a528f111-07f8-4372-b9ac-b6543ec32a0e.html"
      },
      {
        "publisher": "Reuters March 23 2026",
        "url": "https://www.reuters.com/world/europe/exit-polls-suggest-italys-meloni-has-narrowly-lost-justice-referendum-vote-2026-03-23/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-fornero-pledge",
    "country": "Italy",
    "topic": "Pensions and a campaign pledge",
    "title": "Campaign pension proposals and subsequent pension rules",
    "thesis": "How should a coalition slogan be weighed against the pension rules and demography it later meets in office?",
    "facts": "Prior research reports (not independently rechecked): Money.it reports that in the 2022 campaign the centre-right majority put pensions at the centre, notably the Lega with the farewell to the Fornero law and Forza Italia with a 1,000-euro minimum pension, but that these themes found no space in Meloni's government-programme speech to the Chamber on 25 October 2022 (Money.it, 6 June 2025). Pagella Politica explains that the Fornero law, approved in 2011 under the Monti government, set the old-age pension age at 67 and the minimum contribution period at 42 years and ten months (41 years and ten months for women), that later governments introduced more flexible but temporary exit routes, and that the adjustment of the retirement age to life expectancy was introduced in 2009 under the fourth Berlusconi government (Pagella Politica). Money.it says the government kept the 'Quota 103' route as an alternative to the Fornero law. Pagella Politica reports that the life-expectancy rule would raise the age by three months from 2027, that the 2026 budget bill proposed only one month in 2027, and that the full increase would apply from 2028.",
    "context": "Counterargument to weigh: Pagella Politica's fact-check finds the age increases follow an automatic mechanism that predates the Fornero law, so they are not new government decisions. Money.it's own assessment, an editorial judgment, is that Meloni's pledge to tackle the 'social bomb' of young people's pensions remains 'in larga parte disattesa' (largely unmet), and that the Fornero law alone has not secured long-term public-finance stability. Limit: this record does not assess whether the Lega slogan was a formal government commitment; pension changes after the 2026 budget bill were not retrieved. Editorial disposition (5 December 2026): Check historical and current pension rules; coalition slogan not government pledge. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Pagella Politica (2026 budget bill)",
        "url": "https://pagellapolitica.it/articoli/aumento-eta-pensionabile-legge-bilancio-2026"
      },
      {
        "publisher": "Pagella Politica (retirement-age fact-check)",
        "url": "https://pagellapolitica.it/articoli/eta-pensione-alzata-governo-inps"
      },
      {
        "publisher": "Money.it",
        "url": "https://www.money.it/pensioni-ecco-cosa-detto-meloni-3-anni-fa-e-fatto-davvero"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fa-cfa-reform",
    "country": "France-Afrique",
    "topic": "Currency and sovereignty",
    "title": "The CFA franc reform: renamed, still pegged",
    "thesis": "Does a currency reform that changes the name and the governance, but keeps the euro peg and a French guarantee, end a colonial-era arrangement or only reshape it?",
    "facts": "Documented: on 21 December 2019 Presidents Alassane Ouattara and Emmanuel Macron announced a reform of the West African CFA franc. The French Treasury says the agreement made three major changes: the currency of the eight-country West African Economic and Monetary Union would be renamed the eco, the centralisation of the central bank's foreign-exchange reserves at the French Treasury would end, and France would withdraw from the governing bodies where it sat. The fixed parity with the euro was kept and France's role became that of financial guarantor (French Treasury; Global Voices).",
    "context": "Counterargument to weigh: supporters, including the two governments, present the peg as protection against inflation and the reform as a real transfer of control. Critics, quoted in Global Voices, argue that keeping the peg and the French guarantee leaves the underlying dependency in place. Limit: this record covers the West African union only; the Central African CFA franc was not part of the agreement, and the sources fetched do not settle whether the peg helps or hinders growth, which is an economic dispute and not a documented fact.",
    "sources": [
      {
        "publisher": "French Treasury (Direction générale du Trésor)",
        "url": "https://www.tresor.economie.gouv.fr/Articles/2019/12/23/reforme-des-relations-de-cooperation-monetaire-entre-l-union-economique-et-monetaire-ouest-africaine-uemoa-et-la-france"
      },
      {
        "publisher": "Global Voices",
        "url": "https://globalvoices.org/2019/12/24/8-west-african-countries-rename-currency-in-historic-break-from-france-but-colonial-era-taxes-persist/print/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-military-withdrawals",
    "country": "France-Afrique",
    "topic": "Military presence",
    "title": "France's permanent bases in Africa have almost all closed",
    "thesis": "When host governments end defence arrangements, is the French retreat a failure of strategy, a negotiated normalisation or both?",
    "facts": "Documented: on 17 July 2025 France handed over its last bases in Senegal, with about 350 soldiers leaving. Al Jazeera, reporting the handover, says France had handed back its base in Ivory Coast in February and the Kossei base in Chad the month before; coups in Burkina Faso, Niger and Mali from 2020 to 2023 brought governments that collectively ejected 4,300 French soldiers. Only Djibouti, with about 1,500 people, remains a permanent French base, intended to become the military headquarters for Africa.",
    "context": "Counterargument to weigh: the French and Senegalese generals described the handover as a turning point in a long shared military history and France says it is reinventing its partnerships; for Senegal and others, ending foreign bases is presented as sovereignty. Limit: the single report fetched for this record does not assess the security consequences in the Sahel, which are contested and are not claimed here. A second source should be added before this record is promoted.",
    "sources": [
      {
        "publisher": "Al Jazeera",
        "url": "https://www.aljazeera.com/news/2025/7/17/former-colonial-ruler-france-hands-over-its-last-military-bases-in-senegal"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-rwanda-duclert",
    "country": "France-Afrique",
    "topic": "History and accountability",
    "title": "Rwanda: 'overwhelming responsibilities' but no complicity",
    "thesis": "How should a state describe its role in a genocide when its own historians find serious failures but no intent?",
    "facts": "Documented: a historians' commission set up by President Macron concluded on 26 March 2021 that France bore 'overwhelming responsibilities' for the 1994 genocide in Rwanda and was 'blind' to preparations for the massacres, but found no evidence that Paris was complicit in the killings (Al Jazeera). The Élysée says the commission, led by Professor Vincent Duclert, worked from an unprecedented access to the French archives on 1990 to 1994 and that the President saw the report as considerable progress in understanding and qualifying France's engagement.",
    "context": "Counterargument to weigh: the commission's own conclusion rejects complicity, and the Élysée calls the work scientific. Critics, including those who regard the distinction between responsibility and complicity as too narrow, dispute it; those critiques are not in the sources fetched here and are not asserted. Limit: this record does not cover Rwanda's own 2008 or later reports, court cases, or Macron's later statements.",
    "sources": [
      {
        "publisher": "Al Jazeera",
        "url": "https://www.aljazeera.com/news/2021/3/26/blind-france-bears-responsibility-on-rwanda-genocide-report"
      },
      {
        "publisher": "Élysée",
        "url": "https://www.elysee.fr/en/emmanuel-macron/2021/03/26/remise-du-rapport-de-la-commission-de-recherche-sur-les-archives-francaises-relatives-au-rwanda"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-restitution-law",
    "country": "France-Afrique",
    "topic": "Heritage",
    "title": "Returning looted objects: a general law after case-by-case exceptions",
    "thesis": "Is a general law on restitution a break with the past or a tightly bounded procedure that keeps the state in control?",
    "facts": "Documented: The Art Newspaper reported on 14 April 2026 that France's new framework law, adopted unanimously, applies only to items taken between June 1815 and April 1972, excludes military items and public archives, and relies on a national scientific commission that will publish an annual report. It came nine years after President Macron pledged to repatriate African heritage. A Cambridge heritage analysis gives the dates as 20 November 1815 to 23 April 1972 and notes that claims must come from states, not communities.",
    "context": "Counterargument to weigh: supporters see a durable procedure replacing one-off laws; critics quoted in the Cambridge analysis say it presents restitution as an act of French benevolence and leaves out earlier lootings and post-1972 cases, which must go to civil courts. Limit: the sources differ by a few days on exact dates; the number of objects returned so far is not stated here.",
    "sources": [
      {
        "publisher": "The Art Newspaper",
        "url": "https://www.theartnewspaper.com/2026/04/14/frances-new-restitution-law-passes-final-vote"
      },
      {
        "publisher": "University of Cambridge Heritage Research",
        "url": "https://www.heritage.arch.cam.ac.uk/restitution-state-resource-frances-new-restitution-law"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-maghreb-visas",
    "country": "France-Afrique",
    "topic": "Migration and diplomacy",
    "title": "Visas as leverage over deportation returns",
    "thesis": "Is reducing visas for whole nationalities a legitimate lever to secure returns of deported nationals, or collective pressure on people who did nothing?",
    "facts": "Documented: on 29 September 2021 Interior Minister Gérald Darmanin announced that visas issued for Algeria and Morocco would be cut by 50 percent and those for Tunisia by two thirds, saying the three countries refused to take back nationals expelled from France. Algeria summoned the French ambassador in response (Al Jazeera).",
    "context": "Counterargument to weigh: the French government's stated reason is that returns of people with no right to stay were being refused; Algeria and others contest the premise and the method. Limit: the source fetched does not report how long the cuts lasted or the later normalisation; other outlets reported a reversal during 2022, which this record does not assert. Tunisian figures differ across outlets.",
    "sources": [
      {
        "publisher": "Al Jazeera",
        "url": "https://www.aljazeera.com/news/2021/9/29/algeria-summons-french-envoy-over-visa-restriction-plan"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-elf-affair",
    "country": "France-Afrique",
    "topic": "Corruption and oil",
    "title": "The Elf trial: embezzlement proved, the political reach contested",
    "thesis": "What does a corruption verdict tell us about the system behind it when the court punishes executives but leaves wider questions open?",
    "facts": "Documented: on 12 November 2003 a Paris court sentenced former Elf chairman Loïk Le Floch-Prigent and his deputy Alfred Sirven to five years each, and Elf's Africa director André Tarallo to four years, among 37 defendants, in a case described as a 350-million-dollar embezzlement scandal (Al Jazeera). Transparency International welcomed the verdicts and said the case cast light on nepotism and favouritism in relations between France and some African countries, while regretting that political-party funding was not investigated.",
    "context": "Counterargument to weigh: the court convicted for misappropriation, not for proving how far political and diplomatic influence went; the Al Jazeera report records the claim that Elf was an unofficial arm of French diplomacy in Africa as a claim made at trial. Limit: the sources fetched do not report any African head of state's conviction, and no wrongdoing is asserted for people not named in the verdicts.",
    "sources": [
      {
        "publisher": "Al Jazeera",
        "url": "https://www.aljazeera.com/news/2003/11/12/top-french-oil-executives-jailed"
      },
      {
        "publisher": "Transparency International",
        "url": "https://www.transparency.org/en/press/the-elf-trial-a-victory-over-impunity"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-ouagadougou",
    "country": "France-Afrique",
    "topic": "Official discourse",
    "title": "'A generation that has never known a colonized Africa'",
    "thesis": "How do we judge a promise of a new relationship against the practice that follows it?",
    "facts": "Documented: in a speech at the University of Ouagadougou on 28 November 2017 President Macron said he was from a generation that has never known a colonized Africa and that his duty was not to stay in the past (Élysée text). Later records in this section, such as the currency reform and the base closures, can be compared with that statement.",
    "context": "Counterargument to weigh: his supporters point to the CFA reform, the restitution law and the Rwanda commission as follow-through; critics point to the continued French guarantee of the CFA franc and to the loss of influence in the Sahel as evidence the rhetoric did not match the results. Opinion on whether the policy changed is divided, and this record takes no side. Limit: the speech is one source for the intention only; it is not evidence of outcomes.",
    "sources": [
      {
        "publisher": "Élysée",
        "url": "https://www.elysee.fr/en/emmanuel-macron/2017/11/28/emmanuel-macrons-speech-at-the-university-of-ouagadougou"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-chad-transition-2021",
    "country": "France-Afrique",
    "topic": "Democratic transition and security partnership",
    "title": "Civilian government and support for Chad’s military transition",
    "thesis": "How did France and African institutions reconcile commitments to civilian government with support for an interim military transition in Chad?",
    "facts": "On 20 April 2021, following Idriss Déby’s death, the French presidency called for a peaceful transition and a rapid return to inclusive civilian institutions. On 22 April Reuters reported that the French foreign minister defended the military transition on stability grounds. On 12 November 2022 the African Union Commission spokesperson described disagreements over whether Chad should receive exceptional treatment and recalled earlier decisions on transition length and military leaders’ eligibility.",
    "context": "The documented tension is between the stated objective of civilian governance and acceptance of an interim military arrangement. Security conditions and a transitional rather than permanent role were part of the stated rationale; those considerations do not establish that France controlled Chadian decisions. The African Union had its own decision-making authority. Further work: obtain the full Chadian constitutional and transition texts, compare the actual treatment of Chad with a matched case, and retrieve the original French foreign-minister transcript. No finding of unlawful conduct or hidden motive is made.",
    "sources": [
      {
        "publisher": "Élysée",
        "url": "https://www.elysee.fr/emmanuel-macron/2021/04/20/deces-du-president-de-la-republique-du-tchad-idriss-deby-itno"
      },
      {
        "publisher": "Reuters via Investing.com",
        "url": "https://ng.investing.com/news/world-news/france-defends-chad-military-takeover-as-needed-to-ensure-stability-384709"
      },
      {
        "publisher": "African Union",
        "url": "https://au.int/en/pressreleases/20221112/statement-spokesperson-chairperson-auc-following-meeting-au-psc-held-11-nov"
      },
      {
        "publisher": "African Commission on Human and Peoples’ Rights",
        "url": "https://achpr.au.int/en/node/870"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-guinea-1958-assistance",
    "country": "France-Afrique",
    "topic": "Self-determination",
    "title": "Independence and withdrawal of assistance in Guinea",
    "thesis": "How did France reconcile the option of self-determination with the administrative and educational consequences of Guinea exercising it?",
    "facts": "The 1958 constitutional referendum offered overseas territories a route to independence. Guinea rejected the constitution. Contemporary legal analysis records French instructions to transfer officials and suspend new investment operations. Historian Elizabeth Schmidt documents grassroots nationalist mobilization; research published in 2019 describes restrictions on returning French teachers before the referendum.",
    "context": "The issue is the practical cost of exercising a formally available choice. Changes to funding and administrative responsibilities may accompany separation; this does not establish that every withdrawal was punitive. The 2019 study interprets the teacher restriction as punitive. Obtain original administrative instructions and Guinean archival responses before certification.",
    "sources": [
      {
        "publisher": "Georges Fischer, Annuaire français de droit international",
        "url": "https://www.persee.fr/doc/afdi_0066-3085_1958_num_4_1_1410?pageId=T1_714"
      },
      {
        "publisher": "Elizabeth Schmidt, African Studies Review",
        "url": "https://doi.org/10.1353/arw.0.0219"
      },
      {
        "publisher": "Cold War History",
        "url": "https://www.tandfonline.com/doi/full/10.1080/14682745.2019.1576170"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-guinea-1958-recognition",
    "country": "France-Afrique",
    "topic": "Diplomatic recognition",
    "title": "Independence and diplomatic recognition",
    "thesis": "How did the formal independence option relate to subsequent recognition negotiations?",
    "facts": "Contemporary legal scholar Georges Fischer records Guinea's request for recognition and association on 9 October 1958 and de Gaulle's response on 16 October setting conditions for examining recognition. France abstained when the Security Council recommended Guinea's admission on 9 December, as Fischer records. The two states subsequently signed agreements on 7 January 1959.",
    "context": "Recognition, UN membership and bilateral cooperation are separate processes. France did not veto admission. Negotiating the new relationship may explain some delay; the evidence does not demonstrate a secret motive. Retrieve original French and Guinean diplomatic exchanges and the UN voting record before certification.",
    "sources": [
      {
        "publisher": "Georges Fischer, Annuaire français de droit international",
        "url": "https://www.persee.fr/doc/afdi_0066-3085_1958_num_4_1_1410?pageId=T1_714"
      },
      {
        "publisher": "US State Department historical documents",
        "url": "https://history.state.gov/historicaldocuments/frus1958-60v14/d314"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-labaule-conditionality",
    "country": "France-Afrique",
    "topic": "Democracy and aid",
    "title": "Democratic conditionality and national discretion",
    "thesis": "How did France translate its democratic aid preference into practice while respecting national discretion?",
    "facts": "In June 1990 Mitterrand linked French assistance to democratic progress while rejecting the imposition of a single constitutional model. In May 1992 he reiterated preferential encouragement for democratizing countries and stated that France had not cut off assistance to any country. Contemporary reporting on the November 1991 Chaillot summit noted his emphasis on each state's choice of reform pace.",
    "context": "These statements establish an implementation question, not proof of a broken promise. The original commitment concerned differentiated aid, not a blanket cutoff. Compare actual aid increases, recipient governance changes and humanitarian exceptions before concluding that conditionality was inconsistently applied.",
    "sources": [
      {
        "publisher": "Élysée, La Baule address",
        "url": "https://www.elysee.fr/francois-mitterrand/1990/06/20/allocution-de-m-francois-mitterrand-president-de-la-republique-sur-la-situation-economique-de-lafrique-les-possibilites-daide-des-pays-les-plus-riches-et-la-position-francaise-en-matiere-de-cooperation-et-daide-financiere-la-baule-le-20-juin-1990"
      },
      {
        "publisher": "Élysée, Senegal interview",
        "url": "https://www.elysee.fr/francois-mitterrand/1992/05/31/interview-de-m-francois-mitterrand-president-de-la-republique-a-la-television-senegalaise-sur-lexperience-democratique-au-senegal-et-son-exemplarite-sur-laide-de-la-france-sur-lapprehension-africaine-dun-transfert-global-de-laide-occidentale-v"
      },
      {
        "publisher": "Le Monde, Chaillot summit",
        "url": "https://www.lemonde.fr/archives/article/1991/11/21/le-sommet-de-la-francophonie-a-paris-m-mitterrand-a-concede-aux-pays-du-sud-le-droit-de-fixer-les-modalites-et-le-rythme-de-leur-democratisation_4039871_1819218.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-cameroon-postindependence",
    "country": "France-Afrique",
    "topic": "Independence and historical accountability",
    "title": "Formal independence and continued French involvement in Cameroon",
    "thesis": "What did formal independence change, and what aspects of French involvement continued afterward?",
    "facts": "A joint historical commission examining 1945–1971 delivered its report to both presidents in January 2025. Reuters reported on 12 August 2025 that Macron's letter dated 30 July acknowledged violent repression of independence movements and continued French support for repression after independence in 1960.",
    "context": "The acknowledgment is evidence of the French presidency's position on the historical record. Independence did not eliminate bilateral cooperation; the precise legal basis, decision authority and acts of each government need examination. Obtain the commission's relevant chapters and the original letter; avoid attributing collective responsibility to populations.",
    "sources": [
      {
        "publisher": "Élysée, commission report delivery",
        "url": "https://www.elysee.fr/emmanuel-macron/2025/01/29/remise-du-rapport-de-la-commission-mixte-franco-camerounaise-pluridisciplinaire-sur-le-role-et-lengagement-de-la-france-au-cameroun"
      },
      {
        "publisher": "Reuters",
        "url": "https://www.reuters.com/world/africa/france-acknowledges-role-cameroons-struggle-independence-2025-08-12/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-togo-2005-election",
    "country": "France-Afrique",
    "topic": "Democratic standards",
    "title": "Constitutional timetable and electoral legitimacy in Togo",
    "thesis": "How did early diplomatic assessments of electoral legitimacy compare with later institutional findings?",
    "facts": "In May 2005 French foreign minister Michel Barnier cited favorable overall assessments of the April election by ECOWAS and the UN Secretary-General, while acknowledging incidents. The African human rights commission expressed concern about violence and requested an investigation. A subsequent European Commission proposal in 2006 described the election as disputed and documented deterioration in human rights.",
    "context": "The French assessment concerned the information available at the time; the later evidence does not establish that the minister knew the full extent of abuses. Distinguish constitutional timetable, electoral integrity and post-election violence. France also backed restoration of constitutional succession.",
    "sources": [
      {
        "publisher": "French Senate",
        "url": "https://www.senat.fr/salle-de-presse/communiques-de-presse/presse/cp20050504b.html"
      },
      {
        "publisher": "African Commission on Human and Peoples’ Rights",
        "url": "https://achpr.au.int/index.php/sw/node/3040"
      },
      {
        "publisher": "European Commission",
        "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A52006PC0577"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-au-mali-chad-exceptions",
    "country": "France-Afrique",
    "topic": "Regional governance",
    "title": "African Union suspension rules and exceptional treatment",
    "thesis": "How consistently were regional rules on unconstitutional transfers applied in two states with French security relationships?",
    "facts": "On 9 October 2020 the AU Peace and Security Council lifted Mali's suspension under its governance instruments. On 12 November 2022 the AU Commission spokesperson said the Council had repeatedly set conditions for Chad's transition which its authorities violated; members disagreed over suspension or continued exceptional treatment.",
    "context": "This is a documented difference in institutional treatment, not proof of French causation. The cases differ in timing, security circumstances and transition arrangements. Link to fa-chad-transition-2021; this record examines AU comparative enforcement rather than French diplomacy. Obtain original suspension and transition decisions before certification.",
    "sources": [
      {
        "publisher": "African Union, Mali communiqué",
        "url": "https://www.au.int/en/pressreleases/20201009/communique-954th-meeting-psc"
      },
      {
        "publisher": "African Union, Chad statement",
        "url": "https://www.au.int/en/pressreleases/20221112/statement-spokesperson-chairperson-auc-following-meeting-au-psc-held-11-nov"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-gabon-1964-request",
    "country": "France-Afrique",
    "topic": "Defence cooperation",
    "title": "Gabon’s sovereignty and the authorization for French intervention",
    "thesis": "Was the authorization requirement for intervention in an independent partner state satisfied in practice?",
    "facts": "After the February 1964 coup against Léon Mba, France intervened to restore his government. Contemporary reporting described the French government's justification under bilateral agreements as requiring a request by Gabonese authorities. Gabon's National Assembly historical account also describes an official request as a prerequisite.",
    "context": "The existence of a bilateral agreement is not equivalent to proof that its conditions were met. The original signed request and its timing, the authority of its signatory, and the original agreement must be examined. Restoration of a displaced government is a possible justification. Do not infer unlawful intervention solely from the missing original request.",
    "sources": [
      {
        "publisher": "Gabon National Assembly",
        "url": "https://www.assemblee-nationale.ga/presentation/lhistorique/"
      },
      {
        "publisher": "Le Monde, 20 February 1964",
        "url": "https://www.lemonde.fr/archives/article/1964/02/20/des-troupes-francaises-interviennent-au-gabon-pour-retablir-le-gouvernement-de-m-leon-mba_2131240_1819218.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-sankara-archives-compliance",
    "country": "France-Afrique",
    "topic": "Historical accountability",
    "title": "Sankara archives: commitment and documented delivery",
    "thesis": "What does documented delivery establish about the scope and limits of a historical transparency commitment?",
    "facts": "A French parliamentary answer records Macron's November 2017 commitment to declassify and transmit relevant French archives requested by Burkinabè justice. It states that transfers began in October 2018 and ended on 17 April 2021. Burkinabè outlet Burkina24 independently reported the final handover on that date.",
    "context": "This is a follow-through comparator, not an established contradiction. Delivery of requested batches does not establish completeness of all archives, nor French involvement in the assassination. Retain to test the hypothesis that transparency promises were uniformly unfulfilled. Obtain the inventory and judicial assessment before stronger conclusions.",
    "sources": [
      {
        "publisher": "French National Assembly",
        "url": "https://questions.assemblee-nationale.fr/q16/16-403QOSD.htm"
      },
      {
        "publisher": "Burkina24",
        "url": "https://burkina24.com/2021/04/17/affaire-thomas-sankara-le-dernier-lot-darchives-de-la-france-transmis-au-burkina-faso/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-thiaroye-recognition",
    "country": "France-Afrique",
    "topic": "Historical memory",
    "title": "Thiaroye: recognition eight decades later",
    "thesis": "How does official recognition relate to historical transparency?",
    "facts": "On 28 November 2024 Senegal's official news agency reported President Faye's announcement of Macron's letter recognising the 1 December 1944 massacre. AP independently reported the acknowledgment and Faye's call for the full historical truth. Le Monde reported a Senegalese request for specific archival materials earlier that autumn.",
    "context": "Recognition is not proof of complete archival disclosure or resolution of every historical dispute. Obtain the letter and inventory of transferred records. Distinct from the military withdrawal record.",
    "sources": [
      {
        "publisher": "Agence de Presse Sénégalaise",
        "url": "https://aps.sn/thiaroye-44-macron-reconnait-le-massacre-des-tirailleurs-senegalais-par-la-france-2/"
      },
      {
        "publisher": "Associated Press",
        "url": "https://apnews.com/article/39ee93386e45eb2de1c9695acc068c52"
      },
      {
        "publisher": "Le Monde",
        "url": "https://www.lemonde.fr/afrique/article/2024/11/07/entre-la-france-et-le-senegal-les-encombrantes-archives-de-thiaroye_6381644_3212.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-foccart-institutional-continuity",
    "country": "France-Afrique",
    "topic": "Institutional influence",
    "title": "Foccart: formal office and later personal diplomacy",
    "thesis": "How did formal and personal diplomatic channels coexist?",
    "facts": "French National Archives describe Foccart's appointment in 1995 and the parallel Africa unit led by Michel Dupuch. The French diplomatic archives identify his earlier secretariat tenure and the surviving telegrams and notes. Sorbonne University Press describes the historical archive inventory and research collection.",
    "context": "Institutional continuity is documented; a specific contradiction or covert intervention is not established by these finding aids. Decision-level archives are needed. This is a contextual investigation.",
    "sources": [
      {
        "publisher": "Archives nationales",
        "url": "https://rdf.archives-nationales.culture.gouv.fr/garance/entities/agent/051643/?lang=fr"
      },
      {
        "publisher": "Archives diplomatiques",
        "url": "https://archivesdiplomatiques.diplomatie.gouv.fr/ark%3A/14366/0vw4mq59plt3"
      },
      {
        "publisher": "Sorbonne Université Presses",
        "url": "https://p-sup.sorbonne-universite.fr/catalogue/histoire-moderne-et-contemporaine/mondes-contemporains/jacques-foccart-archives-ouvertes-1958-1974"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-ivory-coast-un-mandate",
    "country": "France-Afrique",
    "topic": "International mandates",
    "title": "Côte d’Ivoire: French intervention under a UN mandate",
    "thesis": "How should international authorization and national responsibility be distinguished?",
    "facts": "Security Council resolution 1962 of December 2010 renewed UNOCI and French support authorization and noted African Union and ECOWAS recognition of Ouattara. Resolution 1975 reaffirmed civilian protection. The UN briefing of 5 April 2011 stated that the Secretary-General instructed UNOCI to prevent the use of heavy weapons against civilians with French support.",
    "context": "Authorization does not by itself establish that every action complied with the mandate. Nor is the intervention accurately characterized as entirely unilateral. Obtain Ivorian and African institutional perspectives and operational legal assessments before stronger conclusions.",
    "sources": [
      {
        "publisher": "UN Digital Library",
        "url": "https://digitallibrary.un.org/record/695215"
      },
      {
        "publisher": "UNOCI resolutions",
        "url": "https://peacekeeping.un.org/sites/default/files/past/unoci/resolutions.shtml"
      },
      {
        "publisher": "UN Secretary-General briefing",
        "url": "https://www.un.org/sg/en/content/highlight/2011-04-05.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-senegal-base-employment",
    "country": "France-Afrique",
    "topic": "Sovereignty and local economic effects",
    "title": "Senegal: military autonomy and civilian employment",
    "thesis": "How can sovereignty and local employment impacts be evaluated separately?",
    "facts": "AP reported in March 2025 that the French army announced the dismissal of 162 Senegalese employees and that a joint commission organized withdrawal. Reuters reported final handover in July 2025 following President Faye's sovereignty objection to the bases.",
    "context": "This record examines civilian employment rather than the military withdrawal itself; cross-reference fa-military-withdrawals. Job losses do not establish that sovereignty decisions were mistaken or that net economic effects were negative. Obtain worker representatives' accounts and compensation evidence.",
    "sources": [
      {
        "publisher": "Associated Press",
        "url": "https://apnews.com/article/e7ea26d9eda64746d163313325b6944b"
      },
      {
        "publisher": "Reuters",
        "url": "https://www.reuters.com/world/africa/france-ends-permanent-troop-presence-senegal-2025-07-17/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-central-cfa-governance",
    "country": "France-Afrique",
    "topic": "Monetary sovereignty",
    "title": "Two CFA zones, different reforms",
    "thesis": "Why did the two currency unions follow different paths?",
    "facts": "French Treasury and Banque de France distinguish the West African reform from the Central African and Comorian arrangements. Central African reserve deposits continue under their own framework.",
    "context": "Separate currencies and agreements; do not infer identical political preferences or quantify economic consequences without comparative data.",
    "sources": [
      {
        "publisher": "French Treasury",
        "url": "https://www.tresor.economie.gouv.fr/tresor-international/la-zone-franc/les-principes-et-modalites-de-fonctionnement-de-la-cooperation-monetaire"
      },
      {
        "publisher": "Banque de France",
        "url": "https://www.banque-france.fr/fr/publications-et-statistiques/publications/la-zone-franc"
      },
      {
        "publisher": "BCEAO",
        "url": "https://www.bceao.int/fr/communique-presse/communique-de-presse-reforme-du-franc-cfa"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-cfa-devaluation-1994",
    "country": "France-Afrique",
    "topic": "Monetary stability",
    "title": "A fixed exchange rate that was halved",
    "thesis": "What does this reveal about the limits of fixed-rate stability?",
    "facts": "IMF historical analysis records unanimous agreement among participating African leaders and a requirement for French consent. Banque de France documents the 50 percent CFA and 33 percent Comorian devaluations.",
    "context": "A fixed but adjustable peg is not a promise never to devalue. Competitiveness and social costs must be assessed separately; no unilateral French decision is inferred.",
    "sources": [
      {
        "publisher": "IMF history",
        "url": "https://www.elibrary.imf.org/display/book/9781616350840/ch014.xml"
      },
      {
        "publisher": "Banque de France",
        "url": "https://www.banque-france.fr/en/banque-de-france/africa-france-partnerships"
      },
      {
        "publisher": "IMF Finance & Development",
        "url": "https://www.elibrary.imf.org/view/journals/022/0032/002/article-A006-en.xml"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-benin-restitution-2021",
    "country": "France-Afrique",
    "topic": "Heritage",
    "title": "From restitution promise to legal transfer",
    "thesis": "What did this specific restitution accomplish, and what remained outside its scope?",
    "facts": "The bilateral agreement signed on 9 November 2021 transferred ownership of the listed 26 works. The 2020 law required transfer within a year; Reuters reported President Talon's call for further restitution.",
    "context": "Fulfilled commitment comparator. Distinct from the general framework law record; ownership transfer does not settle all restitution requests.",
    "sources": [
      {
        "publisher": "Légifrance agreement",
        "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000045023381"
      },
      {
        "publisher": "Légifrance law",
        "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000042738023/"
      },
      {
        "publisher": "Reuters via La Tribune",
        "url": "https://www.latribune.fr/depeches/reuters/KBN2HU2BA/la-france-restitue-officiellement-des-oeuvres-d-art-saisies-au-benin.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-algeria-october-1961",
    "country": "France-Afrique",
    "topic": "Historical accountability",
    "title": "Republican equality and discriminatory policing",
    "thesis": "What does the interval reveal about institutional accountability?",
    "facts": "The 2021 presidential statement acknowledges discriminatory restrictions and the suppression of demonstrations under Maurice Papon. The 2024 resolution condemns the repression and calls for commemoration and joint historical work.",
    "context": "Recognition is not a judicial judgment or a guarantee of implementation. No precise casualty count is asserted.",
    "sources": [
      {
        "publisher": "Élysée",
        "url": "https://www.elysee.fr/emmanuel-macron/2021/10/16/ceremonie-de-commemoration-des-60-ans-du-17-octobre-1961"
      },
      {
        "publisher": "National Assembly",
        "url": "https://www.assemblee-nationale.fr/dyn/opendata/RIONANR5L16BTA0273.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-algeria-audin-1957",
    "country": "France-Afrique",
    "topic": "Rule of law",
    "title": "Legal powers and unlawful repression",
    "thesis": "How can lawful institutional powers facilitate unlawful conduct?",
    "facts": "The presidential declaration identifies the arrest-and-detention system established under special powers and acknowledges torture and death; the exact circumstances remain uncertain.",
    "context": "The statement does not determine individual criminal liability for everyone involved. Distinguish enabling legal framework from legality of acts.",
    "sources": [
      {
        "publisher": "Élysée declaration",
        "url": "https://www.elysee.fr/emmanuel-macron/2018/09/13/declaration-du-president-de-la-republique-sur-la-mort-de-maurice-audin"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-algeria-boumendjel-1957",
    "country": "France-Afrique",
    "topic": "Historical truth",
    "title": "An official account reversed",
    "thesis": "What does the correction reveal about the reliability of earlier official accounts?",
    "facts": "The Élysée statement dated 2 March 2021 records the killing and the deliberate concealment as suicide, citing the historical work and confession of Paul Aussaresses.",
    "context": "Distinct from Audin: focus is falsification of the official account rather than the legal detention framework. Independent archival corroboration remains outstanding.",
    "sources": [
      {
        "publisher": "Élysée declaration",
        "url": "https://www.elysee.fr/emmanuel-macron/2021/03/02/reconnaissance-par-la-france-de-lassassinat-dali-boumendjel"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-algeria-nuclear-compensation",
    "country": "France-Afrique",
    "topic": "Justice and compensation",
    "title": "A right to compensation with restrictive eligibility",
    "thesis": "How effective was the original right in practice?",
    "facts": "The original Morin law allowed a negligible-risk exception to presumed causation. The May 2026 Senate report describes limited early payments and a substantial increase after reforms.",
    "context": "Aggregate payments cover both test regions; Algeria-specific applicant and award data are needed. Do not equate aggregate compensation with Algerian outcomes.",
    "sources": [
      {
        "publisher": "Légifrance original law",
        "url": "https://www.legifrance.gouv.fr/eli/loi/2010/1/5/2010-2/jo/texte"
      },
      {
        "publisher": "Senate report",
        "url": "https://www.senat.fr/rap/l25-640/l25-6408.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-oda-target-2025",
    "country": "France-Afrique",
    "topic": "Development finance",
    "title": "Aid commitments and budget reductions",
    "thesis": "How do budget reductions affect the path toward that commitment?",
    "facts": "The OECD France profile reports further 2025 cuts and a 0.42 percent preliminary ratio, and identifies the 2030 target. France's 2021 development law provides domestic policy context.",
    "context": "The deadline is still future at research date; not a final failure verdict. Total ODA is global, not Africa-only; separately examine African allocations.",
    "sources": [
      {
        "publisher": "OECD France profile",
        "url": "https://www.oecd.org/en/publications/2025/06/development-co-operation-profiles_02ffa45c/france_c200dc7f.html"
      },
      {
        "publisher": "Légifrance development law",
        "url": "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000043898536/2026-09-12"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-cameroon-c2d",
    "country": "France-Afrique",
    "topic": "Debt and development",
    "title": "Debt relief through continued repayment",
    "thesis": "How does this differ from outright cancellation?",
    "facts": "AFD describes the C2D mechanism and Cameroon cooperation; Cameroon's C2D portal provides local institutional context. Research at Paris IEA distinguishes debt conversion from outright cancellation.",
    "context": "The grant mechanism can fund agreed development priorities; timing, project control and net fiscal effects require contract-level evidence.",
    "sources": [
      {
        "publisher": "AFD",
        "url": "https://www.afd.fr/en/node/142"
      },
      {
        "publisher": "Cameroon C2D",
        "url": "https://www.c2d-cameroun.cm/index.php/fr/c2d-cameroun/qu-est-ce-que-le-c2d"
      },
      {
        "publisher": "Paris Institute for Advanced Study",
        "url": "https://www.paris-iea.fr/en/publications-feed/35549-france-s-debt-for-development-contracts-from-blame-avoidance-to-credit-claiming-35549"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-niger-aid-suspension",
    "country": "France-Afrique",
    "topic": "Democracy and development",
    "title": "Democratic conditionality and development funding",
    "thesis": "How can constitutional conditionality be reconciled with development needs?",
    "facts": "French parliamentary reporting dates suspension to 29 July 2023. IMF 2026 review describes the multi-donor decline and financing squeeze.",
    "context": "Do not attribute total ODA decline to France alone; humanitarian exceptions and multilateral funding must be distinguished.",
    "sources": [
      {
        "publisher": "French National Assembly",
        "url": "https://www.assemblee-nationale.fr/dyn/opendata/RAPPANR5L16B1745-tIII-a4.html"
      },
      {
        "publisher": "IMF Niger review",
        "url": "https://www.elibrary.imf.org/view/journals/002/2026/074/article-A001-en.xml"
      },
      {
        "publisher": "Le Monde",
        "url": "https://www.lemonde.fr/en/le-monde-africa/article/2023/07/29/france-suspends-development-budget-aid-to-niger_6071838_124.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-mali-ngo-ban",
    "country": "France-Afrique",
    "topic": "African institutional responsibility",
    "title": "Sovereignty and humanitarian cooperation in Mali",
    "thesis": "How did decisions on both sides affect the space for assistance?",
    "facts": "A French Senate report describes exceptions to funding suspension; Le Monde records the Malian government's 21 November 2022 prohibition.",
    "context": "Separate French funding decisions from Malian restrictions. Actual humanitarian service impacts require independent operational evidence.",
    "sources": [
      {
        "publisher": "French Senate",
        "url": "https://www.senat.fr/rap/a23-130-4/a23-130-4_mono.html"
      },
      {
        "publisher": "Le Monde",
        "url": "https://www.lemonde.fr/afrique/article/2022/11/24/au-mali-la-junte-interdit-les-activites-des-ong-francaises_6151402_3212.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-sahel-student-visas",
    "country": "France-Afrique",
    "topic": "Education and security",
    "title": "Educational cooperation and interrupted student mobility",
    "thesis": "How could educational partnerships continue when new mobility was restricted?",
    "facts": "The Senate response links red-zone designation to threats and embassy attacks. Contemporary reporting documents interruption of student mobility.",
    "context": "Existing visa validity, consular operations and actual travel are distinct. Avoid describing the measure as a complete educational ban.",
    "sources": [
      {
        "publisher": "French Senate",
        "url": "https://www.senat.fr/questions/base/2023/qSEQ231109050.html"
      },
      {
        "publisher": "Le Monde",
        "url": "https://www.lemonde.fr/societe/article/2023/09/15/la-france-suspend-les-mobilites-etudiantes-avec-le-niger-le-mali-et-le-burkina-faso_6189617_3224.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-niger-somair-nationalisation",
    "country": "France-Afrique",
    "topic": "Natural resources",
    "title": "Resource sovereignty and investor rights",
    "thesis": "How should resource sovereignty and investor rights be reconciled?",
    "facts": "Niger's official news agency reports the cabinet decision and compensation provisions. Orano confirms opposition; ICSID lists arbitration proceedings involving Orano and Niger.",
    "context": "Both parties' positions are attributed. No arbitration merits finding or actual compensation amount is asserted. Refresh case status before publication.",
    "sources": [
      {
        "publisher": "Agence Nigérienne de Presse",
        "url": "https://anp.ne/mines-le-niger-nationalise-la-somair-suite-aux-actes-irresponsables-de-lactionnaire-majoritaire-le-francais-orano/"
      },
      {
        "publisher": "Orano",
        "url": "https://www.orano.group/en/news/news-group/2025/june/orano-opposes-nationalization-plans-of-somair-in-niger"
      },
      {
        "publisher": "ICSID",
        "url": "https://icsid.worldbank.org/cases/case-database/case-detail?CaseNo=ARB%2F25%2F9"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-togo-bollore-settlement",
    "country": "France-Afrique",
    "topic": "Corporate accountability",
    "title": "Corporate settlement and individual criminal proceedings",
    "thesis": "Why did corporate and individual proceedings follow different paths?",
    "facts": "Le Monde reports the 2021 settlement and rejected pleas and the 2026 referral. The company settlement did not itself amount to a criminal conviction of the individuals.",
    "context": "Presumption of innocence applies; no final individual judgment asserted. Verify later docket status and obtain original court documents before publication.",
    "sources": [
      {
        "publisher": "Le Monde 2021",
        "url": "https://www.lemonde.fr/societe/article/2021/02/26/corruption-en-afrique-vincent-bollore-plaide-coupable_6071276_3224.html"
      },
      {
        "publisher": "Le Monde 2026",
        "url": "https://www.lemonde.fr/societe/article/2026/03/19/vincent-bollore-renvoye-devant-le-tribunal-correctionnel-pour-corruption-d-agent-public-etranger-au-togo_6672410_3224.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-mayotte-comoros",
    "country": "France-Afrique",
    "topic": "Territorial sovereignty",
    "title": "Mayotte: competing definitions of self-determination",
    "thesis": "How should island-level consent and the territorial claim of Comoros be reconciled?",
    "facts": "UN resolution 31/4 condemns the 1976 consultations and calls for negotiations. The French decree of 20 January 2009 calls a consultation under its Constitution.",
    "context": "The 2009 consultation addressed departmental status, not the original independence question. Distinguish UN General Assembly resolutions from binding adjudication. Obtain original voting results and Comorian position before certification.",
    "sources": [
      {
        "publisher": "UN General Assembly",
        "url": "https://mandates.un.org/mandate/A/RES/31/4"
      },
      {
        "publisher": "Légifrance",
        "url": "https://www.legifrance.gouv.fr/WAspad/UnTexteDeJorf?numjo=PREX0900965D"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-madagascar-eparses",
    "country": "France-Afrique",
    "topic": "Territorial sovereignty",
    "title": "Shared dialogue without agreement on sovereignty",
    "thesis": "Can joint management resolve a dispute when sovereignty positions remain opposed?",
    "facts": "The June 2025 bilateral communiqué acknowledges the sovereignty dispute and records Madagascar's request to halt unilateral action. Macron's April press exchange rejects restitution.",
    "context": "Joint consultation is not a sovereignty transfer or adjudication. Both governments' positions are explicitly retained.",
    "sources": [
      {
        "publisher": "Joint France–Madagascar communiqué",
        "url": "https://www.diplomatie.gouv.fr/fr/presse-et-ressources/decouvrir-et-informer/actualites/deuxieme-session-de-la-commission-mixte-france-madagascar-sur-les-iles-glorieuses-juan-de-nova"
      },
      {
        "publisher": "Élysée",
        "url": "https://www.elysee.fr/emmanuel-macron/2025/04/24/visite-detat-a-madagascar-deuxieme-journee"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-equatorial-guinea-embassy",
    "country": "France-Afrique",
    "topic": "Diplomatic immunity",
    "title": "Diplomatic protection and criminal asset proceedings",
    "thesis": "Where are the limits of diplomatic protection?",
    "facts": "The ICJ merits decision found no violation of the Vienna Convention in respect of the building. A prior provisional measure required equivalent protection pending judgment.",
    "context": "Distinguish temporary protection from the final merits decision; the judgment did not decide every aspect of the underlying criminal case.",
    "sources": [
      {
        "publisher": "ICJ case",
        "url": "https://icj-web.leman.un-icc.cloud/case/163"
      },
      {
        "publisher": "ICJ merits press release index",
        "url": "https://icj-web.leman.un-icc.cloud/case/163/press-releases"
      },
      {
        "publisher": "France Diplomatie",
        "url": "https://www.diplomatie.gouv.fr/en/information-by-country/equatorial-guinea/political-and-economic-relations"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-equatorial-guinea-asset-return",
    "country": "France-Afrique",
    "topic": "Asset recovery",
    "title": "Confiscation and return to affected populations",
    "thesis": "How can recovery benefit citizens rather than reproduce the original governance risks?",
    "facts": "Transparency International reports the definitive conviction and confiscation. Article provisions of the 2021 development law establish a qualifying asset-return mechanism.",
    "context": "No claim that all assets have been returned; distinguish value estimates, confiscated property and actual disbursements. Obtain current implementation reports.",
    "sources": [
      {
        "publisher": "Transparency International",
        "url": "https://www.transparency.org/en/press/teodorin-obiang-conviction-asset-recovery-equatorial-guinea-france"
      },
      {
        "publisher": "Légifrance",
        "url": "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000043898536/2026-09-12"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-western-sahara-france-2024",
    "country": "France-Afrique",
    "topic": "Self-determination and diplomacy",
    "title": "Western Sahara: autonomy and contested sovereignty",
    "thesis": "How does this position relate to the continuing UN-led settlement process?",
    "facts": "Reuters and Le Monde report the French presidential letter and regional reactions. The record concerns the July 2024 position rather than subsequent UN developments.",
    "context": "Autonomy and independence are competing positions; no final legal status determination is asserted. Retrieve the primary letter and update UN resolutions before publication.",
    "sources": [
      {
        "publisher": "Reuters",
        "url": "https://www.reuters.com/world/france-recognise-moroccan-autonomy-plan-western-sahara-only-basis-lasting-2024-07-30/"
      },
      {
        "publisher": "Le Monde",
        "url": "https://www.lemonde.fr/en/france/article/2024/07/30/paris-shifts-position-and-recognizes-morocco-s-sovereignty-over-western-sahara_6705159_7.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-chad-common-framework",
    "country": "France-Afrique",
    "topic": "Debt relief",
    "title": "Debt treatment without immediate official debt reduction",
    "thesis": "How did the agreement balance debt relief and changing economic conditions?",
    "facts": "Paris Club records the conditional decision and possibility of reconvening. IMF welcomed the agreement, which involved official and private creditors; a later IMF review describes private-creditor reprofiling.",
    "context": "No immediate official relief is not equivalent to no debt treatment whatsoever. Oil-price changes and private-creditor arrangements are material.",
    "sources": [
      {
        "publisher": "Paris Club 2021",
        "url": "https://bercy1.applis.finances.gouv.fr/clubdeparis/accueil/actualites1/2021/chad-11-06-2021.html"
      },
      {
        "publisher": "Paris Club 2022",
        "url": "https://clubdeparis.org/en/sites/clubdeparis/accueil/pays-accords-signes/recherche-accords-signes/fiches/t/tchad-20-octobre-2022.html"
      },
      {
        "publisher": "IMF 2022",
        "url": "https://www.imf.org/en/news/articles/2022/11/13/pr-22379-chad-imf-managing-director-welcomes-debt-treatment"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-imouraren-permit",
    "country": "France-Afrique",
    "topic": "Mining concessions",
    "title": "A partnership agreement followed by permit withdrawal",
    "thesis": "How should investment commitments and licensing authority be reconciled?",
    "facts": "Niger's official news agency confirmed withdrawal on 24 June 2024. Orano's 20 June statement cited its May 2023 partnership and renewed site activities.",
    "context": "Corporate statements are attributed; original permit obligations and Niger's full administrative rationale require examination. Distinct from SOMAÏR nationalisation.",
    "sources": [
      {
        "publisher": "ANP",
        "url": "https://anp.ne/letat-du-niger-officialise-le-retrait-du-permis-dexploitation-du-gisement-dimouraren/"
      },
      {
        "publisher": "Orano",
        "url": "https://www.orano.group/en/news/news-group/2024/june/update-on-the-situation-of-the-imouraren-mining-project-in-niger"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-cominak-remediation",
    "country": "France-Afrique",
    "topic": "Environmental accountability",
    "title": "Mine rehabilitation without site access",
    "thesis": "Who can verify environmental commitments when access is lost?",
    "facts": "Orano's September 2023 update describes remediation and its 2025 activity report records the information limitation after loss of control.",
    "context": "Both sources are company disclosures, not independent environmental measurements. No actual contamination level or breach is established.",
    "sources": [
      {
        "publisher": "Orano 2023",
        "url": "https://www.orano.group/en/news/news-group/2023/september/update-on-the-situation-in-niger"
      },
      {
        "publisher": "Orano report",
        "url": "https://www.orano.group/finance-raa/2025/en/98/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-gabon-manganese-processing",
    "country": "France-Afrique",
    "topic": "Industrialisation",
    "title": "Exporting minerals versus processing them locally",
    "thesis": "Can industrial ambitions be delivered while maintaining viable production?",
    "facts": "Eramet's June 2025 response acknowledges the proposed ban. Reuters reported appointment of a processing director in August 2025; Africanews reported bilateral cooperation in July 2026.",
    "context": "The 2029 deadline remains future; proposed facilities are not completed production. Assess power supply and financing separately.",
    "sources": [
      {
        "publisher": "Eramet",
        "url": "https://www.eramet.com/en/news/eramets-response-to-the-gabonese-governments-an-nouncement-on-crude-manganese-export-ban-starting-in-2029/"
      },
      {
        "publisher": "Reuters via Kitco",
        "url": "https://www.kitco.com/news/off-the-wire/2025-08-12/eramet-names-processing-head-gabon-eye-manganese-ore-export-ban"
      },
      {
        "publisher": "Africanews",
        "url": "https://fr.africanews.com/2026/07/21/paris-et-libreville-signent-trois-accords-dont-sur-la-transformation-du-manganese/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-gabon-assala-preemption",
    "country": "France-Afrique",
    "topic": "Resource ownership",
    "title": "A French acquisition displaced by state ownership",
    "thesis": "What does the transaction demonstrate about African control over resource ownership?",
    "facts": "Carlyle announced agreement with Maurel & Prom in 2023; Reuters reported completion of the sale to Gabon Oil Company in June 2024.",
    "context": "Ownership transfer does not establish improved fiscal returns or governance. Financing terms require separate review.",
    "sources": [
      {
        "publisher": "Carlyle",
        "url": "https://www.carlyle.com/media-room/news-release-archive/carlyle-to-sell-assala-energy-to-maurel-and-prom"
      },
      {
        "publisher": "Reuters",
        "url": "https://www.reuters.com/markets/deals/gabon-completes-acquisition-carlyles-assala-energy-2024-06-21/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-eacop-vigilance-litigation",
    "country": "France-Afrique",
    "topic": "Corporate accountability",
    "title": "A vigilance obligation tested in court",
    "thesis": "How can a legal obligation be enforced across borders?",
    "facts": "The French statute requires qualifying companies to establish and implement vigilance plans. Paris court decision RG 23/09018 describes the claim; a February 2023 decision distinguished interim relief from merits review.",
    "context": "Allegations are not findings of liability. Retrieve updated merits docket before publication; French corporate law is distinct from host-state authority.",
    "sources": [
      {
        "publisher": "Légifrance law",
        "url": "https://www.legifrance.gouv.fr/eli/loi/2017/3/27/ECFX1509096L/jo/texte"
      },
      {
        "publisher": "Cour de cassation court database",
        "url": "https://www.courdecassation.fr/decision/68cc4ef69da36895046889d0"
      },
      {
        "publisher": "Légifrance decision",
        "url": "https://www.legifrance.gouv.fr/juri/id/JURITEXT000047805392"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-eacop-compensation",
    "country": "France-Afrique",
    "topic": "Land rights",
    "title": "Compensation payments and unresolved disputes",
    "thesis": "Does payment completion establish adequate compensation?",
    "facts": "The company reports approximately 99 percent payment and describes disputes in Uganda and Tanzania. Paris court records document a separate action concerning vigilance obligations.",
    "context": "Payment rates are corporate self-reporting and do not demonstrate adequacy or consent. Obtain affected households' and host-country court records.",
    "sources": [
      {
        "publisher": "TotalEnergies",
        "url": "https://totalenergies.com/projects/oil/tilenga-and-eacop-acting-transparently/tilenga-eacop-key-project-progress-indicators"
      },
      {
        "publisher": "Paris court",
        "url": "https://www.courdecassation.fr/decision/68cc4ef69da36895046889d0"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-mozambique-lng-restart",
    "country": "France-Afrique",
    "topic": "Security and investment",
    "title": "A development project interrupted by insecurity",
    "thesis": "How dependent are development promises on security arrangements?",
    "facts": "Company announcements document the suspension and restart, including government assurances and continued cooperation with Rwanda.",
    "context": "Restart is not project completion or independent proof of security improvement. Both sources are company statements.",
    "sources": [
      {
        "publisher": "TotalEnergies 2021",
        "url": "https://totalenergies.com/newsroom/total-declares-force-majeure-mozambique-lng-project/?lang=eng"
      },
      {
        "publisher": "TotalEnergies 2026",
        "url": "https://totalenergies.com/newsroom/mozambique-lng-announces-the-full-restart-of-all-its-activities-onshore-and-offshore-in-mozambique/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-mozambique-lng-financing",
    "country": "France-Afrique",
    "topic": "Public finance",
    "title": "A project restarts without two public lenders",
    "thesis": "What happens when public financing positions diverge from commercial investment decisions?",
    "facts": "TotalEnergies describes the original financing and amended agreement. Its January 2026 statement confirms resumed activities.",
    "context": "The agencies' motives are not established by the company's account. These are UK and Dutch institutions, not French government agencies; French link is the project operator.",
    "sources": [
      {
        "publisher": "TotalEnergies financing",
        "url": "https://totalenergies.com/newsroom/mozambique-lng-clarification-totalenergies-financing-project/?lang=eng"
      },
      {
        "publisher": "TotalEnergies restart",
        "url": "https://totalenergies.com/newsroom/mozambique-lng-announces-the-full-restart-of-all-its-activities-onshore-and-offshore-in-mozambique/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-senegal-fisheries-protocol",
    "country": "France-Afrique",
    "topic": "Fisheries",
    "title": "Sustainable fishing cooperation suspended",
    "thesis": "How did conservation rules affect an established commercial partnership?",
    "facts": "EU delegation describes the objectives and nonrenewal following Senegal's pre-identification as noncooperating. The Commission confirms EU vessels cannot fish under the dormant agreement.",
    "context": "This is EU policy, not unilateral French action. French fleet participation needs separate documentation; no claim that Senegalese artisanal fishing caused the decision.",
    "sources": [
      {
        "publisher": "EEAS objectives",
        "url": "https://www.eeas.europa.eu/delegations/senegal/questions-relating-sustainable-fishing-agreements-between-european-union-and-senegal_en"
      },
      {
        "publisher": "EEAS nonrenewal",
        "url": "https://www.eeas.europa.eu/delegations/senegal/expiry-protocol-implementing-fisheries-agreement-between-senegal-and-european-union_en?s=117"
      },
      {
        "publisher": "European Commission",
        "url": "https://oceans-and-fisheries.ec.europa.eu/international/sustainable-fisheries-partnership-agreements-sfpas/senegal_en"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-cameroon-epa-tariffs",
    "country": "France-Afrique",
    "topic": "Trade policy",
    "title": "Free access with protected domestic sectors",
    "thesis": "How does asymmetric liberalisation balance trade access and domestic industry?",
    "facts": "EU Access2Markets describes zero duties and quotas, gradual liberalisation on 80 percent of goods and exclusions including sensitive agricultural and textile products.",
    "context": "Rules of origin apply; actual impact on local firms requires trade data. EU-level instrument, not French bilateral policy.",
    "sources": [
      {
        "publisher": "European Commission",
        "url": "https://trade.ec.europa.eu/access-to-markets/en/content/epa-central-africa"
      },
      {
        "publisher": "EU agreement status",
        "url": "https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/negotiations-and-agreements_en"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-west-africa-epa-regional",
    "country": "France-Afrique",
    "topic": "Regional integration",
    "title": "Bilateral trade deals before regional ratification",
    "thesis": "What does this mean for regional integration?",
    "facts": "European Commission regional overview distinguishes interim agreements and incomplete regional signature and ratification.",
    "context": "Do not assume harm to regional integration; joint monitoring and tariff divergence data are required. France is an EU member, not sole negotiating party.",
    "sources": [
      {
        "publisher": "European Commission West Africa",
        "url": "https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/west-africa_en"
      },
      {
        "publisher": "EU agreement register",
        "url": "https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/negotiations-and-agreements_en"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-cocoa-living-income",
    "country": "France-Afrique",
    "topic": "Agricultural value chains",
    "title": "Ethical sourcing and farmer income",
    "thesis": "How should ethical commitments be evaluated against actual purchasing terms?",
    "facts": "Reuters records the joint premium and governments' concerns regarding buyer uptake.",
    "context": "This is a sector-wide comparator, not evidence against a specific French company. French buyer-level contracts and farmer income outcomes are needed.",
    "sources": [
      {
        "publisher": "Reuters",
        "url": "https://www.investing.com/news/stock-market-news/chocolate-makers-face-ethical-branding-dilemma-1996371"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-sucden-cocoa-financing",
    "country": "France-Afrique",
    "topic": "Development finance",
    "title": "Financing cocoa exports and farmer capacity",
    "thesis": "How can export financing translate into greater local value creation?",
    "facts": "AfDB project documentation identifies a 100 million euro corporate loan and objectives including pre-financing, aggregation and farmer capacity building.",
    "context": "Facility description is not proof of disbursement or development outcomes. Obtain monitoring and processing-share data.",
    "sources": [
      {
        "publisher": "AfDB project",
        "url": "https://www.afdb.org/en/projects-and-operations/p-ci-aag-015"
      },
      {
        "publisher": "AfDB project document index",
        "url": "https://www.afdb.org/en/documents/cote-divoire-ucden-cote-divoire-ucden-cote-divoire"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-bollore-msc-ownership",
    "country": "France-Afrique",
    "topic": "Infrastructure ownership",
    "title": "French logistics assets change ownership",
    "thesis": "How should historical French corporate influence be assessed after ownership changes?",
    "facts": "MSC confirmed signing and closing of the transaction and its commitment to African supply chains and port concession obligations.",
    "context": "No claim that all concessions were transferred without approval; country-level conditions require review. Distinguish French historical ownership from subsequent Swiss-based ownership.",
    "sources": [
      {
        "publisher": "MSC signing",
        "url": "https://www.msc.com/en/newsroom/news/2022/march/copy-of-msc-acquires-bal"
      },
      {
        "publisher": "MSC closing",
        "url": "https://www.msc.com/en/newsroom/press-releases/2022/december/msc-group-completes-acquisition-of-bollore-africa-logistics"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-canal-multichoice-listing",
    "country": "France-Afrique",
    "topic": "Media ownership",
    "title": "International media consolidation and local investor access",
    "thesis": "How should continued domestic investor access be measured?",
    "facts": "Canal+ investor dossier records completion and delisting; October 2025 announcement describes its commitment to local listing.",
    "context": "Do not infer that the listing commitment remains unfulfilled; verify actual listing date and ownership conditions before publication.",
    "sources": [
      {
        "publisher": "Canal+ acquisition dossier",
        "url": "https://investors.canalplusgroup.com/en/shareholders/multichoice-acquisition/"
      },
      {
        "publisher": "Canal+ October announcement",
        "url": "https://www.canalplusgroup.com/en/mandatoryoffermultichoice/canal-announces-results-of-the-mandatory-offer-process-for-multichoice-group-and-future-listing-of-canal-on-the-jse"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-gabon-contract-transparency",
    "country": "France-Afrique",
    "topic": "Extractive governance",
    "title": "A publication requirement without public contracts",
    "thesis": "How can citizens scrutinise concession terms when publication is incomplete?",
    "facts": "EITI cites the 2011 CEMAC Transparency Code and the disclosure gap in Gabon.",
    "context": "Country assessment is dated by its underlying reporting and validation period; check recent contract publications before release. No specific French company's breach is alleged.",
    "sources": [
      {
        "publisher": "EITI Gabon",
        "url": "https://eiti.org/countries/gabon"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-gabon-local-revenue-transfers",
    "country": "France-Afrique",
    "topic": "Revenue distribution",
    "title": "Mining revenues earmarked for local communities",
    "thesis": "How can communities verify whether earmarked revenue reaches them?",
    "facts": "EITI identifies Article 58 and the 60 percent transfer provision alongside the disclosure limitation.",
    "context": "Missing public data do not establish nonpayment. Obtain Treasury and local-government accounts; distinct from contract publication.",
    "sources": [
      {
        "publisher": "EITI Gabon",
        "url": "https://eiti.org/countries/gabon"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-gabon-beneficial-ownership",
    "country": "France-Afrique",
    "topic": "Corporate transparency",
    "title": "Ownership disclosure templates without responses",
    "thesis": "What limits the ability to identify who ultimately benefits from concessions?",
    "facts": "EITI country assessment describes lack of a mandatory legal framework and no completed templates for the relevant report.",
    "context": "No allegation of concealed ownership against any specific firm; newer disclosures may exist. Separate from contract and local tax transfer issues.",
    "sources": [
      {
        "publisher": "EITI Gabon",
        "url": "https://eiti.org/countries/gabon"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-dakar-ter-cost-financing",
    "country": "France-Afrique",
    "topic": "Infrastructure finance",
    "title": "A transport project requiring additional financing",
    "thesis": "How should development benefits be assessed against the financing burden?",
    "facts": "AFD's project page identifies an initial 100 million euro loan and additional 130 million euro financing; it describes the railway's mobility objectives.",
    "context": "AFD's contribution is not total project cost. No claim of corruption or poor value without ridership, financing and procurement evidence.",
    "sources": [
      {
        "publisher": "AFD project",
        "url": "https://www.afd.fr/fr/projets/financement-du-train-express-regional-ter-de-dakar-phase-1-dakar-diamniadio"
      },
      {
        "publisher": "AFD Senegal",
        "url": "https://www.afd.fr/fr/pays-regions/senegal"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-benin-industrial-jobs",
    "country": "France-Afrique",
    "topic": "Industrialisation",
    "title": "Industrial job creation as a regional comparator",
    "thesis": "What conditions allow local industrialisation to move beyond raw-material exports?",
    "facts": "World Bank November 2026 release reports 22,798 jobs in the zone in 2025 and highlights power supply as a growth constraint.",
    "context": "Regional comparator only; no direct French corporate or government responsibility is established. Job quality and sector-specific processing outcomes require further evidence.",
    "sources": [
      {
        "publisher": "World Bank",
        "url": "https://www.worldbank.org/en/news/press-release/2026/11/09/benin-reliable-and-competitive-electricity-to-turn-growth-into-more-and-better-job"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-libya-sarkozy-financing-appeal",
    "country": "France-Afrique",
    "topic": "Political financing",
    "title": "Campaign independence and foreign financing proceedings",
    "thesis": "What does the judgment establish about the boundaries of foreign political influence?",
    "facts": "Reuters and Le Monde reported the appellate ruling and five-year prison sentence. The case concerns efforts to obtain funding linked to the 2007 campaign; a further appeal was announced.",
    "context": "Do not imply all original charges resulted in convictions, or that cash was conclusively traced into campaign accounts. No causal connection to the 2011 Libya intervention is established here. Obtain the full judgment and update procedural status before publication.",
    "sources": [
      {
        "publisher": "Reuters",
        "url": "https://www.reuters.com/world/europe/frances-sarkozy-learn-fate-over-libyan-appeal-jail-possible-2026-11-30/"
      },
      {
        "publisher": "Le Monde",
        "url": "https://www.lemonde.fr/en/france/article/2026/12/01/the-extreme-seriousness-of-the-offenses-led-to-sarkozy-s-appeal-conviction-over-libyan-funding_6792766_7.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-bourgi-financing-closure",
    "country": "France-Afrique",
    "topic": "Political financing",
    "title": "Serious allegations without corroborating proof",
    "thesis": "What separates an insider’s allegation from established evidence?",
    "facts": "Contemporary reporting records the allegations, denials and closure on 16 November 2011. The prosecutor cited a lack of corroboration sufficient to pursue investigations and the limitation period.",
    "context": "Not evidence that payments occurred; no accusation treated as fact. Closure is distinct from a merits judgment. Do not equate this case with the separate Libyan financing proceedings.",
    "sources": [
      {
        "publisher": "Le Monde, allegations and denials",
        "url": "https://www.lemonde.fr/politique/article/2011/09/12/chirac-et-villepin-accuses-de-financements-occultes_1570938_823448.html"
      },
      {
        "publisher": "Reuters via Le Monde, closure",
        "url": "https://www.lemonde.fr/societe/article/2011/11/17/l-enquete-sur-les-valises-de-robert-bourgi-classee-sans-suite_1605361_3224.html"
      },
      {
        "publisher": "L’Est Républicain",
        "url": "https://www.estrepublicain.fr/actualite/2011/11/17/les-accusations-de-bourgi-classees-sans-suite"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-libya-civilian-protection-regime-change",
    "country": "France-Afrique",
    "topic": "International intervention",
    "title": "Civilian protection and the expansion of political objectives",
    "thesis": "How should the original mandate be compared with the subsequent political objectives?",
    "facts": "The Foreign Affairs Committee describes the original civilian-protection objective and its assessment of subsequent policy drift. It also documents an April 2011 joint letter by Cameron, Obama and Sarkozy envisioning Libya without Gaddafi.",
    "context": "The committee's interpretation is attributed; the British government published a response. Not a judicial finding of illegality or proof of a French financing motive. Distinguish political objectives and authorized military action.",
    "sources": [
      {
        "publisher": "UK Foreign Affairs Committee",
        "url": "https://publications.parliament.uk/pa/cm201617/cmselect/cmfaff/119/11903.htm"
      },
      {
        "publisher": "Committee evidence and analysis",
        "url": "https://publications.parliament.uk/pa/cm201617/cmselect/cmfaff/119/11905.htm"
      },
      {
        "publisher": "UK government response",
        "url": "https://publications.parliament.uk/pa/cm201617/cmselect/cmfaff/834/83404.htm"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-mali-consent-2013-2022",
    "country": "France-Afrique",
    "topic": "Military cooperation",
    "title": "An intervention requested by one government and ended under another",
    "thesis": "How does changing host-government consent affect a security partnership?",
    "facts": "Hollande’s declaration and the January 2013 parliamentary debate identify the Malian request. Macron’s 2022 ambassadors’ speech describes the change in political framework as the reason for withdrawal.",
    "context": "French statements are primary evidence of its position, not independent proof of all legal conditions. Obtain Malian records for both periods. Distinct from general withdrawal chronology.",
    "sources": [
      {
        "publisher": "Élysée, Hollande",
        "url": "https://www.elysee.fr/francois-hollande/2013/01/12/declaration-de-m-francois-hollande-president-de-la-republique-sur-lintervention-militaire-francaise-au-mali-a-paris-le-12-janvier-2013"
      },
      {
        "publisher": "National Assembly",
        "url": "https://www.assemblee-nationale.fr/14/cri/2012-2013/20130107.asp"
      },
      {
        "publisher": "Élysée, Macron",
        "url": "https://www.elysee.fr/en/emmanuel-macron/2022/09/01/speech-by-the-president-of-the-french-republic-at-the-conference-of-ambassadors-1"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-burkina-pau-agreements",
    "country": "France-Afrique",
    "topic": "Military cooperation",
    "title": "Collective security consent and its later withdrawal",
    "thesis": "How can security cooperation remain legitimate when successive governments take different positions?",
    "facts": "The joint Pau declaration identifies the participating governments and their request. France Diplomatie records termination of the 2018 forces-status agreement in January 2023 and the 1961 technical assistance agreement in February.",
    "context": "These are decisions by different governments at different times, not proof of hypocrisy by the same actor. Obtain Burkinabè termination notices and reasons.",
    "sources": [
      {
        "publisher": "Joint Pau declaration",
        "url": "https://www.elysee.fr/emmanuel-macron/2020/01/13/sommet-de-pau-declaration-conjointe-des-chefs-detat"
      },
      {
        "publisher": "France Diplomatie",
        "url": "https://www.diplomatie.gouv.fr/en/information-by-country/burkina-faso/france-and-burkina-faso"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-niger-ambassador-recognition",
    "country": "France-Afrique",
    "topic": "Diplomatic recognition",
    "title": "Diplomatic expulsion and contested authority",
    "thesis": "How does diplomatic practice operate when the authority of a host government is contested?",
    "facts": "Associated Press reported the expulsion order and France's refusal to recognize the military authorities. Le Monde reported the ambassador’s later departure.",
    "context": "Distinguish recognition of a government, diplomatic accreditation and physical departure. No definitive legal ruling on immunity or expulsion is asserted.",
    "sources": [
      {
        "publisher": "Associated Press",
        "url": "https://apnews.com/article/c59abf0c9ce19923fbbdaed56a12b6c1"
      },
      {
        "publisher": "Le Monde",
        "url": "https://www.lemonde.fr/en/international/article/2023/09/28/niger-why-the-departure-of-the-french-ambassador-was-inevitable_6140526_4.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-senegal-post-base-access",
    "country": "France-Afrique",
    "topic": "Military cooperation",
    "title": "Permanent bases end, access arrangements continue",
    "thesis": "What distinguishes ending foreign bases from ending military cooperation altogether?",
    "facts": "France Diplomatie reports complete return of occupied facilities and a 15 July 2025 letter of intent for a temporary partnership without permanent facilities but maintaining access.",
    "context": "Distinct from withdrawal and employment records. Obtain the signed letter and Senegalese official account; no inference that retained access equals a permanent base.",
    "sources": [
      {
        "publisher": "France Diplomatie",
        "url": "https://www.diplomatie.gouv.fr/en/information-by-country/senegal/france-and-senegal"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-djibouti-renewed-defence-treaty",
    "country": "France-Afrique",
    "topic": "Military cooperation",
    "title": "A renewed defence treaty amid regional withdrawals",
    "thesis": "Why did this bilateral partnership continue under a renewed legal framework?",
    "facts": "French legislation authorizes ratification and the September 2025 decree publishes the treaty. The French military describes the renewed partnership as twenty years.",
    "context": "The agreement is a bilateral decision and a comparator, not evidence that withdrawal commitments elsewhere were breached. Obtain Djibouti's official ratification record and fiscal terms.",
    "sources": [
      {
        "publisher": "Légifrance ratification law",
        "url": "https://www.legifrance.gouv.fr/eli/loi/2025/6/27/EAEJ2504494L/jo/texte"
      },
      {
        "publisher": "French Defence Ministry",
        "url": "https://www.defense.gouv.fr/de/node/132"
      },
      {
        "publisher": "Légifrance publication decree",
        "url": "https://www.legifrance.gouv.fr/eli/decret/2025/9/1/EAEJ2523471D/jo/texte"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-gabon-base-training-transition",
    "country": "France-Afrique",
    "topic": "Military cooperation",
    "title": "A military base becomes a joint training centre",
    "thesis": "What changed in operational responsibility and legal ownership?",
    "facts": "The 2023 presidential speech proposes a jointly managed model; the bilateral relations page describes the 2024 conversion and retained legal ownership.",
    "context": "Follow-through with an unresolved ownership dimension. Obtain the Gabonese position and applicable agreement; ownership does not itself establish operational control.",
    "sources": [
      {
        "publisher": "Élysée",
        "url": "https://www.elysee.fr/emmanuel-macron/2023/02/27/discours-du-president-de-la-republique-dans-la-perspective-de-son-prochain-deplacement-en-afrique-centrale"
      },
      {
        "publisher": "France Diplomatie",
        "url": "https://www.diplomatie.gouv.fr/fr/information-par-pays/gabon/relations-bilaterales"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-mali-minusma-withdrawal",
    "country": "France-Afrique",
    "topic": "African institutional responsibility",
    "title": "National consent and multilateral peacekeeping",
    "thesis": "How should national autonomy be balanced with the transfer of security responsibilities?",
    "facts": "UN document catalogue records Mali's request; UN Peacekeeping describes termination and withdrawal, and the resolution register records unanimous adoption.",
    "context": "This is a multilateral comparator, not a French bilateral withdrawal. Do not attribute the decision exclusively to France or assume security outcomes without evidence.",
    "sources": [
      {
        "publisher": "UN, Mali letter catalogue",
        "url": "https://digitallibrary.un.org/record/4014640"
      },
      {
        "publisher": "UN Peacekeeping",
        "url": "https://peacekeeping.un.org/en/node/123225"
      },
      {
        "publisher": "UN resolution catalogue",
        "url": "https://digitallibrary.un.org/record/4014208"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-harkis-recognition-abandonment",
    "country": "France-Afrique",
    "topic": "Historical responsibility",
    "title": "Recognition of service and acknowledgment of abandonment",
    "thesis": "What does this statutory recognition establish about earlier state obligations?",
    "facts": "The 23 February 2022 law expressly acknowledges abandonment and responsibility for degrading reception conditions and creates a reparations framework.",
    "context": "This record examines acknowledgment of historic responsibility, distinct from adequacy of compensation. The law is not a comprehensive adjudication of every historical claim.",
    "sources": [
      {
        "publisher": "Légifrance",
        "url": "https://www.legifrance.gouv.fr/codes/id/LEGISCTA000045223013"
      },
      {
        "publisher": "Harkis national commission",
        "url": "https://www.harkis.gouv.fr/la-commission/la-loi-portant-reconnaissance-de-la-nation-envers-les-harkis"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-harkis-echr-compensation",
    "country": "France-Afrique",
    "topic": "Justice and compensation",
    "title": "Recognition and the adequacy of remedies",
    "thesis": "How should recognition be distinguished from effective redress?",
    "facts": "The Tamazount judgment legal summary identifies insufficient domestic compensation and no Article 6 access-to-court violation regarding separate claims relating to protection and repatriation. The 2022 statute establishes a compensation mechanism.",
    "context": "Do not infer that the court invalidated the entire 2022 scheme or all awards. Review the later Flouhi judgment and individual eligibility before publication.",
    "sources": [
      {
        "publisher": "ECHR Tamazount",
        "url": "https://hudoc.echr.coe.int/eng?i=002-14296"
      },
      {
        "publisher": "Légifrance",
        "url": "https://www.legifrance.gouv.fr/codes/id/LEGISCTA000045223013"
      },
      {
        "publisher": "ECHR Flouhi",
        "url": "https://hudoc.echr.coe.int/eng?i=001-253459"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-rwanda-ambassador-followthrough",
    "country": "France-Afrique",
    "topic": "Diplomatic normalization",
    "title": "A diplomatic commitment implemented",
    "thesis": "What does this specific action demonstrate about diplomatic normalization?",
    "facts": "The joint press conference set out the appointment commitment; the decree dated 5 July 2021 records the appointment. The French-language ministry account describes the appointment after five years of vacancy.",
    "context": "Follow-through comparator; not proof that all bilateral disagreements were resolved. Appointment and accreditation are distinct; obtain Rwandan credentials record if needed.",
    "sources": [
      {
        "publisher": "Élysée",
        "url": "https://www.elysee.fr/emmanuel-macron/2021/05/27/conference-de-presse-du-president-emmanuel-macron-et-du-president-du-rwanda-paul-kagame"
      },
      {
        "publisher": "Légifrance",
        "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043764151"
      },
      {
        "publisher": "France Diplomatie",
        "url": "https://www.diplomatie.gouv.fr/fr/information-par-pays/rwanda/politique-et-economie"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-comoros-aid-migration-2019",
    "country": "France-Afrique",
    "topic": "Migration and development",
    "title": "Development assistance linked to migration cooperation",
    "thesis": "How should development objectives and migration incentives be assessed separately?",
    "facts": "France Diplomatie describes mutual commitments and sector funding. Senate reports identify migration considerations in the bilateral relationship and financial commitments.",
    "context": "Commitments are not equivalent to disbursements or proof of reduced migration. Obtain Comorian records and project outcome data. Distinct from Mayotte territorial status.",
    "sources": [
      {
        "publisher": "France Diplomatie",
        "url": "https://www.diplomatie.gouv.fr/en/information-by-country/comoros-islands/political-and-economic-relations"
      },
      {
        "publisher": "French Senate",
        "url": "https://www.senat.fr/rap/r25-067/r25-0675.html"
      },
      {
        "publisher": "National Assembly question",
        "url": "https://questions.assemblee-nationale.fr/q16/16-1120QE.htm"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-benin-training-reported-combat",
    "country": "France-Afrique",
    "topic": "Military cooperation",
    "title": "Public training objectives and reports of wider operational support",
    "thesis": "Where is the boundary between training and direct participation?",
    "facts": "Benin's official account records bilateral support and training. Le Monde reports a wider operational role attributed to unnamed sources; a parliamentary question raised concerns about the legal framework.",
    "context": "Reported activity is not independently established by the official training statement. Obtain government responses and original agreements before public admission. No operational or weapons details included.",
    "sources": [
      {
        "publisher": "Government of Benin",
        "url": "https://www.gouv.bj/article/2922/cooperation-militaire-entre-benin-france-faire-monter-puissance-capacites-forces-armees-beninoises/"
      },
      {
        "publisher": "Le Monde",
        "url": "https://www.lemonde.fr/en/international/article/2026/04/21/french-special-forces-are-discreetly-combating-against-jihadists-in-benin_6752648_4.html"
      },
      {
        "publisher": "French National Assembly question",
        "url": "https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE11895"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-structural-adjustment-policy-convergence",
    "country": "France-Afrique",
    "topic": "Development policy",
    "title": "From resistance to market reforms toward donor convergence",
    "thesis": "What changed in development-policy thinking?",
    "facts": "Ernest J. Wilson III’s World Development article describes convergence alongside persistent differences concerning privatization, agriculture and conditionality.",
    "context": "Single academic abstract; full article and French policy documents needed. Policy evolution is not automatically contradiction; do not infer particular country outcomes.",
    "sources": [
      {
        "publisher": "World Development",
        "url": "https://www.sciencedirect.com/science/article/pii/0305750X93901483"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-egypt-rights-defence-conditionality",
    "country": "France-Afrique",
    "topic": "Human rights and defence",
    "title": "Human rights concerns without defence conditionality",
    "thesis": "How should security cooperation be reconciled with human rights commitments?",
    "facts": "The presidential press conference and Reuters report establish the position and counterterrorism rationale. Human Rights Watch documents its contemporaneous objections and allegations of repression.",
    "context": "Do not infer that any specific export breached law. Distinguish Macron's stated rationale, advocacy-group criticism and legal export controls.",
    "sources": [
      {
        "publisher": "Élysée",
        "url": "https://www.elysee.fr/emmanuel-macron/2020/12/07/visite-detat-du-president-de-la-republique-arabe-degypte-abdel-fattah-al-sissi"
      },
      {
        "publisher": "Reuters via La Tribune",
        "url": "https://www.latribune.fr/depeches/reuters/KBN28H0NM/l-egyptien-sissi-en-visite-en-france-controverse-sur-les-droits-de-l-homme.html"
      },
      {
        "publisher": "Human Rights Watch",
        "url": "https://www.hrw.org/news/2020/12/02/france-macron-receive-al-sisi-heels-repression"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-montpellier-summit-civil-society",
    "country": "France-Afrique",
    "topic": "Civil society diplomacy",
    "title": "An Africa-France summit without heads of state",
    "thesis": "How much does changing who participates change diplomatic practice?",
    "facts": "Macron’s Jeune Afrique interview announced the format. The Élysée account confirms a summit without heads of state and announces a democracy support fund and a cultural institution.",
    "context": "Format follow-through is documented, but impact of announced initiatives requires separate evidence. Participants were not necessarily representative of all African civil society.",
    "sources": [
      {
        "publisher": "Élysée interview",
        "url": "https://www.elysee.fr/emmanuel-macron/2020/11/20/interview-jeune-afrique"
      },
      {
        "publisher": "Élysée summit account",
        "url": "https://www.elysee.fr/emmanuel-macron/2021/10/08/nouveau-sommet-afrique-france"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-afawa-approvals-disbursements",
    "country": "France-Afrique",
    "topic": "Development and gender equality",
    "title": "Financing commitments versus funds delivered",
    "thesis": "Why should financing approvals and actual disbursements be measured separately?",
    "facts": "AfDB describes the 2019 package of $251 million from G7 support and reports the 2025 program metrics. France is listed among donors.",
    "context": "Program-level results are not France-specific contributions. Different stages of financing are not evidence of failure; obtain evaluation data and donor-level funding before attributing outcomes.",
    "sources": [
      {
        "publisher": "African Development Bank 2019",
        "url": "https://www.afdb.org/en/news-and-events/press-releases/g7-summit-president-macron-and-g7-leaders-provide-banks-afawa-initiative-251-million-29374"
      },
      {
        "publisher": "AFAWA dashboard",
        "url": "https://afawa.afdb.org/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-egypt-security-cooperation-oversight",
    "country": "France-Afrique",
    "topic": "Corporate and state accountability",
    "title": "Security cooperation and demands for investigation",
    "thesis": "What oversight is required when allegations concern a security partner?",
    "facts": "The Élysée press conference establishes the policy relationship. Amnesty describes allegations arising from Disclose's investigation and calls for accountability; its article is advocacy and secondary reporting, not a court judgment.",
    "context": "Distinct from export conditionality: focuses on oversight of alleged misuse. Obtain official response and any investigative or judicial disposition. Do not present allegations as established fact; no tactical details retained.",
    "sources": [
      {
        "publisher": "Élysée",
        "url": "https://www.elysee.fr/emmanuel-macron/2020/12/07/visite-detat-du-president-de-la-republique-arabe-degypte-abdel-fattah-al-sissi"
      },
      {
        "publisher": "Amnesty International France",
        "url": "https://www.amnesty.fr/actualites/revelations-disclose-derives-du-partenariat-franco-egyptien/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-commonwealth-gabon-togo",
    "country": "France-Afrique",
    "topic": "Alternative partnerships",
    "title": "Francophone states join the Commonwealth",
    "thesis": "What does this demonstrate about African diplomatic choice?",
    "facts": "Commonwealth admission announcement records the 25 June 2022 decision; its op-ed describes diversification beyond Francophonie as an aim.",
    "context": "Membership is not evidence that either state rejected France or ended French-language cooperation. Both references originate with the Commonwealth; independent corroboration and member-state statements desirable.",
    "sources": [
      {
        "publisher": "Commonwealth admission",
        "url": "https://thecommonwealth.org/news/gabon-and-togo-join-commonwealth"
      },
      {
        "publisher": "Commonwealth perspective",
        "url": "https://thecommonwealth.org/news/op-ed-gabon-and-togo-join-commonwealth-family"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-gabon-commonwealth-oif-enforcement",
    "country": "France-Afrique",
    "topic": "Institutional accountability",
    "title": "Two organisations respond differently to Gabon's coup",
    "thesis": "What explains the different institutional responses?",
    "facts": "CMAG records September 2023 suspension, July 2025 lifting and removal from the formal agenda on 1 November 2026. OIF records its February 2024 non-suspension decision.",
    "context": "Different governing instruments and assessment dates; no French direction of OIF established. Later reinstatement does not establish that all rights concerns were resolved.",
    "sources": [
      {
        "publisher": "Commonwealth CMAG",
        "url": "https://thecommonwealth.org/CHOGM2026/news/commonwealth-ministerial-action-group-removes-gabon-formal-agenda"
      },
      {
        "publisher": "OIF",
        "url": "https://www.francophonie.org/le-conseil-permanent-de-la-francophonie-cpf-se-prononce-sur-les-situations-politiques-au-gabon-en"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-guinea-oif-suspension-lifting",
    "country": "France-Afrique",
    "topic": "Democratic accountability",
    "title": "Reinstatement despite remaining rights concerns",
    "thesis": "How did the organisation balance political conditionality and engagement?",
    "facts": "OIF extraordinary council statement of 24 September 2024 records the decision and remaining concerns; its February 2024 statement describes prior dialogue.",
    "context": "Single institution's account, not independent confirmation of rights improvements. Reinstatement is not equivalent to completion of democratic transition.",
    "sources": [
      {
        "publisher": "OIF September decision",
        "url": "https://webpp.francophonie.org/levee-totale-suspension-guinee-de-la-francophonie-3373"
      },
      {
        "publisher": "OIF February assessment",
        "url": "https://www.francophonie.org/le-conseil-permanent-de-la-francophonie-cpf-se-prononce-sur-les-situations-politiques-au-gabon-en"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-sahel-francophonie-exits",
    "country": "France-Afrique",
    "topic": "Language and institutional autonomy",
    "title": "Leaving Francophonie without abandoning French",
    "thesis": "What distinguishes linguistic practice from membership in an international organisation?",
    "facts": "OIF annual review records three departures; the French ministry's dated Mali profile identifies French as working language and lists CFA currency.",
    "context": "Do not generalise Mali's language status to all three states; membership exit does not prove popular rejection of French. Obtain national constitutional texts and withdrawal notices.",
    "sources": [
      {
        "publisher": "OIF annual review",
        "url": "https://www.francophonie.org/2025-une-annee-en-francophonie-8290"
      },
      {
        "publisher": "France Diplomatie Mali",
        "url": "https://www.diplomatie.gouv.fr/fr/information-par-pays/mali/presentation-du-mali"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-ecowas-exit-mobility",
    "country": "France-Afrique",
    "topic": "Regional sovereignty",
    "title": "Regional withdrawal without immediate mobility barriers",
    "thesis": "How can regional separation coexist with practical integration?",
    "facts": "ECOWAS press statement and subsequent ministerial session document effective withdrawal and transitional arrangements.",
    "context": "Regional comparator, not French policy. Transitional arrangements should not be treated as permanent; verify subsequent decisions before publication.",
    "sources": [
      {
        "publisher": "ECOWAS statement",
        "url": "https://www.ecowas.int/press-statement-2/"
      },
      {
        "publisher": "ECOWAS ministerial session",
        "url": "https://www.ecowas.int/extraordinary-session-of-the-ecowas-council-of-ministers-on-the-contingency-plan-and-modalities-on-the-withdrawal-of-burkina-faso-republics-of-mali-and-niger-from-ecowas-holds-in-accra/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-senegal-constitutional-election-2024",
    "country": "France-Afrique",
    "topic": "Constitutional accountability",
    "title": "A presidential decision overturned by constitutional review",
    "thesis": "What role did national institutions play in protecting the electoral timetable?",
    "facts": "Associated Press reported the 15 February ruling; France Diplomatie's country profile records the eventual March election.",
    "context": "African institutional comparator. Do not attribute the outcome to French intervention; obtain the original judgment and Senegalese institutional accounts before certification.",
    "sources": [
      {
        "publisher": "Associated Press",
        "url": "https://apnews.com/article/027a038e7f52b88e6e7b68a7f9e26c1d"
      },
      {
        "publisher": "France Diplomatie Senegal",
        "url": "https://www.diplomatie.gouv.fr/fr/information-par-pays/senegal/presentation-du-senegal"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-cfa-exit-return-historical",
    "country": "France-Afrique",
    "topic": "Monetary autonomy",
    "title": "Leaving and rejoining monetary cooperation",
    "thesis": "What do these different paths reveal about membership choices?",
    "facts": "French Treasury and Banque de France describe historical departures and accessions; their chronology labels Mauritania's exit differently, 1972 or 1973.",
    "context": "Use early 1970s rather than a disputed exact year. These examples do not establish that departure was costless or that every member has equal bargaining power; obtain African central bank histories.",
    "sources": [
      {
        "publisher": "French Treasury history",
        "url": "https://www.tresor.economie.gouv.fr/tresor-international/la-zone-franc/la-zone-franc-de-1939-a-aujourd-hui"
      },
      {
        "publisher": "Banque de France",
        "url": "https://www.banque-france.fr/fr/banque-de-france/partenariats-afrique-france"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-ivory-coast-djidji-return",
    "country": "France-Afrique",
    "topic": "Cultural restitution",
    "title": "A restitution commitment reaches its destination",
    "thesis": "What does this case demonstrate about the implementation of restitution promises?",
    "facts": "French Culture Ministry records 2025 authorising legislation and 2026 handover; Côte d’Ivoire's government records arrival; UNESCO records the February ceremony.",
    "context": "Follow-through comparator distinct from general restitution framework. Do not conflate ownership transfer with physical arrival or assume all requests have been met.",
    "sources": [
      {
        "publisher": "French Culture Ministry",
        "url": "https://www.culture.gouv.fr/presse/communiques-de-presse/restitution-par-la-republique-francaise-du-tambour-parleur-dit-djidji-ayokwe-a-la-republique-de-cote-d-ivoire"
      },
      {
        "publisher": "Côte d’Ivoire government",
        "url": "https://www.bilan.gouv.ci/actualite/19556"
      },
      {
        "publisher": "UNESCO",
        "url": "https://www.unesco.org/en/articles/return-djidji-ayokwe-emblematic-example-cultural-cooperation-between-france-and-cote-divoire?hub=200006"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-madagascar-sakalava-restitution",
    "country": "France-Afrique",
    "topic": "Human remains and dignity",
    "title": "Restitution after scientific identification",
    "thesis": "How did scientific identification and legal reform enable this outcome?",
    "facts": "The French decree refers to a joint scientific committee and remains presumed to include King Toera; the ministry records physical handover on 26 August 2025.",
    "context": "Identity is described as presumed, not conclusively confirmed. Distinct from ordinary cultural property cases because human remains have a separate legal framework.",
    "sources": [
      {
        "publisher": "Légifrance",
        "url": "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000051421554/2026-05-09"
      },
      {
        "publisher": "French Culture Ministry",
        "url": "https://www.culture.gouv.fr/presse/communiques-de-presse/restitution-de-trois-cranes-sakalava-provenant-de-madagascar-par-les-autorites-francaises-aux-autorites-malgaches"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-south-africa-jetp-loans",
    "country": "France-Afrique",
    "topic": "Climate finance",
    "title": "Climate support delivered through sovereign loans",
    "thesis": "How should climate support be assessed when financing also creates repayment obligations?",
    "facts": "South African Treasury documents the 300 million euro loan in 2022 and 400 million euro loan negotiation in 2024. The AFD statement confirms the latter and the stated contribution total.",
    "context": "Signed or negotiated financing is not the same as actual disbursement; concessional lending differs from grants. The dated snapshot does not establish a missed deadline or current remaining balance.",
    "sources": [
      {
        "publisher": "South African Treasury 2022",
        "url": "https://www.gov.za/news/media-statements/treasury-loan-agreements-between-south-africa-france-and-germany-09-nov-2022"
      },
      {
        "publisher": "South African Treasury 2024",
        "url": "https://www.gov.za/news/media-statements/treasury-r76bn-400-m%E2%82%AC-public-policy-loan-sa%E2%80%99s-just-energy-transition-plan"
      },
      {
        "publisher": "AFD",
        "url": "https://www.afd.fr/en/actualites/communique-de-presse/agence-francaise-de-developpement-concludes-negotiations-r76bn-400-meu-public-policy-loan-sas-just-energy-transition"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-senegal-jetp-financing-gap",
    "country": "France-Afrique",
    "topic": "Climate and development",
    "title": "An international financing envelope smaller than investment needs",
    "thesis": "How are the additional needs expected to be financed?",
    "facts": "The joint declaration sets the 3–5 year envelope; Senegal's press agency reports the ministry official's total estimated needs and proposed public, private and partner shares.",
    "context": "The original envelope was not promised to cover all needs; the difference is not a French funding shortfall. No disbursement total asserted.",
    "sources": [
      {
        "publisher": "Élysée joint statement",
        "url": "https://www.elysee.fr/en/emmanuel-macron/2023/06/22/launch-of-a-just-energy-transition-partnership"
      },
      {
        "publisher": "Agence de Presse Sénégalaise",
        "url": "https://aps.sn/le-senegal-mise-sur-plus-de-6000-milliards-fcfa-dinvestissements-pour-atteindre-40-denergie-renouvelable/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-drc-rwanda-french-resolution",
    "country": "France-Afrique",
    "topic": "Diplomacy and conflict",
    "title": "A bilateral partnership alongside multilateral criticism",
    "thesis": "How can diplomatic engagement coexist with multilateral action over regional conflict?",
    "facts": "The UN catalogue identifies France as the draft author and records unanimous adoption of resolution 2773. France's 2021 ambassador appointment is documented in the earlier master record.",
    "context": "Diplomatic relations do not imply endorsement of every partner policy. Catalogue evidence establishes authorship, adoption and subject, not a complete analysis of the resolution text or later compliance.",
    "sources": [
      {
        "publisher": "UN draft record",
        "url": "https://digitallibrary.un.org/record/4076898?ln=en"
      },
      {
        "publisher": "UN adopted resolution catalogue",
        "url": "https://digitallibrary.un.org/record/4076897"
      },
      {
        "publisher": "French appointment decree",
        "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043764151"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-chad-defence-civil-cooperation",
    "country": "France-Afrique",
    "topic": "Strategic autonomy",
    "title": "Ending defence ties while preserving civilian relations",
    "thesis": "What distinguishes military disengagement from a wider diplomatic rupture?",
    "facts": "AP reports Chad's sovereignty rationale and intention to retain other ties; France's Senate answer of March 2025 cites President Déby's stated wish to deepen nonmilitary relations.",
    "context": "Cross-reference military withdrawal record; focus on scope of terminated agreement and continued cooperation, not departure chronology. Actual civilian programme outcomes require evidence.",
    "sources": [
      {
        "publisher": "Associated Press",
        "url": "https://apnews.com/article/4f1fccb3e51199ba6f44f7a68059487a"
      },
      {
        "publisher": "French Senate ministry response",
        "url": "https://www.senat.fr/questions/base/2024/qSEQ241202611.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-hollande-2012-end-francafrique",
    "country": "France-Afrique",
    "topic": "Presidential commitments",
    "title": "The declared end of Françafrique",
    "thesis": "What should distinguish a new partnership from historical intervention patterns?",
    "facts": "Dakar address identifies respect, clarity and solidarity as principles. January press conference states the asserted basis of intervention and envisaged limited duration.",
    "context": "Not proof of inconsistency by itself: Hollande explicitly allowed requested exceptional intervention. Cross-reference Mali consent record; here the research object is the presidency's stated criteria, not the later withdrawal.",
    "sources": [
      {
        "publisher": "Élysée Dakar address",
        "url": "https://www.elysee.fr/francois-hollande/2012/10/12/declaration-de-m-francois-hollande-president-de-la-republique-sur-les-relations-entre-la-france-et-lafrique-a-dakar-le-12-octobre-2012"
      },
      {
        "publisher": "Élysée January 2013",
        "url": "https://www.elysee.fr/francois-hollande/2013/01/15/conference-de-presse-de-m-francois-hollande-president-de-la-republique-sur-les-relations-entre-la-france-et-les-emirats-arabes-unis-et-sur-lintervention-militaire-francaise-au-mali-a-dubai-le-15-janvier-2013"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-algeria-joint-historians-apology",
    "country": "France-Afrique",
    "topic": "Historical memory",
    "title": "Joint historical work and unresolved apology demands",
    "thesis": "What is the difference between historical cooperation and political reconciliation?",
    "facts": "The August 2022 presidential statement announces joint historians and archival work; the Senate report describes meetings and differing reactions.",
    "context": "Senate report reflects its dated assessment; obtain Algerian commission publications and current status. No assertion that the commission promised an apology.",
    "sources": [
      {
        "publisher": "Élysée Algiers declaration",
        "url": "https://www.elysee.fr/emmanuel-macron/2022/08/27/declaration-dalger-pour-un-partenariat-renouvele-entre-la-france-et-lalgerie"
      },
      {
        "publisher": "French Senate",
        "url": "https://www.senat.fr/rap/r24-288/r24-2882.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-algeria-1968-resolution",
    "country": "France-Afrique",
    "topic": "Migration and treaty authority",
    "title": "A parliamentary vote is not treaty termination",
    "thesis": "How is parliamentary political pressure different from executive treaty action?",
    "facts": "Official voting record and adopted Article 34-1 resolution show the outcome and wording. Parliamentary debate records differing arguments over migration, bilateral relations and treaty termination.",
    "context": "Do not imply the agreement was terminated by the vote. Verify current treaty status separately; distinct from the 2021 visa reduction record.",
    "sources": [
      {
        "publisher": "National Assembly vote",
        "url": "https://www.assemblee-nationale.fr/dyn/17/scrutins/3260"
      },
      {
        "publisher": "Adopted resolution",
        "url": "https://www.assemblee-nationale.fr/dyn/docs/RIONANR5L17BTA0177.raw"
      },
      {
        "publisher": "Debate record",
        "url": "https://questions.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/session-ordinaire-de-2025-2026/premiere-seance-du-jeudi-30-octobre-2025"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-senegal-sword-loan-ownership",
    "country": "France-Afrique",
    "topic": "Cultural property",
    "title": "Physical possession before legal ownership",
    "thesis": "Why is possession not the same as ownership?",
    "facts": "Legislative explanatory memorandum records the 2019 symbolic handover and five-year deposit; Article 2 of the 2020 law provides an exception to inalienability. A subsequent parliamentary report states the sword was returned.",
    "context": "Distinct from Benin and drum cases: focus on loan versus title. Attribution of the sword is qualified in the legislative documents.",
    "sources": [
      {
        "publisher": "Legislative explanatory memorandum",
        "url": "https://www.legifrance.gouv.fr/dossierlegislatif/JORFDOLE000042118115/?detailId=&detailType=EXPOSE_MOTIFS"
      },
      {
        "publisher": "2020 law",
        "url": "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000042738023/"
      },
      {
        "publisher": "National Assembly report",
        "url": "https://www.assemblee-nationale.fr/dyn/opendata/RAPPANR5L15B4911.html"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-burkina-oif-civilian-exception",
    "country": "France-Afrique",
    "topic": "Multilateral conditionality",
    "title": "Suspending a government while maintaining civilian programmes",
    "thesis": "How can institutional sanctions avoid unnecessarily harming populations?",
    "facts": "The OIF council statement records unanimous suspension under the Bamako Declaration and explicit exceptions.",
    "context": "The decision documents intended programme continuity, not actual delivery. Cross-reference the Sahel OIF exit record; focus here is sanctions design before withdrawal.",
    "sources": [
      {
        "publisher": "OIF February 2022 decision",
        "url": "https://webpp.francophonie.org/index.php/119e-cpf-suspension-burkina-faso-et-report-9es-jeux-en-2023"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-senegal-jetp-plan-timetable",
    "country": "France-Afrique",
    "topic": "Development implementation",
    "title": "A planned investment timetable and later finalisation",
    "thesis": "What can this difference establish about programme implementation?",
    "facts": "EU Global Gateway milestone page and September 2026 APS report provide the dates; the latter attributes plan information to a Senegalese ministry official.",
    "context": "A defined plan and a finalised plan may represent different stages. Do not assert a contractual breach or assign the timing to France alone; cross-reference the financing-needs record.",
    "sources": [
      {
        "publisher": "European Commission",
        "url": "https://international-partnerships.ec.europa.eu/policies/global-gateway/just-energy-transition-partnership-senegal_en?prefLang=fi"
      },
      {
        "publisher": "Agence de Presse Sénégalaise",
        "url": "https://aps.sn/le-senegal-mise-sur-plus-de-6000-milliards-fcfa-dinvestissements-pour-atteindre-40-denergie-renouvelable/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "fa-rwanda-francophonie-commonwealth-coexistence",
    "country": "France-Afrique",
    "topic": "Language and diplomacy",
    "title": "Commonwealth membership and continued Francophonie cooperation",
    "thesis": "What does this show about the coexistence of different linguistic networks?",
    "facts": "Commonwealth admission history records Rwanda's accession. OIF report published 1 December 2026 describes collaboration with Rwanda's education ministry and education board.",
    "context": "No assertion that French regained a particular official status or became the medium of instruction. Institutional engagement does not establish language uptake or educational outcomes.",
    "sources": [
      {
        "publisher": "Commonwealth membership history",
        "url": "https://thecommonwealth.org/news/gabon-and-togo-join-commonwealth"
      },
      {
        "publisher": "OIF education cooperation",
        "url": "https://parlonsfrancais.francophonie.org/loif-et-le-rwanda-reaffirment-leur-engagement-en-faveur-de-lenseignement-et-de-lapprentissage-du-francais/"
      }
    ],
    "evidenceNote": "Research article: original protected content preserved; this edition was not included in the later editorial assessment."
  },
  {
    "id": "ch-pension-benefits-age",
    "country": "Switzerland",
    "topic": "Social security",
    "title": "More pension income without a higher retirement age",
    "thesis": "How should expanded benefits and long-term financing be reconciled?",
    "facts": "The Federal Council's voting records establish the two separate outcomes. The pension-age initiative was intended to support long-term funding; the extra payment was scheduled to begin in December 2026. Prior research summary (not independently rechecked): On 3 March 2024 Swiss voters approved a thirteenth annual state pension payment. On the same day they rejected a separate proposal to raise retirement ages.",
    "context": "Separate ballots do not show that the same individuals voted for both outcomes. Alternative financing is possible; no insolvency conclusion follows. Editorial disposition (5 December 2026): Facts field omits actual ballot outcomes stated in preview; move them into facts and verify official results. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Federal Council vote overview",
        "url": "https://www.admin.ch/en/popular-vote-on-3-march-2024"
      },
      {
        "publisher": "Federal Council pensions initiative",
        "url": "https://www.admin.ch/en/pensions-initiative"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ch-gender-retirement-pension",
    "country": "Switzerland",
    "topic": "Gender equality",
    "title": "Equal retirement ages, unequal pension incomes",
    "thesis": "Does equalising the retirement age address the wider differences in lifetime pension accumulation?",
    "facts": "AHV 21 was accepted in September 2022 and entered into force in 2024. The Federal Social Insurance Office describes transitional compensation for women born 1961–1969; the statistical office gives the 2022 pension gap. Prior research summary (not independently rechecked): Switzerland's AHV 21 reform gradually equalises the retirement reference age at 65. Official statistics reported a gender pension gap of 30.8 percent for 2022.",
    "context": "The gap predates implementation; it is not evidence that AHV 21 caused it. Distinguish state and occupational pension components and cohort effects. Editorial disposition (5 December 2026): Facts field omits 30.8% figure; verify measure and insert in facts; no causal claim. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Federal Social Insurance Office",
        "url": "https://www.bsv.admin.ch/de/ahv-21"
      },
      {
        "publisher": "Federal Statistical Office",
        "url": "https://statistik.admin.ch/de/news/2024-0566"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ch-climate-referendum",
    "country": "Switzerland",
    "topic": "Climate policy",
    "title": "Rejecting one climate law, accepting another",
    "thesis": "What explains support for the goal alongside opposition to a particular policy package?",
    "facts": "The environment ministry chronology records both votes; the climate law establishes the 2050 objective and sectoral targets. Prior research summary (not independently rechecked): Swiss voters rejected a revision of the CO₂ Act in June 2021. In June 2023 they accepted a climate and innovation law establishing a net-zero target for 2050.",
    "context": "Different instruments and electorates at different times; do not infer individual inconsistency. Examine costs, incentives and policy design. Editorial disposition (5 December 2026): Facts field should name both dates and outcomes; distinguish policy packages. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Environment ministry chronology",
        "url": "https://www.uvek.admin.ch/de/klima"
      },
      {
        "publisher": "Federal Office for the Environment",
        "url": "https://www.bafu.admin.ch/de/klimaschutzgesetz"
      },
      {
        "publisher": "Fedlex",
        "url": "https://www.fedlex.admin.ch/eli/cc/2023/655/de?version=20250101"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ch-neutrality-sanctions",
    "country": "Switzerland",
    "topic": "Neutrality",
    "title": "Economic sanctions and military neutrality",
    "thesis": "How does Swiss neutrality distinguish economic measures from military assistance?",
    "facts": "The foreign affairs department describes the sanctions as compatible with neutrality policy. The Federal Council's March 2023 decision cites the applicable war-materiel legislation and neutrality. Prior research summary (not independently rechecked): Switzerland adopted European Union sanctions against Russia in February 2022. In March 2023 it maintained restrictions on the re-export of Swiss military equipment to Ukraine.",
    "context": "The legal rules governing military transfers differ from sanctions policy. This is a distinction to explain, not proof of inconsistent legal treatment; dated decisions are not assertions of current rules. Editorial disposition (5 December 2026): Facts field should explicitly state dated sanctions and re-export decisions; verify official wording. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Federal Department of Foreign Affairs",
        "url": "https://www.dfae.admin.ch/en/questions-and-answers-on-switzerlands-neutrality"
      },
      {
        "publisher": "Federal Council March 2023",
        "url": "https://www.admin.ch/en/nsb?id=93641"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ch-corporate-double-majority",
    "country": "Switzerland",
    "topic": "Direct democracy",
    "title": "A popular majority that did not become law",
    "thesis": "How does the double-majority rule balance population and federal representation?",
    "facts": "The Federal Statistical Office reports the popular vote and insufficient cantonal majority; the Federal Council describes the indirect counterproposal concerning reporting and due diligence. Prior research summary (not independently rechecked): In November 2020 a Swiss corporate responsibility initiative received 50.73 percent of the popular vote. It failed because it did not obtain the required majority of cantons.",
    "context": "The outcome followed the constitutional voting rule. It is not evidence of electoral misconduct; the counterproposal had a different scope. Editorial disposition (5 December 2026): Facts field should include exact popular vote and cantonal outcome; no electoral misconduct. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Federal Statistical Office",
        "url": "https://abstimmungen.admin.ch/en/embed/2020-11-29?cardType=map&proposalId=6360"
      },
      {
        "publisher": "Federal Council",
        "url": "https://www.admin.ch/en/responsible-businesses"
      },
      {
        "publisher": "Swissinfo",
        "url": "https://www.swissinfo.ch/eng/business/swiss-to-vote-on-holding-companies-accountable-for-supply-chain-abuses/46184500"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ch-tobacco-advertising-implementation",
    "country": "Switzerland",
    "topic": "Public health",
    "title": "A constitutional mandate and a staged implementation",
    "thesis": "How does a popular mandate translate into enforceable rules?",
    "facts": "The Federal Office of Public Health describes the 2022 vote, legislative completion on 20 June 2025 and expected 2027 commencement after ordinance revision. Prior research summary (not independently rechecked): Swiss voters accepted stronger protection of minors from tobacco advertising in February 2022. Parliament completed the implementing revision in June 2025, with entry into force expected in early 2027.",
    "context": "Expected commencement is not confirmed implementation. Distinguish the existing law effective October 2024 from the later implementing revision; no missed legal deadline asserted. Editorial disposition (5 December 2026): Check expected commencement; question embedded in preview unnecessarily. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Federal Council initiative",
        "url": "https://www.admin.ch/en/no-tobacco-ads"
      },
      {
        "publisher": "Federal Office of Public Health revision",
        "url": "https://www.bag.admin.ch/de/revision-des-tabakproduktegesetzes"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ch-biodiversity-policy",
    "country": "Switzerland",
    "topic": "Environment",
    "title": "Recognising biodiversity loss without adopting a proposed remedy",
    "thesis": "How should conservation objectives be distinguished from support for specific measures?",
    "facts": "Official voting dashboard reports rejection; the environmental office describes biodiversity pressures and existing conservation measures. Prior research summary (not independently rechecked): Switzerland's environmental office identifies substantial threats to habitats and species. In September 2024 voters rejected the biodiversity initiative by 63.04 percent.",
    "context": "Rejection of one instrument does not demonstrate opposition to biodiversity protection. Existing federal and cantonal actions and concerns about land use must be considered. Editorial disposition (5 December 2026): Verify 63.04% rejection; insert actual result in facts; remove redundant preview question. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Federal Office for the Environment",
        "url": "https://www.bafu.admin.ch/en/state-biodiversity"
      },
      {
        "publisher": "Federal Statistical Office vote dashboard",
        "url": "https://abstimmungen.admin.ch/en/details/2024-09-22?proposalId=6710"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ch-nuclear-disarmament-treaty",
    "country": "Switzerland",
    "topic": "Disarmament",
    "title": "Opposing nuclear war without joining a prohibition treaty",
    "thesis": "What distinguishes a disarmament objective from the choice of international legal instruments?",
    "facts": "Switzerland's Federal Council decided in March 2024 not to change its position on joining the Treaty on the Prohibition of Nuclear Weapons, citing its preferred non-proliferation approach. In April 2026 it recommended rejecting the accession initiative without a counter-proposal.",
    "context": "These decisions express the Federal Council's position, not a commitment to join this specific treaty or a claim about the outcome of any future vote.",
    "sources": [
      {
        "publisher": "Swiss FDFA 2024 decision",
        "url": "https://www.eda.admin.ch/en/nsb?id=100539"
      },
      {
        "publisher": "Swiss FDFA 2026 recommendation",
        "url": "https://www.eda.admin.ch/en/newnsb/pGAnACKbvc8jyUpe-I9xY"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ch-financial-transparency",
    "country": "Switzerland",
    "topic": "Tax transparency",
    "title": "A financial centre adopts automatic tax-information exchange",
    "thesis": "What changed in financial confidentiality, and what remains outside the exchange framework?",
    "facts": "The State Secretariat for International Finance describes the global exchange standard and Swiss legal framework; Fedlex records the multilateral agreement's commencement. Prior research summary (not independently rechecked): Switzerland introduced the legal framework for automatic exchange of financial account information in January 2017. The system shares relevant information with participating jurisdictions to combat cross-border tax evasion.",
    "context": "Do not infer that all banking secrecy ended or that domestic accounts are automatically disclosed. Obtain domestic confidentiality rules and independent historical evidence before stronger comparisons. Editorial disposition (5 December 2026): Check commencement and exchange scope; no claim all secrecy ended. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "State Secretariat for International Finance",
        "url": "https://www.sif.admin.ch/en/automatic-exchange-information-aeoi"
      },
      {
        "publisher": "Fedlex",
        "url": "https://www.fedlex.admin.ch/eli/cc/2016/759/de?version=20251231"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ch-nuclear-energy-referendum",
    "country": "Switzerland",
    "topic": "Energy policy",
    "title": "A nuclear policy revisited through direct democracy",
    "thesis": "How can long-term energy policy adapt while preserving democratic oversight?",
    "facts": "The Federal Office of Energy describes the 2017 energy strategy and ban; the Federal Chancellery announcement confirms the October 2026 qualification of the referendum against the June amendment. Prior research summary (not independently rechecked): Swiss voters accepted the revised energy legislation in 2017, including a ban on new nuclear power plants. Parliament adopted a further nuclear energy law amendment in June 2026, and a referendum against it qualified in October.",
    "context": "The amendment and referendum qualification do not establish that the ban has already ended. Policy change is not necessarily contradiction; verify subsequent vote and effective law before publication. Editorial disposition (5 December 2026): Verify amendment and qualification chronology; no assertion ban already ended. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Federal Office of Energy",
        "url": "https://www.bfe.admin.ch/en/nuclear-energy"
      },
      {
        "publisher": "Federal Office of Energy legal changes",
        "url": "https://www.bfe.admin.ch/en/changes-in-the-law-on-nuclear-energy"
      },
      {
        "publisher": "Federal Chancellery announcement",
        "url": "https://www.bj.admin.ch/de/newnsb/bsKoQvVIYqjx"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-broadband-coordination",
    "country": "United States",
    "topic": "Digital infrastructure",
    "title": "More funding, fragmented delivery",
    "thesis": "How can agencies coordinate broadband funding without duplicating programmes or leaving communities underserved?",
    "facts": "GAO identified overlapping program purposes in 2022 and reported in July 2026 that coordination recommendations had not been fully addressed.",
    "context": "Different programs serve different populations and purposes; overlap alone does not demonstrate waste. Editorial disposition (5 December 2026): Check program/agency counts and 2026 recommendations; overlap not waste. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-22-104611"
      },
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-26-109297"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-office-utilization",
    "country": "United States",
    "topic": "Public property",
    "title": "Office capacity and actual occupancy",
    "thesis": "How should federal agencies adjust office capacity when measured occupancy differs from available space?",
    "facts": "GAO documented underutilization of headquarters buildings in 2023 and identified gaps in occupancy reporting in 2026.",
    "context": "Security, location, lease obligations and changing staffing needs may constrain consolidation. Editorial disposition (5 December 2026): Verify report dates and measurement scope; no universal underutilization conclusion. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-24-107006"
      },
      {
        "publisher": "GAO",
        "url": "https://files.gao.gov/reports/GAO-27-108503/index.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-flood-insurance-finance",
    "country": "United States",
    "topic": "Insurance",
    "title": "Affordable insurance and financial sustainability",
    "thesis": "How can flood insurance remain affordable while premiums and financing reflect long-term risk?",
    "facts": "CBO describes subsidized historical premiums, accumulated debt and the cancellation of $16 billion of debt in 2017.",
    "context": "Affordability and broad insurance participation are distinct objectives from actuarial pricing; historical debt does not measure current annual losses. Editorial disposition (5 December 2026): Saved prior receipt establishes research disposition only; verify $23bn and March 2026 date before scoring accuracy. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "CBO",
        "url": "https://www.cbo.gov/publication/62839"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-payment-accuracy",
    "country": "United States",
    "topic": "Public expenditure",
    "title": "Payment controls and persistent errors",
    "thesis": "How can payment accuracy improve without obstructing legitimate access?",
    "facts": "GAO reported estimates from 16 agencies covering 68 programs; some federal programs were not included.",
    "context": "Improper payments can include underpayments, overpayments and eligibility or documentation errors. Reported estimates do not establish recoverable savings. Editorial disposition (5 December 2026): Verify $162bn and reporting scope; error estimate not fraud. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-25-107753"
      },
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-25-108172"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-aviation-modernization",
    "country": "United States",
    "topic": "Infrastructure",
    "title": "Safe aviation and aging technology",
    "thesis": "How can modernization proceed quickly without compromising operational continuity?",
    "facts": "The earlier FAA assessment classified another 54 systems as potentially unsustainable. GAO's 2026 review recommended reliable lifecycle cost estimates and integrated scheduling.",
    "context": "Sustainability ratings do not mean every system is immediately unsafe. Replacement must preserve service continuity. Editorial disposition (5 December 2026): Verify 51/138 and additional 54 systems; sustainability not immediate safety finding. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-24-107001"
      },
      {
        "publisher": "GAO",
        "url": "https://files.gao.gov/reports/GAO-26-107992/index.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-water-capital-needs",
    "country": "United States",
    "topic": "Water infrastructure",
    "title": "Reliable drinking water and long-term investment needs",
    "thesis": "How should infrastructure investment costs be shared across generations and levels of government?",
    "facts": "EPA's seventh survey estimates capital requirements for distribution, treatment, storage and other assets; survey findings inform allocation of revolving-fund grants.",
    "context": "Funding can come from utilities, local and state sources and federal assistance. Estimated capital need is not equivalent to a funding shortfall. Editorial disposition (5 December 2026): Verify $625bn survey scope and horizon; capital need not federal shortfall. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "EPA",
        "url": "https://www.epa.gov/dwsrf/epas-7th-drinking-water-infrastructure-needs-survey-and-assessment"
      },
      {
        "publisher": "EPA",
        "url": "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1018AL5.TXT"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-food-oversight",
    "country": "United States",
    "topic": "Consumer protection",
    "title": "One food supply, many regulators",
    "thesis": "How can specialized oversight coexist with coordinated national food-safety governance?",
    "facts": "A 2017 GAO report recommended a national food-safety strategy; its recommendation status remained open as of February 2026.",
    "context": "Specialized regulators can contribute expertise. Multiple agencies alone do not prove unsafe food or unnecessary duplication. Editorial disposition (5 December 2026): Check 15 agencies and 30 laws; open recommendation dated. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-17-74"
      },
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-25-107606"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-disaster-recovery-coordination",
    "country": "United States",
    "topic": "Disaster recovery",
    "title": "Emergency assistance and fragmented administration",
    "thesis": "How can specialized recovery assistance become easier for survivors to navigate?",
    "facts": "GAO's 2022 and 2025 reports describe fragmented recovery arrangements and options for better coordination and consolidation.",
    "context": "Different assistance programs address distinct needs and statutory obligations. Fragmentation does not establish that all assistance fails. Editorial disposition (5 December 2026): Check both GAO reviews; fragmented administration not universal failure. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-23-104956"
      },
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-25-108216"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-college-aid-transparency",
    "country": "United States",
    "topic": "Education",
    "title": "Financial aid and uncertain college costs",
    "thesis": "How can financial aid communication support informed affordability decisions?",
    "facts": "GAO reviewed financial aid offers and identified inconsistent treatment of grants, loans and costs.",
    "context": "The estimate concerns aid offers examined in the historical study, not every current college or intentional deception. Editorial disposition (5 December 2026): Prior receipt retained; 91% estimate needs direct study passage and sample definition. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-23-104708"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-disability-employment-coordination",
    "country": "United States",
    "topic": "Employment accessibility",
    "title": "Employment support across separate funding systems",
    "thesis": "How can separate funding systems support continuity of employment services?",
    "facts": "GAO examined provider experiences and state coordination of employment services under the two programs.",
    "context": "The programs have different statutory purposes; selected provider experiences cannot establish nationwide failure. Editorial disposition (5 December 2026): Check provider sample and report scope; no nationwide failure inferred. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-26-107741"
      },
      {
        "publisher": "GAO",
        "url": "https://files.gao.gov/reports/GAO-26-107473/index.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-veterans-rural-access",
    "country": "United States",
    "topic": "Rural healthcare",
    "title": "Healthcare coverage and physical access",
    "thesis": "How can health systems measure practical access rather than merely service availability?",
    "facts": "GAO examined VA efforts including mobile units and transportation and recommended better reporting. Separate work identified insufficient information on rural veterans' use of mileage reimbursement.",
    "context": "Geographic access varies; the findings do not establish that all rural veterans lack care. Editorial disposition (5 December 2026): Verify 9 of 52 and definition of active units; distinguish access barriers from absence of care. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-24-107559"
      },
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-24-106816"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-veterans-telehealth-utilization",
    "country": "United States",
    "topic": "Digital healthcare",
    "title": "Digital access points and limited use",
    "thesis": "How can digital health programs measure whether dedicated facilities reach intended users?",
    "facts": "The program provides private spaces with internet connectivity for veterans who cannot easily use video care at home.",
    "context": "The finding concerns this specific access-point initiative, not the overall effectiveness of VA telehealth. Low utilization alone does not establish its cause. Editorial disposition (5 December 2026): Verify 14/24 and observation years; no inference about overall telehealth performance. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-24-106743"
      },
      {
        "publisher": "GAO",
        "url": "https://files.gao.gov/reports/GAO-25-107239/index.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-veterans-pacific-access",
    "country": "United States",
    "topic": "Overseas healthcare",
    "title": "Military service and geographic benefit barriers",
    "thesis": "How should overseas veterans' healthcare access be balanced with practical delivery constraints?",
    "facts": "Congress authorized expanded services and travel reimbursement in 2024; GAO reported that VA reconsidered its initial decision not to exercise the authority and was pursuing selected services in August 2026 without a stated timetable.",
    "context": "The authority is discretionary, eligibility varies and cross-border delivery entails logistical and equity considerations. Partial implementation is not equivalent to statutory noncompliance.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-26-109152"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-tax-collection-gap",
    "country": "United States",
    "topic": "Tax administration",
    "title": "Tax obligations and timely collection",
    "thesis": "How can collection improve while preserving taxpayer rights?",
    "facts": "The IRS projection published in 2024 was also discussed in GAO's 2025 high-risk review.",
    "context": "The gross gap includes late payments and different forms of noncompliance; it is not entirely fraud or recoverable revenue. Editorial disposition (5 December 2026): Verify $696bn projection and tax year; gross gap not fraud. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "IRS",
        "url": "https://www.irs.gov/statistics/irs-the-tax-gap"
      },
      {
        "publisher": "GAO",
        "url": "https://files.gao.gov/reports/GAO-25-107743/index.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-consumer-fraud-losses",
    "country": "United States",
    "topic": "Consumer protection",
    "title": "Consumer safeguards and rising reported losses",
    "thesis": "How can consumer safeguards adapt to changing fraud risks?",
    "facts": "The FTC released its 2025 figures in June 2026; its 2024 release documented $12.5 billion in reported losses.",
    "context": "Complaint totals are not comprehensive prevalence estimates; reporting behavior may change and trends alone do not measure regulatory effectiveness. Editorial disposition (5 December 2026): Check 2025 complaint totals and impersonation subset; reported losses not prevalence. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "FTC",
        "url": "https://www.ftc.gov/news-events/news/press-releases/2026/06/ftc-data-show-people-reported-losing-3-point-5-billion-imposter-scams-2025"
      },
      {
        "publisher": "FTC",
        "url": "https://www.ftc.gov/news-events/news/press-releases/2025/03/new-ftc-data-show-big-jump-reported-losses-fraud-125-billion-2024"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-productivity-compensation",
    "country": "United States",
    "topic": "Labour economics",
    "title": "Productivity growth and compensation growth",
    "thesis": "How should productivity gains be evaluated alongside workers' purchasing power?",
    "facts": "A 2017 BLS analysis decomposes the divergence into changes in labour income share and differences between consumer and output price deflators.",
    "context": "Compensation includes benefits as well as wages; measurement choices and sector composition matter. The historical analysis does not establish a current numerical gap.",
    "sources": [
      {
        "publisher": "BLS",
        "url": "https://www.bls.gov/opub/btn/volume-6/understanding-the-labor-productivity-and-compensation-gap.htm"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-retirement-benefit-access",
    "country": "United States",
    "topic": "Retirement security",
    "title": "Retirement benefits and uneven access",
    "thesis": "How does a shift in retirement plan design redistribute responsibility for retirement security?",
    "facts": "CRS analysis published July 24, 2026, using BLS data, identifies increased defined contribution access and decreased defined benefit access.",
    "context": "Access differs from participation and adequacy; workers may have other savings or Social Security benefits.",
    "sources": [
      {
        "publisher": "CRS (archived copy)",
        "url": "https://www.everycrsreport.com/reports/IF13274.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-tipped-wage-floor",
    "country": "United States",
    "topic": "Labour standards",
    "title": "Minimum wage and tip credits",
    "thesis": "How can minimum compensation be ensured when part of earnings depends on customers?",
    "facts": "The Department of Labor explains the conditions for the federal tip credit, including retention of tips subject to lawful pooling arrangements.",
    "context": "State rules may provide greater protections; the direct wage is not the legally required total compensation floor. The rule alone does not demonstrate violations.",
    "sources": [
      {
        "publisher": "Department of Labor",
        "url": "https://www.dol.gov/agencies/whd/minimum-wage/faq"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-chips-milestone-accountability",
    "country": "United States",
    "topic": "Corporate subsidies",
    "title": "Public investment and contractual flexibility",
    "thesis": "How should public investment agreements balance flexibility and accountability?",
    "facts": "GAO reports 49 projects across 24 companies as of July 2026 and distinguishes anticipated dates, contractual due dates and potential clawback dates.",
    "context": "A revised anticipated date is not necessarily a breach; project changes can accelerate other capacity. Funding awards are not equivalent to delivered production. Editorial disposition (5 December 2026): Verify 49 projects and deadline dates; anticipated slips not breach. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-26-109121"
      },
      {
        "publisher": "GAO",
        "url": "https://files.gao.gov/reports/GAO-26-107882/index.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-grocery-purchasing-power",
    "country": "United States",
    "topic": "Market concentration",
    "title": "Supply shortages and unequal purchasing power",
    "thesis": "How can supply contracts support reliability without unduly disadvantaging smaller competitors?",
    "facts": "The FTC examined supply disruptions and purchasing practices, including contractual delivery penalties.",
    "context": "Contractual service standards can improve reliability; the study does not establish that every large retailer acted unlawfully.",
    "sources": [
      {
        "publisher": "FTC",
        "url": "https://search.ftc.gov/news-events/news/press-releases/2024/03/ftc-releases-report-grocery-supply-chain-disruptions"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-securities-enforcement-remedies",
    "country": "United States",
    "topic": "Corporate accountability",
    "title": "Enforcement orders and actual recovery",
    "thesis": "Which measures best capture the effectiveness of securities enforcement?",
    "facts": "The SEC's November 2024 annual enforcement announcement reports actions filed and financial remedies ordered.",
    "context": "The size of remedies may reflect a few large cases; it cannot alone measure deterrence, collection or market-wide misconduct.",
    "sources": [
      {
        "publisher": "SEC",
        "url": "https://www.sec.gov/newsroom/press-releases/2024-186"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-airline-merger-competition",
    "country": "United States",
    "topic": "Competition",
    "title": "Airline consolidation and consumer choice",
    "thesis": "How should merger review weigh potential efficiencies against competition risks?",
    "facts": "The Justice Department challenged the acquisition under antitrust law; the district court enjoined the transaction following trial.",
    "context": "Mergers may offer operational efficiencies, but the court assessed competition effects in this transaction. The ruling does not establish that all airline mergers harm consumers. Editorial disposition (5 December 2026): Verify transaction value, injunction and termination; no universal merger inference. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "DOJ case docket",
        "url": "https://www.justice.gov/atr/case/us-and-plaintiff-states-v-jetblue-airways-corporation-and-spirit-airlines-inc"
      },
      {
        "publisher": "DOJ",
        "url": "https://www.justice.gov/archives/opa/pr/justice-department-statements-jetblue-terminating-acquisition-spirit-airlines"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-chips-research-delivery",
    "country": "United States",
    "topic": "Industrial research",
    "title": "Manufacturing progress and research delivery",
    "thesis": "How can industrial policy sustain both manufacturing capacity and long-term innovation?",
    "facts": "GAO identified cancellations representing $7.8 billion of $11 billion appropriated for research and development and reported that Commerce lacked a full implementation plan at the time of review.",
    "context": "Cancellation of awards is not equivalent to loss of all appropriated funds. A revised research approach could deliver results later; the finding is time-bound.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-26-109121"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-housing-credit-oversight",
    "country": "United States",
    "topic": "Housing",
    "title": "Affordable housing and cost oversight",
    "thesis": "How can housing incentives be evaluated against comparable project costs?",
    "facts": "GAO reviewed earlier work on 1,849 projects and noted substantial variation in development costs.",
    "context": "Location, construction type and project characteristics explain some variation; high costs alone do not prove waste. Editorial disposition (5 December 2026): Verify sample and cost oversight finding; variation not waste. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-18-637"
      },
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-24-107064"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-crop-insurance-income",
    "country": "United States",
    "topic": "Agriculture",
    "title": "Risk protection and subsidy targeting",
    "thesis": "How should insurance assistance balance broad participation and income targeting?",
    "facts": "GAO's 2015 analysis examined 2009–2013 data; its recommendation remained open as of February 2026.",
    "context": "Historical estimates do not establish future savings; participation and risk pooling may respond to subsidy changes.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-15-356"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-hospital-price-data",
    "country": "United States",
    "topic": "Healthcare pricing",
    "title": "Published prices and usable comparisons",
    "thesis": "What makes price transparency useful in actual healthcare decisions?",
    "facts": "CMS requires machine-readable information and consumer-friendly displays and has subsequently updated its requirements.",
    "context": "Posted prices may differ from patient-specific out-of-pocket costs; the 2024 findings do not establish current noncompliance by every hospital. Editorial disposition (5 December 2026): Check rule dates and GAO recommendation; posted prices not patient costs. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "CMS",
        "url": "https://www.cms.gov/priorities/key-initiatives/hospital-price-transparency"
      },
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-25-106995"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-well-reclamation-bonds",
    "country": "United States",
    "topic": "Environmental accountability",
    "title": "Resource extraction and cleanup liabilities",
    "thesis": "How can financial assurance reflect the eventual cost of environmental restoration?",
    "facts": "BLM identified 89 additional wells between July 2017 and April 2019 for which it would be responsible for cleanup because bonds were insufficient.",
    "context": "The findings concern historical bonding arrangements; they do not establish current bond adequacy or liability for every operator.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-19-615"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-procurement-competition",
    "country": "United States",
    "topic": "Procurement",
    "title": "Competitive purchasing and contracting exceptions",
    "thesis": "How can procurement oversight distinguish justified exceptions from avoidable restrictions on competition?",
    "facts": "GAO analysis of procurement data reported rates of 84% for civilian agencies and about 53% for defense agencies.",
    "context": "Noncompetitive procurement may be lawful and justified by technical requirements or market conditions; the rate alone does not demonstrate waste.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://files.gao.gov/multimedia/Federal_Government_Contracting/index.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-bank-systemic-exception",
    "country": "United States",
    "topic": "Financial regulation",
    "title": "Deposit insurance limits and systemic stability",
    "thesis": "How can emergency stabilization preserve incentives for prudent banking?",
    "facts": "GAO examined the decision and its possible effects on financial stability and future risk incentives.",
    "context": "The exception protected depositors, not necessarily shareholders; the statutory assessment is distinct from direct taxpayer financing. Editorial disposition (5 December 2026): Verify statutory assessment and scope; depositors distinguished from shareholders. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-25-107023"
      },
      {
        "publisher": "Federal Reserve",
        "url": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20230312b.htm"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "us-multiemployer-pension-assistance",
    "country": "United States",
    "topic": "Pension insolvency",
    "title": "Private pension promises and public assistance",
    "thesis": "How should pension protection balance benefit security and responsibility for funding shortfalls?",
    "facts": "PBGC describes eligibility and calculation of special financial assistance under ERISA section 4262.",
    "context": "Assistance applies to eligible plans, not all corporate insolvencies; projected funding does not guarantee outcomes indefinitely. Editorial disposition (5 December 2026): Verify statutory program horizon and eligibility; not indefinite guarantee. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "PBGC",
        "url": "https://www.pbgc.gov/employers-practitioners/multiemployer/sfa"
      },
      {
        "publisher": "PBGC",
        "url": "https://www.pbgc.gov/arp-sfa/faqs"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-primary-care-access",
    "country": "France",
    "topic": "Healthcare access",
    "title": "Universal coverage and local access",
    "thesis": "How can universal health coverage translate into timely access to primary-care professionals across French regions?",
    "facts": "The audit describes geographical barriers affecting access to general practitioners and other first-contact health professionals.",
    "context": "Insurance coverage and physical availability are separate dimensions; regional conditions vary.",
    "sources": [
      {
        "publisher": "Cour des comptes",
        "url": "https://www.ccomptes.fr/fr/publications/organisation-territoriale-des-soins-de-premier-recours"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-renovation-measured-savings",
    "country": "France",
    "topic": "Energy efficiency",
    "title": "Renovation subsidies and actual energy savings",
    "thesis": "How should renovation subsidies be evaluated when estimated energy savings differ from actual household consumption?",
    "facts": "Approximately 241,000 dwellings benefited from completed files; the statistical service distinguishes conventional energy estimates from realised savings.",
    "context": "Occupant behaviour, installation quality and weather affect actual consumption; theoretical estimates remain useful for comparing measures.",
    "sources": [
      {
        "publisher": "SDES",
        "url": "https://www.statistiques.developpement-durable.gouv.fr/les-renovations-energetiques-par-geste-aidees-par-maprimerenov-en-2024"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-apprenticeship-controls",
    "country": "France",
    "topic": "Vocational training",
    "title": "Apprenticeship support and financial controls",
    "thesis": "How can apprenticeship support expand participation while maintaining proportionate controls against misuse?",
    "facts": "The audit identifies weaknesses in prevention, detection and treatment of abuse across a system involving training finance and employer assistance.",
    "context": "Apprenticeship support can improve access to employment; risk exposure does not demonstrate that funds were actually misused.",
    "sources": [
      {
        "publisher": "Cour des comptes",
        "url": "https://www.ccomptes.fr/fr/publications/les-abus-et-les-fraudes-aux-aides-lapprentissage"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-civil-justice-delays",
    "country": "France",
    "topic": "Justice",
    "title": "Faster justice and persistent case delays",
    "thesis": "How can French civil courts reduce lengthy proceedings without compromising procedural safeguards?",
    "facts": "The report identifies average durations of 18.9 months for divorce and 17.7 months for social litigation in 2024.",
    "context": "Case complexity and procedural safeguards affect duration; aggregate improvement may coexist with category-specific delays.",
    "sources": [
      {
        "publisher": "Sénat",
        "url": "https://www.senat.fr/rap/l25-139-317/l25-139-317_mono.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-electricity-fossil-imports",
    "country": "France",
    "topic": "Energy security",
    "title": "Electricity abundance and fossil import dependence",
    "thesis": "How can domestic electricity production reduce dependence in transport, heating and industry?",
    "facts": "RTE attributes the export balance to recovering nuclear output, strong hydroelectric production, renewable growth and relatively low demand. Net electricity exports rose to 92.3 TWh in 2025.",
    "context": "Electricity volumes and fossil import expenditure measure different things; electrification also requires infrastructure and investment. Editorial disposition (5 December 2026): Verify 89 TWh and fossil import cost; different measures not directly comparable. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "RTE",
        "url": "https://analysesetdonnees.rte-france.com/bilan-electrique-2024/synthese"
      },
      {
        "publisher": "RTE",
        "url": "https://analysesetdonnees.rte-france.com/bilan-electrique-2025/echanges"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-training-procurement-target",
    "country": "France",
    "topic": "Public procurement",
    "title": "Central purchasing and limited adoption",
    "thesis": "When does centralised purchasing create greater value than local purchasing?",
    "facts": "The audit reports that the state employee training budget increased by 70% between 2018 and 2025 and recommends focusing shared contracts on needs with substantial savings potential.",
    "context": "A low adoption rate is not proof of waste; decentralised purchasing can be suitable for specialised training needs.",
    "sources": [
      {
        "publisher": "Cour des comptes",
        "url": "https://www.ccomptes.fr/fr/publications/les-marches-interministeriels-de-formation-des-agents-de-letat-un-usage-recentrer"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-business-aid-inventory",
    "country": "France",
    "topic": "Corporate subsidies",
    "title": "Business support and incomplete oversight",
    "thesis": "How can public authorities evaluate business support without a consistent inventory?",
    "facts": "The inquiry reported that the existing inventory was insufficient for comprehensive assessment and recommended annual statistical reporting by firm size. Schemes differ in funding source and purpose.",
    "context": "A count of schemes is not a measure of expenditure or inefficiency; cofinancing and differing definitions complicate aggregation. Editorial disposition (5 December 2026): Verify inventory count/date; schemes not expenditure. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Sénat",
        "url": "https://www.senat.fr/rap/r24-808-1/r24-808-120.html"
      },
      {
        "publisher": "Sénat",
        "url": "https://www.senat.fr/rap/r24-808-1/r24-808-117.html"
      },
      {
        "publisher": "Sénat",
        "url": "https://www.senat.fr/salle-de-presse/dernieres-conferences-de-presse/page-de-detail-2024-2025/aides-publiques-conclusions-de-la-commission-denquete-5548.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-irrigation-water-security",
    "country": "France",
    "topic": "Agricultural policy",
    "title": "Irrigation security and finite water resources",
    "thesis": "How can agricultural water security be reconciled with sustainable withdrawals?",
    "facts": "The audit contrasts supply-security investments with demand reduction and identifies water governance difficulties. The Nouvelle-Aquitaine review discusses agricultural water needs in the Adour-Garonne basin.",
    "context": "Storage and irrigation can improve resilience under appropriate conditions; the national historical statistic does not establish local effects of individual projects. Editorial disposition (5 December 2026): Verify 14% period comparison and funding recommendation. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Cour des comptes",
        "url": "https://ccomptes.fr/fr/publications/la-gestion-quantitative-de-leau-en-periode-de-changement-climatique"
      },
      {
        "publisher": "CRC Nouvelle-Aquitaine",
        "url": "https://ccomptes.fr/fr/publications/la-gestion-quantitative-de-leau-en-periode-de-changement-climatique-0"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-medicine-supply-resilience",
    "country": "France",
    "topic": "Health sovereignty",
    "title": "Access to medicines and supply interruptions",
    "thesis": "How can medicine supply resilience be improved while maintaining affordability?",
    "facts": "The Court's September 2025 publication discusses persistent supply difficulties, notably for anti-infective and cardiovascular medicines, and the public response.",
    "context": "Notifications include risks and actual shortages; they do not count unique medicines or affected patients and can be influenced by reporting practices.",
    "sources": [
      {
        "publisher": "Cour des comptes",
        "url": "https://www.ccomptes.fr/fr/publications/le-bon-usage-des-produits-de-sante"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-deforestation-progress",
    "country": "Brazil",
    "topic": "Forest conservation",
    "title": "Falling deforestation and the remaining conservation challenge",
    "thesis": "How can conservation progress be sustained while remaining vegetation loss is addressed?",
    "facts": "The October 2026 government release compares 3,335 square kilometres with the consolidated 2025 figure of 5,731, a reduction of 41.8%. The environment ministry also restated its 2030 zero-deforestation objective in November 2026, using a different 2025 baseline of 5,796 square kilometres.",
    "context": "The two published 2025 baselines require reconciliation before final certification. The monitoring year is August to July and excludes subsequent fires; a reduction is not proof of any single policy's causal effect. Editorial disposition (5 December 2026): Reconcile different official baselines; preserve dated series. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "INPE",
        "url": "https://www.gov.br/inpe/pt-br/assuntos/ultimas-noticias/sistema-do-inpe-aponta-5-731-km2-de-desmatamento-na-amazonia-em-2025"
      },
      {
        "publisher": "SECOM",
        "url": "https://www.gov.br/secom/pt-br/acompanhe-a-secom/noticias/2026/10/brasil-alcanca-menores-taxas-de-desmatamento-da-serie-historica-na-amazonia-e-no-cerrado"
      },
      {
        "publisher": "Environment Ministry",
        "url": "https://www.gov.br/mma/pt-br/noticias/brasil-apresenta-na-cop31-acoes-para-alcancar-meta-de-desmatamento-zero-ate-2030"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-exports-food-security",
    "country": "Brazil",
    "topic": "Food security",
    "title": "Agricultural exports and household food access",
    "thesis": "How can export competitiveness coexist with improvements in household food access?",
    "facts": "The Agriculture Ministry reports US$164.3 billion of agribusiness exports in 2024 and US$169.2 billion in 2025. IBGE reports 2.2 million fewer food-insecure households in 2024 than 2023. A separate municipal survey identifies gaps in local food-security administration.",
    "context": "Export value is not domestic food availability; food access depends on income, distribution and prices. The comparison does not imply exports cause hunger. Editorial disposition (5 December 2026): Verify export and household figures; no causal link. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Agriculture Ministry",
        "url": "https://www.gov.br/agricultura/pt-br/assuntos/noticias/2026/agronegocio-brasileiro-fecha-2025-com-recorde-em-exportacoes-de-us-169-bilhoes-e-superavit-de-us-149-07-bilhoes"
      },
      {
        "publisher": "IBGE",
        "url": "https://agenciadenoticias.ibge.gov.br/agencia-detalhe-de-midia.html?catid=2103&id=8382&view=mediaibge"
      },
      {
        "publisher": "IBGE",
        "url": "https://agenciadenoticias.ibge.gov.br/en/agencia-news/2184-news-agency/news/45011-nearly-half-of-municipalities-did-not-have-any-food-and-nutritional-security-management-body-in-2024"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-regional-income-disparity",
    "country": "Brazil",
    "topic": "Regional development",
    "title": "National income and regional disparities",
    "thesis": "How should national development be assessed when regional household incomes differ substantially?",
    "facts": "The cited IBGE series records nominal monthly household income per person of R$2,069 nationally, R$1,077 in Maranhão and R$3,444 in the Federal District for 2024. The earlier preview cites a separate 2025 series: R$2,316, R$1,219 and R$4,538 respectively. Both vintages are retained as research figures, not independently reconciled in this pass.",
    "context": "Regional price levels and household composition differ. Nominal averages do not directly measure real purchasing power or individual earnings, and do not establish the impact of specific policies. Editorial disposition (5 December 2026): Main facts 2024, preview 2025; reconcile source vintages. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "IBGE",
        "url": "https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/45942-ibge-divulga-rendimento-domiciliar-per-capita-2025-para-brasil-e-unidades-da-federacao"
      },
      {
        "publisher": "IBGE",
        "url": "https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/42761-ibge-divulga-rendimento-domiciliar-per-capita-2024-para-brasil-e-unidades-da-federacao"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-irrigation-water-demand",
    "country": "Brazil",
    "topic": "Water management",
    "title": "Agricultural resilience and competing water uses",
    "thesis": "How can irrigation expansion be reconciled with multiple uses of limited water resources?",
    "facts": "The 2021 atlas classified 5.3 million hectares as using water from natural sources and 2.9 million as using reused water in fertigation. The atlas website identifies irrigation as accounting for 46% of withdrawals and 67% of consumption; the reference year for those shares needs confirmation.",
    "context": "Equipped area is not necessarily irrigated area at a given moment. Withdrawal differs from consumption; regional availability and efficiency matter. The historical atlas is not a current estimate. Editorial disposition (5 December 2026): Verify atlas shares and reference year; stock of equipped area not actual use. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "ANA",
        "url": "https://www.gov.br/ana/pt-br/assuntos/noticias-e-eventos/noticias/atlas-irrigacao-atualiza-area-irrigada-total-no-brasil-em-8-2-milhoes-de-hectares/"
      },
      {
        "publisher": "ANA",
        "url": "https://www.ana.gov.br/atlasirrigacao/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "br-public-works-suspension",
    "country": "Brazil",
    "topic": "Public infrastructure",
    "title": "Infrastructure commitments and suspended projects",
    "thesis": "How can infrastructure oversight prioritize completed and usable projects?",
    "facts": "TCU's 2025 report records approximately 22% suspended in that cohort. Its risk register reports a broader monitored suspension share of 18.8% in 2026, but the cohorts and coverage may differ. Earlier audits identify fragmented portfolio management.",
    "context": "Suspension is not necessarily abandonment or fraud; funding, technical issues and procurement disputes can affect delivery. Do not compare the two percentages as a like-for-like trend without reconciling coverage. Editorial disposition (5 December 2026): Check cohort and counts; do not compare differing coverage. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "TCU",
        "url": "https://pesquisa.apps.tcu.gov.br/doc/acordao-completo/2451/2025/Plen%C3%A1rio"
      },
      {
        "publisher": "TCU",
        "url": "https://portal.tcu.gov.br/imprensa/noticias/metade-das-obras-financiadas-com-recursos-federais-estao-paradas"
      },
      {
        "publisher": "TCU",
        "url": "https://sites.tcu.gov.br/listadealtorisco/gestao_de_obras_paralisadas.html"
      },
      {
        "publisher": "TCU",
        "url": "https://sites.tcu.gov.br/relatorio-de-politicas/2024/13-auditoria-operacional-carteira-de-obras-paralizadas.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-employment-informality",
    "country": "Argentina",
    "topic": "Labour protection",
    "title": "Employment and incomplete formal protection",
    "thesis": "How can employment growth be accompanied by greater formal protection?",
    "facts": "INDEC's April 13, 2026 report records an informal employment rate of 42% in Q4 2024 and 43% in Q4 2025. It distinguishes informal employment from employment in unregistered enterprises.",
    "context": "The survey covers selected urban areas, not all Argentina. Informality is distinct from unemployment; the figures do not establish the effect of a specific reform. Editorial disposition (5 December 2026): Verify 18.6% formal sector figure; urban sample only. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "INDEC",
        "url": "https://www.indec.gob.ar/uploads/informesdeprensa/informalidad_laboral_eph_04_26798CEA49F8.pdf"
      },
      {
        "publisher": "INDEC methodology and series",
        "url": "https://www.indec.gob.ar/Nivel4/Tema/4/31/58"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-utility-network-access",
    "country": "Argentina",
    "topic": "Public infrastructure",
    "title": "Household water availability and incomplete utility networks",
    "thesis": "How should service access be measured beyond the presence of infrastructure?",
    "facts": "INDEC's survey of 31 urban agglomerations reports 65% access to network gas and 98% availability of water inside the dwelling, including non-network sources. Network access depends on both infrastructure and household connections.",
    "context": "Alternative water, sanitation and energy systems can provide adequate services. Network connection rates do not directly measure water quality, affordability or nationwide coverage. PDF page text retrieved; visual screenshot failed. Editorial disposition (5 December 2026): Prior PDF text receipt with screenshot failure; verify exact preview figures before full score. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "INDEC household living conditions report, pp. 8–10",
        "url": "https://www.indec.gob.ar/uploads/informesdeprensa/eph_indicadores_hogares_04_266C2447C938.pdf"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-industrial-capacity",
    "country": "Argentina",
    "topic": "Industrial development",
    "title": "Installed production capacity and actual utilisation",
    "thesis": "How can industrial policy distinguish productive investment from effective use of existing capacity?",
    "facts": "INDEC's official indexed September 2026 release reports manufacturing capacity utilisation of 60.1%, compared with 61.4% in September 2025. Its indicator measures the proportion of available industrial capacity used.",
    "context": "The dated PDF could not be opened; the figures match the official indexed release. Idle capacity may reflect demand, maintenance, sector structure or investment cycles, not necessarily policy failure.",
    "sources": [
      {
        "publisher": "INDEC",
        "url": "https://www.indec.gob.ar/Nivel4/Tema/3/6/15"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-fiscal-interest-burden",
    "country": "Argentina",
    "topic": "Public finances",
    "title": "Primary fiscal surplus and debt-service pressure",
    "thesis": "How does debt service affect the fiscal space created by a primary surplus?",
    "facts": "The Economy Ministry's January 16, 2026 release records a primary surplus of ARS 11,769,219 million, interest payments net of intra-public-sector amounts of ARS 10,315,400 million and a financial surplus of ARS 1,453,819 million.",
    "context": "The national public-sector cash result is not the consolidated general-government balance or a measure of debt sustainability. A positive balance does not alone establish service quality or the distribution of adjustment costs. Editorial disposition (5 December 2026): Saved receipt supports cash balance mapping; verify GDP percentages in preview against original passage. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Economy Ministry",
        "url": "https://www.argentina.gob.ar/node/489944"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ar-digital-device-access",
    "country": "Argentina",
    "topic": "Digital inclusion",
    "title": "Internet connectivity and access to computers",
    "thesis": "How can digital inclusion measure practical capability as well as connectivity?",
    "facts": "INDEC's Q4 2024 survey of 31 urban agglomerations reports 93.7% of households had internet access and 60.3% had access to a computer, including tablets. Among surveyed persons aged four or older, 89.7% used the internet.",
    "context": "Household access and individual use have different denominators. Smartphones can support many tasks; computer access is not a direct measure of digital literacy. These are historical urban survey results, not nationwide individual deprivation.",
    "sources": [
      {
        "publisher": "INDEC dated MAUTIC Q4 2024 report, page 3",
        "url": "https://www.indec.gob.ar/uploads/informesdeprensa/mautic_05_25FD0D0C4A71.pdf"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-water-functionality",
    "country": "India",
    "topic": "Rural water",
    "title": "Tap connections and reliable supply",
    "thesis": "How should rural water investment be judged by actual service reliability?",
    "facts": "The March 12 2026 ministry reply reports 87% received water in the preceding week, 84% received scheduled supply, and 80% received at least 55 litres per capita daily; functionality combines quantity, quality and regularity.",
    "context": "Surveyed villages are not a national connection-rate estimate; connection infrastructure and reliable service are separate measures.",
    "sources": [
      {
        "publisher": "Jal Shakti Ministry",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238852&lang=1&reg=3"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-women-work-quality",
    "country": "India",
    "topic": "Employment",
    "title": "Rising participation and employment quality",
    "thesis": "How can rising participation translate into secure and remunerated work?",
    "facts": "PLFS usual-status figures refer to persons aged 15 and above; UNFPA distinguishes participation from employment security and remuneration.",
    "context": "Self-employment is diverse and can be voluntary or productive; participation includes job seekers and does not itself measure earnings. Editorial disposition (5 December 2026): Verify participation series and UNFPA interpretation; self-employment heterogeneous. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Statistics Ministry",
        "url": "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2057970&lang=2&reg=48"
      },
      {
        "publisher": "UNFPA",
        "url": "https://india.unfpa.org/en/publications/analysis-gendered-pattern-labour-force-participation-india-trends-socio-economic"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-power-distribution-losses",
    "country": "India",
    "topic": "Electricity",
    "title": "Improved distribution and remaining losses",
    "thesis": "How should distribution reforms balance reliability and financial sustainability?",
    "facts": "A Ministry of Power parliamentary reply reports the national trend; the distribution reform scheme seeks financially sustainable utilities and reliable supply.",
    "context": "AT&C losses combine technical losses and commercial collection factors; they are not simply stolen electricity or physical energy loss, nor a direct reliability measure. Editorial disposition (5 December 2026): Verify series; commercial losses not physical losses alone. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Power Ministry",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2223710&lang=1&reg=3"
      },
      {
        "publisher": "Power Ministry",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238919&lang=1&reg=6"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-health-financing",
    "country": "India",
    "topic": "Healthcare",
    "title": "Public health financing and household expenditure",
    "thesis": "How can public financing reduce household financial risk beyond changes in expenditure shares?",
    "facts": "The May 27 2026 health accounts release reports government expenditure rising from 28.6% to 43.7% of total health spending over the longer period; pandemic-related public spending affected the intervening year.",
    "context": "Expenditure shares are not household-level catastrophic expenditure rates or measures of access; changes in the denominator matter. Editorial disposition (5 December 2026): Verify expenditure shares and pandemic-year comparison; not household risk rate. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Health Ministry",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2265816&lang=1&reg=1"
      },
      {
        "publisher": "Health Ministry",
        "url": "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2084188&lang=2&reg=48"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-groundwater-local-stress",
    "country": "India",
    "topic": "Water resources",
    "title": "National water availability and local over-extraction",
    "thesis": "How can groundwater management reflect local scarcity rather than national averages?",
    "facts": "The December 31 2024 release estimates annual extraction of 245.64 billion cubic metres and extractable resources of 406.19 billion cubic metres; safe units rose to 73.4% from 62.6% in 2017.",
    "context": "National averages conceal local aquifer conditions; assessment units differ in size and population. No individual agricultural policy causation is established.",
    "sources": [
      {
        "publisher": "Jal Shakti Ministry",
        "url": "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2089039&lang=2&reg=48"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-school-digital-access",
    "country": "India",
    "topic": "Education",
    "title": "Digital learning and school infrastructure",
    "thesis": "How can digital education investment be assessed by usable access and learning outcomes?",
    "facts": "The UDISE+ releases record intermediate 2024–25 figures of 63.5% for internet and 64.7% for computers.",
    "context": "Availability does not measure bandwidth, device adequacy, teaching quality or actual use; school-level shares are not student-level shares. Editorial disposition (5 December 2026): Verify 2025–26 school-level figures; availability not use. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Education Ministry",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2282141&lang=1&reg=48"
      },
      {
        "publisher": "Education Ministry",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2161543&lang=2&reg=3"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-clean-cooking-use",
    "country": "India",
    "topic": "Household energy",
    "title": "Clean cooking connections and sustained fuel use",
    "thesis": "How can clean cooking access translate into sustained affordable use?",
    "facts": "A December 2025 release reports approximately 103.5 million beneficiaries as of December 1 and 4.47 average refills in FY2024–25; additional connections were approved.",
    "context": "Refills do not directly establish exclusive LPG use or adequacy; household size and alternative fuels vary. A separate earlier release assigns 3.68 to FY2022–23, requiring baseline reconciliation. Editorial disposition (5 December 2026): Conflicting 3.68 baseline year requires reconciliation; no claim exclusive use. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Government backgrounder",
        "url": "https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=158838&lang=1&reg=5"
      },
      {
        "publisher": "Petroleum Ministry",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2208694&lang=1&reg=1"
      },
      {
        "publisher": "Petroleum Ministry",
        "url": "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2154132&lang=2&reg=48"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-grain-storage",
    "country": "India",
    "topic": "Food security",
    "title": "Food production and storage infrastructure",
    "thesis": "How can storage investment improve distribution and reduce avoidable losses?",
    "facts": "An official 2026 backgrounder reports completed godowns in 313 primary agricultural credit societies by July 2026, adding more than 180,000 tonnes of capacity.",
    "context": "Annual production is a flow and storage capacity a stock; they cannot be directly subtracted to calculate a shortage. Construction completion is not proof of utilisation or reduced losses. Editorial disposition (5 December 2026): Verify storage capacity and dates; flow and stock distinct. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Government backgrounder",
        "url": "https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155289&lang=2&reg=48"
      },
      {
        "publisher": "Cooperation Ministry",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2241928&lang=2&reg=48"
      },
      {
        "publisher": "Government backgrounder",
        "url": "https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159827&id=159827&lang=1&reg=48"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-urban-sewage-capacity",
    "country": "India",
    "topic": "Urban sanitation",
    "title": "Urban sewage generation and treatment capacity",
    "thesis": "How can urban sanitation investment close the gap between wastewater generation and effective treatment?",
    "facts": "The December 2022 government reply reproduces the CPCB estimates and describes measures supporting reuse of treated wastewater.",
    "context": "Installed capacity is not actual treated volume; decentralised systems and subsequent investments may change the picture. This is a historical national estimate, distinct from the existing Ganges mission investigation.",
    "sources": [
      {
        "publisher": "Government parliamentary reply",
        "url": "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1884892&lang=2&reg=48"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "in-road-safety-outcomes",
    "country": "India",
    "topic": "Transport safety",
    "title": "Road safety measures and recorded crashes",
    "thesis": "How can road safety progress be measured while accounting for changing traffic exposure?",
    "facts": "The October 2023 report release also records a 9.4% rise in fatalities and 15.3% rise in injuries relative to 2021; a July 2024 parliamentary reply describes safety measures.",
    "context": "Post-pandemic travel recovery, exposure, reporting and enforcement affect trends. Historical annual totals do not establish effectiveness of measures adopted later. Editorial disposition (5 December 2026): Verify accident series and dates; no causal inference about later measures. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Road Transport Ministry",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1973295&lang=2&noshow=1&reg=48"
      },
      {
        "publisher": "Road Transport Ministry",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2036268&lang=2&reg=48"
      },
      {
        "publisher": "Road Transport Ministry",
        "url": "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2042509&lang=2&reg=48"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-youth-employment",
    "country": "South Africa",
    "topic": "Employment",
    "title": "National unemployment and youth exclusion",
    "thesis": "How can labour-market access improve for new entrants?",
    "facts": "Stats SA also reported 40.6% for ages 25–34.",
    "context": "Age-specific unemployment rates exclude people outside the labour force; no causal attribution to individual policies. Editorial disposition (5 December 2026): Verify Q1 2026 rates and denominator; labour force not whole cohort. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Statistics South Africa",
        "url": "https://www.statssa.gov.za/?p=19526"
      },
      {
        "publisher": "Statistics South Africa",
        "url": "https://www.statssa.gov.za/?PPN=P0211&SCH=74511&page_id=1856"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-water-rural-access",
    "country": "South Africa",
    "topic": "Water services",
    "title": "Water infrastructure and safe service access",
    "thesis": "How can infrastructure investment close geographical service gaps?",
    "facts": "Stats SA distinguishes safely managed services from basic access; the 2025 household survey reports 87.4% of households with piped water access.",
    "context": "The measures and years differ; piped access is not equivalent to safely managed water. Editorial disposition (5 December 2026): Verify safely managed access definition and urban/rural estimates. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Statistics South Africa",
        "url": "https://www.statssa.gov.za/?p=18433"
      },
      {
        "publisher": "Statistics South Africa",
        "url": "https://www.statssa.gov.za/?PPN=P0318&SCH=74563&page_id=1856"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-water-revenue",
    "country": "South Africa",
    "topic": "Municipal utilities",
    "title": "Water provision and non-revenue water",
    "thesis": "How can utilities improve financial and physical water efficiency?",
    "facts": "The water department reported declining performance in its 2023 No Drop assessment.",
    "context": "Non-revenue water includes physical losses and commercial or authorized unbilled consumption; it is not solely leakage. Editorial disposition (5 December 2026): Verify historical series; non-revenue water not solely leakage. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "South African Government",
        "url": "https://www.gov.za/news/media-statements/water-and-sanitation-reviewing-water-and-sanitation-service-delivery"
      },
      {
        "publisher": "South African Government",
        "url": "https://www.gov.za/news/speeches/minister-pemmy-majodina-water-and-sanitation-plans-and-priorities-202425-05-aug-2024"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-wastewater-performance",
    "country": "South Africa",
    "topic": "Sanitation",
    "title": "Sanitation connections and treatment performance",
    "thesis": "How can sanitation improvements be accompanied by effective wastewater treatment?",
    "facts": "Water department Green Drop findings and Stats SA household survey describe different points in the sanitation service chain.",
    "context": "Household sanitation types and municipal treatment-system ratings have different denominators; not all households use sewer systems. Editorial disposition (5 December 2026): Check both dated Green Drop ratings and sanitation series; denominators distinct. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "South African Government",
        "url": "https://www.gov.za/news/media-statements/water-and-sanitation-reviewing-water-and-sanitation-service-delivery"
      },
      {
        "publisher": "Statistics South Africa",
        "url": "https://www.statssa.gov.za/?PPN=P0318&SCH=74563&page_id=1856"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-food-access",
    "country": "South Africa",
    "topic": "Food security",
    "title": "National food access and regional disparities",
    "thesis": "How should food-security programmes address local needs?",
    "facts": "Stats SA reports the national figure remained 4.2 percentage points above its 2019 level.",
    "context": "Self-reported adequacy is not a direct measure of calorie intake or agricultural output; regional sampling uncertainty matters.",
    "sources": [
      {
        "publisher": "Statistics South Africa",
        "url": "https://www.statssa.gov.za/?PPN=P0318&SCH=74563&page_id=1856"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-grant-reach",
    "country": "South Africa",
    "topic": "Social protection",
    "title": "Expanded grant coverage and persistent need",
    "thesis": "How can social protection be assessed alongside income security and employment?",
    "facts": "Stats SA attributes much of the increase to uptake of the COVID-19 social relief grant.",
    "context": "Grant receipt does not establish dependency or programme failure; eligibility and household composition matter.",
    "sources": [
      {
        "publisher": "Statistics South Africa",
        "url": "https://www.statssa.gov.za/?PPN=P0318&SCH=74563&page_id=1856"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-medical-aid-regions",
    "country": "South Africa",
    "topic": "Healthcare financing",
    "title": "Medical aid coverage and regional differences",
    "thesis": "How can healthcare access be assessed beyond insurance membership?",
    "facts": "Stats SA reports roughly ten million individuals covered.",
    "context": "Medical aid is not synonymous with access to healthcare; uninsured people may use public or privately paid services.",
    "sources": [
      {
        "publisher": "Statistics South Africa",
        "url": "https://www.statssa.gov.za/?PPN=P0318&SCH=74563&page_id=1856"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-supplier-payment",
    "country": "South Africa",
    "topic": "Procurement",
    "title": "Prompt payment rules and delayed invoices",
    "thesis": "How can public procurement support suppliers through reliable payment?",
    "facts": "National Treasury's 2021 statement describes monthly exception reporting and a centralized query channel; provincial Treasury also investigates delayed legitimate payments.",
    "context": "Disputed or invalid invoices differ from overdue valid invoices; the historical statement does not quantify current compliance. Editorial disposition (5 December 2026): Verify legal rule and monitoring mechanisms; valid invoices distinguished. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "South African Government",
        "url": "https://www.gov.za/news/media-statements/treasury-non-compliance-suppliers%E2%80%99-invoice-within-30-days-12-aug-2021"
      },
      {
        "publisher": "KwaZulu-Natal Treasury",
        "url": "https://www.kzntreasury.gov.za/Pages/ProgrammeThree.aspx"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-rail-recovery",
    "country": "South Africa",
    "topic": "Logistics",
    "title": "Rail recovery and freight targets",
    "thesis": "How can rail reform translate into sustained freight throughput?",
    "facts": "Government reporting indicates a 4.9% increase in volumes and approval of access for eleven private operators in March 2026.",
    "context": "A missed annual target can coexist with improvement; approved capacity is not actual freight transported. Editorial disposition (5 December 2026): Verify achieved volume, annual target and 2030 aspiration; capacity not throughput. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "South African Government",
        "url": "https://www.sanews.gov.za/south-africa/transnet-records-profit"
      },
      {
        "publisher": "South African Government",
        "url": "https://www.sanews.gov.za/index.php/south-africa/government-advances-safer-more-affordable-public-transport"
      },
      {
        "publisher": "South African Government",
        "url": "https://www.gov.za/news/speeches/minister-barbara-creecy-africa-rail-convention-08-jul-2026"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "za-financial-inclusion",
    "country": "South Africa",
    "topic": "Financial access",
    "title": "Digital access and uneven credit access",
    "thesis": "How can financial inclusion be assessed beyond digital connectivity?",
    "facts": "Stats SA gender financial inclusion analysis reports differing household patterns across access measures.",
    "context": "Household headship is not individual gender; credit cards are not the only credit instrument and lower use does not necessarily imply exclusion.",
    "sources": [
      {
        "publisher": "Statistics South Africa",
        "url": "https://www.statssa.gov.za/?p=18726"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-energy-price-efficiency",
    "country": "Hungary",
    "topic": "Energy affordability",
    "title": "Affordable energy and efficiency incentives",
    "thesis": "How can energy affordability coexist with incentives for renovation?",
    "facts": "The 2024 OECD survey cites research estimating about 65% of housing stock obsolete from an energy-efficiency perspective. Its 2026 survey acknowledges household protection from energy price shocks and recommends more targeted assistance.",
    "context": "The 65% estimate is historical, not a new survey; targeted transfers and price caps involve different distributional and administrative trade-offs. Price regulation is not the sole cause of inefficient buildings. Editorial disposition (5 December 2026): Verify OECD recommendations and historical housing estimate; avoid sole causation. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "OECD",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-hungary-2024_795451e5-en/full-report/component-8.html"
      },
      {
        "publisher": "OECD",
        "url": "https://doi.org/10.1787/1d93d51d-en"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-housing-subsidy-supply",
    "country": "Hungary",
    "topic": "Housing",
    "title": "Housing assistance and constrained supply",
    "thesis": "How can housing support improve affordability without amplifying supply shortages?",
    "facts": "The 2026 OECD survey identifies costly housing support and supply constraints; EU Council recommendations identify affordability pressures among tenants and vulnerable households.",
    "context": "This is a conditional economic mechanism and institutional assessment, not an isolated causal estimate of a particular subsidy. Beneficiaries can still experience substantial gains. Editorial disposition (5 December 2026): Verify institutional assessments; conditional mechanism not isolated effect. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "OECD",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-hungary-2026_1d93d51d-en/full-report/macroeconomic-developments-and-policy-challenges_0372e726.html"
      },
      {
        "publisher": "EU Council",
        "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ%3AC_202603930"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-education-mobility",
    "country": "Hungary",
    "topic": "Education",
    "title": "Educational opportunity and inherited disadvantage",
    "thesis": "How can education reduce the influence of inherited disadvantage?",
    "facts": "The 2024 and 2026 OECD surveys identify education as a mechanism affecting mobility and labour prospects; the 2026 survey recommends broader educational attainment.",
    "context": "Association does not prove a single policy caused inequality; family resources, school composition and local opportunities may contribute. Editorial disposition (5 December 2026): Verify attainment and background findings; association not causation. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "OECD",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-hungary-2026_1d93d51d-en/full-report/executive-summary_9d88ef37.html"
      },
      {
        "publisher": "OECD",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-hungary-2024_795451e5-en/full-report/component-3.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-healthcare-access-cost",
    "country": "Hungary",
    "topic": "Healthcare",
    "title": "Hungary's healthcare costs and workforce barriers",
    "thesis": "How can healthcare financing and workforce distribution improve practical access?",
    "facts": "The 2026 Commission country report identifies uneven access and persistent workforce shortages; EU Council recommendations highlight limited prevention and primary-care funding.",
    "context": "Direct expenditure differs from unmet need and catastrophic spending; workforce shortages vary by speciality and location. Institutional assessments do not establish failure of every service. Editorial disposition (5 December 2026): Verify Commission and Council assessments; avoid universal service failure. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "European Commission",
        "url": "https://economy-finance.ec.europa.eu/economic-surveillance-eu-member-states/country-pages/country-report-hungary_en"
      },
      {
        "publisher": "EU Council",
        "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ%3AC_202603930"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "hu-material-welfare",
    "country": "Hungary",
    "topic": "Living standards",
    "title": "Economic activity and household material welfare",
    "thesis": "How should economic progress be assessed alongside material living standards?",
    "facts": "The December 2025 Eurostat release compares actual individual consumption in purchasing power standards, including individually consumed services financed by government and nonprofit institutions.",
    "context": "The Hungarian 2024 data were provisional in that release; AIC is an average, not household income, inequality or a direct measure of policy effectiveness. Earlier June 2025 estimates placed Hungary 28% below the EU average. Editorial disposition (5 December 2026): Verify revised Eurostat 27% and provisional status; AIC not household income. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Eurostat December 2025",
        "url": "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20251217-3"
      },
      {
        "publisher": "Eurostat June 2025",
        "url": "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250618-1"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-childcare-capacity",
    "country": "Canada",
    "topic": "Childcare",
    "title": "Affordable childcare and availability",
    "thesis": "How can childcare affordability improvements be accompanied by sufficient capacity?",
    "facts": "Statistics Canada's 2026 study of 2024 childcare provision identifies affordability, available spaces, operating hours and quality as separate access barriers.",
    "context": "Centre waiting lists do not count unique children, and the historical survey does not establish that fee reductions caused capacity constraints. Full article opening failed; indexed official findings retained. Editorial disposition (5 December 2026): Indexed findings noted; check original survey denominators and waiting-list figures. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Statistics Canada",
        "url": "https://www150.statcan.gc.ca/n1/pub/36-28-0001/2026004/article/00001-eng.htm"
      },
      {
        "publisher": "Statistics Canada",
        "url": "https://www150.statcan.gc.ca/n1/en/pub/36-28-0001/2026004/article/00001-eng.htm"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-food-insecurity",
    "country": "Canada",
    "topic": "Social welfare",
    "title": "Poverty reduction and household food insecurity",
    "thesis": "How can poverty reduction be assessed alongside reliable household food access?",
    "facts": "The 2024 Canadian Income Survey release dated April 29 2026 reports about 9.8 million affected people, a decline of more than 360,000 from the preceding year. Food insecurity is an official poverty strategy indicator.",
    "context": "The measure concerns financially constrained food access, not agricultural output or individual calorie intake. Survey reference and interview years differ; the official survey-year labels are retained. Editorial disposition (5 December 2026): Verify survey year and proportions; distinguish financially constrained access. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Statistics Canada",
        "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/260429/dq260429a-eng.htm?HPA=1"
      },
      {
        "publisher": "Statistics Canada",
        "url": "https://www.statcan.gc.ca/en/topics-start/poverty"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-trade-corridor-results",
    "country": "Canada",
    "topic": "Infrastructure",
    "title": "Infrastructure investment and measurable outcomes",
    "thesis": "How can infrastructure funding be evaluated against measurable transport improvements?",
    "facts": "The Auditor General found that Transport Canada used evidence of transport bottlenecks to select projects. Its 2025–26 departmental reporting describes a shift towards completed projects and results measurement.",
    "context": "Incomplete measurement does not establish that projects failed; infrastructure outcomes can take years to materialize. The audit finding is historical. Editorial disposition (5 December 2026): Verify audit wording and half-project finding; incomplete measurement not failure. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Office of the Auditor General of Canada",
        "url": "https://www.canada.ca/en/auditor-general/media-room/2024-reports-2-to-4-of-the-auditor-general-of-canada-to-the-parliament-of-canadanational-trade-corridors-fund-was-well-designed-and-implemented-weaknesses-found-in-monitoring-and-reporting-on-results.html"
      },
      {
        "publisher": "Transport Canada",
        "url": "https://tc.canada.ca/en/corporate-services/transparency/corporate-management-reporting/departmental-results-reports-drr/2025-26-departmental-results-report/2025-26-details-transfer-payment-programs-over-5-million"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-first-nations-housing-delivery",
    "country": "Canada",
    "topic": "Housing services",
    "title": "Housing investment and persistent repair needs",
    "thesis": "How can housing funding better address the greatest documented needs?",
    "facts": "The Auditor General reported funding allocation did not prioritize the communities with greatest housing needs. A 2021 Assembly of First Nations estimate cited in the audit placed improvement needs at C$44 billion.",
    "context": "The estimated need and five-year spending are not directly comparable as a funding deficit. Construction and repairs benefited some households; geographic costs and funding constraints matter. Editorial disposition (5 December 2026): Verify audit totals and condition measures; needs and spend not directly subtractable. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Office of the Auditor General of Canada",
        "url": "https://www.canada.ca/en/auditor-general/media-room/2024-reports-2-to-4-of-the-auditor-general-of-canada-to-the-parliament-of-canada-federal-government-failing-to-improve-housing-conditions-for-first-nations-communities.html"
      },
      {
        "publisher": "Office of the Auditor General of Canada",
        "url": "https://www.canada.ca/en/auditor-general/our-work/audit-reports/parl-oag-202403-02-e.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "ca-disability-employment",
    "country": "Canada",
    "topic": "Labour inclusion",
    "title": "Employment inclusion and unequal participation",
    "thesis": "How can labour inclusion be measured while accounting for differing circumstances?",
    "facts": "Statistics Canada also reported unemployment rates of 8.1% and 5.6% respectively; these use the labour force rather than the population as denominator.",
    "context": "Age, disability severity, retirement, accommodations and labour-market conditions may affect the comparison. The aggregate disparity is not proof of discrimination or failure of a specific programme. Editorial disposition (5 December 2026): Verify rates, age universe and year-on-year change; no discrimination inferred. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "Statistics Canada",
        "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/250514/dq250514b-eng.htm"
      },
      {
        "publisher": "Statistics Canada",
        "url": "https://www150.statcan.gc.ca/n1/pub/71-222-x/71-222-x2025001-eng.htm"
      },
      {
        "publisher": "Statistics Canada",
        "url": "https://www.statcan.gc.ca/o1/en/plus/8560-job-tenure-can-be-elusive-especially-some-workers-disabilities"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-water-service-reliability",
    "country": "Italy",
    "topic": "Water services",
    "title": "Water infrastructure and reliable household supply",
    "thesis": "How can water infrastructure investment improve reliable service under changing resource conditions?",
    "facts": "ISTAT reports rationing affected 5.8% of residents in those municipalities in 2024 versus 4.3% in 2023; affected municipalities increased from 14 to 17. National public-water withdrawals were 8.87 billion cubic metres in 2024, 3% below 2022.",
    "context": "Municipal rationing and national household survey measures have different denominators. Drought, infrastructure condition and local management can all influence reliability; declining withdrawals alone do not establish conservation success. Editorial disposition (5 December 2026): Verify municipal and household estimates; different denominators. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "ISTAT",
        "url": "https://www.istat.it/en/press-release/water-statistics-years-2023-2025/"
      },
      {
        "publisher": "ISTAT",
        "url": "https://www.istat.it/en/press-release/istat-water-statistics-years-2020-2023/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-healthcare-access",
    "country": "Italy",
    "topic": "Healthcare",
    "title": "Italy's specialist-care waiting times and affordability",
    "thesis": "How can healthcare provision be assessed through timely and affordable access?",
    "facts": "ISTAT's annual report infographic identifies waiting lists (6.8% of population) and difficulty paying (5.3%) as reasons for foregoing specialist services in 2024. The reasons may overlap.",
    "context": "Self-reported unmet need is not equivalent to the share denied treatment. Do not sum reasons or attribute the outcome to a single policy. More recent 2025 data identified in indexed parliamentary evidence require full verification.",
    "sources": [
      {
        "publisher": "ISTAT",
        "url": "https://www.istat.it/infografiche/infografiche-rapporto-annuale-2025/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-real-household-income",
    "country": "Italy",
    "topic": "Living standards",
    "title": "Household income recovery and long-term purchasing power",
    "thesis": "How should short-term income recovery be evaluated against long-term household purchasing power?",
    "facts": "ISTAT's 2024–2025 living conditions release reports mean net household income of EUR39,501 in 2024 and median EUR31,704. The 2025 poverty or social exclusion composite indicator declined from 23.1% to 22.6%.",
    "context": "Household composition and income distribution may change over time; real household income differs from individual wages, GDP and consumption. No specific policy causation established.",
    "sources": [
      {
        "publisher": "ISTAT",
        "url": "https://www.istat.it/en/press-release/living-conditions-and-household-income-year-2025/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-waste-collection-regions",
    "country": "Italy",
    "topic": "Waste management",
    "title": "National waste collection progress and regional differences",
    "thesis": "How can waste policy reduce generation while improving recovery across regions?",
    "facts": "ISPRA reports national municipal waste generation of approximately 29.9 million tonnes, up 2.3% from 2023. ISTAT's SDG report records continued increases in both separate collection and recycling.",
    "context": "Separate collection is not equivalent to actual recycling; regional waste composition and treatment infrastructure differ. Rising collection rates can coexist with rising waste generation. Editorial disposition (5 December 2026): Verify regional rates; collection not actual recycling. Existing research and references retained; independent source confirmation not completed in this pass. Unverified material claims are not cleared for publication as established facts.",
    "sources": [
      {
        "publisher": "ISPRA",
        "url": "https://www.isprambiente.gov.it/it/istituto-informa/comunicati-stampa/anno-2025/rifiuti-urbani-nel-2024"
      },
      {
        "publisher": "ISTAT",
        "url": "https://www.istat.it/produzione-editoriale/rapporto-sdgs-2026/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "it-protected-land-target",
    "country": "Italy",
    "topic": "Biodiversity",
    "title": "Protected land coverage and biodiversity objectives",
    "thesis": "How can protected-area expansion and effective management advance biodiversity objectives?",
    "facts": "ISTAT's 2026 SDG report records an increase of only 0.1 percentage points since 2012. Its report separately identifies marine protection coverage of 11.6% in 2024.",
    "context": "Designation is not proof of effective conservation, and marine and terrestrial denominators differ. The 2030 deadline has not yet elapsed, so this is a progress gap rather than a missed deadline.",
    "sources": [
      {
        "publisher": "ISTAT",
        "url": "https://www.istat.it/produzione-editoriale/rapporto-sdgs-2026/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-sdg-progress",
    "country": "Universal",
    "topic": "Development commitments",
    "title": "Global development goals and implementation",
    "thesis": "How should progress toward the 2030 goals be assessed when only some targets have usable trend data?",
    "facts": "In July 2026 the UN reported that 36% of 139 assessable Sustainable Development Goal targets were on track or making moderate progress. The 2025 assessment reported 35%, including 18% on track. The assessment covers targets with trend data, not all 169 targets; essential service access has expanded.",
    "context": "Moderate progress does not guarantee achievement by 2030; changing data may affect annual comparisons. The deadline has not elapsed. Editorial evidence disposition (5 December 2026): Verify 139 assessable targets and 36%; replace repetitive generic question with specific progress question. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.un.org",
        "url": "https://www.un.org/en/desa/for-over-a-decade-the-sustainable-development-goals-have-delivered-results"
      },
      {
        "publisher": "unstats.un.org",
        "url": "https://unstats.un.org/sdgs/report/2025/funding-data-and-statistics/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-aid-target",
    "country": "Universal",
    "topic": "Development finance",
    "title": "Development assistance commitments and donor budgets",
    "thesis": "Development assistance commitments and donor budgets — what explains the difference between ambitions and outcomes?",
    "facts": "The April 2026 release identifies Denmark, Luxembourg, Norway and Sweden as exceeding the target; eight of 34 DAC members maintained or increased aid.",
    "context": "Preliminary figures may be revised; the target is not a universally binding legal obligation. Aid volume is not equivalent to effectiveness.",
    "sources": [
      {
        "publisher": "www.oecd.org",
        "url": "https://www.oecd.org/en/about/news/press-releases/2026/04/international-aid-fell-sharply-in-2025-says-oecd.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-adaptation-finance",
    "country": "Universal",
    "topic": "Climate adaptation",
    "title": "Adaptation finance ambitions and estimated needs",
    "thesis": "How should adaptation financing commitments be assessed against uncertain future costs?",
    "facts": "UNEP estimates developing-country adaptation needs at about US$305 billion annually by 2035. Even achieving the COP30 aspiration to triple international public adaptation finance by then would cover only 20–29% of estimated needs. The November 2026 assessment updates 2025 estimates of $310 billion modeled costs and $365 billion extrapolated national plans. Public flows reached $28.2–31.7 billion in 2024.",
    "context": "Future needs are modeled and uncertain; public international flows are only one funding source. The aspiration is not yet due. Editorial evidence disposition (5 December 2026): Verify 2035 modeled need and scenario coverage; public flows not total finance. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.unep.org",
        "url": "https://www.unep.org/en/news-and-stories/press-release/world-heads-overshoot-15degc-adaptation-too-slow"
      },
      {
        "publisher": "www.unep.org",
        "url": "https://www.unep.org/en/events/unep-event/insights-2026-unep-adaptation-gap-report"
      },
      {
        "publisher": "www.unep.org",
        "url": "https://www.unep.org/en/publications/report/adaptation-gap-report-2025"
      },
      {
        "publisher": "wedocs.unep.org",
        "url": "https://wedocs.unep.org/items/e3b5ca55-65d1-4c3c-aaf9-96630723e863/full"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-safe-water",
    "country": "Universal",
    "topic": "Water services",
    "title": "Universal water access and remaining service gaps",
    "thesis": "What additional service improvements are needed to turn basic water access into safely managed access?",
    "facts": "WHO estimates that 74% of the global population used safely managed drinking water in 2024. Approximately 2.1 billion people lacked that level of service. Safely managed water requires an improved source on premises, availability when required and freedom from contamination.",
    "context": "Lacking safely managed water does not necessarily mean lacking any drinking water. Coverage varies geographically; aggregate estimates do not identify specific policy causation. Editorial evidence disposition (5 December 2026): Verify JMP figures and definition; generic question could be more specific. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.who.int",
        "url": "https://www.who.int/news-room/fact-sheets/detail/drinking-water"
      },
      {
        "publisher": "sdgs.un.org",
        "url": "https://sdgs.un.org/goals"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-social-protection",
    "country": "Universal",
    "topic": "Social security",
    "title": "Social protection expansion and uncovered populations",
    "thesis": "How can social protection systems extend coverage while ensuring benefits are adequate?",
    "facts": "ILO estimates that 52.4% of the global population receives at least one social protection benefit. This is up from 42.8% in 2015, but leaves almost half without such coverage. The World Social Protection Report 2024–26 identifies a 9.6 percentage-point increase from 2015.",
    "context": "One benefit is not comprehensive or adequate protection; methodological revisions limit comparison with earlier report editions. Editorial evidence disposition (5 December 2026): Verify historical coverage and benefit definition; not adequacy. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "webapps.ilo.org",
        "url": "https://webapps.ilo.org/static/english/reports/flagship/world_social_protection_report_2024-26/Executive%20Summary.html"
      },
      {
        "publisher": "www.ilo.org",
        "url": "https://www.ilo.org/resource/article/world-social-protection-report-2024-26-figures"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-digital-connectivity",
    "country": "Universal",
    "topic": "Digital access",
    "title": "Global connectivity growth and persistent exclusion",
    "thesis": "How should connectivity policy address both internet adoption and affordability?",
    "facts": "ITU's November 2026 report estimates that roughly two billion people remain offline. The agency revised its 2025 offline estimate from 2.2 billion to 2.1 billion. The revised 2025 online estimate is 6.1 billion, or 74% of the global population. The 2026 release records further growth.",
    "context": "Internet use is not equivalent to affordable, safe or high-quality connectivity. Comparisons should use revised baselines. Editorial evidence disposition (5 December 2026): Verify revised ITU baseline and 2026 figure; distinguish use and affordability. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.itu.int",
        "url": "https://www.itu.int/en/mediacentre/Pages/PR-2026-11-03-Facts-and-Figures.aspx"
      },
      {
        "publisher": "www.itu.int",
        "url": "https://www.itu.int/itu-d/reports/statistics/facts-figures-2025/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-education-enrolment",
    "country": "Universal",
    "topic": "Education",
    "title": "Expanding enrolment and persistent exclusion",
    "thesis": "Why can enrolment expand while large numbers of children remain outside school?",
    "facts": "UNESCO's 2026 monitoring report estimates 273 million children and young people were out of school in 2024. Global primary and secondary enrolment nevertheless increased by 327 million since 2000. The 2025 scorecard estimated 272 million out of school in 2023, revising earlier estimates upward by 21 million.",
    "context": "Population growth, crises and statistical revisions affect counts; enrollment does not measure learning quality. Do not equate revisions with newly excluded children. Editorial evidence disposition (5 December 2026): Verify UNESCO revised counts and enrolment increase; revisions not newly excluded children. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.unesco.org",
        "url": "https://www.unesco.org/en/articles/more-children-out-school-7th-year-row-273-million?hub=70951"
      },
      {
        "publisher": "www.uis.unesco.org",
        "url": "https://www.uis.unesco.org/en/publication/sdg-4-scorecard-countries-track-education-targets"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-food-waste",
    "country": "Universal",
    "topic": "Food systems",
    "title": "Food waste reduction goals and measured waste",
    "thesis": "How should food waste reduction be measured when estimates include inedible material?",
    "facts": "UNEP estimates that 1.05 billion tonnes of food waste were generated in 2022 at household, food service and retail levels. This represented approximately one fifth of food available to consumers. The 2024 Food Waste Index tracks SDG 12.3, which seeks to halve per-capita retail and consumer food waste by 2030.",
    "context": "The estimate includes inedible parts; not all wasted material could feed people. A single-year estimate does not establish progress against baseline. Editorial evidence disposition (5 December 2026): Verify UNEP estimate and scope; inedible parts included. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.unep.org",
        "url": "https://www.unep.org/en/news-and-stories/press-release/world-squanders-over-1-billion-meals-day-un-report"
      },
      {
        "publisher": "www.unep.org",
        "url": "https://www.unep.org/en/events/unep-event/towards-zero-waste-and-circular-cities-key-findings-food-waste-index-report-2024"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-debt-development",
    "country": "Universal",
    "topic": "Development debt",
    "title": "External financing and debt-service burdens",
    "thesis": "How can development finance remain sustainable when debt servicing exceeds new financing?",
    "facts": "The World Bank reports developing countries paid $741 billion more in external debt principal and interest than they received in new financing between 2022 and 2024. External debt reached $9.4 trillion in 2025. Its November 2026 report records long-term net debt flows turning from a $118 billion outflow in 2024 to a $45 billion inflow in 2025.",
    "context": "Net debt flows and net transfers including interest differ; debt stocks and annual flows cannot be directly compared. Financing can support productive investment. Editorial evidence disposition (5 December 2026): Verify net transfers versus flows and stock; separate periods. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.worldbank.org",
        "url": "https://www.worldbank.org/en/news/press-release/2025/12/03/developing-countries-debt-outflows-hit-50-year-high-during-2022-2024"
      },
      {
        "publisher": "www.worldbank.org",
        "url": "https://www.worldbank.org/en/news/press-release/2026/11/05/developing-countries-external-debt-surges-to-record-9-4-trillion"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-clean-energy-emissions",
    "country": "Universal",
    "topic": "Energy transition",
    "title": "Clean technology deployment and global emissions",
    "thesis": "How can clean technology slow emissions growth without yet reversing it?",
    "facts": "The IEA estimates global energy-related carbon dioxide emissions increased by around 0.4% in 2025. Clean technologies deployed since 2019 avoided approximately three billion tonnes of emissions in 2025 relative to its counterfactual. The Global Energy Review 2026 distinguishes observed emissions growth from modeled emissions avoided by solar, wind, nuclear, electric cars and heat pumps.",
    "context": "Avoided emissions are counterfactual estimates, not observed reductions; energy-related CO2 differs from total greenhouse gases. Technology deployment can limit growth without reversing it. Editorial evidence disposition (5 December 2026): Verify IEA observed growth and counterfactual avoided emissions; no observed reduction inferred. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.iea.org",
        "url": "https://www.iea.org/reports/global-energy-review-2026/key-findings"
      },
      {
        "publisher": "www.iea.org",
        "url": "https://www.iea.org/reports/global-energy-review-2026/co2-emissions"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-agricultural-support",
    "country": "Universal",
    "topic": "Agricultural trade",
    "title": "Fairer agricultural trade and domestic support",
    "thesis": "How can domestic farm support pursue food security without undermining fair agricultural competition?",
    "facts": "OECD-monitored agricultural support exceeded US$950 billion in 2025 across 56 countries. WTO agriculture rules seek to limit trade distortions while allowing qualifying forms of support. The OECD 2026 report estimates average annual support of $885 billion in 2023–25. WTO rules distinguish support by its effects and eligibility for exemptions.",
    "context": "OECD total support and WTO notified trade-distorting support are different measures. Aggregate support does not demonstrate a breach of trade rules; food security and environmental services can justify support. Editorial evidence disposition (5 December 2026): Verify annual versus multi-year support totals; WTO measure distinct. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.oecd.org",
        "url": "https://www.oecd.org/en/publications/agricultural-policy-monitoring-and-evaluation-2026_2c7f3be1-en/full-report/executive-summary_8274f2dc.html"
      },
      {
        "publisher": "www.wto.org",
        "url": "https://www.wto.org/english/tratop_e/agric_e/ag_intro03_domestic_e.htm"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-refugee-responsibility",
    "country": "Universal",
    "topic": "International protection",
    "title": "Refugee protection and responsibility sharing",
    "thesis": "How should refugee-hosting responsibilities be shared when countries differ in income, population and hosting capacity?",
    "facts": "At the end of 2025, low- and middle-income countries hosted 68% of refugees and other people needing international protection. About 65% of refugees were hosted in neighbouring countries. UNHCR Global Trends 2025 documents the geographical distribution of protection responsibilities. Its mid-2026 hosting analysis reports a 71% share in low- and middle-income countries, with changes in country classifications affecting comparison.",
    "context": "Hosting counts do not measure all contributions, such as financing or resettlement. Income group classifications, geography and conflict proximity affect distribution; no individual country misconduct inferred. Editorial evidence disposition (5 December 2026): Verify dated hosting shares and classifications; financing and resettlement distinct. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.unhcr.org",
        "url": "https://www.unhcr.org/global-trends"
      },
      {
        "publisher": "www.unhcr.org",
        "url": "https://www.unhcr.org/refugee-statistics/insights/explainers/refugee-hosting-metrics.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-minimum-tax-coordination",
    "country": "Universal",
    "topic": "International taxation",
    "title": "Global minimum taxation and implementation complexity",
    "thesis": "How can a common minimum effective tax rate operate consistently across different national tax systems?",
    "facts": "The OECD Pillar Two framework establishes a 15% minimum effective tax rate for covered multinational groups. In January 2026 participating jurisdictions agreed further coordination through the Side-by-Side package. The September 2026 OECD implementation package updated reporting arrangements to incorporate agreed simplifications. Domestic adoption and recognition of qualified rules remain relevant.",
    "context": "The framework does not impose a universal corporate statutory tax rate; scope, exclusions and safe harbours matter. Additional coordination is not evidence that the framework failed. Editorial evidence disposition (5 December 2026): Verify OECD package and scope; effective minimum not universal statutory rate. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.oecd.org",
        "url": "https://www.oecd.org/en/topics/global-minimum-tax.html"
      },
      {
        "publisher": "www.oecd.org",
        "url": "https://www.oecd.org/en/about/news/announcements/2026/09/global-minimum-tax-inclusive-framework-releases-a-package-to-strengthen-consistency-and-certainty-for-mnes-and-jurisdictions.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-essential-medicine-affordability",
    "country": "Universal",
    "topic": "Healthcare",
    "title": "Pharmaceutical innovation and access to essential medicines",
    "thesis": "How can essential medicines be made practically accessible when listing, affordability and supply are separate barriers?",
    "facts": "WHO's 2025 Model List identifies more than 520 essential medicines. High prices for some newer treatments continue to challenge affordability across income settings. WHO describes medicine selection as one component of procurement, distribution and affordability strategies; its November 2026 equitable access report addresses medicines and diagnostics for several infectious diseases.",
    "context": "Listing does not guarantee availability, and innovation costs, procurement, supply chains, financing and pricing all matter. No specific patent or company is alleged to cause a particular access gap. Editorial evidence disposition (5 December 2026): Verify list count and affordability assessment; no named company allegation. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.who.int",
        "url": "https://www.who.int/news-room/fact-sheets/detail/essential-medicines"
      },
      {
        "publisher": "www.who.int",
        "url": "https://www.who.int/publications/i/item/9789240127012"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-military-development-spending",
    "country": "Universal",
    "topic": "Public expenditure",
    "title": "Security expenditure and development financing priorities",
    "thesis": "How should governments balance security expenditure and development financing without assuming one directly displaces the other?",
    "facts": "SIPRI estimates world military spending rose 2.9% in real terms to US$2.887 trillion in 2025. Preliminary OECD data show development assistance from DAC members and associates fell 23.1% in real terms that year. SIPRI reports an eleventh consecutive annual increase in military expenditure. OECD identifies multiple fiscal and geopolitical pressures behind falling aid.",
    "context": "Global military spending and DAC aid have different country coverage and accounting methods. The trends do not prove direct diversion of funds; security expenditure can address legitimate threats. Editorial evidence disposition (5 December 2026): Verify SIPRI and OECD series; different populations and no direct diversion inferred. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.sipri.org",
        "url": "https://www.sipri.org/media/press-release/2026/global-military-spending-rise-continues-european-and-asian-expenditures-surge"
      },
      {
        "publisher": "www.oecd.org",
        "url": "https://www.oecd.org/en/about/news/press-releases/2026/04/international-aid-fell-sharply-in-2025-says-oecd.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-forced-labour",
    "country": "Universal",
    "topic": "Labour rights",
    "title": "International labour protections and forced labour",
    "thesis": "What enforcement and institutional conditions help translate labour protections into reductions in forced labour?",
    "facts": "ILO estimates 27.6 million people were in forced labour on a typical day in 2021. Its 2024 report estimates US$236 billion in annual illegal profits from private-economy forced labour. ILO distinguishes private exploitation, forced commercial sexual exploitation and state-imposed forced labour. Profit estimates refer to the private economy, while the prevalence estimate covers multiple forms.",
    "context": "Prevalence is estimated rather than a complete census, and historical estimates should not be presented as 2026 counts. No named business is accused. Editorial evidence disposition (5 December 2026): Verify ILO prevalence and profit estimates; distinct populations and dates. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.ilo.org",
        "url": "https://www.ilo.org/resource/news/annual-profits-forced-labour-amount-us-236-billion-ilo-report-finds"
      },
      {
        "publisher": "www.ilo.org",
        "url": "https://www.ilo.org/topics/forced-labour-modern-slavery-and-trafficking-persons/data-and-research-forced-labour"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-biodiversity-coverage",
    "country": "Universal",
    "topic": "Biodiversity",
    "title": "Conservation commitments and protected-area coverage",
    "thesis": "How should conservation progress account for management effectiveness as well as designated protected-area coverage?",
    "facts": "The 2024 Protected Planet assessment recorded 17.6% terrestrial and inland-water coverage and 8.4% marine and coastal coverage. Global Biodiversity Framework Target 3 seeks at least 30% by 2030. Target 3 includes effective management, representation, connectivity and equitable governance, not just designated area. UNEP-WCMC reports March 2025 coverage of 17.54% land and inland water and 8.45% marine.",
    "context": "Historical coverage values may change with database revisions. The deadline is future, and area designation alone does not establish effective conservation. Editorial evidence disposition (5 December 2026): Verify coverage vintage and target text; designation not management effectiveness. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "digitalreport.protectedplanet.net",
        "url": "https://digitalreport.protectedplanet.net/home"
      },
      {
        "publisher": "www.cbd.int",
        "url": "https://www.cbd.int/gbf/targets"
      },
      {
        "publisher": "www.unep-wcmc.org",
        "url": "https://www.unep-wcmc.org/en/beyond-coverage-strengthening-the-quality-of-protected-and-conserved-areas"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-gender-economic-rights",
    "country": "Universal",
    "topic": "Economic opportunity",
    "title": "Formal economic rights and implementation",
    "thesis": "What distinguishes equal economic rights on paper from the institutions and enforcement needed to implement them?",
    "facts": "The World Bank's 2026 Women, Business and the Law report finds that women have roughly two-thirds of men's assessed economic legal rights. The report also identifies substantial deficiencies in implementation. The assessment distinguishes legal frameworks, supportive policies and perceptions of enforcement. The 2026 edition adds broader implementation measures.",
    "context": "Index scores are not individual experiences or direct measures of actual income. Methodology changes affect time comparisons; enforcement perceptions should not be described as measured compliance rates. Editorial evidence disposition (5 December 2026): Verify 2026 methodology and rights measure; index not individual outcome. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.worldbank.org",
        "url": "https://www.worldbank.org/en/news/press-release/2026/02/24/women-s-economic-opportunity-laws-only-half-enforced-globally"
      },
      {
        "publisher": "wbl.worldbank.org",
        "url": "https://wbl.worldbank.org/en/publications/flagship-report?id=4&id_sub=0"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-imf-quota-implementation",
    "country": "Universal",
    "topic": "International finance",
    "title": "IMF quota reform and implementation requirements",
    "thesis": "How can IMF quota reforms become operational when effectiveness depends on member consent and related financing changes?",
    "facts": "The IMF approved a 50% equiproportional quota increase in December 2023. On 10 November 2026 it extended the consent period to 15 May 2027. The approved increase would raise quotas to SDR715.7 billion when effective. Effectiveness requires specified member consents and linked borrowing-arrangement changes.",
    "context": "An equiproportional increase does not itself redistribute relative quota shares. Quota increases and reductions in borrowed resources must be considered together; extension is not cancellation. Editorial evidence disposition (5 December 2026): Verify November extension and quota total; equiproportional not redistribution. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.imf.org",
        "url": "https://www.imf.org/annual-report/2026/who-we-are/resources/"
      },
      {
        "publisher": "www.elibrary.imf.org",
        "url": "https://www.elibrary.imf.org/view/journals/007/2026/050/article-A001-en.xml"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "un-pandemic-agreement",
    "country": "Universal",
    "topic": "Global health governance",
    "title": "Pandemic agreement and operational benefit sharing",
    "thesis": "How can a pandemic agreement translate into operational cooperation while benefit-sharing arrangements remain under negotiation?",
    "facts": "The WHO Pandemic Agreement was adopted in 2025, but negotiations on its pathogen access and benefit-sharing annex continued in November 2026. Member states aim to finalize the annex for consideration in May 2027. WHO reports progress at its ninth intergovernmental working group meeting on 2–13 November 2026. The annex is intended to support equitable access and timely response.",
    "context": "Adoption, annex negotiation, entry into force and implementation are distinct stages. The May 2027 objective is not yet due, and no claim of current treaty breach is made. Editorial evidence disposition (5 December 2026): Verify November negotiations and May 2027 objective; adoption distinct from entry into force. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.who.int",
        "url": "https://www.who.int/news/item/13-11-2026-member-states-reiterate-commitment-to-finalize-pandemic-agreement-pabs-annex-by-may-2027"
      },
      {
        "publisher": "www.who.int",
        "url": "https://www.who.int/news/item/25-09-2026-world-leaders-renew-commitment-to-protect-the-world-from-future-pandemics"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-electoral-reform",
    "country": "Germany",
    "topic": "Electoral design",
    "title": "Smaller parliament and constituency representation",
    "thesis": "How should proportional representation be balanced against local representation?",
    "facts": "The court accepted second-vote coverage in principle but required correction of the five-percent threshold arrangement, retaining the basic-mandate exception on an interim basis.",
    "context": "Proportionality, local representation and parliament size are competing design goals; judicial correction is not wholesale invalidation.",
    "sources": [
      {
        "publisher": "www.bundesverfassungsgericht.de",
        "url": "https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/DE/2024/07/fs20240730_2bvf000123.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-climate-rights",
    "country": "Germany",
    "topic": "Climate governance",
    "title": "Climate commitments and future freedoms",
    "thesis": "How should present climate policy distribute burdens across generations?",
    "facts": "The Constitutional Court found in 2021 that the 2019 climate law inadequately specified emissions reductions after 2030. The decision concerned the allocation of future reduction burdens and required more detailed provisions for the period from 2031.",
    "context": "This was a partial constitutional finding about the original law, not proof that subsequent legislation remains unconstitutional. Editorial evidence disposition (5 December 2026): Verify judgment scope and date; no claim later legislation remains unconstitutional. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.bundesverfassungsgericht.de",
        "url": "https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/DE/2021/bvg21-031.html"
      },
      {
        "publisher": "www.bundesverfassungsgericht.de",
        "url": "https://www.bundesverfassungsgericht.de/DE/DasBundesverfassungsgericht/Geschichte/geschichte_node.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-digital-administration",
    "country": "Germany",
    "topic": "Public administration",
    "title": "Digital public services and missed deadlines",
    "thesis": "Why can a binding digitisation deadline fail despite legislative commitment?",
    "facts": "The Federal Court of Auditors found that the statutory end-2022 online access objective was clearly missed. The audit identified coordination and definition delays; the 2024 amended framework provides monitoring and revised arrangements.",
    "context": "Online availability and fully digital end-to-end processing differ. The historical finding does not quantify today's coverage. Editorial evidence disposition (5 December 2026): Verify audit wording and statutory objective; historical availability not current processing. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "bundesrechnungshof.de",
        "url": "https://bundesrechnungshof.de/berichte/umsetzung-des-onlinezugangsgesetzes-steuerung-und-koordinierung"
      },
      {
        "publisher": "www.gesetze-im-internet.de",
        "url": "https://www.gesetze-im-internet.de/ozg/BJNR313800017.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-childcare-access",
    "country": "Germany",
    "topic": "Childcare",
    "title": "Childcare rights and available places",
    "thesis": "How can formal childcare rights coexist with unmet parental demand?",
    "facts": "DJI reported that in 2025, 16% of one- and two-year-olds did not attend daycare despite parental demand. The reported demand in that age group was 72%; the ministry separately reports 49.3% demand for the broader under-three group.",
    "context": "Survey demand is not identical to legally established individual entitlement violations; age groups and regional coverage differ. Editorial evidence disposition (5 December 2026): Verify DJI age group and unmet demand denominator; not individual legal violation. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.dji.de",
        "url": "https://www.dji.de/veroeffentlichungen/aktuelles/news/article/1853-trotz-geburtenrueckgang-viele-kinder-aus-benachteiligten-familien-bekommen-nach-wie-vor-keinen-kita-platz.html?cHash=3121580a70bf51d5d65b3c9018e52bad&no_cache=1&print=1"
      },
      {
        "publisher": "www.bmbfsfj.bund.de",
        "url": "https://www.bmbfsfj.bund.de/bmbfsfj/themen/familie/kita-bedarf-bleibt-trotz-sinkender-geburtenzahlen-hoch-289734"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-all-day-school",
    "country": "Germany",
    "topic": "Education",
    "title": "All-day care entitlement and phased delivery",
    "thesis": "How should a phased entitlement be evaluated before its final implementation date?",
    "facts": "The all-day care entitlement began for first-grade pupils on 1 August 2026 and expands annually through 2029/30. The federal ministry reports around 1.9 million primary-age children in all-day provision and investment support of €3.5 billion through 2029.",
    "context": "Full four-grade coverage is not yet due; existing attendance does not prove compliance with the new entitlement. Editorial evidence disposition (5 December 2026): Verify phased entitlement and commencement; future deadline not missed. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.bundesregierung.de",
        "url": "https://www.bundesregierung.de/breg-de/bundesregierung/bundeskanzleramt/recht-auf-ganztagsfoerderung-2386432"
      },
      {
        "publisher": "www.bmbfsfj.bund.de",
        "url": "https://www.bmbfsfj.bund.de/bmbfsfj/aktuelles/pressemitteilungen/rechtsanspruch-auf-ganztag-startet-zum-1-august-2026-292232"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-minimum-wage-commission",
    "country": "Germany",
    "topic": "Labour policy",
    "title": "Independent wage setting and legislative intervention",
    "thesis": "When should lawmakers override an established independent wage-setting process?",
    "facts": "Germany raised the statutory minimum wage to €12 per hour by legislation on 1 October 2022. The labour ministry described the increase as a one-off intervention, with subsequent adjustments returning to the independent commission.",
    "context": "Parliament can change the statutory framework; this does not establish abolition of commission independence or adverse employment effects. Editorial evidence disposition (5 December 2026): Verify legislation and return to commission; no employment causation. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.bmas.de",
        "url": "https://www.bmas.de/DE/Service/Gesetze-und-Gesetzesvorhaben/mindestlohnerhoehungsgesetz.html"
      },
      {
        "publisher": "www.bmas.de",
        "url": "https://www.bmas.de/DE/Arbeit/Arbeitsrecht/Mindestlohn/Glossar/G/Gesetzlicher-Mindestlohn.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-rail-punctuality",
    "country": "Germany",
    "topic": "Transport",
    "title": "Rail punctuality forecasts and outcomes",
    "thesis": "How should public infrastructure performance be assessed when improvement measures fail to meet forecasts?",
    "facts": "DB reported 60.1% operational long-distance punctuality in 2025, below its forecast of at least 65%. The annual report records 62.5% in 2024 and identifies countervailing structural effects and disruptions that outweighed improvements.",
    "context": "Operational train punctuality differs from passenger punctuality; this is a corporate forecast miss, not proof of a particular party's responsibility. Editorial evidence disposition (5 December 2026): Verify annual report and forecast; operational versus passenger punctuality. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "ibir.deutschebahn.com",
        "url": "https://ibir.deutschebahn.com/2025/de/puenktlichkeit/"
      },
      {
        "publisher": "ibir.deutschebahn.com",
        "url": "https://ibir.deutschebahn.com/2025/de/zusammengefasster-lagebericht/strategie/wesentliche-nichtfinanzielle-kennzahlen/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-lobby-register",
    "country": "Germany",
    "topic": "Transparency",
    "title": "Lobby transparency and registration exceptions",
    "thesis": "Which exceptions are justified when creating a transparent lobbying system?",
    "facts": "The statute allows voluntary registration in specified circumstances and excludes certain protected or defined activities from mandatory registration.",
    "context": "An exemption is not evidence of illicit lobbying; transparency must coexist with constitutional freedoms and proportionate regulation.",
    "sources": [
      {
        "publisher": "www.gesetze-im-internet.de",
        "url": "https://www.gesetze-im-internet.de/lobbyrg/__2.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-parliamentary-transparency",
    "country": "Germany",
    "topic": "Political integrity",
    "title": "Parliamentary transparency and legislative reform",
    "thesis": "How can disclosure rules improve accountability without treating all outside activity as misconduct?",
    "facts": "The parliamentary record documents changes to disclosure of outside earnings and company holdings.",
    "context": "The earlier March proposal in the recovered lead was not independently reconciled; no claim about that vote is included. Disclosure does not eliminate all conflicts.",
    "sources": [
      {
        "publisher": "www.bundestag.de",
        "url": "https://www.bundestag.de/dokumente/textarchiv/2021/kw23-de-abgeordnetengesetz-843526"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-supply-chain-reporting",
    "country": "Germany",
    "topic": "Business regulation",
    "title": "Supply-chain due diligence and reporting relief",
    "thesis": "How can reporting burdens be reduced while preserving substantive supply-chain protections?",
    "facts": "On 3 September 2025 the cabinet approved a draft to remove supply-chain reporting requirements. The Bundestag record subsequently described the proposal as undergoing parliamentary procedure; November 2026 reporting still described it as not promulgated.",
    "context": "Administrative enforcement practice, legal repeal and substantive due diligence are distinct; latest promulgation status requires final statutory check. Editorial evidence disposition (5 December 2026): Verify cabinet draft and November 2026 procedural status against statutory register; no enacted repeal asserted. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.bundesregierung.de",
        "url": "https://www.bundesregierung.de/breg-de/aktuelles/lieferkettengesetz-2382748"
      },
      {
        "publisher": "www.bundestag.de",
        "url": "https://www.bundestag.de/presse/hib/kurzmeldungen-1117284?trk=public_post_comment-text"
      },
      {
        "publisher": "lieferkettengesetz.org",
        "url": "https://lieferkettengesetz.org/lksg/berichtspflicht/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-reporting-burdens",
    "country": "Germany",
    "topic": "Regulatory governance",
    "title": "Reporting relief and public-interest exceptions",
    "thesis": "How can administrative simplification preserve information needed for oversight?",
    "facts": "On 2 December 2026 the cabinet adopted principles for a proposed reporting-relief law. The proposal would require justification for retaining reporting duties, including obligations arising from EU law, international commitments and public interests.",
    "context": "Cabinet principles are not enacted legislation; actual savings and implementation cannot yet be assessed. Editorial evidence disposition (5 December 2026): Verify 2 December cabinet decision; proposal is not legislation or realized savings. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.bundesregierung.de",
        "url": "https://www.bundesregierung.de/breg-de/aktuelles/weniger-berichtspflichten-2463368"
      },
      {
        "publisher": "www.bundesregierung.de",
        "url": "https://www.bundesregierung.de/breg-de/aktuelles/bundeskabinett-ergebnisse-2463406"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-berlin-election-review",
    "country": "Germany",
    "topic": "Institutional accountability",
    "title": "Election administration and judicial remedies",
    "thesis": "How should electoral integrity be restored without invalidating unaffected votes?",
    "facts": "The decision addressed election administration errors and their legal relevance to the result.",
    "context": "This was a partial repeat of the federal election, distinct from Berlin's state election repeat; it does not establish intentional manipulation.",
    "sources": [
      {
        "publisher": "www.bundesverfassungsgericht.de",
        "url": "https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/DE/2023/bvg23-119.html"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-party-financing-cap",
    "country": "Germany",
    "topic": "Party finance",
    "title": "Public party funding and constitutional limits",
    "thesis": "How can parties receive adequate public funding without undermining public trust?",
    "facts": "The 2018 law increased the aggregate public party funding cap from €165 million to €190 million for 2019. On 24 January 2023 the Constitutional Court found the increase unconstitutional; the separate procedural challenge was unsuccessful.",
    "context": "The finding concerns justification of the extraordinary increase, not a prohibition on public party funding. Editorial evidence disposition (5 December 2026): Check exact cap, effective year and constitutional judgment; not prohibition of public funding. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.bundesverfassungsgericht.de",
        "url": "https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/DE/2023/bvg23-009.html"
      },
      {
        "publisher": "www.bundesverfassungsgericht.de",
        "url": "https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/DE/2023/01/es20230124_2bve000518.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-party-financing-exclusion",
    "country": "Germany",
    "topic": "Democratic safeguards",
    "title": "Political participation and defensive democracy",
    "thesis": "How should democratic systems balance political participation with protection of constitutional democracy?",
    "facts": "On 23 January 2024 the Constitutional Court excluded Die Heimat, formerly NPD, from public party financing for six years. Article 21 provides a funding-exclusion mechanism distinct from a party ban; the judgment also addresses associated tax privileges.",
    "context": "The decision is specific to the respondent and does not prohibit its existence; funding exclusion has a different legal test from prohibition. Editorial evidence disposition (5 December 2026): Check judgment date, six-year exclusion and tax consequences; distinguish party ban. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.bundesverfassungsgericht.de",
        "url": "https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/DE/2024/01/bs20240123_2bvb000119.html"
      },
      {
        "publisher": "www.bundesverfassungsgericht.de",
        "url": "https://www.bundesverfassungsgericht.de/DE/DasBundesverfassungsgericht/Verfahrensarten/Parteiverbotsverfahren/parteiverbotsverfahren_node.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "de-hospital-financing",
    "country": "Germany",
    "topic": "Healthcare",
    "title": "Hospital funding reform and postponed implementation",
    "thesis": "How should hospital financing reforms balance predictable implementation with adaptation to operational constraints?",
    "facts": "The parliamentary decision revised the transition schedule for the new financing mechanism.",
    "context": "A postponed transition is not abandonment of the reform; final implementation and service outcomes require separate assessment.",
    "sources": [
      {
        "publisher": "www.bundestag.de",
        "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw10-de-krankenhausreform-1151184"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-social-housing-allocation",
    "country": "France",
    "topic": "Social housing",
    "title": "Social housing eligibility and limited allocations",
    "thesis": "How can allocation procedures balance fairness and urgency when affordable housing supply is limited?",
    "facts": "At the end of 2024 France had approximately 2.76 million registered social housing applications, while 383,857 allocations occurred during that year. The Court of Auditors' March 2026 annual report examines persistent access difficulties. The report identifies limited supply and territorial variation; approximately 900,000 applications were from existing social tenants seeking a different dwelling. A ministry June 2026 update reports progress in allocations to people previously homeless or in shelters.",
    "context": "Year-end applications are a stock, allocations an annual flow; their ratio is not an individual rejection rate. Eligibility, urgency, location, dwelling size and turnover affect access. Editorial evidence disposition (5 December 2026): Verify applications and allocations; stock versus flow, not rejection rate. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "portail.documentation.developpement-durable.gouv.fr",
        "url": "https://portail.documentation.developpement-durable.gouv.fr/pub/PACOUV00268923-cour-des-comptes-rapport-public-annuel-2026-cohesi.html"
      },
      {
        "publisher": "www.ccomptes.fr",
        "url": "https://www.ccomptes.fr/fr/publications/le-rapport-public-annuel-2026"
      },
      {
        "publisher": "www.ecologie.gouv.fr",
        "url": "https://www.ecologie.gouv.fr/presse/plan-logement-dabord-resultats-concrets-ambition-renforcee-lutter-durablement-contre-abrisme"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-tax-compliance-enforcement",
    "country": "France",
    "topic": "Tax administration",
    "title": "Tax compliance enforcement and measurable recovery",
    "thesis": "How should tax enforcement success be measured when the total scale of noncompliance remains uncertain?",
    "facts": "The Finance Ministry reported €17.1 billion in notified tax adjustments and penalties for 2025 and €11.4 billion in collections from tax-audit receivables. The Court of Auditors has identified continuing weaknesses in measuring the overall tax gap. The Senate's 2027 budget review notes the 2.8% increase in notifications in 2025 and the persistent absence of a precise measure of total lost tax revenue. The December 2025 audit also discusses targeted controls and changes in resources.",
    "context": "Collections and notifications may relate to different assessment cohorts; subtracting them does not establish an unrecovered balance or fraud loss. Adjustments need not represent criminal fraud. Higher detection may reflect enforcement improvements. Editorial evidence disposition (5 December 2026): Verify notified and collected amounts; different cohorts, not fraud gap. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "presse.economie.gouv.fr",
        "url": "https://presse.economie.gouv.fr/fraudes-fiscales-et-sociales-plus-de-20-milliards-deuros-detectes-et-redresses-en-2025/"
      },
      {
        "publisher": "ccomptes.fr",
        "url": "https://ccomptes.fr/fr/publications/la-lutte-contre-la-fraude-fiscale"
      },
      {
        "publisher": "www.senat.fr",
        "url": "https://www.senat.fr/rap/l26-156-315/l26-156-315_mono.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-urban-transit-financing",
    "country": "France",
    "topic": "Public transport",
    "title": "Affordable transport and sustainable financing",
    "thesis": "How can affordable public transport be reconciled with reliable service and long-term investment?",
    "facts": "The Court of Auditors reported that urban public transport fares covered 41% of operating expenses in 2019. Its 2025 report warns that declining passenger contributions can constrain future investment. The historical operating-cost coverage ratio varied from 45% in Île-de-France to 33% outside it and 18% for transport authorities serving fewer than 100,000 inhabitants. A Montpellier case study examines the financing implications of fare-free transport.",
    "context": "The ratios exclude investment expenditure and are historical, not 2026 estimates. Fare-free policy may be efficient in smaller underused networks; employer levies and local subsidies are legitimate funding mechanisms. Editorial evidence disposition (5 December 2026): Verify historical coverage and audit recommendation; operating versus capital costs. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.ccomptes.fr",
        "url": "https://www.ccomptes.fr/fr/publications/la-contribution-des-usagers-au-financement-des-transports-collectifs-urbains"
      },
      {
        "publisher": "ccomptes.fr",
        "url": "https://ccomptes.fr/fr/publications/la-contribution-des-usagers-au-financement-des-transports-collectifs-urbains-le-cas-de"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-digital-public-access",
    "country": "France",
    "topic": "Digital administration",
    "title": "Digital public services and equal access",
    "thesis": "How can digital administration improve efficiency without creating barriers to exercising rights?",
    "facts": "A survey published by the Defender of Rights in October 2025 found that 51% of respondents could not independently complete online administrative procedures or avoided administrative digital services. Digitalisation can simplify access for some users while creating obstacles for others. The Ipsos survey fieldwork ran from October 2024 to January 2025. The Defender's 2025 annual report also identifies poorly supported digital procedures, delays and complex processes among service-access complaints.",
    "context": "The survey combines inability and avoidance; it does not mean 51% lack internet access or were denied services. Complaints are not representative prevalence estimates. Digital and assisted channels can coexist. Editorial evidence disposition (5 December 2026): Verify combined inability/avoidance survey category; not internet deprivation. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.defenseurdesdroits.fr",
        "url": "https://www.defenseurdesdroits.fr/les-demarches-administratives-une-epreuve-pour-6-usagers-sur-10-955"
      },
      {
        "publisher": "www.defenseurdesdroits.fr",
        "url": "https://www.defenseurdesdroits.fr/la-defenseure-des-droits-publie-son-rapport-annuel-pour-lannee-2025-1108"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-territorial-poverty",
    "country": "France",
    "topic": "Territorial cohesion",
    "title": "Territorial cohesion and uneven poverty",
    "thesis": "How should territorial cohesion policies respond to geographically concentrated poverty without assuming identical local needs?",
    "facts": "INSEE's 2023 territorial income statistics report monetary poverty rates of 29.5% in Seine-Saint-Denis and 9.2% in Vendée. The difference illustrates the persistence of substantial geographic disparities. Filosofi measures poverty against a threshold of 60% of metropolitan median living standards. INSEE's territorial analysis published in 2026 also reports 36.4% in La Réunion; metropolitan and overseas coverage must be distinguished.",
    "context": "Department averages conceal individual and local variation. Differences do not identify the causal effect of any particular redistribution or cohesion policy; demographic and labour-market composition matter. Editorial evidence disposition (5 December 2026): Verify territorial statistics and metropolitan threshold; no causal claim. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.insee.fr",
        "url": "https://www.insee.fr/fr/statistiques/8984748"
      },
      {
        "publisher": "www.insee.fr",
        "url": "https://www.insee.fr/fr/statistiques/9036206?sommaire=8688001"
      },
      {
        "publisher": "www.insee.fr",
        "url": "https://www.insee.fr/fr/statistiques/9097255"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "fr-consumer-protection-enforcement",
    "country": "France",
    "topic": "Consumer protection",
    "title": "Consumer rights and targeted market enforcement",
    "thesis": "How should consumer protection be evaluated when enforcement statistics depend on the targeting of inspections?",
    "facts": "The DGCCRF reported inspecting around 58,000 establishments and websites in 2025. Nearly 26% of controls led to corrective or punitive action, compared with 21% in 2023. The June 2026 activity summary also reports more than 460,000 consumer signals during 2025 and over €200 million in combined administrative fines and criminal settlements. Its strategy emphasises risk-based targeting and digital markets.",
    "context": "Targeted inspections are not a representative sample of all businesses; a higher action rate may reflect improved targeting rather than rising market-wide misconduct. Signals are not verified violations, and fines are not necessarily consumer compensation. Editorial evidence disposition (5 December 2026): Verify action rates and inspection counts; targeted sample not prevalence. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.economie.gouv.fr",
        "url": "https://www.economie.gouv.fr/dgccrf/actualites-dgccrf/proteger-les-consommateurs-et-defendre-la-competitivite-des-entreprises-francaises-la-dgccrf-publie-son-rapport-dactivite"
      },
      {
        "publisher": "presse.economie.gouv.fr",
        "url": "https://presse.economie.gouv.fr/proteger-les-consommateurs-et-defendre-la-competitivite-des-entreprises-francaises-la-dgccrf-publie-son-rapport-dactivite-2025/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-wealth-per-capita",
    "country": "Cameroon",
    "topic": "National wealth",
    "title": "Increasing national wealth and declining wealth per person",
    "thesis": "How can national asset accumulation translate into lasting prosperity per person?",
    "facts": "World Bank wealth accounts estimate total national wealth rose from $311 billion in 1995 to $553 billion in 2020 in real chained 2019 dollars. Wealth per capita nevertheless fell by 11%. The 2025 economic update also identifies moderately negative adjusted net savings during 2010–20. INS measured national monetary poverty at 37.7% in 2022.",
    "context": "Wealth is a stock of assets, not household disposable income; population growth and asset composition matter. The poverty survey and wealth series have different reference dates. This record concerns per-capita capital accumulation, not forest conservation or GDP growth alone. Editorial evidence disposition (5 December 2026): Verify real chained-dollar wealth stock and population adjustment; not disposable income. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.worldbank.org",
        "url": "https://www.worldbank.org/en/country/cameroon/publication/cameroon-economic-update-harnessing-forests-and-natural-wealth-for-sustainable-growth"
      },
      {
        "publisher": "ins-cameroun.cm",
        "url": "https://ins-cameroun.cm/en/statistique/ecam-5-key-indicators/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-infrastructure-execution",
    "country": "Cameroon",
    "topic": "Infrastructure delivery",
    "title": "Infrastructure ambitions and execution bottlenecks",
    "thesis": "How can infrastructure allocations be converted into completed, usable public assets?",
    "facts": "The IMF's 2026 Article IV consultation identifies under-execution of public investment associated with weak project preparation and inadequate counterpart funding. Its selected-issues analysis identifies delays and gaps in complementary infrastructure. The IMF recommends prioritising concessional project financing and improving investment planning, procurement and implementation.",
    "context": "Budget commitments, disbursements, physical completion and service quality are distinct. No individual project is alleged to be fraudulent or abandoned. Editorial evidence disposition (5 December 2026): Verify IMF diagnosis and recommendations; allocations not completed assets. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.elibrary.imf.org",
        "url": "https://www.elibrary.imf.org/view/journals/002/2026/081/article-A001-en.xml"
      },
      {
        "publisher": "www.elibrary.imf.org",
        "url": "https://www.elibrary.imf.org/view/journals/018/2026/030/article-A001-en.xml"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-youth-employment-gaps",
    "country": "Cameroon",
    "topic": "Youth employment",
    "title": "Youth employment and unequal access to work",
    "thesis": "How can employment policy address both access to work and the quality of opportunities available to young people?",
    "facts": "INS's 2021 EESI3 employment survey recorded an employment-to-population rate of 39.3% for ages 15–34, with 47.2% for young men and 31.3% for young women. Rural youth employment was 43.0%, compared with 37.1% in urban areas. The same survey found 86.6% of all employment in the informal sector. Its informal-sector survey reports that written contracts covered only 2.1% of informal-sector workers.",
    "context": "Employment-to-population ratios are not unemployment rates; study, inactivity and care duties affect denominators. Informal work is not necessarily illegal, and the historical data are not 2026 estimates. Editorial evidence disposition (5 December 2026): Verify EESI3 rates and age group; employment-to-population not unemployment. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "ins-cameroun.cm",
        "url": "https://ins-cameroun.cm/statistique/eesi3-phase-1-enquete-sur-lemploi-rapport-principal/"
      },
      {
        "publisher": "ins-cameroun.cm",
        "url": "https://ins-cameroun.cm/statistique/eesi3-phase-2-enquete-sur-le-secteur-informel-rapport-principal/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-food-import-substitution",
    "country": "Cameroon",
    "topic": "Food security",
    "title": "Agricultural ambitions and cereal import dependence",
    "thesis": "How can agricultural development reduce exposure to food imports without compromising affordability and supply?",
    "facts": "INS reports cereal import expenditure rose 40.3% in 2024 to CFAF 543.7 billion, including rice at CFAF 318.6 billion and wheat at CFAF 214.1 billion. Its trade release explicitly contrasts this with the SND30 import-substitution ambition. The national accounts report primary-sector growth of 3.6% in 2024, including growth in industrial and export agriculture. Domestic production growth can coexist with higher cereal imports.",
    "context": "Import expenditure reflects prices, exchange rates and volumes; it is not a measure of domestic production failure or self-sufficiency. Different crops and consumer demand matter, and imports can support food affordability. Editorial evidence disposition (5 December 2026): Verify INS expenditure and SND30 reference; import value not volume or self-sufficiency. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "ins-cameroun.cm",
        "url": "https://ins-cameroun.cm/en/statistique/commerce-exterieur-du-cameroun-en-2024-un-deficit-en-nette-amelioration/"
      },
      {
        "publisher": "ins-cameroun.cm",
        "url": "https://ins-cameroun.cm/statistique/comptes-nationaux-2024/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-expenditure-controls",
    "country": "Cameroon",
    "topic": "Budget accountability",
    "title": "Budget authorisation and expenditure controls",
    "thesis": "How can public administrations retain emergency spending flexibility while protecting parliamentary budget oversight?",
    "facts": "The IMF's 2026 consultation describes progress in reducing exceptional expenditure procedures and improving budget transparency, alongside remaining weaknesses in commitment control. It recommends stronger expenditure controls and credible budget assumptions. An IMF regional working paper distinguishes legally permitted exceptional spending procedures from practices that circumvent ordinary controls. The 2026 consultation reports authorities' efforts to limit off-budget spending and treasury advances.",
    "context": "Emergency procedures can be legitimate; procedural weaknesses do not establish corruption or unlawful spending in every case. This investigation concerns general spending controls rather than SNH revenue transfers or unpaid contracts. Editorial evidence disposition (5 December 2026): Verify IMF regional distinction and 2026 findings; legitimate emergency spending not corruption. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.elibrary.imf.org",
        "url": "https://www.elibrary.imf.org/view/journals/002/2026/081/article-A001-en.xml"
      },
      {
        "publisher": "www.elibrary.imf.org",
        "url": "https://www.elibrary.imf.org/view/journals/001/2022/148/article-A001-en.xml"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-rural-electricity-access",
    "country": "Cameroon",
    "topic": "Electricity access",
    "title": "Expanding power generation and connecting rural households",
    "thesis": "Why can substantial power-generation investment coexist with limited household access to electricity?",
    "facts": "In January 2025 the World Bank reported that three quarters of rural residents lacked electricity and estimated that Nachtigal would increase national generation capacity by 30%. The same account reports grid extension, mini-grid and off-grid electrification efforts, including transmission infrastructure improvements. World Bank electricity-access indicators provide a separate national monitoring series.",
    "context": "Generation capacity, grid proximity, actual connections, reliability and affordability are distinct measures. The January 2025 rural statistic and expected capacity increment are dated; neither establishes current nationwide access. Editorial evidence disposition (5 December 2026): Verify historical rural access and expected Nachtigal increment; capacity not connections. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.worldbank.org",
        "url": "https://www.worldbank.org/en/news/feature/2025/01/16/cameroon-journey-toward-affordable-reliable-and-universal-electricity-access-for-all"
      },
      {
        "publisher": "data.worldbank.org",
        "url": "https://data.worldbank.org/indicator/EG.ELC.ACCS.ZS?locations=CM"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-territorial-poverty",
    "country": "Cameroon",
    "topic": "Regional inequality",
    "title": "National development and geographic poverty disparities",
    "thesis": "How should development resources respond to persistent geographic disparities in poverty?",
    "facts": "INS's fifth household survey estimated national monetary poverty at 37.7% in 2022. The Far North, North-West and North survey regions had the highest rates, while Yaoundé, Douala, South, Centre and Littoral were below the SND30 target of 30.8%. The survey estimates 10.1 million people living below its national consumption poverty threshold of CFAF 813 per day. World Bank poverty analysis identifies limited transmission of growth into broad living-standard improvements.",
    "context": "National and international poverty thresholds differ. Survey regions do not necessarily correspond exactly to administrative regions, and regional differences alone do not establish discrimination or particular policy causation. Editorial evidence disposition (5 December 2026): Verify survey regional classifications and target threshold; no discrimination inferred. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "ins-cameroun.cm",
        "url": "https://ins-cameroun.cm/en/statistique/ecam-5-key-indicators/"
      },
      {
        "publisher": "documents.worldbank.org",
        "url": "https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099544504212534587"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-industrial-firm-constraints",
    "country": "Cameroon",
    "topic": "Industrialisation",
    "title": "Industrial development and barriers to business expansion",
    "thesis": "How can industrial policy overcome financing and infrastructure constraints that limit firm expansion?",
    "facts": "The IMF's April 2026 selected-issues analysis cites enterprise survey data showing that access to finance was the principal obstacle for 29% of firms in 2024 versus 15% in 2009; electricity rose from 10% to 17%. INS national accounts show secondary-sector growth of 1.7% in 2024 versus tertiary-sector growth of 4.2%, with declining hydrocarbon extraction weighing on the secondary sector.",
    "context": "Survey responses measure perceived main obstacles, not causal estimates of lost output. The secondary sector includes activities other than manufacturing. Survey composition and macroeconomic conditions can change over time. Editorial evidence disposition (5 December 2026): Verify enterprise survey comparison; reported obstacles not causal output loss. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.elibrary.imf.org",
        "url": "https://www.elibrary.imf.org/view/journals/018/2026/030/article-A001-en.xml"
      },
      {
        "publisher": "ins-cameroun.cm",
        "url": "https://ins-cameroun.cm/statistique/comptes-nationaux-2024/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-vocational-labour-relevance",
    "country": "Cameroon",
    "topic": "Education and employment",
    "title": "Education investment and market-relevant skills",
    "thesis": "How should education and vocational investment be assessed against graduates' actual employment opportunities?",
    "facts": "The World Bank describes a $125 million Secondary Education and Skills Development Project intended to expand equitable access to quality secondary education and labour-market-relevant technical and vocational training. Cameroon's 2021 employment survey recorded substantial gender differences in youth employment. The skills programme's stated objectives address relevance of education, a different mechanism from provision of textbooks.",
    "context": "Project financing and objectives do not establish completed training, employment placement or earnings gains. Youth employment statistics are not graduate tracer data; skills shortages and labour demand require separate measurement. Editorial evidence disposition (5 December 2026): Verify project amount and objectives; financing not placement outcome. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.worldbank.org",
        "url": "https://www.worldbank.org/ext/en/country/cameroon"
      },
      {
        "publisher": "ins-cameroun.cm",
        "url": "https://ins-cameroun.cm/statistique/eesi3-phase-1-enquete-sur-lemploi-rapport-principal/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "cm-debt-service-budget-priorities",
    "country": "Cameroon",
    "topic": "Development financing",
    "title": "Debt service and resources for development",
    "thesis": "How can governments protect priority development spending while meeting debt obligations?",
    "facts": "The World Bank's November 2026 economic update projects debt service at 43.5% of government revenue in 2026, identifying pressure on resources for education, health, infrastructure and social protection. The IMF's March 2026 consultation recommends concessional project financing and stronger expenditure efficiency in response to debt-related liquidity constraints. This investigation focuses on budget allocation rather than the existing debt-ceiling record.",
    "context": "The 43.5% figure is a projection, not a final fiscal outturn. Debt service includes principal and interest; principal repayment and refinancing differ from ordinary expenditure. Borrowing can also finance productive development. Editorial evidence disposition (5 December 2026): Verify projected 43.5% and revenue denominator; principal and interest distinct. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.worldbank.org",
        "url": "https://www.worldbank.org/en/news/press-release/2026/11/19/cameroon-economic-update-2026-fiscal-and-debt-management-financing-for-development"
      },
      {
        "publisher": "www.imf.org",
        "url": "https://www.imf.org/en/news/articles/2026/03/30/pr-26096-cameroon-imf-executive-board-concludes-2026-article-iv-consultation"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-purchasing-power-distribution",
    "country": "Türkiye",
    "topic": "Income distribution",
    "title": "Wage increases and unequal purchasing-power gains",
    "thesis": "How can wage protection translate into more evenly distributed purchasing-power improvements?",
    "facts": "The IMF's February 2026 consultation reports real income gains since 2020 of 5.4% at the 75th percentile and 0.9% at the 25th percentile, despite repeated minimum-wage increases. The OECD's 2025 survey separately documents substantial real minimum-wage gains between May 2019 and May 2024. The measures cover different populations and periods.",
    "context": "Income percentiles are not fixed individuals; minimum wages and household income differ. Aggregate real wage improvements can coexist with uneven gains. Editorial evidence disposition (5 December 2026): Verify percentile gains and time period; different income and wage measures. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.elibrary.imf.org",
        "url": "https://www.elibrary.imf.org/abstract/journals/002/2026/043/article-A001-en.xml"
      },
      {
        "publisher": "www.oecd.org",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-turkiye-2025_d01c660f-en/full-report/staying-the-course-on-macroeconomic-stabilisation_91899ae0.html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-monetary-credibility",
    "country": "Türkiye",
    "topic": "Monetary institutions",
    "title": "Inflation targeting and institutional credibility",
    "thesis": "How can an inflation-targeting regime build durable credibility while retaining flexibility to respond to shocks?",
    "facts": "The European Commission's 2026 assessment recognises progress in restoring monetary credibility but finds central bank independence remains unsecured. The IMF recommends strengthening independence and communication. The IMF's February 2026 consultation recommends simplifying the framework around the policy rate to improve transmission and credibility. Authorities consider complementary credit measures important.",
    "context": "These are institutional assessments and recommendations, not proof that any one intervention caused inflation. Policy instruments and institutional independence are distinct from borrowing affordability. Editorial evidence disposition (5 December 2026): Verify Commission and IMF assessments; recommendations not causal findings. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "eur-lex.europa.eu",
        "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A52026SC0696"
      },
      {
        "publisher": "www.imf.org",
        "url": "https://www.imf.org/en/news/articles/2026/02/13/pr-26047-turkiye-imf-executive-board-concludes-2025-article-iv-consultation"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-energy-import-exposure",
    "country": "Türkiye",
    "topic": "Energy security",
    "title": "Energy ambitions and structural import dependence",
    "thesis": "How can Türkiye increase energy resilience while meeting growing demand and maintaining access to international supplies?",
    "facts": "The IEA's 2026 energy policy review identifies persistent import dependence alongside domestic energy ambitions and a strategic energy transit role. Electricity demand grew by almost 5% annually on average during 2005–2024. Türkiye's foreign ministry identifies diversification of oil and gas suppliers and transport routes as an energy security priority. The national energy plan addresses anticipated demand growth.",
    "context": "Transit infrastructure, electricity production and total energy self-sufficiency differ. Imports can improve security through diversification; demand growth can offset domestic production gains. Editorial evidence disposition (5 December 2026): Verify IEA demand growth and import dependence; transit role not self-sufficiency. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.iea.org",
        "url": "https://www.iea.org/reports/turkiye-2026/executive-summary"
      },
      {
        "publisher": "www.mfa.gov.tr",
        "url": "https://www.mfa.gov.tr/turkeys-energy-strategy.en.mfa"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-external-refinancing",
    "country": "Türkiye",
    "topic": "External financing",
    "title": "Improving external balance and continuing refinancing exposure",
    "thesis": "How can an economy reduce external vulnerability while maintaining access to international financing?",
    "facts": "The IMF's February 2026 staff report projects annual gross external financing needs averaging about 17.5% of GDP during 2026–2031. It identifies continuing liquidity risks despite improved external indicators. The European Commission's 2026 assessment considers balance-of-payments risks manageable given continued financing access and external debt declining to around 32% of GDP by mid-2026.",
    "context": "Gross financing needs include refinancing obligations and are not equivalent to new net borrowing. IMF projections are not realised outcomes; institutional assessments differ in emphasis and timing. Editorial evidence disposition (5 December 2026): Verify projection and Commission assessment dates; gross needs not net borrowing. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.elibrary.imf.org",
        "url": "https://www.elibrary.imf.org/view/journals/002/2026/043/article-A001-en.xml"
      },
      {
        "publisher": "eur-lex.europa.eu",
        "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A52026SC0696"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "tr-infrastructure-ppp-exposure",
    "country": "Türkiye",
    "topic": "Infrastructure financing",
    "title": "Private infrastructure financing and public contingent exposure",
    "thesis": "How can public-private infrastructure financing balance investment delivery with transparent long-term fiscal risk management?",
    "facts": "The IMF's 2026 fiscal transparency evaluation expects transport demand-guarantee payments of around 0.2% of GDP in 2026. It notes that aggregate PPP exposures are published but annual contractual cash flows over project lifetimes are not disclosed. The IMF's 2024 consultation documents several guarantee mechanisms. The Turkish authorities' accompanying statement cautions against adding overlapping commitments and stresses monitoring of contingent liabilities.",
    "context": "Expected payments are not final outturns or total PPP costs. Guarantees can facilitate investment; contingent exposure is not automatically public debt or evidence of waste. Editorial evidence disposition (5 December 2026): Verify demand-guarantee projection and disclosure scope; contingent risk not debt or waste. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.elibrary.imf.org",
        "url": "https://www.elibrary.imf.org/view/journals/019/2026/087/article-A001-en.xml"
      },
      {
        "publisher": "www.elibrary.imf.org",
        "url": "https://www.elibrary.imf.org/view/journals/002/2024/312/article-A001-en.xml"
      },
      {
        "publisher": "www.elibrary.imf.org",
        "url": "https://www.elibrary.imf.org/view/journals/002/2024/312/article-A003-en.xml"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-border-administration",
    "country": "United Kingdom",
    "topic": "Trade administration",
    "title": "Border autonomy and administrative costs",
    "thesis": "How can border autonomy be reconciled with efficient trade administration?",
    "facts": "It estimated fully implemented controls would cost traders £469 million annually, including costs that would have existed before EU exit.",
    "context": "Estimated programme costs are not exclusively incremental Brexit costs or final outturns; border security and regulatory autonomy are separate benefits.",
    "sources": [
      {
        "publisher": "www.nao.org.uk",
        "url": "https://www.nao.org.uk/press-releases/delays-and-uncertainty-hamper-post-eu-exit-border-ambitions/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-dental-recovery",
    "country": "United Kingdom",
    "topic": "Dental access",
    "title": "Dental recovery ambitions and delivery risks",
    "thesis": "How should dental recovery be evaluated against both incremental targets and underlying access?",
    "facts": "The February 2024 dental recovery plan sought 1.5 million additional courses of treatment by March 2025. The NAO's November 2024 investigation found it was not on course to meet this ambition. The NAO noted that even reaching the ambition would leave activity 2.6 million courses below the earlier pre-pandemic comparison.",
    "context": "The audit was a contemporaneous assessment, not a final March 2025 outturn. Courses of treatment differ from appointments and unique patients; England only. Editorial evidence disposition (5 December 2026): Verify ambition and contemporaneous audit; not final outcome, England only. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.nao.org.uk",
        "url": "https://www.nao.org.uk/press-releases/dental-recovery-plan-unlikely-to-deliver-target-of-1-5m-additional-treatments/"
      },
      {
        "publisher": "www.gov.uk",
        "url": "https://www.gov.uk/government/publications/our-plan-to-recover-and-reform-nhs-dentistry/faster-simpler-and-fairer-our-plan-to-recover-and-reform-nhs-dentistry"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-housing-supply-target",
    "country": "United Kingdom",
    "topic": "Housing supply",
    "title": "Housing construction ambitions and actual additions",
    "thesis": "How should progress toward a housing supply target be evaluated before its deadline?",
    "facts": "England recorded 203,690 net additional dwellings in 2025–26, down 2% annually. A November 2026 parliamentary answer reaffirmed the government's 1.5 million homes ambition for the parliamentary term. The annual total includes new construction, conversions and changes of use net of demolitions.",
    "context": "The parliamentary-term deadline has not passed. Annual housing additions and parliamentary-term totals use different periods; planning and market conditions matter. Editorial evidence disposition (5 December 2026): Verify net additions and parliamentary-term ambition; deadline not elapsed. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.gov.uk",
        "url": "https://www.gov.uk/government/statistics/housing-supply-net-additional-dwellings-england-2025-to-2026/housing-supply-net-additional-dwellings-england-2025-to-2026"
      },
      {
        "publisher": "questions-statements.parliament.uk",
        "url": "https://questions-statements.parliament.uk/written-questions/detail/2026-11-03/HL4903/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-social-housing-registers",
    "country": "United Kingdom",
    "topic": "Social housing",
    "title": "Social housing eligibility and limited availability",
    "thesis": "How can allocation systems balance competing needs when affordable social housing is scarce?",
    "facts": "English local authorities reported 1.34 million households on housing registers at 31 March 2025, the highest since 2014. Official letting statistics report that 56% of households newly entering social housing in 2024–25 had waited less than a year in the relevant authority area.",
    "context": "Waiting-list stocks and completed lettings differ; local eligibility rules vary and waiting times among successful applicants do not describe all applicants. Editorial evidence disposition (5 December 2026): Verify register stock and waiting times among successful applicants only. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.gov.uk",
        "url": "https://www.gov.uk/government/statistics/social-housing-lettings-in-england-april-2024-to-march-2025/social-housing-lettings-in-england-tenants-april-2024-to-march-2025"
      },
      {
        "publisher": "www.gov.uk",
        "url": "https://www.gov.uk/government/statistics/local-authority-housing-statistics-technical-notes-2024-to-2025/local-authority-housing-statistics-technical-notes-2024-25"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-tax-fiscal-consolidation",
    "country": "United Kingdom",
    "topic": "Fiscal policy",
    "title": "Rising tax revenues and slower consolidation",
    "thesis": "How can rising tax revenues coexist with slower fiscal consolidation?",
    "facts": "The October 2026 OBR outlook forecasts borrowing in 2026–27 through 2028–29 averaging around 0.5 percentage points of GDP higher than forecast in November 2025. The outlook identifies rising personal, capital and corporation taxes as revenue drivers and higher debt interest as a source of medium-term fiscal deterioration.",
    "context": "Forecast revisions are not observed fiscal outcomes; spending, growth, debt interest and policy changes all affect borrowing. This does not establish that tax increases caused the deterioration. Editorial evidence disposition (5 December 2026): Preview omits rising-revenue premise from title; verify OBR forecast vintage and add supported revenue comparison. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.gov.uk",
        "url": "https://www.gov.uk/government/publications/october-2026-economic-and-fiscal-outlook/economic-and-fiscal-outlook-october-2026"
      },
      {
        "publisher": "www.bankofengland.co.uk",
        "url": "https://www.bankofengland.co.uk/monetary-policy-report/2026/November-2026"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-council-finances",
    "country": "United Kingdom",
    "topic": "Local services",
    "title": "Aggregate funding growth and pressure on local services",
    "thesis": "How should local funding respond to population changes and increasingly complex service needs?",
    "facts": "The NAO's February 2025 report found English local authority settlement funding increased by 4% in real terms between 2015–16 and 2023–24, while per-person funding fell by 1%. At the time of the report, 42 councils had received exceptional financial support since 2020–21. The NAO identified rising service demand and delayed funding reform.",
    "context": "Settlement funding is not total council income or expenditure; local circumstances vary. Exceptional support does not establish insolvency or misconduct. Editorial evidence disposition (5 December 2026): Verify real settlement and per-person measures; not total council income. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.nao.org.uk",
        "url": "https://www.nao.org.uk/press-releases/whole-government-response-essential-to-local-authorities-financial-sustainability/"
      },
      {
        "publisher": "www.nao.org.uk",
        "url": "https://www.nao.org.uk/reports/local-government-financial-sustainability-2025/?nab=0"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-rail-public-ownership",
    "country": "United Kingdom",
    "topic": "Rail governance",
    "title": "Public ownership and operational accountability",
    "thesis": "How should a railway ownership transition be judged against measurable service outcomes?",
    "facts": "The Passenger Railway Services (Public Ownership) Act became law in November 2024, enabling public operators to replace franchised passenger services. A February 2026 parliamentary answer points to ORR operator-level punctuality and cancellation statistics for monitoring performance during the transition.",
    "context": "Ownership, infrastructure integration and service outcomes differ. No causal comparison of operators or post-transition performance is established here. Editorial evidence disposition (5 December 2026): Verify Act and monitoring arrangements; no causal ownership-performance comparison. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.gov.uk",
        "url": "https://www.gov.uk/guidance/great-british-railways"
      },
      {
        "publisher": "questions-statements.parliament.uk",
        "url": "https://questions-statements.parliament.uk/written-questions/detail/2026-02-12/113266"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-hs2-delivery",
    "country": "United Kingdom",
    "topic": "Infrastructure",
    "title": "High-speed rail commitments and programme reset",
    "thesis": "How should major infrastructure programmes adapt when original scope and delivery assumptions change?",
    "facts": "Following cancellation of HS2 Phase 2 in 2023, the NAO documented delivery and value-for-money risks in 2024 and assessed the programme reset in June 2026. The 2026 audit recognises progress in resetting the programme while warning against recurrence of earlier failures. DfT assessed completion as better value than cancellation.",
    "context": "Past spending is not itself justification for future spending; scope changes affect cost comparisons. The audit does not establish final completion cost or benefits. Editorial evidence disposition (5 December 2026): Verify audit chronology and programme reset; scope changes affect costs. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.nao.org.uk",
        "url": "https://www.nao.org.uk/reports/high-speed-two-reset/"
      },
      {
        "publisher": "www.nao.org.uk",
        "url": "https://www.nao.org.uk/reports/hs2-update-following-cancellation-of-phase-2/"
      },
      {
        "publisher": "www.nao.org.uk",
        "url": "https://www.nao.org.uk/press-releases/dft-makes-progress-but-must-get-reset-of-hs2-right-this-time-following-past-failures/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-fuel-poverty-efficiency",
    "country": "United Kingdom",
    "topic": "Energy affordability",
    "title": "Energy bill support and structural fuel poverty",
    "thesis": "How can short-term energy affordability measures be combined with lasting efficiency improvements?",
    "facts": "DESNZ's 2025–26 performance report describes targeted bill support and a £15 billion Warm Homes Plan intended to upgrade five million homes. The 2026 fuel poverty statistics monitor English households using the Low Income Low Energy Efficiency indicator; the official collection records an August 2026 correction to published statistics.",
    "context": "Programme budgets and intended upgrades are not completed installations. Fuel poverty measures depend on income, energy efficiency and methodology; bill support differs from structural improvements. Editorial evidence disposition (5 December 2026): Verify plan budget and intended upgrades; not completed installations. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.gov.uk",
        "url": "https://www.gov.uk/government/publications/desnz-annual-report-and-accounts-2025-to-2026/performance-report"
      },
      {
        "publisher": "www.gov.uk",
        "url": "https://www.gov.uk/government/collections/fuel-poverty-statistics"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-regional-output-disparity",
    "country": "United Kingdom",
    "topic": "Regional inequality",
    "title": "Regional development and unequal economic output",
    "thesis": "How should regional policy respond to persistent differences in economic activity and household resources?",
    "facts": "ONS regional accounts report 2024 GDP per head of £72,201 in London and £29,957 in North East England. ONS household-income statistics separately identify all five highest-income ITL3 areas in 2024 as being in London.",
    "context": "GDP per head is workplace-based output, not residents' income or purchasing power; commuting, prices and economic composition matter. Editorial evidence disposition (5 December 2026): Verify ONS regional GDP and income vintage; workplace output not resident income. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.ons.gov.uk",
        "url": "https://www.ons.gov.uk/economy/grossdomesticproductgdp/bulletins/regionaleconomicactivitybygrossdomesticproductuk/latest"
      },
      {
        "publisher": "www.ons.gov.uk",
        "url": "https://www.ons.gov.uk/economy/regionalaccounts/grossdisposablehouseholdincome/bulletins/regionalgrossdisposablehouseholdincomegdhi/latest"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-care-workforce-migration",
    "country": "United Kingdom",
    "topic": "Care workforce",
    "title": "Migration controls and social care recruitment",
    "thesis": "How can migration policy and domestic recruitment jointly address social care workforce needs?",
    "facts": "The overseas application route for care workers and senior care workers closed on 22 July 2025. Skills for Care reports around 96,000 vacancies on any given day in England's adult social care sector in 2025–26. The vacancy count fell 10.5% from the previous year; Skills for Care also reports declining domestic workforce numbers and continuing recruitment challenges.",
    "context": "UK visa rules and England workforce statistics have different geography. Transitional in-country routes remain; vacancy trends do not establish the causal impact of the closure. Editorial evidence disposition (5 December 2026): Verify visa closure and vacancy series; UK versus England coverage and no causal inference. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.gov.uk",
        "url": "https://www.gov.uk/government/publications/applying-for-health-and-social-care-jobs-in-the-uk-from-abroad/part-1-applying-for-health-and-social-care-jobs-in-the-uk-from-abroad"
      },
      {
        "publisher": "www.skillsforcare.org.uk",
        "url": "https://www.skillsforcare.org.uk/news-and-events/news/adult-social-care-vacancy-rate-falls-to-lowest-level-in-a-decade-as-workforce-grows"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-pension-administration",
    "country": "United Kingdom",
    "topic": "Pension administration",
    "title": "Pension entitlements and administrative accuracy",
    "thesis": "How can pension administration ensure that legally entitled recipients receive accurate payments?",
    "facts": "DWP estimates State Pension underpayments of £390 million, or 0.3% of expenditure, in financial year ending 2026. The National Insurance Fund account reports closure of the specific State Pension Underpayments LEAP exercise in 2025–26 with outstanding cases cleared.",
    "context": "Estimated annual underpayments are not the same as the accumulated correction exercise or unpaid arrears; closure of one exercise does not establish absence of other errors. Editorial evidence disposition (5 December 2026): Verify annual underpayment estimate and LEAP closure; different measures. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.gov.uk",
        "url": "https://www.gov.uk/government/statistics/fraud-and-error-in-the-benefit-system-financial-year-ending-fye-2026-estimates/fraud-and-error-in-the-benefit-system-financial-year-ending-fye-2026-estimates"
      },
      {
        "publisher": "www.gov.uk",
        "url": "https://www.gov.uk/government/publications/national-insurance-fund-accounts/great-britain-national-insurance-fund-account-for-the-year-ended-31-march-2026-accessible"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-emergency-procurement",
    "country": "United Kingdom",
    "topic": "Procurement",
    "title": "Emergency purchasing and competitive accountability",
    "thesis": "How can emergency procurement preserve speed while maintaining accountability and value for money?",
    "facts": "The NAO's 2020 COVID-19 procurement investigation identified £10.5 billion in new contracts awarded directly without competitive tendering. Current Procurement Act guidance distinguishes permitted direct-award grounds and generally requires a transparency notice before award.",
    "context": "Historical emergency contracts were governed by earlier regulations; direct awards can be lawful and necessary. Contract value is not proof of waste or corruption. Editorial evidence disposition (5 December 2026): Verify historic direct-award total and applicable rules; not proof of waste. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.nao.org.uk",
        "url": "https://www.nao.org.uk/press-releases/government-procurement-during-the-covid-19-pandemic/"
      },
      {
        "publisher": "www.gov.uk",
        "url": "https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-define-phase/direct-award-html"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-digital-legacy-resilience",
    "country": "United Kingdom",
    "topic": "Digital government",
    "title": "Digital modernisation and legacy-system resilience",
    "thesis": "How can digital government improve services while managing the risks of ageing infrastructure?",
    "facts": "The NAO reported that independent assessments of 58 critical departmental IT systems by August 2024 found significant gaps in cyber resilience. The government's subsequent modernisation roadmap outlines work on outdated systems, including priority benefits and pension services.",
    "context": "Assessed systems are not a representative census of all public IT; vulnerabilities do not establish actual breaches. Modernisation plans do not establish completed remediation. Editorial evidence disposition (5 December 2026): Verify assessment scope and findings; vulnerabilities not breaches. Original research retained; source claims not independently reopened in PP-07F-C and not cleared for publication.",
    "sources": [
      {
        "publisher": "www.nao.org.uk",
        "url": "https://www.nao.org.uk/press-releases/cyber-threat-to-uk-government-is-severe-and-advancing-quickly-spending-watchdog-finds/"
      },
      {
        "publisher": "roadmap-for-modern-digital-government.campaign.gov.uk",
        "url": "https://roadmap-for-modern-digital-government.campaign.gov.uk/digital-and-data-infrastructure/upgrading-outdated-legacy-systems/"
      }
    ],
    "evidenceNote": "Research article: evidence limitations remain; independent claim verification and final certification are incomplete."
  },
  {
    "id": "gb-gp-capacity-experience",
    "country": "United Kingdom",
    "topic": "Primary healthcare",
    "title": "More GP appointments and declining patient satisfaction",
    "thesis": "Why can increased primary care activity coexist with worsening patient experience?",
    "facts": "The audit examines demand, access to urgent care and capacity across the wider health system; its findings concern the historical period assessed.",
    "context": "Appointment counts do not measure unique patients, clinical quality or unmet demand; population and recording practices can change. Historical findings are not a current performance assessment.",
    "sources": [
      {
        "publisher": "www.nao.org.uk",
        "url": "https://www.nao.org.uk/press-releases/access-to-unplanned-or-urgent-care/"
      }
    ],
    "evidenceNote": "Research article: prior editorial review supports provisional publication; independent claim verification and final certification are incomplete."
  }
];

export const plannedCountries = ["United States","Germany","Cameroon","Türkiye","United Kingdom","France","Brazil","Argentina","India","South Africa","Hungary","Norway","Canada","Italy","Switzerland"];
