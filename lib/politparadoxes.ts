// Public candidate projection. Private research and editorial register are not included.
export type PublicInvestigation = { id: string; country: string; topic: string; title: string; thesis: string; facts: string; context: string; sources: { url: string; publisher: string }[]; };
export const paradoxes: PublicInvestigation[] = [
  {
    "id": "fr-wealth",
    "country": "France",
    "topic": "Social justice",
    "title": "Wealth protection and public funding",
    "thesis": "How should public services be financed when taxing large fortunes may also affect investment and capital mobility?",
    "facts": "The French National Assembly adopted a proposed minimum wealth tax in February 2025; the Senate rejected it on 12 June. The Senate's official explanation identifies a threshold of net wealth exceeding €100 million and a 2% minimum for the combined specified taxes. The debate explicitly addressed the distribution of tax burdens and the mobility of wealth.",
    "context": "Supporters frame the proposal as improving tax equity; opponents raise liquidity, investment, tax mobility and competitiveness concerns. The proposal was not enacted by the June 2025 Senate vote; its projected consequences are not observed outcomes. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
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
    ]
  },
  {
    "id": "cm-representation",
    "country": "Cameroon",
    "topic": "Representation",
    "title": "Anglophone grievances and institutional responses",
    "thesis": "What can announced legal and language reforms establish about the response to Anglophone grievances?",
    "facts": "International Crisis Group's August 2017 report records the creation of Common Law benches, recruitment of Anglophone magistrates and bilingual teachers, and new departments at the national magistracy school. These measures address institutional grievances; they do not establish the motives of officeholders.",
    "context": "The announced measures do not establish implementation or resolution of grievances. The original draft's claim about elite loyalty remains an unverified research lead, not a conclusion. Anglophone political positions vary. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "International Crisis Group",
        "url": "https://crisisgroup-staging.sbx.so/rpt/africa/cameroon/250-cameroons-anglophone-crisis-crossroads"
      }
    ]
  },
  {
    "id": "tr-freedom",
    "country": "Türkiye",
    "topic": "Freedom",
    "title": "Competitive elections and unequal freedoms",
    "thesis": "Can voters have meaningful electoral choices even when candidates compete under unequal conditions?",
    "facts": "The OSCE-led observation mission found that Türkiye's May 2023 presidential runoff offered genuine alternatives and was well administered, while the incumbent benefited from unequal campaign conditions and biased media coverage. Its final report reaffirmed the broader findings.",
    "context": "The observation findings concern electoral administration and campaign conditions, not individual voter motives or overseas voting patterns. Competitive choice and equality of campaigning are separate dimensions. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OSCE preliminary findings",
        "url": "https://odihr.osce.org/odihr/elections/turkiye/544723"
      },
      {
        "publisher": "OSCE final report announcement",
        "url": "https://odihr.osce.org/odihr/elections/turkiye/553963"
      }
    ]
  },
  {
    "id": "gb-sovereignty",
    "country": "United Kingdom",
    "topic": "Sovereignty",
    "title": "Autonomy and economic integration",
    "thesis": "What economic costs might a country accept in exchange for greater control over its own rules?",
    "facts": "The UK Office for Budget Responsibility assumes the trading relationship established by the EU–UK Trade and Cooperation Agreement effective 1 January 2021 will lower long-run productivity by 4% relative to continued EU membership. Its central trade assumption is a 15% reduction in trade intensity. The OBR's March 2024 forecast specifies a 15-year period for the full productivity effect.",
    "context": "These are counterfactual forecast assumptions, not measured losses or a claim that leaving the EU was an irrational choice. Regulatory autonomy, migration policy and democratic control may be valued independently of productivity. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OBR Brexit analysis",
        "url": "https://obr.uk/forecasts-in-depth/the-economy-forecast/brexit-analysis/"
      },
      {
        "publisher": "OBR March 2024 forecast",
        "url": "https://obr.uk/efo/economic-and-fiscal-outlook-march-2024/"
      }
    ]
  },
  {
    "id": "un-self",
    "country": "Universal",
    "topic": "Self-determination",
    "title": "When do principles apply consistently?",
    "thesis": "How should self-determination and territorial integrity be interpreted in different legal and historical circumstances?",
    "facts": "Article 1 of the UN Charter recognises self-determination of peoples, while Article 2 prohibits threats or use of force against states' territorial integrity or political independence. General Assembly resolution ES-11/4 reaffirms Ukraine's territorial integrity within its internationally recognised borders.",
    "context": "Self-determination and territorial integrity are distinct legal principles whose application depends on the circumstances. The Charter does not establish that every claim to secession is legally equivalent to another, or demonstrate inconsistent conduct by a particular actor. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "United Nations Charter",
        "url": "https://www.un.org/about-us/un-charter/chapter-1"
      },
      {
        "publisher": "UN General Assembly resolution",
        "url": "https://digitallibrary.un.org/record/3990400?ln=en"
      }
    ]
  },
  {
    "id": "un-income",
    "country": "Universal",
    "topic": "Income",
    "title": "Redistribution and persistent income inequality",
    "thesis": "Why can redistribution reduce inequality while leaving substantial differences in disposable income?",
    "facts": "The OECD's Government at a Glance 2025 report finds that taxes and transfers reduce measured income inequality in every OECD country with available data. Average post-tax-and-transfer inequality was 0.32 in both 2012 and 2021.",
    "context": "The results describe redistribution, not individual voting motives. Comparisons depend on the income measure and available country data; they do not establish support for specific tax programmes. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OECD Government at a Glance 2025",
        "url": "https://www.oecd.org/en/publications/2025/06/government-at-a-glance-2025_70e14c6c/full-report/poverty-and-inequality_5f7b56a0.html"
      }
    ]
  },
  {
    "id": "un-literacy",
    "country": "Universal",
    "topic": "Political literacy",
    "title": "Same label, different meaning",
    "thesis": "Can people meaningfully agree or disagree about an ideology if they use the same word to mean different things?",
    "facts": "Pew Research Center’s 2019 open-ended US survey found that respondents associated socialism with different ideas, including public programs, equality and dependence on government. Its separate survey found a quarter viewed both socialism and capitalism positively.",
    "context": "This demonstrates variation in meanings, not ignorance or contradiction by any particular political group. Public services alone do not define socialism. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Pew",
        "url": "https://www.pewresearch.org/politics/2019/10/07/in-their-own-words-behind-americans-views-of-socialism-and-capitalism/"
      },
      {
        "publisher": "Pew",
        "url": "https://www.pewresearch.org/short-reads/2019/06/25/stark-partisan-divisions-in-americans-views-of-socialism-capitalism/"
      }
    ]
  },
  {
    "id": "un-environment",
    "country": "Universal",
    "topic": "Environment",
    "title": "Climate goals and energy prices",
    "thesis": "How can governments reconcile climate goals with affordable energy and unpriced environmental costs?",
    "facts": "The IMF estimates global fossil fuel subsidies, including implicit subsidies, at $7.4 trillion in 2024. The IPCC identifies substantial reductions in fossil fuel use as a feature of net-zero energy systems.",
    "context": "Most of the IMF total represents unpriced social costs, not direct government payments. Affordable energy and transition costs are competing concerns. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "IMF 2025 subsidy update",
        "url": "https://www.imf.org/en/publications/wp/issues/2025/12/20/underpriced-and-overused-fossil-fuel-subsidies-data-2025-update-572729"
      },
      {
        "publisher": "IPCC AR6 energy systems",
        "url": "https://www.ipcc.ch/report/ar6/wg3/chapter/chapter-6/"
      }
    ]
  },
  {
    "id": "un-equality",
    "country": "Universal",
    "topic": "Unpaid care and economic participation",
    "title": "Economic participation and unpaid care responsibilities",
    "thesis": "How can economies recognise the value of unpaid care while expanding opportunities for paid employment?",
    "facts": "ILO estimates published in October 2024 indicate that 708 million women and 40 million men were outside the labour force because of care responsibilities in 2023. In June 2024 the International Labour Conference adopted a resolution on decent work and the care economy.",
    "context": "The estimates concern reported reasons for labour-force inactivity, not unemployment or individual preferences. Care work has social value; access to services, household choices and labour demand affect participation. The resolution is not evidence of subsequent implementation. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "ILO global estimates",
        "url": "https://www.ilo.org/resource/news/unpaid-care-work-prevents-708-million-women-participating-labour-market"
      }
    ]
  },
  {
    "id": "un-taxation",
    "country": "Universal",
    "topic": "Taxation",
    "title": "Tax reductions and public service financing",
    "thesis": "How can lower taxes and improved services be financed together?",
    "facts": "OECD research distinguishes the revenue and distributional effects of different tax sources and identifies potential long-term income gains from infrastructure and education spending. Reductions in revenue without offsetting changes constrain funding.",
    "context": "Tax cuts can alter behaviour and growth; financing can also change through other revenues, borrowing or spending priorities. No single outcome follows from every tax reduction. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OECD",
        "url": "https://www.oecd.org/en/publications/public-finance-economic-growth-and-inequality_094bdaa5-en.html"
      },
      {
        "publisher": "OECD",
        "url": "https://www.oecd.org/en/publications/the-effects-of-the-tax-mix-on-inequality-and-growth_c57eaa14-en.html"
      }
    ]
  },
  {
    "id": "un-wealth",
    "country": "Universal",
    "topic": "Wealth",
    "title": "Politicians' wealth and redistributive policy",
    "thesis": "What does research on politicians' wealth establish about redistributive preferences, and what remains unknown?",
    "facts": "A British Journal of Political Science article on public perceptions of politicians' wealth reviews earlier studies linking affluent politicians with more economically conservative policies and less redistribution. The cited literature concerns associations and political representation, not a universal rule about wealthy officeholders.",
    "context": "Personal wealth does not establish financial independence, conflicts of interest, or policy motives. The prior draft's separate German comparison was not independently revalidated and is not asserted here. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "BJPS",
        "url": "https://www.cambridge.org/core/journals/british-journal-of-political-science/article/like-em-rich-public-perceptions-and-opinions-of-politicians-wealth/D45108E3B9EEF3DB8005191975914729"
      }
    ]
  },
  {
    "id": "un-loyalty",
    "country": "Universal",
    "topic": "Leadership and loyalty",
    "title": "Can voters be persuaded despite opposing party leadership cues?",
    "thesis": "How receptive were US partisans to policy arguments when their own party leaders took an opposing position?",
    "facts": "A 2023 survey experiment using 24 policy issues tested whether messages from Donald Trump or Joe Biden diminished American partisans' receptivity to arguments and evidence. The authors report that receptivity to persuasive messages was not diminished by countervailing cues from their party leader.",
    "context": "The study does not demonstrate that voters ignore leaders or that every political environment behaves similarly. It tests a particular experimental mechanism. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "PubMed indexed research article",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36864137/"
      }
    ]
  },
  {
    "id": "un-representation",
    "country": "Universal",
    "topic": "Representation",
    "title": "Women's representation and village policy decisions",
    "thesis": "What can randomized reservations for women in Indian village councils reveal about representation and policy priorities?",
    "facts": "Chattopadhyay and Duflo's NBER Working Paper 8615 examines reserved leadership positions for women in Indian village councils through a randomized policy experiment. The research provides a case for studying whether descriptive representation changes participation and policy priorities.",
    "context": "The study's full findings were not independently inspected in this round; no precise effect size or causal result beyond its experimental design is asserted. The separate Cameroon comparison is retained under cm-representation. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "NBER working paper",
        "url": "https://www.nber.org/papers/w8615"
      }
    ]
  },
  {
    "id": "un-freedom",
    "country": "Universal",
    "topic": "Freedom",
    "title": "Freedom for ideas we dislike",
    "thesis": "Do people distinguish between protecting speech in principle and protecting speech they find objectionable?",
    "facts": "Pew's 2015 cross-national survey separately asked about criticism of government, offensive statements about religions and minorities, and calls for violent protests. Its 35-country survey published in 2025 found broad support for speech freedom and differing perceptions of its implementation.",
    "context": "Free expression is not an unlimited right to threaten or incite violence. Aggregate answers do not establish that the same individual applies inconsistent standards. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Pew 2015",
        "url": "https://www.pewresearch.org/global/feature/free-speech/"
      },
      {
        "publisher": "Pew 2025",
        "url": "https://www.pewresearch.org/global/2025/04/24/free-expression-seen-as-important-globally-but-not-everyone-thinks-their-country-has-press-speech-and-internet-freedoms/"
      }
    ]
  },
  {
    "id": "un-religion",
    "country": "Universal",
    "topic": "Religion",
    "title": "Religious freedom for whom?",
    "thesis": "How consistently is freedom of belief protected when religious communities disagree?",
    "facts": "Article 18 of the Universal Declaration of Human Rights protects the freedom to choose and practise a religion or belief. Pew's global monitoring distinguishes government restrictions on religion from restrictions arising through social hostility; its 2023 data show that harassment of religious communities remains common.",
    "context": "Legal rules, enforcement and social attitudes differ. The existence of restrictions does not identify which believers personally support them. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "UN",
        "url": "https://www.un.org/en/about-us/universal-declaration-of-human-rights"
      },
      {
        "publisher": "Pew",
        "url": "https://www.pewresearch.org/religion/2026/06/15/more-countries-had-elevated-levels-of-social-hostilities-involving-religion-in-2023/"
      }
    ]
  },
  {
    "id": "un-democracy",
    "country": "Universal",
    "topic": "Democracy and voting rights",
    "title": "Elections versus democratic safeguards",
    "thesis": "How do voters weigh democratic safeguards against preferred political outcomes?",
    "facts": "Graham and Svolik's 2020 US study combined candidate-choice experiments with evidence from Montana's 2017 special election. It examined whether voters trade democratic principles for party affiliation, ideology and preferred policies.",
    "context": "Experimental choices are not a complete measure of real-world electoral behaviour. Electoral administration and institutional safeguards should be assessed against their actual effects and legal context. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Yale",
        "url": "https://isps.yale.edu/resource/democracy-in-america-partisanship-polarization-and-the-robustness-of-support-for-democracy"
      },
      {
        "publisher": "APSR",
        "url": "https://www.cambridge.org/core/journals/american-political-science-review/article/abs/democracy-in-america-partisanship-polarization-and-the-robustness-of-support-for-democracy-in-the-united-states/C7C72745B1AD1FF9E363BBFBA9E18867"
      }
    ]
  },
  {
    "id": "un-diaspora",
    "country": "Universal",
    "topic": "External voting",
    "title": "Citizenship across borders and access to the ballot",
    "thesis": "How should electoral systems balance citizenship-based participation with practical barriers to voting from abroad?",
    "facts": "International IDEA's Voting from Abroad Database covers 216 countries and territories and documents variation in external voting arrangements, including postal, personal and electronic methods, as well as absence of external voting provisions in some jurisdictions.",
    "context": "Eligibility, election type and reference year vary. Residence abroad does not establish a voter's preferences or exposure to domestic policies. Administrative feasibility and equal political participation are competing considerations. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "International IDEA database",
        "url": "https://www.idea.int/data-tools/data/voting-abroad-database"
      },
      {
        "publisher": "International IDEA voting methods",
        "url": "https://www.idea.int/data-tools/data/question?database_theme=326&question_id=9377"
      }
    ]
  },
  {
    "id": "un-corruption",
    "country": "Universal",
    "topic": "Anti-corruption",
    "title": "Different standards for political allies?",
    "thesis": "Does party affiliation change how people evaluate the same alleged misconduct?",
    "facts": "Anduiza, Gallego and Muñoz's 2013 Spanish survey experiment found evidence of partisan bias in evaluations of corruption scenarios. The study also reports that political sophistication affects the degree of partisan bias.",
    "context": "This is evidence from a particular experiment, not evidence of wrongdoing by named politicians. The abstract does not establish the size or direction of the moderation effect for every subgroup. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Comparative Political Studies",
        "url": "https://doi.org/10.1177/0010414013489081"
      },
      {
        "publisher": "CSIC",
        "url": "https://ipp.csic.es/en/node/327886"
      }
    ]
  },
  {
    "id": "un-market",
    "country": "Universal",
    "topic": "Agricultural export competition",
    "title": "Export subsidy commitments and the limits of trade reform",
    "thesis": "How far does eliminating export subsidies address unequal competitive conditions in agricultural markets?",
    "facts": "At the 2015 Nairobi ministerial conference WTO members agreed to eliminate agricultural export subsidies subject to specified transition arrangements and disciplines on equivalent export measures. The WTO reports notified export subsidies fell from nearly US$6.7 billion in 1999 to about US$70 million in 2021.",
    "context": "Export subsidies are a narrower category than total domestic agricultural support. The decline predates and spans the Nairobi decision; it cannot all be attributed to that decision. Domestic support is governed by separate commitments. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "WTO Nairobi decision",
        "url": "https://www-server1.wto.org/english/thewto_e/minist_e/mc10_e/l980_e.htm"
      },
      {
        "publisher": "WTO agriculture briefing",
        "url": "https://www.wto.org/english/thewto_e/minist_e/mc14_e/briefing_notes_e/agriculture_e.htm"
      }
    ]
  },
  {
    "id": "un-sovereignty",
    "country": "Universal",
    "topic": "Sovereignty and nationalism",
    "title": "Independence in an interdependent world",
    "thesis": "How much policy autonomy is possible when essential resources depend on other countries?",
    "facts": "The IEA reports that Russia supplied approximately 45% of EU natural gas imports and nearly 40% of EU gas consumption in 2021. Its 2022 plan examined options to reduce that dependence, including associated energy trade-offs.",
    "context": "Economic dependence does not erase legal sovereignty. Diversification can improve resilience but may entail costs; the relevant comparison is between concrete alternatives. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "IEA ten-point plan",
        "url": "https://www.iea.org/reports/a-10-point-plan-to-reduce-the-european-unions-reliance-on-russian-natural-gas"
      }
    ]
  },
  {
    "id": "un-workers",
    "country": "Universal",
    "topic": "Workers",
    "title": "Worker protection and bargaining power",
    "thesis": "How do labour-market flexibility and workers' bargaining power affect the distribution of wages?",
    "facts": "ILO Working Paper 167 uses international survey data from 2006–2022 to examine labour-market concentration and wage inequality. It finds that institutions including collective bargaining and minimum wages appear to mitigate adverse distributional patterns.",
    "context": "The research is descriptive rather than a universal causal estimate. Workers and governments may also prioritize employment flexibility, productivity or business survival. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "ILO",
        "url": "https://www.ilo.org/publications/labour-market-concentration-and-wage-inequality-cross-country-descriptive"
      }
    ]
  },
  {
    "id": "un-fiscal",
    "country": "Universal",
    "topic": "Fiscal responsibility",
    "title": "Budget discipline during elections",
    "thesis": "Why can promises of fiscal restraint coexist with greater borrowing around elections?",
    "facts": "The IMF's April 2024 Fiscal Monitor estimates election-year deficits are on average 0.3 percentage points of GDP greater than deficits in other years, with actual deficits exceeding year-ahead forecasts by 0.4 percentage points of GDP.",
    "context": "These are cross-country averages, not a finding of misconduct by every incumbent. Recessions, emergencies and automatic stabilizers can justify borrowing; assess individual budgets in context. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "IMF",
        "url": "https://www.elibrary.imf.org/display/book/9798400255632/CH001.xml"
      }
    ]
  },
  {
    "id": "un-peace",
    "country": "Universal",
    "topic": "Peace",
    "title": "Collective security and the power to block it",
    "thesis": "How can an institution charged with collective security act when its permanent members disagree?",
    "facts": "The UN Charter assigns the Security Council primary responsibility for international peace and security while giving China, France, Russia, the United Kingdom and the United States permanent-member veto power. The UN publishes a historical record of vetoes.",
    "context": "The veto was designed to retain major-power participation. Its use may reflect disagreement over a resolution's terms, legality or consequences, not necessarily opposition to peace itself. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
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
    ]
  },
  {
    "id": "de-income",
    "country": "Germany",
    "topic": "Income",
    "title": "When tax preferences cross income brackets",
    "thesis": "Why might low-income and high-income voters prefer tax programmes that offer their own group less direct relief?",
    "facts": "ZEW's January 2025 modelling of federal election programmes found that proposed FDP, CDU/CSU and AfD tax changes particularly benefited higher earners, while SPD, Greens, Die Linke and BSW proposals concentrated relief on lower and middle incomes. This creates a potential trade-off both for a low-income FDP supporter and a high-income SPD supporter.",
    "context": "These are illustrative voter situations, not documented individual voting decisions. The modelling concerns proposals, not enacted policy. Public services, fiscal sustainability and growth expectations may matter more than immediate disposable income. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "ZEW",
        "url": "https://www.zew.de/en/press/latest-press-releases/who-would-benefit-from-the-parties-relief-plans"
      },
      {
        "publisher": "ZEW fiscal analysis",
        "url": "https://www.zew.de/en/press/latest-press-releases/fiscal-effects-of-federal-election-manifestos"
      }
    ]
  },
  {
    "id": "us-market",
    "country": "United States",
    "topic": "Free market",
    "title": "Protection at the border, costs at home",
    "thesis": "Can protecting domestic producers also increase the costs paid by domestic buyers?",
    "facts": "The USITC's 2023 retrospective analysis covered tariffs under sections 232 and 301 that remained active on 15 March 2022. It found import prices rose approximately in proportion to tariffs, so US importers bore nearly their entire cost. In the semiconductor sector, section 301 tariffs reduced imports by an estimated 72.3%, increased US prices by 4.1% and increased the value of domestic production by 6.4%. This illustrates the simultaneous protection and cost effects of tariff policy.",
    "context": "These are estimates for affected sectors, not total economy-wide or household impacts. Domestic production gains and strategic supply resilience may justify costs; importer incidence is distinct from consumer incidence. The study does not estimate later tariffs. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "USITC independent retrospective analysis",
        "url": "https://www.usitc.gov/press_room/news_release/2023/er0315_63679.htm"
      }
    ]
  },
  {
    "id": "us-literacy",
    "country": "United States",
    "topic": "Political literacy",
    "title": "One word, several meanings: socialism",
    "thesis": "What does opposition to or support for socialism mean when Americans define the term differently?",
    "facts": "Gallup's September 2018 open-ended survey found that 17% of American adults described socialism in terms of government ownership or control of productive resources, compared with 34% in 1949. Other answers referred to equality, benefits or other concepts.",
    "context": "An open-ended definition question measures expressed meanings, not a political literacy test. Differences can reflect historical and ideological traditions; the survey cannot establish which definition is objectively understood by an individual. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Gallup",
        "url": "https://news.gallup.com/opinion/polling-matters/243362/meaning-socialism-americans-today.aspx"
      },
      {
        "publisher": "Brookings",
        "url": "https://www.brookings.edu/articles/socialism-a-short-primer/"
      }
    ]
  },
  {
    "id": "us-health",
    "country": "United States",
    "topic": "Healthcare",
    "title": "Tax relief and the cost of health coverage",
    "thesis": "How should tax reductions be weighed against projected changes in access to health insurance?",
    "facts": "CBO's 2026 outlook estimates the Medicaid changes in the 2025 reconciliation law will reduce Medicaid enrolment by 12.9 million and increase the uninsured population by 7.5 million in 2034. The enrolment estimate includes approximately 1.5 million duplicate records for people expected to retain eligibility in their state of residence. The law also contains tax provisions; their distributional effects are treated separately in us-income.",
    "context": "These are modelled changes relative to baseline, not actual observed losses. Some enrolment changes involve duplicate records or continued eligibility in another state. Tax relief, programme integrity and coverage are distinct policy objectives. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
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
    ]
  },
  {
    "id": "cm-growth",
    "country": "Cameroon",
    "topic": "Growth and jobs",
    "title": "Growth without sufficient employment",
    "thesis": "Why might an expanding economy fail to generate enough productive jobs?",
    "facts": "The World Bank's 2026 update estimates 3.4% growth in 2025, insufficient for substantial poverty reduction and enough quality jobs.",
    "context": "Growth and distribution are different measures; population growth and job quality matter. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "World Bank 2026 economic update",
        "url": "https://www.worldbank.org/en/news/press-release/2026/11/19/cameroon-economic-update-2026-fiscal-and-debt-management-financing-for-development"
      },
      {
        "publisher": "World Bank macro poverty outlook October 2026",
        "url": "https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099648010232677089"
      }
    ]
  },
  {
    "id": "cm-debt",
    "country": "Cameroon",
    "topic": "Debt management",
    "title": "Below the debt ceiling, yet fiscally constrained",
    "thesis": "Can a government remain within a debt ceiling while struggling to meet its financing needs?",
    "facts": "The 2026 update reports debt below the regional ceiling alongside refinancing pressure, rising interest and arrears that restrict development spending.",
    "context": "A debt ratio does not measure near-term liquidity; maturity and interest costs matter. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "World Bank 2026 development update",
        "url": "https://www.worldbank.org/en/news/press-release/2026/11/19/cameroon-economic-update-2026-fiscal-and-debt-management-financing-for-development"
      }
    ]
  },
  {
    "id": "cm-oil",
    "country": "Cameroon",
    "topic": "Resource transparency",
    "title": "Oil receipts and treasury accountability",
    "thesis": "How can public resource revenue be made accountable when spending occurs outside ordinary treasury channels?",
    "facts": "The IMF 2025 review describes a commitment to transfer hydrocarbon receipts from SNH to the treasury after production costs and disclose expenditure formerly financed through direct interventions.",
    "context": "This is a reform commitment, not proof of theft or completed implementation. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "IMF country report 25/222",
        "url": "https://www.elibrary.imf.org/view/journals/002/2025/222/article-A001-en.xml"
      }
    ]
  },
  {
    "id": "cm-forest",
    "country": "Cameroon",
    "topic": "Environment",
    "title": "Forest wealth and development",
    "thesis": "Can natural wealth support development without eroding the ecosystems on which it depends?",
    "facts": "The World Bank's 2025 forest-focused update proposes preserving vulnerable ecosystems while developing forest services and ecotourism.",
    "context": "Conservation can impose local opportunity costs; community rights and benefit sharing matter. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "World Bank forest update",
        "url": "https://www.worldbank.org/en/news/press-release/2025/07/15/cameroon-economic-update-harnessing-forests-and-natural-wealth-for-sustainable-growth"
      }
    ]
  },
  {
    "id": "cm-textbooks",
    "country": "Cameroon",
    "topic": "Education",
    "title": "School access and learning resources",
    "thesis": "Can improvements in classroom resources coexist with barriers to attending school?",
    "facts": "The World Bank country overview reports textbook availability improving from one per 17 pupils before 2017 to one package of three essential textbooks per two pupils in 2022. Its February 2024 dedicated results article instead reports a baseline of 12 pupils per textbook in 2016 and the same improved package ratio in 2023. The sources describe different reporting dates; the country overview also describes continuing insecurity and fragility.",
    "context": "The different baseline ratios and reporting years are not reconciled; do not combine them or calculate a precise improvement factor. Project textbook provision is not a nationwide attendance, safety or learning outcome. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "World Bank country overview",
        "url": "https://www.worldbank.org/ext/en/country/cameroon"
      },
      {
        "publisher": "World Bank project results February 2024",
        "url": "https://www.worldbank.org/en/results/2024/02/01/turning-pages-transforming-lives-cameroon-textbook-revolution"
      }
    ]
  },
  {
    "id": "cm-work",
    "country": "Cameroon",
    "topic": "Structural transformation",
    "title": "Leaving farming without higher productivity",
    "thesis": "Does a shift away from agriculture necessarily create more productive jobs?",
    "facts": "The World Bank describes labour moving out of agriculture into low-productivity urban services.",
    "context": "Urban employment can still improve opportunities; sector changes alone do not measure household welfare. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "World Bank country overview",
        "url": "https://www.worldbank.org/ext/en/country/cameroon"
      }
    ]
  },
  {
    "id": "cm-exports",
    "country": "Cameroon",
    "topic": "Economic diversification",
    "title": "Agricultural exports and oil exposure",
    "thesis": "Does a change in the composition of exports demonstrate lasting economic diversification?",
    "facts": "The World Bank's country overview reports that stronger agricultural exports and softer imports helped narrow the current-account deficit in 2024 despite weaker oil production. Its updated country profile reports a widening deficit in 2025, reflecting weaker oil and log exports and higher imports despite strong cocoa exports.",
    "context": "Different World Bank releases revise historical deficit estimates; the direction of change is more robust than a cross-vintage numerical comparison. Agricultural export gains do not establish durable diversification or declining dependence on oil. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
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
    ]
  },
  {
    "id": "fr-pension",
    "country": "France",
    "topic": "Pensions",
    "title": "Retirement protection and fiscal pressure",
    "thesis": "How can pension adequacy be protected while financing an ageing population?",
    "facts": "The OECD 2026 survey notes postponement of pension reform and recommends resuming implementation to address ageing pressures.",
    "context": "Retirement age changes have unequal effects by occupation and health. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OECD France 2026",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/executive-summary_54991856.html"
      }
    ]
  },
  {
    "id": "fr-spending",
    "country": "France",
    "topic": "Public expenditure",
    "title": "High spending and service efficiency",
    "thesis": "Does spending more on public programmes necessarily deliver better services?",
    "facts": "The OECD reports public spending reached 57.2% of GDP in 2025, 7.4 percentage points above the euro-area average.",
    "context": "Spending levels alone do not establish service quality or waste. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OECD public finances",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/putting-public-finances-on-a-sustainable-path-while-boosting-long-term-growth_a7381159.html"
      }
    ]
  },
  {
    "id": "fr-climate",
    "country": "France",
    "topic": "Climate policy",
    "title": "Climate targets and policy uncertainty",
    "thesis": "How do changes in policy design affect the credibility of long-term climate commitments?",
    "facts": "The OECD 2026 survey reports delays and repeated design changes in energy and climate strategy.",
    "context": "Policy revisions can reflect changing circumstances; measure actual emissions separately. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OECD France 2026",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/executive-summary_54991856.html"
      }
    ]
  },
  {
    "id": "fr-employment",
    "country": "France",
    "topic": "Employment",
    "title": "Improving employment with a remaining international gap",
    "thesis": "Why can employment improve while remaining below the OECD average?",
    "facts": "The OECD reports 69.4% employment among people aged 15–64 in 2025 versus 70.4% across the OECD.",
    "context": "Employment rates depend on education, demographics and institutions. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OECD France 2026",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/executive-summary_54991856.html"
      }
    ]
  },
  {
    "id": "fr-industry",
    "country": "France",
    "topic": "Industrial policy",
    "title": "Competitiveness and the cost of support",
    "thesis": "How should public support for industry be judged against the economic benefits it produces?",
    "facts": "The OECD's 2026 France survey finds that private R&D remains relatively modest despite comparatively generous support schemes. It recommends improving the effectiveness of innovation and competitiveness measures.",
    "context": "R&D support levels and realised productivity gains are different measures. The OECD's assessment does not establish that individual schemes fail or that all industrial support is inefficient. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OECD France 2026",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/executive-summary_54991856.html"
      }
    ]
  },
  {
    "id": "fr-debt",
    "country": "France",
    "topic": "Fiscal responsibility",
    "title": "Fiscal consolidation and coalition constraints",
    "thesis": "How can fiscal commitments be implemented when legislators disagree about who should bear the adjustment?",
    "facts": "The OECD describes political uncertainty since 2024 and difficulty building agreement on fiscal measures in a hung parliament.",
    "context": "Parliamentary disagreement is legitimate; fiscal choices involve distribution and timing. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OECD public finances",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/putting-public-finances-on-a-sustainable-path-while-boosting-long-term-growth_a7381159.html"
      }
    ]
  },
  {
    "id": "fr-housing",
    "country": "France",
    "topic": "Housing finance",
    "title": "Access to credit and financial resilience",
    "thesis": "How can households gain access to housing finance without taking on excessive debt?",
    "facts": "The OECD discusses broadening prudential rules to account for renovation and other loans in housing debt-to-income assessments.",
    "context": "Tighter credit assessment can protect borrowers but restrict financing; the recommendation is not enacted law. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OECD public finances",
        "url": "https://www.oecd.org/en/publications/oecd-economic-surveys-france-2026_e88a1716-en/full-report/putting-public-finances-on-a-sustainable-path-while-boosting-long-term-growth_a7381159.html"
      }
    ]
  },
  {
    "id": "tr-inflation",
    "country": "Türkiye",
    "topic": "Inflation",
    "title": "Price stability and tight policy",
    "thesis": "Why might households still experience rising prices when inflation has fallen?",
    "facts": "The IMF reports annual inflation fell from 49.4% in September 2024 to 30.9% in December 2025 under tighter policy.",
    "context": "Falling inflation does not mean falling prices; distributional outcomes differ. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "IMF Türkiye 2025 consultation",
        "url": "https://www.imf.org/en/news/articles/2026/02/13/pr-26047-turkiye-imf-executive-board-concludes-2025-article-iv-consultation"
      }
    ]
  },
  {
    "id": "tr-deposits",
    "country": "Türkiye",
    "topic": "Currency protection",
    "title": "Currency stabilization and special guarantees",
    "thesis": "What happens when currency stabilization measures create special financial guarantees?",
    "facts": "The IMF records termination of new and renewed FX-protected deposit accounts for individuals in August 2025 except YUVAM accounts for eligible citizens abroad.",
    "context": "Different deposit schemes have different purposes; assess fiscal exposure and exchange risk. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "IMF staff report",
        "url": "https://www.elibrary.imf.org/view/journals/002/2026/043/article-A001-en.xml"
      }
    ]
  },
  {
    "id": "tr-reconstruction",
    "country": "Türkiye",
    "topic": "Fiscal policy",
    "title": "Fiscal tightening and earthquake recovery",
    "thesis": "How can a government restrain spending while meeting urgent reconstruction needs?",
    "facts": "The IMF staff report recommends additional fiscal savings while protecting earthquake reconstruction spending.",
    "context": "This is an IMF recommendation, not an implemented budget; reconstruction is an essential competing priority. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "IMF staff report",
        "url": "https://www.elibrary.imf.org/view/journals/002/2026/043/article-A001-en.xml"
      }
    ]
  },
  {
    "id": "gb-pensions",
    "country": "United Kingdom",
    "topic": "Pensions",
    "title": "Pension security and fiscal sustainability",
    "thesis": "How can pension incomes be protected without creating unsustainable future obligations?",
    "facts": "The OBR 2025 fiscal-risk report identifies the triple lock and population ageing as major drivers of projected pension expenditure.",
    "context": "Projections depend on assumptions; pension adequacy is a separate objective. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OBR fiscal risks 2025",
        "url": "https://obr.uk/frs/fiscal-risks-and-sustainability-july-2025/"
      }
    ]
  },
  {
    "id": "gb-housing",
    "country": "United Kingdom",
    "topic": "Housing",
    "title": "Housing costs and future pensioner support",
    "thesis": "How can retirement income protection be effective when housing costs remain high?",
    "facts": "The OBR identifies high housing costs relative to pensioner incomes as a risk for housing-benefit spending.",
    "context": "Housing tenure and regional rents vary; projections are conditional. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OBR fiscal risks 2025",
        "url": "https://obr.uk/frs/fiscal-risks-and-sustainability-july-2025/"
      }
    ]
  },
  {
    "id": "gb-climate",
    "country": "United Kingdom",
    "topic": "Climate",
    "title": "Climate commitments and fiscal costs",
    "thesis": "How should the near-term costs of climate action be weighed against future damage?",
    "facts": "The OBR 2025 report examines long-run fiscal costs from climate damage and mitigation.",
    "context": "Mitigation spending may avoid future damage; timing and uncertainty matter. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OBR fiscal risks 2025",
        "url": "https://obr.uk/frs/fiscal-risks-and-sustainability-july-2025/"
      }
    ]
  },
  {
    "id": "us-immigration",
    "country": "United States",
    "topic": "Immigration",
    "title": "Immigration as an electoral priority",
    "thesis": "How important is immigration to voters, and what can issue salience actually tell us about their preferences?",
    "facts": "Pew's September 2024 survey found 82% of Trump supporters called immigration very important to their vote, up 21 points from 2020.",
    "context": "The survey measures issue salience, not immigration histories or support for every specific policy. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Pew election issues 2024",
        "url": "https://www.pewresearch.org/politics/2024/09/09/issues-and-the-2024-election/"
      }
    ]
  },
  {
    "id": "de-pensions",
    "country": "Germany",
    "topic": "Gender and pensions",
    "title": "Equal rights and unequal retirement income",
    "thesis": "Why might equal formal pension rules produce different retirement incomes?",
    "facts": "The OECD reports women's average pensions were 26% below men's in 2024, with a larger gap in western Germany.",
    "context": "Lifetime earnings, care breaks and pension rules all contribute; the statistic is not a causal estimate. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "OECD pensions Germany 2025",
        "url": "https://www.oecd.org/en/publications/pensions-at-a-glance-2025-country-notes_8a53ef12-en/germany_c480c8fa-en.html"
      }
    ]
  },
  {
    "id": "br-growth",
    "country": "Brazil",
    "topic": "Growth",
    "title": "Economic expansion and household pressure",
    "thesis": "Why can economic growth coexist with financial pressure on households?",
    "facts": "The World Bank reports Brazilian real GDP grew 2.3% in 2025. Its country outlook projects slower growth and private consumption in 2026 amid high interest rates, a cooling labour market and rising household debt.",
    "context": "The 2025 growth estimate and the 2026 outlook refer to different periods. Forecast consumption developments are not final outcomes. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "World Bank Brazil overview",
        "url": "https://www.worldbank.org/ext/en/country/brazil"
      }
    ]
  },
  {
    "id": "br-trade",
    "country": "Brazil",
    "topic": "Trade",
    "title": "Domestic industry and openness",
    "thesis": "How should domestic industrial protection be balanced against opportunities from international competition?",
    "facts": "The World Bank identifies gradual trade openness and business-environment improvements as potential growth priorities.",
    "context": "This is policy advice, not evidence that every protection measure is harmful. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "World Bank Brazil overview",
        "url": "https://www.worldbank.org/ext/en/country/brazil"
      }
    ]
  },
  {
    "id": "br-tax",
    "country": "Brazil",
    "topic": "Tax reform",
    "title": "Simplification and transition costs",
    "thesis": "How can simpler tax rules improve productivity while creating adjustment costs?",
    "facts": "The World Bank expects indirect-tax reform to support medium-term productivity.",
    "context": "Expected gains are forecasts; transition and distributional impacts need assessment. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "World Bank Brazil overview",
        "url": "https://www.worldbank.org/ext/en/country/brazil"
      }
    ]
  },
  {
    "id": "us-fiscal",
    "country": "United States",
    "topic": "Fiscal responsibility",
    "title": "Fiscal priorities and mounting interest costs",
    "thesis": "How do mounting interest payments affect the ability to finance other public priorities?",
    "facts": "GAO's 2026 fiscal health report finds that federal net interest spending exceeded national defense spending in fiscal 2025. Publicly held debt reached $31.3 trillion in April 2026.",
    "context": "Debt reflects decisions spanning administrations, economic shocks and interest rates; the aggregate cannot be assigned to a single president or party. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-26-108610"
      }
    ]
  },
  {
    "id": "de-debt",
    "country": "Germany",
    "topic": "Fiscal discipline",
    "title": "Debt limits and exceptional borrowing",
    "thesis": "When is exceptional borrowing compatible with a commitment to fiscal discipline?",
    "facts": "On 18 March 2025 the outgoing Bundestag approved a constitutional amendment introduced by SPD and CDU/CSU, with 512 votes in favour and 206 against. It enabled a €500 billion infrastructure and climate fund outside ordinary debt-brake limits.",
    "context": "Investment borrowing can be reconciled with debt discipline under a revised rule. The vote itself does not establish that promised investments have been delivered. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Bundestag debate",
        "url": "https://www.bundestag.de/dokumente/textarchiv/2025/kw12-de-sondersitzung-1056916"
      },
      {
        "publisher": "Bundestag recorded vote",
        "url": "https://www.bundestag.de/parlament/plenum/abstimmung/abstimmung?id=951"
      }
    ]
  },
  {
    "id": "de-pay",
    "country": "Germany",
    "topic": "Gender equality",
    "title": "Equal opportunity and unequal hourly earnings",
    "thesis": "Why can formal equality coexist with differences in average hourly earnings?",
    "facts": "Destatis reports that in 2025 women's average gross hourly earnings were €22.81 compared with €27.05 for men, an unadjusted gap of 16%.",
    "context": "The unadjusted gap is not a measure of discrimination in equal work. Occupational mix, working arrangements, experience and other factors contribute. Regional details remain a research lead rather than a revalidated finding. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Destatis December 2025 press release",
        "url": "https://www.destatis.de/DE/Presse/Pressemitteilungen/2025/12/PD25_453_621.html"
      }
    ]
  },
  {
    "id": "gb-nhs",
    "country": "United Kingdom",
    "topic": "Healthcare",
    "title": "Universal access and waiting times",
    "thesis": "How can a commitment to universal healthcare coexist with lengthy waits for treatment?",
    "facts": "The Institute for Government's 2026 tracker reports that England's elective waiting list fell from 7.6 million at the 2024 election to 7.1 million in March 2026 before rising to 7.4 million in August.",
    "context": "Waiting-list entries are not unique people. Performance depends on demand, staffing and capacity; the sequence does not establish a single government's causal responsibility. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Institute for Government",
        "url": "https://www.instituteforgovernment.org.uk/publication/performance-tracker-2026/nhs"
      }
    ]
  },
  {
    "id": "gb-water",
    "country": "United Kingdom",
    "topic": "Public utilities",
    "title": "Private operation and environmental obligations",
    "thesis": "How should private utility operators be held accountable for public environmental obligations?",
    "facts": "Ofwat's wastewater investigation register records closed enforcement cases and published final decisions for Thames Water and Severn Trent, including breaches of wastewater obligations.",
    "context": "The findings concern specific companies and legal obligations, not all private operators or the causal effect of privatisation. Remedial actions and subsequent compliance require separate evaluation. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Ofwat",
        "url": "https://www.ofwat.gov.uk/investigation-into-sewage-treatment-works-and-networks/"
      },
      {
        "publisher": "Ofwat Severn Trent",
        "url": "https://www.ofwat.gov.uk/ofwat-finds-severn-trent-water-in-breach-of-wastewater-obligations/"
      }
    ]
  },
  {
    "id": "gb-aviation",
    "country": "United Kingdom",
    "topic": "Aviation",
    "title": "Expanding mobility and decarbonising flight",
    "thesis": "How can expanding air travel be reconciled with commitments to reduce aviation emissions?",
    "facts": "The Climate Change Committee's 2025 report found aviation emissions in 2024 above the trajectory expected in the 2022 Jet Zero Strategy and recommended stronger sectoral mitigation policy.",
    "context": "Air connectivity provides economic benefits. Cleaner fuels and technology may reduce emissions, but their deployment and lifecycle effects need assessment. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Climate Change Committee",
        "url": "https://www.theccc.org.uk/publication/progress-in-reducing-emissions-2025-report-to-parliament/"
      }
    ]
  },
  {
    "id": "br-oil",
    "country": "Brazil",
    "topic": "Environment and extraction",
    "title": "Protecting the Amazon while expanding oil production",
    "thesis": "How can forest conservation coexist with plans to develop additional fossil fuel resources?",
    "facts": "The Congressional Research Service's October 2026 report describes the Lula administration's support for environmental protection alongside oil and gas expansion, including prospective Amazon Basin production. Brazil's official inventory release reports a 27% reduction in net greenhouse gas emissions from 2022 to 2024.",
    "context": "Net national emissions are not the same as deforestation-only emissions. Exploration differs from production, and the figures do not establish the effects of individual oil projects. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "CRS report, October 29 2026",
        "url": "https://www.everycrsreport.com/files/2026-10-29_R46236_423f4844cafb269256f325c62aa917910f1254d1.html"
      },
      {
        "publisher": "Brazil government inventory release",
        "url": "https://www.gov.br/secom/pt-br/acompanhe-a-secom/noticias/2026/11/brasil-reduz-em-27-as-emissoes-de-gases-de-efeito-estufa-entre-2022-e-2024/"
      }
    ]
  },
  {
    "id": "br-electricity",
    "country": "Brazil",
    "topic": "Energy transition",
    "title": "Clean electricity and fossil-dependent transport",
    "thesis": "Why does a largely renewable electricity supply not guarantee low-carbon transport?",
    "facts": "Brazil's Energy Research Office reports renewables supplied 88.2% of electricity in 2024, compared with 22.5% of transport energy.",
    "context": "Electricity and transport energy have different denominators. Biofuel, electrification and infrastructure policies face different constraints; clean electricity alone does not mean a fully decarbonised economy. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "EPE",
        "url": "https://www.epe.gov.br/en/press-room/news/epe-publishes-the-summary-report-brazilian-energy-balance-2025"
      }
    ]
  },
  {
    "id": "br-poverty",
    "country": "Brazil",
    "topic": "Social protection",
    "title": "Reducing poverty while relying on transfers",
    "thesis": "How should immediate poverty relief through transfers be distinguished from durable improvements in earning opportunities?",
    "facts": "IBGE estimates that 4.4% of Brazil's population lived in extreme poverty in 2023, compared with a hypothetical 11.2% if federal social programmes had not been included in measured household resources.",
    "context": "The counterfactual removes transfers mechanically and is not a full behavioural model. Employment, productivity and programme design also influence long-term poverty. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "IBGE",
        "url": "https://agenciadenoticias.ibge.gov.br/en/agencia-news/2184-news-agency/news/42113-in-2023-poverty-in-the-country-drops-to-lowest-level-since-2012"
      }
    ]
  },
  {
    "id": "br-quotas",
    "country": "Brazil",
    "topic": "Equal opportunity",
    "title": "Universal educational opportunity and targeted admissions",
    "thesis": "How can universal equal opportunity be pursued through targeted admissions rules?",
    "facts": "Law 14.723 of November 2023 updated federal university quota rules, including provisions for quilombola students and other specified groups linked to population proportions.",
    "context": "Supporters emphasize remediation of structural barriers; objections may concern how individual disadvantage is measured. The law itself is not evidence that any beneficiary opposes the programme. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Brazil federal law",
        "url": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14723.htm"
      }
    ]
  },
  {
    "id": "br-sanitation",
    "country": "Brazil",
    "topic": "Public infrastructure",
    "title": "Household facilities and shared sanitation",
    "thesis": "Why does widespread access to household bathrooms not guarantee access to collective sanitation networks?",
    "facts": "IBGE's 2022 census found 97.8% of residents lived in homes with at least one exclusive-use bathroom, while 62.5% of the population had sewage collection.",
    "context": "Private bathroom access and sewer networks measure different services; alternative treatment systems can also be appropriate. The gap indicates a need to examine infrastructure access. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "IBGE",
        "url": "https://educa.ibge.gov.br/jovens/materias-especiais/22064-caracteristicas-dos-domicilios-censo-2022.html"
      }
    ]
  },
  {
    "id": "br-women",
    "country": "Brazil",
    "topic": "Political representation",
    "title": "Political equality and parliamentary representation",
    "thesis": "How can equal political rights coexist with unequal representation in parliament?",
    "facts": "IPU historical data report women held 18.1% of seats in Brazil's Chamber of Deputies in December 2024 and 17.2% in December 2025.",
    "context": "These are lower-chamber figures at specified dates, not the share across both parliamentary houses. Representation and policy influence are distinct. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "IPU Chamber of Deputies historical representation",
        "url": "https://data.ipu.org/parliament/BR/BR-LC01/data-on-women/"
      }
    ]
  },
  {
    "id": "br-carbon",
    "country": "Brazil",
    "topic": "Climate regulation",
    "title": "Carbon pricing and uneven emissions coverage",
    "thesis": "How can carbon pricing address emissions when sectors face different regulatory and practical constraints?",
    "facts": "Brazil enacted Law 15.042 on 11 December 2024 establishing a regulated emissions trading framework. Its official 2024 emissions inventory separately covers energy, industry, agriculture, land use and waste.",
    "context": "The law establishes a regulatory framework, not immediate universal pricing. Sector-specific coverage and implementation outcomes require separate assessment. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Brazil Law 15.042",
        "url": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l15042.htm"
      },
      {
        "publisher": "Brazil government",
        "url": "https://www.gov.br/secom/en/latest-news/2026-1/brazil-cuts-greenhouse-gas-emissions-by-27-from-2022-to-2024/"
      }
    ]
  },
  {
    "id": "ar-imf-reserves",
    "country": "Argentina",
    "topic": "IMF commitments",
    "title": "A reserve-building promise to the IMF",
    "thesis": "When a government commits to a creditor on a policy rule, how should a missed target be weighed against stated priorities such as price stability?",
    "facts": "The IMF's July 2025 first programme review confirmed that Argentina missed its mid-June net international reserves accumulation target and described corrective measures. Its May 2026 second review confirmed that the end-December 2025 reserves target was also missed, while most key performance criteria and indicative targets were met.",
    "context": "A missed programme target is not necessarily deliberate breach. The reviews identify external pressures, corrective measures and progress in fiscal and other reforms. Net international reserves differ from gross reserves. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "IMF first review",
        "url": "https://www.imf.org/en/news/articles/2025/07/31/pr25272-argentina-imf-completes-first-review-of-the-extended-arrangement-under-the-eff"
      },
      {
        "publisher": "IMF second review",
        "url": "https://www.imf.org/en/news/articles/2026/05/21/pr26165-argentina-imf-completes-2nd-rev-of-extended-arr-under-eff-concludes-2026-aiv-consultation"
      }
    ]
  },
  {
    "id": "ar-olivos-party",
    "country": "Argentina",
    "topic": "Public-health rules and officials' own conduct",
    "title": "Lockdown restrictions and accountability at the presidential residence",
    "thesis": "How should officials' compliance with public restrictions be assessed when alleged violations are addressed through court-approved reparations?",
    "facts": "Argentina's federal prosecution service records a gathering at the Olivos presidential residence on 14 July 2020 during pandemic restrictions. On 23 May 2022 a federal judge approved financial reparation agreements of ARS 1.6 million from Alberto Fernández and ARS 1.4 million from Fabiola Yáñez, with closure of the criminal case conditional on compliance. The cited announcement does not establish a subsequent final closure order.",
    "context": "Approval of the agreements is not a criminal conviction or proof of a later dismissal. The investigation concerns consistency between public restrictions and officials' conduct, not the merits of pandemic policy. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Argentine federal prosecution service",
        "url": "https://www.fiscales.gob.ar/fiscalias/san-isidro-el-juez-homologo-los-acuerdos-de-la-fiscalia-con-el-presidente-y-la-primera-dama-para-reparar-economicamente-el-dano-por-la-violacion-de-las-medidas-sanitarias/"
      }
    ]
  },
  {
    "id": "in-farm-laws",
    "country": "India",
    "topic": "Agriculture and consultation",
    "title": "Farm laws passed, then withdrawn",
    "thesis": "What does the withdrawal of legislation after sustained protest show about how reforms are consulted on and communicated?",
    "facts": "India's government confirms that Parliament passed three farm laws in September 2020 and subsequently passed the Farm Laws Repeal Bill in November 2021 following protests. On 19 November 2021 Prime Minister Narendra Modi announced the withdrawal and a proposed committee on minimum support prices, as reported by The Tribune.",
    "context": "The repeal and earlier enactment are documented. Supporters and opponents differed on market access and price protection; the scale of protest and economic effects are not quantified here. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "India Press Information Bureau",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1784165&lang=2&reg=48"
      },
      {
        "publisher": "The Tribune",
        "url": "https://www.tribuneindia.com/news/nation/govt-to-form-committee-to-make-msp-system-effective-promote-natural-farming-pm-modi-340283/amp"
      }
    ]
  },
  {
    "id": "in-shutdowns",
    "country": "India",
    "topic": "Digital connectivity and democratic freedoms",
    "title": "India's internet shutdown count",
    "thesis": "How should the frequency of internet shutdowns in a large democracy be weighed against public-order justifications?",
    "facts": "Documented: Access Now's KeepItOn report recorded 84 internet shutdowns in India in 2024; Myanmar led the global list (Scroll; Business Standard). Access Now counted 296 shutdowns in 54 countries in 2024, a record, and its own words place India far ahead of any other democratic government (Access Now).",
    "context": "Counterargument to weigh: authorities cite public order and security, and some shutdowns responded to violence. Limit: Access Now is an advocacy organisation counting publicly reported shutdowns; the legality of each order is not assessed here, no official Indian statement or legal framework is cited, and the record pairs no stated government commitment with the outcome. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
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
    ]
  },
  {
    "id": "in-coal-net-zero",
    "country": "India",
    "topic": "Climate and coal",
    "title": "A 2070 net-zero pledge and record coal output",
    "thesis": "A policy tension: how should a long-dated net-zero pledge be read alongside near-term expansion of coal output?",
    "facts": "Documented: at COP26 in November 2021 India presented five 'Panchamrit' elements including 500GW of non-fossil capacity by 2030 and net zero emissions by 2070 (PIB, Ministry of Environment). The Ministry of Coal reported that India's coal production surpassed one billion tonnes on 20 March 2025, eleven days earlier in the fiscal year than the previous year's total of 997.83 million tonnes was reached (PIB, Ministry of Coal).",
    "context": "Counterargument to weigh: India's pledge has a 2070 horizon and is paired with a call for climate finance from developed countries (PIB), and coal supports energy supply. Limit: rising coal output does not by itself breach a 2070 target; no cited source gives the coal share of India's power mix, so none is asserted. This is a tension between near-term trajectory and long-term pledge, not a violation. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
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
    ]
  },
  {
    "id": "za-electricity-access",
    "country": "South Africa",
    "topic": "Electricity access and reliability",
    "title": "Expanded household electricity access and the question of reliability",
    "thesis": "A policy tension: how should progress in household electricity access be assessed alongside supply reliability, which this record does not measure?",
    "facts": "SAnews's Census 2022 summary reports that the share of households with electricity for lighting rose from 58.1% in 1996 to 94.7% in 2022. A separate General Household Survey series reported by SAnews documents improved access over 2002–2025.",
    "context": "Census lighting and survey electricity-access measures may use different definitions. Neither establishes outage frequency or generation reliability. The original title's implication of declining supply is removed. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "SAnews Census 2022 summary",
        "url": "https://www.sanews.gov.za/index.php/south-africa/census-2022-results-show-sas-development-1994"
      },
      {
        "publisher": "SAnews (Stats SA)",
        "url": "https://www.sanews.gov.za/node/81705"
      }
    ]
  },
  {
    "id": "za-inequality-gini",
    "country": "South Africa",
    "topic": "Constitutional equality and inequality",
    "title": "A World Bank report ranking South Africa most unequal in 2022",
    "thesis": "A policy tension: what does persistent extreme inequality say about the distance between constitutional ideals and economic outcomes?",
    "facts": "A World Bank report released on 9 March 2022 described South Africa as ranking first in inequality among 164 countries in its global poverty database. The report assesses household income generation and inequality in the Southern African Customs Union.",
    "context": "This is a historical comparative ranking using the report's available data, not a claim about the current ranking. Data coverage, historical inequality and the distinction between legal equality and outcomes matter. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "World Bank primary report release",
        "url": "https://www.worldbank.org/en/news/press-release/2022/03/09/new-world-bank-report-assesses-sources-of-inequality-in-five-countries-in-southern-africa"
      },
      {
        "publisher": "Daily Maverick (reporting World Bank)",
        "url": "https://www.dailymaverick.co.za/article/2022-03-13-south-africa-the-worlds-most-unequal-country-world-bank-report/"
      }
    ]
  },
  {
    "id": "hu-cohesion-suspension",
    "country": "Hungary",
    "topic": "EU funds and rule-of-law conditions",
    "title": "Suspended cohesion funds and the procurement safeguards",
    "thesis": "A policy tension: how should a government's reliance on EU funding be weighed against the conditions the EU attaches to protecting that money?",
    "facts": "Documented: the Council decided in December 2022 to suspend EU payments of 55% of the commitments for three Hungarian cohesion-policy operational programmes, about €6.3 billion, until remedial measures were implemented, citing the risk of misappropriation of funds through corruption and improper procurement; the Commission had proposed €7.5 billion (65%) and the Council reduced the amount in view of Hungary's efforts and degree of cooperation (EUCRIM).",
    "context": "Counterargument to weigh: the Council reduced the amount from the Commission's proposal citing Hungary's efforts and degree of cooperation (EUCRIM), which indicates remedial steps were under way. Limit: no cited source documents the Hungarian government's own position on the mechanism, so none is asserted; Agence Europe is a pre-vote report and the adopted decision text and later decisions on the funds were not verified. No wrongdoing by any named person is alleged. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "EUCRIM",
        "url": "https://eucrim.eu/news/council-adopted-historic-decision-on-budget-protection-vis-a-vis-hungary-conditions-also-for-rrf-payments/"
      },
      {
        "publisher": "Agence Europe",
        "url": "https://agenceurope.eu/en/bulletin/article/13084/19/eu-council-could-adopt-on-thursday-15-december-decision-suspending-55-of-cohesion-policy-funds-for-hungary"
      }
    ]
  },
  {
    "id": "ca-wait-times",
    "country": "Canada",
    "topic": "Universal healthcare and access",
    "title": "Higher surgical volumes and persistent waits",
    "thesis": "A policy tension: how should a system that guarantees coverage be judged when access to timely care falls short of its own benchmarks?",
    "facts": "CIHI's June 2025 release reports that Canada performed 26% more hip replacements and 21% more knee replacements in 2024 than in 2019, while patients still waited longer for priority procedures including hip and knee replacements than before the pandemic.",
    "context": "Procedure volumes are not access for all eligible patients. Provincial differences, demand and capacity matter; the 2024 comparison is historical. The earlier 2023 benchmark figures remain in the archived draft and are not represented as current. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "CIHI 2025 priority procedures",
        "url": "https://www.cihi.ca/en/wait-times-for-priority-procedures-in-canada-2025"
      },
      {
        "publisher": "CIHI June 2025 release",
        "url": "https://www.cihi.ca/en/news/longer-wait-times-for-surgeries-and-diagnostic-imaging-persist-across-canada-compared-with-the-pre"
      }
    ]
  },
  {
    "id": "ch-nuclear-disarmament-treaty",
    "country": "Switzerland",
    "topic": "Disarmament",
    "title": "Opposing nuclear war without joining a prohibition treaty",
    "thesis": "What distinguishes a disarmament objective from the choice of international legal instruments?",
    "facts": "Switzerland's Federal Council decided in March 2024 not to change its position on joining the Treaty on the Prohibition of Nuclear Weapons, citing its preferred non-proliferation approach. In April 2026 it recommended rejecting the accession initiative without a counter-proposal.",
    "context": "These decisions express the Federal Council's position, not a commitment to join this specific treaty or a claim about the outcome of any future vote. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Swiss FDFA 2024 decision",
        "url": "https://www.eda.admin.ch/en/nsb?id=100539"
      },
      {
        "publisher": "Swiss FDFA 2026 recommendation",
        "url": "https://www.eda.admin.ch/en/newnsb/pGAnACKbvc8jyUpe-I9xY"
      }
    ]
  },
  {
    "id": "us-veterans-pacific-access",
    "country": "United States",
    "topic": "Overseas healthcare",
    "title": "Military service and geographic benefit barriers",
    "thesis": "How should overseas veterans' healthcare access be balanced with practical delivery constraints?",
    "facts": "Congress authorized expanded services and travel reimbursement in 2024; GAO reported that VA reconsidered its initial decision not to exercise the authority and was pursuing selected services in August 2026 without a stated timetable.",
    "context": "The authority is discretionary, eligibility varies and cross-border delivery entails logistical and equity considerations. Partial implementation is not equivalent to statutory noncompliance. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-26-109152"
      }
    ]
  },
  {
    "id": "us-productivity-compensation",
    "country": "United States",
    "topic": "Labour economics",
    "title": "Productivity growth and compensation growth",
    "thesis": "How should productivity gains be evaluated alongside workers' purchasing power?",
    "facts": "A 2017 BLS analysis decomposes the divergence into changes in labour income share and differences between consumer and output price deflators.",
    "context": "Compensation includes benefits as well as wages; measurement choices and sector composition matter. The historical analysis does not establish a current numerical gap. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "BLS",
        "url": "https://www.bls.gov/opub/btn/volume-6/understanding-the-labor-productivity-and-compensation-gap.htm"
      }
    ]
  },
  {
    "id": "us-retirement-benefit-access",
    "country": "United States",
    "topic": "Retirement security",
    "title": "Retirement benefits and uneven access",
    "thesis": "How does a shift in retirement plan design redistribute responsibility for retirement security?",
    "facts": "CRS analysis published July 24, 2026, using BLS data, identifies increased defined contribution access and decreased defined benefit access.",
    "context": "Access differs from participation and adequacy; workers may have other savings or Social Security benefits. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "CRS (archived copy)",
        "url": "https://www.everycrsreport.com/reports/IF13274.html"
      }
    ]
  },
  {
    "id": "us-tipped-wage-floor",
    "country": "United States",
    "topic": "Labour standards",
    "title": "Minimum wage and tip credits",
    "thesis": "How can minimum compensation be ensured when part of earnings depends on customers?",
    "facts": "The Department of Labor explains the conditions for the federal tip credit, including retention of tips subject to lawful pooling arrangements.",
    "context": "State rules may provide greater protections; the direct wage is not the legally required total compensation floor. The rule alone does not demonstrate violations. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Department of Labor",
        "url": "https://www.dol.gov/agencies/whd/minimum-wage/faq"
      }
    ]
  },
  {
    "id": "us-grocery-purchasing-power",
    "country": "United States",
    "topic": "Market concentration",
    "title": "Supply shortages and unequal purchasing power",
    "thesis": "How can supply contracts support reliability without unduly disadvantaging smaller competitors?",
    "facts": "The FTC examined supply disruptions and purchasing practices, including contractual delivery penalties.",
    "context": "Contractual service standards can improve reliability; the study does not establish that every large retailer acted unlawfully. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "FTC",
        "url": "https://search.ftc.gov/news-events/news/press-releases/2024/03/ftc-releases-report-grocery-supply-chain-disruptions"
      }
    ]
  },
  {
    "id": "us-securities-enforcement-remedies",
    "country": "United States",
    "topic": "Corporate accountability",
    "title": "Enforcement orders and actual recovery",
    "thesis": "Which measures best capture the effectiveness of securities enforcement?",
    "facts": "The SEC's November 2024 annual enforcement announcement reports actions filed and financial remedies ordered.",
    "context": "The size of remedies may reflect a few large cases; it cannot alone measure deterrence, collection or market-wide misconduct. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "SEC",
        "url": "https://www.sec.gov/newsroom/press-releases/2024-186"
      }
    ]
  },
  {
    "id": "us-chips-research-delivery",
    "country": "United States",
    "topic": "Industrial research",
    "title": "Manufacturing progress and research delivery",
    "thesis": "How can industrial policy sustain both manufacturing capacity and long-term innovation?",
    "facts": "GAO identified cancellations representing $7.8 billion of $11 billion appropriated for research and development and reported that Commerce lacked a full implementation plan at the time of review.",
    "context": "Cancellation of awards is not equivalent to loss of all appropriated funds. A revised research approach could deliver results later; the finding is time-bound. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-26-109121"
      }
    ]
  },
  {
    "id": "us-crop-insurance-income",
    "country": "United States",
    "topic": "Agriculture",
    "title": "Risk protection and subsidy targeting",
    "thesis": "How should insurance assistance balance broad participation and income targeting?",
    "facts": "GAO's 2015 analysis examined 2009–2013 data; its recommendation remained open as of February 2026.",
    "context": "Historical estimates do not establish future savings; participation and risk pooling may respond to subsidy changes. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-15-356"
      }
    ]
  },
  {
    "id": "us-well-reclamation-bonds",
    "country": "United States",
    "topic": "Environmental accountability",
    "title": "Resource extraction and cleanup liabilities",
    "thesis": "How can financial assurance reflect the eventual cost of environmental restoration?",
    "facts": "BLM identified 89 additional wells between July 2017 and April 2019 for which it would be responsible for cleanup because bonds were insufficient.",
    "context": "The findings concern historical bonding arrangements; they do not establish current bond adequacy or liability for every operator. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://www.gao.gov/products/gao-19-615"
      }
    ]
  },
  {
    "id": "us-procurement-competition",
    "country": "United States",
    "topic": "Procurement",
    "title": "Competitive purchasing and contracting exceptions",
    "thesis": "How can procurement oversight distinguish justified exceptions from avoidable restrictions on competition?",
    "facts": "GAO analysis of procurement data reported rates of 84% for civilian agencies and about 53% for defense agencies.",
    "context": "Noncompetitive procurement may be lawful and justified by technical requirements or market conditions; the rate alone does not demonstrate waste. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "GAO",
        "url": "https://files.gao.gov/multimedia/Federal_Government_Contracting/index.html"
      }
    ]
  },
  {
    "id": "fr-primary-care-access",
    "country": "France",
    "topic": "Healthcare access",
    "title": "Universal coverage and local access",
    "thesis": "How can universal health coverage translate into timely access to primary-care professionals across French regions?",
    "facts": "The audit describes geographical barriers affecting access to general practitioners and other first-contact health professionals.",
    "context": "Insurance coverage and physical availability are separate dimensions; regional conditions vary. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Cour des comptes",
        "url": "https://www.ccomptes.fr/fr/publications/organisation-territoriale-des-soins-de-premier-recours"
      }
    ]
  },
  {
    "id": "fr-renovation-measured-savings",
    "country": "France",
    "topic": "Energy efficiency",
    "title": "Renovation subsidies and actual energy savings",
    "thesis": "How should renovation subsidies be evaluated when estimated energy savings differ from actual household consumption?",
    "facts": "Approximately 241,000 dwellings benefited from completed files; the statistical service distinguishes conventional energy estimates from realised savings.",
    "context": "Occupant behaviour, installation quality and weather affect actual consumption; theoretical estimates remain useful for comparing measures. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "SDES",
        "url": "https://www.statistiques.developpement-durable.gouv.fr/les-renovations-energetiques-par-geste-aidees-par-maprimerenov-en-2024"
      }
    ]
  },
  {
    "id": "fr-apprenticeship-controls",
    "country": "France",
    "topic": "Vocational training",
    "title": "Apprenticeship support and financial controls",
    "thesis": "How can apprenticeship support expand participation while maintaining proportionate controls against misuse?",
    "facts": "The audit identifies weaknesses in prevention, detection and treatment of abuse across a system involving training finance and employer assistance.",
    "context": "Apprenticeship support can improve access to employment; risk exposure does not demonstrate that funds were actually misused. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Cour des comptes",
        "url": "https://www.ccomptes.fr/fr/publications/les-abus-et-les-fraudes-aux-aides-lapprentissage"
      }
    ]
  },
  {
    "id": "fr-civil-justice-delays",
    "country": "France",
    "topic": "Justice",
    "title": "Faster justice and persistent case delays",
    "thesis": "How can French civil courts reduce lengthy proceedings without compromising procedural safeguards?",
    "facts": "The report identifies average durations of 18.9 months for divorce and 17.7 months for social litigation in 2024.",
    "context": "Case complexity and procedural safeguards affect duration; aggregate improvement may coexist with category-specific delays. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Sénat",
        "url": "https://www.senat.fr/rap/l25-139-317/l25-139-317_mono.html"
      }
    ]
  },
  {
    "id": "fr-training-procurement-target",
    "country": "France",
    "topic": "Public procurement",
    "title": "Central purchasing and limited adoption",
    "thesis": "When does centralised purchasing create greater value than local purchasing?",
    "facts": "The audit reports that the state employee training budget increased by 70% between 2018 and 2025 and recommends focusing shared contracts on needs with substantial savings potential.",
    "context": "A low adoption rate is not proof of waste; decentralised purchasing can be suitable for specialised training needs. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Cour des comptes",
        "url": "https://www.ccomptes.fr/fr/publications/les-marches-interministeriels-de-formation-des-agents-de-letat-un-usage-recentrer"
      }
    ]
  },
  {
    "id": "fr-medicine-supply-resilience",
    "country": "France",
    "topic": "Health sovereignty",
    "title": "Access to medicines and supply interruptions",
    "thesis": "How can medicine supply resilience be improved while maintaining affordability?",
    "facts": "The Court's September 2025 publication discusses persistent supply difficulties, notably for anti-infective and cardiovascular medicines, and the public response.",
    "context": "Notifications include risks and actual shortages; they do not count unique medicines or affected patients and can be influenced by reporting practices. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Cour des comptes",
        "url": "https://www.ccomptes.fr/fr/publications/le-bon-usage-des-produits-de-sante"
      }
    ]
  },
  {
    "id": "ar-industrial-capacity",
    "country": "Argentina",
    "topic": "Industrial development",
    "title": "Installed production capacity and actual utilisation",
    "thesis": "How can industrial policy distinguish productive investment from effective use of existing capacity?",
    "facts": "INDEC's official indexed September 2026 release reports manufacturing capacity utilisation of 60.1%, compared with 61.4% in September 2025. Its indicator measures the proportion of available industrial capacity used.",
    "context": "The dated PDF could not be opened; the figures match the official indexed release. Idle capacity may reflect demand, maintenance, sector structure or investment cycles, not necessarily policy failure. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "INDEC",
        "url": "https://www.indec.gob.ar/Nivel4/Tema/3/6/15"
      }
    ]
  },
  {
    "id": "ar-digital-device-access",
    "country": "Argentina",
    "topic": "Digital inclusion",
    "title": "Internet connectivity and access to computers",
    "thesis": "How can digital inclusion measure practical capability as well as connectivity?",
    "facts": "INDEC's Q4 2024 survey of 31 urban agglomerations reports 93.7% of households had internet access and 60.3% had access to a computer, including tablets. Among surveyed persons aged four or older, 89.7% used the internet.",
    "context": "Household access and individual use have different denominators. Smartphones can support many tasks; computer access is not a direct measure of digital literacy. These are historical urban survey results, not nationwide individual deprivation. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "INDEC dated MAUTIC Q4 2024 report, page 3",
        "url": "https://www.indec.gob.ar/uploads/informesdeprensa/mautic_05_25FD0D0C4A71.pdf"
      }
    ]
  },
  {
    "id": "in-water-functionality",
    "country": "India",
    "topic": "Rural water",
    "title": "Tap connections and reliable supply",
    "thesis": "How should rural water investment be judged by actual service reliability?",
    "facts": "The March 12 2026 ministry reply reports 87% received water in the preceding week, 84% received scheduled supply, and 80% received at least 55 litres per capita daily; functionality combines quantity, quality and regularity.",
    "context": "Surveyed villages are not a national connection-rate estimate; connection infrastructure and reliable service are separate measures. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Jal Shakti Ministry",
        "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2238852&lang=1&reg=3"
      }
    ]
  },
  {
    "id": "in-groundwater-local-stress",
    "country": "India",
    "topic": "Water resources",
    "title": "National water availability and local over-extraction",
    "thesis": "How can groundwater management reflect local scarcity rather than national averages?",
    "facts": "The December 31 2024 release estimates annual extraction of 245.64 billion cubic metres and extractable resources of 406.19 billion cubic metres; safe units rose to 73.4% from 62.6% in 2017.",
    "context": "National averages conceal local aquifer conditions; assessment units differ in size and population. No individual agricultural policy causation is established. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Jal Shakti Ministry",
        "url": "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2089039&lang=2&reg=48"
      }
    ]
  },
  {
    "id": "in-urban-sewage-capacity",
    "country": "India",
    "topic": "Urban sanitation",
    "title": "Urban sewage generation and treatment capacity",
    "thesis": "How can urban sanitation investment close the gap between wastewater generation and effective treatment?",
    "facts": "The December 2022 government reply reproduces the CPCB estimates and describes measures supporting reuse of treated wastewater.",
    "context": "Installed capacity is not actual treated volume; decentralised systems and subsequent investments may change the picture. This is a historical national estimate, distinct from the existing Ganges mission investigation. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Government parliamentary reply",
        "url": "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1884892&lang=2&reg=48"
      }
    ]
  },
  {
    "id": "za-food-access",
    "country": "South Africa",
    "topic": "Food security",
    "title": "National food access and regional disparities",
    "thesis": "How should food-security programmes address local needs?",
    "facts": "Stats SA reports the national figure remained 4.2 percentage points above its 2019 level.",
    "context": "Self-reported adequacy is not a direct measure of calorie intake or agricultural output; regional sampling uncertainty matters. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Statistics South Africa",
        "url": "https://www.statssa.gov.za/?PPN=P0318&SCH=74563&page_id=1856"
      }
    ]
  },
  {
    "id": "za-grant-reach",
    "country": "South Africa",
    "topic": "Social protection",
    "title": "Expanded grant coverage and persistent need",
    "thesis": "How can social protection be assessed alongside income security and employment?",
    "facts": "Stats SA attributes much of the increase to uptake of the COVID-19 social relief grant.",
    "context": "Grant receipt does not establish dependency or programme failure; eligibility and household composition matter. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Statistics South Africa",
        "url": "https://www.statssa.gov.za/?PPN=P0318&SCH=74563&page_id=1856"
      }
    ]
  },
  {
    "id": "za-medical-aid-regions",
    "country": "South Africa",
    "topic": "Healthcare financing",
    "title": "Medical aid coverage and regional differences",
    "thesis": "How can healthcare access be assessed beyond insurance membership?",
    "facts": "Stats SA reports roughly ten million individuals covered.",
    "context": "Medical aid is not synonymous with access to healthcare; uninsured people may use public or privately paid services. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Statistics South Africa",
        "url": "https://www.statssa.gov.za/?PPN=P0318&SCH=74563&page_id=1856"
      }
    ]
  },
  {
    "id": "za-financial-inclusion",
    "country": "South Africa",
    "topic": "Financial access",
    "title": "Digital access and uneven credit access",
    "thesis": "How can financial inclusion be assessed beyond digital connectivity?",
    "facts": "Stats SA gender financial inclusion analysis reports differing household patterns across access measures.",
    "context": "Household headship is not individual gender; credit cards are not the only credit instrument and lower use does not necessarily imply exclusion. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "Statistics South Africa",
        "url": "https://www.statssa.gov.za/?p=18726"
      }
    ]
  },
  {
    "id": "it-healthcare-access",
    "country": "Italy",
    "topic": "Healthcare",
    "title": "Italy's specialist-care waiting times and affordability",
    "thesis": "How can healthcare provision be assessed through timely and affordable access?",
    "facts": "ISTAT's annual report infographic identifies waiting lists (6.8% of population) and difficulty paying (5.3%) as reasons for foregoing specialist services in 2024. The reasons may overlap.",
    "context": "Self-reported unmet need is not equivalent to the share denied treatment. Do not sum reasons or attribute the outcome to a single policy. More recent 2025 data identified in indexed parliamentary evidence require full verification. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "ISTAT",
        "url": "https://www.istat.it/infografiche/infografiche-rapporto-annuale-2025/"
      }
    ]
  },
  {
    "id": "it-real-household-income",
    "country": "Italy",
    "topic": "Living standards",
    "title": "Household income recovery and long-term purchasing power",
    "thesis": "How should short-term income recovery be evaluated against long-term household purchasing power?",
    "facts": "ISTAT's 2024–2025 living conditions release reports mean net household income of EUR39,501 in 2024 and median EUR31,704. The 2025 poverty or social exclusion composite indicator declined from 23.1% to 22.6%.",
    "context": "Household composition and income distribution may change over time; real household income differs from individual wages, GDP and consumption. No specific policy causation established. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "ISTAT",
        "url": "https://www.istat.it/en/press-release/living-conditions-and-household-income-year-2025/"
      }
    ]
  },
  {
    "id": "it-protected-land-target",
    "country": "Italy",
    "topic": "Biodiversity",
    "title": "Protected land coverage and biodiversity objectives",
    "thesis": "How can protected-area expansion and effective management advance biodiversity objectives?",
    "facts": "ISTAT's 2026 SDG report records an increase of only 0.1 percentage points since 2012. Its report separately identifies marine protection coverage of 11.6% in 2024.",
    "context": "Designation is not proof of effective conservation, and marine and terrestrial denominators differ. The 2030 deadline has not yet elapsed, so this is a progress gap rather than a missed deadline. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "ISTAT",
        "url": "https://www.istat.it/produzione-editoriale/rapporto-sdgs-2026/"
      }
    ]
  },
  {
    "id": "un-aid-target",
    "country": "Universal",
    "topic": "Development finance",
    "title": "Development assistance commitments and donor budgets",
    "thesis": "Development assistance commitments and donor budgets — what explains the difference between ambitions and outcomes?",
    "facts": "The April 2026 release identifies Denmark, Luxembourg, Norway and Sweden as exceeding the target; eight of 34 DAC members maintained or increased aid.",
    "context": "Preliminary figures may be revised; the target is not a universally binding legal obligation. Aid volume is not equivalent to effectiveness. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "www.oecd.org",
        "url": "https://www.oecd.org/en/about/news/press-releases/2026/04/international-aid-fell-sharply-in-2025-says-oecd.html"
      }
    ]
  },
  {
    "id": "de-electoral-reform",
    "country": "Germany",
    "topic": "Electoral design",
    "title": "Smaller parliament and constituency representation",
    "thesis": "How should proportional representation be balanced against local representation?",
    "facts": "The court accepted second-vote coverage in principle but required correction of the five-percent threshold arrangement, retaining the basic-mandate exception on an interim basis.",
    "context": "Proportionality, local representation and parliament size are competing design goals; judicial correction is not wholesale invalidation. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "www.bundesverfassungsgericht.de",
        "url": "https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/DE/2024/07/fs20240730_2bvf000123.html"
      }
    ]
  },
  {
    "id": "de-lobby-register",
    "country": "Germany",
    "topic": "Transparency",
    "title": "Lobby transparency and registration exceptions",
    "thesis": "Which exceptions are justified when creating a transparent lobbying system?",
    "facts": "The statute allows voluntary registration in specified circumstances and excludes certain protected or defined activities from mandatory registration.",
    "context": "An exemption is not evidence of illicit lobbying; transparency must coexist with constitutional freedoms and proportionate regulation. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "www.gesetze-im-internet.de",
        "url": "https://www.gesetze-im-internet.de/lobbyrg/__2.html"
      }
    ]
  },
  {
    "id": "de-parliamentary-transparency",
    "country": "Germany",
    "topic": "Political integrity",
    "title": "Parliamentary transparency and legislative reform",
    "thesis": "How can disclosure rules improve accountability without treating all outside activity as misconduct?",
    "facts": "The parliamentary record documents changes to disclosure of outside earnings and company holdings.",
    "context": "The earlier March proposal in the recovered lead was not independently reconciled; no claim about that vote is included. Disclosure does not eliminate all conflicts. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "www.bundestag.de",
        "url": "https://www.bundestag.de/dokumente/textarchiv/2021/kw23-de-abgeordnetengesetz-843526"
      }
    ]
  },
  {
    "id": "de-berlin-election-review",
    "country": "Germany",
    "topic": "Institutional accountability",
    "title": "Election administration and judicial remedies",
    "thesis": "How should electoral integrity be restored without invalidating unaffected votes?",
    "facts": "The decision addressed election administration errors and their legal relevance to the result.",
    "context": "This was a partial repeat of the federal election, distinct from Berlin's state election repeat; it does not establish intentional manipulation. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "www.bundesverfassungsgericht.de",
        "url": "https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/DE/2023/bvg23-119.html"
      }
    ]
  },
  {
    "id": "de-hospital-financing",
    "country": "Germany",
    "topic": "Healthcare",
    "title": "Hospital funding reform and postponed implementation",
    "thesis": "How should hospital financing reforms balance predictable implementation with adaptation to operational constraints?",
    "facts": "The parliamentary decision revised the transition schedule for the new financing mechanism.",
    "context": "A postponed transition is not abandonment of the reform; final implementation and service outcomes require separate assessment. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "www.bundestag.de",
        "url": "https://www.bundestag.de/dokumente/textarchiv/2026/kw10-de-krankenhausreform-1151184"
      }
    ]
  },
  {
    "id": "gb-border-administration",
    "country": "United Kingdom",
    "topic": "Trade administration",
    "title": "Border autonomy and administrative costs",
    "thesis": "How can border autonomy be reconciled with efficient trade administration?",
    "facts": "It estimated fully implemented controls would cost traders £469 million annually, including costs that would have existed before EU exit.",
    "context": "Estimated programme costs are not exclusively incremental Brexit costs or final outturns; border security and regulatory autonomy are separate benefits. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "www.nao.org.uk",
        "url": "https://www.nao.org.uk/press-releases/delays-and-uncertainty-hamper-post-eu-exit-border-ambitions/"
      }
    ]
  },
  {
    "id": "gb-gp-capacity-experience",
    "country": "United Kingdom",
    "topic": "Primary healthcare",
    "title": "More GP appointments and declining patient satisfaction",
    "thesis": "Why can increased primary care activity coexist with worsening patient experience?",
    "facts": "The audit examines demand, access to urgent care and capacity across the wider health system; its findings concern the historical period assessed.",
    "context": "Appointment counts do not measure unique patients, clinical quality or unmet demand; population and recording practices can change. Historical findings are not a current performance assessment. Editorial note: published as provisional research; independent claim verification and final editorial certification are not complete.",
    "sources": [
      {
        "publisher": "www.nao.org.uk",
        "url": "https://www.nao.org.uk/press-releases/access-to-unplanned-or-urgent-care/"
      }
    ]
  }
];

export const plannedCountries = ["United States","Germany","Cameroon","Türkiye","United Kingdom","France","Brazil","Argentina","India","South Africa","Hungary","Norway","Canada","Italy","Switzerland"];
