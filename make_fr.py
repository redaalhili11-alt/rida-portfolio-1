"""
Generate index-fr.html (French version) from index.html (English version),
and add the FR/EN language switcher toggle to both files.
"""

with open('index.html', 'r', encoding='utf-8') as f:
    en = f.read()

# ══════════════════════════════════════════════════════════════════
# 1. ADD LANGUAGE SWITCHER TO index.html  (EN active, FR link)
# ══════════════════════════════════════════════════════════════════
SWITCHER_EN = (
    '\n                        '
    '<div class="flex items-center rounded-full border border-white/20 overflow-hidden ml-1" style="background:rgba(255,255,255,0.05)">'
    '<span class="px-3 py-1.5 bg-white text-black text-xs font-extrabold">EN</span>'
    '<a href="index-fr.html" class="px-3 py-1.5 text-gray-400 hover:text-white text-xs font-bold transition-colors">FR</a>'
    '</div>'
)

SWITCHER_FR = (
    '\n                        '
    '<div class="flex items-center rounded-full border border-white/20 overflow-hidden ml-1" style="background:rgba(255,255,255,0.05)">'
    '<a href="index.html" class="px-3 py-1.5 text-gray-400 hover:text-white text-xs font-bold transition-colors">EN</a>'
    '<span class="px-3 py-1.5 bg-white text-black text-xs font-extrabold">FR</span>'
    '</div>'
)

# Insert before the closing </div> that ends the desktop nav links block
DESKTOP_NAV_END = (
    '<a href="#contact"\n'
    '                             class="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all transform hover:scale-105 shadow-lg shadow-blue-500/25">Contact</a>\n'
    '                     </div>'
)
DESKTOP_NAV_END_NEW_EN = (
    '<a href="#contact"\n'
    '                             class="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all transform hover:scale-105 shadow-lg shadow-blue-500/25">Contact</a>'
    + SWITCHER_EN +
    '\n                     </div>'
)

en = en.replace(DESKTOP_NAV_END, DESKTOP_NAV_END_NEW_EN, 1)

# Write updated English file
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(en)

print("OK: Language switcher added to index.html")

# ══════════════════════════════════════════════════════════════════
# 2. BUILD FRENCH VERSION
# ══════════════════════════════════════════════════════════════════
fr = en  # start from the EN version (already has switcher)

# Swap switcher to FR-active
fr = fr.replace(SWITCHER_EN.strip(), SWITCHER_FR.strip(), 1)

# ── Meta / Title ──────────────────────────────────────────────────
fr = fr.replace(
    '<title>Rida Alhili | Industrial Engineer Portfolio</title>',
    '<title>Rida Alhili | Portfolio Ingénieur Industriel</title>'
)
fr = fr.replace(
    '<title>Rida Alhili',
    '<title>Rida Alhili'  # keep name same
)

# ── Desktop Navbar text ──────────────────────────────────────────
fr = fr.replace('>Home</a>', '>Accueil</a>', 1)
fr = fr.replace('>About</a>', '>À propos</a>', 1)
fr = fr.replace('>Experience</a>', '>Expérience</a>', 1)
fr = fr.replace('>Skills</a>', '>Compétences</a>', 1)
fr = fr.replace('>Projects</a>', '>Projets</a>', 1)
fr = fr.replace(
    'shadow-blue-500/25">Contact</a>',
    'shadow-blue-500/25">Contact</a>', 1
)

# ── Mobile Navbar text ────────────────────────────────────────────
fr = fr.replace(
    'hover:bg-white/5">Home</a>',
    'hover:bg-white/5">Accueil</a>', 1
)
fr = fr.replace(
    'hover:bg-white/5">About</a>',
    'hover:bg-white/5">À propos</a>', 1
)
fr = fr.replace(
    'hover:bg-white/5">Experience</a>',
    'hover:bg-white/5">Expérience</a>', 1
)
fr = fr.replace(
    'hover:bg-white/5">Skills</a>',
    'hover:bg-white/5">Compétences</a>', 1
)
fr = fr.replace(
    'hover:bg-white/5">Projects</a>',
    'hover:bg-white/5">Projets</a>', 1
)
fr = fr.replace(
    'text-white">Contact\n                    Me</a>',
    'text-white">Contact\n                    Moi</a>', 1
)

# ── Hero ──────────────────────────────────────────────────────────
fr = fr.replace(
    '>Available for Opportunities<',
    '>Disponible pour des Opportunités<'
)
fr = fr.replace(
    "Hi, I'm <br>\r\n                        <span class=\"text-gradient\">Rida Alhili</span>",
    "Bonjour, je suis <br>\r\n                        <span class=\"text-gradient\">Rida Alhili</span>"
)
fr = fr.replace(
    'Hi, I\'m <br>\n                        <span class="text-gradient">Rida Alhili</span>',
    'Bonjour, je suis <br>\n                        <span class="text-gradient">Rida Alhili</span>'
)
fr = fr.replace(
    '<span class="text-white font-semibold">Industrial Engineer</span> | Supply Chain &amp; Operations',
    '<span class="text-white font-semibold">Ingénieur Industriel</span> | Chaîne Logistique &amp; Opérations'
)
fr = fr.replace(
    'Driving operational excellence and supply chain efficiency through data-driven\n                            methodologies and structured problem-solving.',
    'Piloter l\'excellence opérationnelle et l\'efficacité de la chaîne logistique grâce à des méthodologies basées sur les données et une résolution structurée des problèmes.'
)
fr = fr.replace(
    'Driving operational excellence and supply chain efficiency through data-driven methodologies and structured problem-solving.',
    'Piloter l\'excellence opérationnelle et l\'efficacité de la chaîne logistique grâce à des méthodologies basées sur les données et une résolution structurée des problèmes.'
)
fr = fr.replace(
    '> Process Optimization (Lean, TPM)</li>',
    '> Optimisation des Processus (Lean, TPM)</li>'
)
fr = fr.replace(
    '> Data Analysis &amp; Automation</li>',
    '> Analyse de Données &amp; Automatisation</li>'
)
fr = fr.replace(
    '> Supply Chain &amp; Logistics Performance</li>',
    '> Performance Chaîne Logistique &amp; Logistique</li>'
)
fr = fr.replace(
    'View Experience\n                             </span>',
    'Voir l\'Expérience\n                             </span>'
)
fr = fr.replace(
    'View Experience',
    'Voir l\'Expérience'
)
fr = fr.replace(
    '>\n                            Contact Me\n                         </a>',
    '>\n                            Me Contacter\n                         </a>'
)
fr = fr.replace('Contact Me', 'Me Contacter')
fr = fr.replace('>Experience<', '>Expérience<')
fr = fr.replace(
    '<p class="text-xs text-gray-400">Experience</p>',
    '<p class="text-xs text-gray-400">Expérience</p>'
)
fr = fr.replace(
    '<p class="font-bold text-white">4+ Internships</p>',
    '<p class="font-bold text-white">4+ Stages</p>'
)

# ── About ─────────────────────────────────────────────────────────
fr = fr.replace(
    '>About Me<',
    '>À Propos de Moi<'
)
fr = fr.replace(
    '>Engineering the <span\n                            class="text-gradient">Future</span> of Operations<',
    '>L\'Ingénierie de l\'<span\n                            class="text-gradient">Avenir</span> Opérationnel<'
)
fr = fr.replace(
    'I am an Industrial Engineer specializing in Supply Chain Management, Operations Optimization,\n                            and Industrial Performance. I focus on bridging the gap between highly technical engineering\n                            concepts and broader business objectives.',
    'Je suis Ingénieur Industriel spécialisé en Gestion de la Chaîne Logistique, Optimisation des Opérations et Performance Industrielle. Je me concentre sur le lien entre les concepts d\'ingénierie technique et les objectifs stratégiques de l\'entreprise.'
)
fr = fr.replace(
    'With a strong foundation in process optimization and supply chain mechanics, I leverage <span\n                                class="text-blue-400">data analysis</span>, <span class="text-purple-400">advanced\n                                automation</span>, and <span class="text-pink-400">Lean methodologies</span> to solve\n                            complex problems and deliver measurable operational improvements.',
    'Avec une solide base en optimisation des processus et en logistique, j\'exploite l\'<span class="text-blue-400">analyse de données</span>, l\'<span class="text-purple-400">automatisation avancée</span> et les <span class="text-pink-400">méthodologies Lean</span> pour résoudre des problèmes complexes et générer des améliorations opérationnelles mesurables.'
)
fr = fr.replace('>Aviation</span>', '>Aviation</span>')
fr = fr.replace('>Manufacturing</span>', '>Industrie</span>')
fr = fr.replace('>Railway</span>', '>Ferroviaire</span>')
fr = fr.replace('>Supply Chain</span>', '>Chaîne Logistique</span>')

# ── Value Proposition ─────────────────────────────────────────────
fr = fr.replace('>My Value<', '>Ma Valeur<')
fr = fr.replace('>What I Deliver<', '>Ce Que J\'Apporte<')
fr = fr.replace(
    '> Measurable Efficiency Improvements<',
    '> Améliorations d\'Efficacité Mesurables<'
)
fr = fr.replace(
    'Driving down downtime, identifying bottlenecks, and optimizing continuous material flows to maximize output.',
    'Réduire les temps d\'arrêt, identifier les goulots d\'étranglement et optimiser les flux matières continus pour maximiser la production.'
)
fr = fr.replace(
    '> Data-Driven Decision Making<',
    '> Prise de Décision Orientée Données<'
)
fr = fr.replace(
    'Translating raw operational datasets into actionable insights, robust dashboards, and predictive scenarios.',
    'Transformer les données opérationnelles brutes en insights actionnables, tableaux de bord robustes et scénarios prédictifs.'
)
fr = fr.replace(
    '> Structured Problem-Solving<',
    '> Résolution Structurée des Problèmes<'
)
fr = fr.replace(
    'Deploying rigorous Lean methodologies (DMAIC, PDCA) to permanently resolve complex operational challenges.',
    'Déployer des méthodologies Lean rigoureuses (DMAIC, PDCA) pour résoudre durablement les défis opérationnels complexes.'
)
fr = fr.replace(
    '> Optimization of Industrial Processes<',
    '> Optimisation des Processus Industriels<'
)
fr = fr.replace(
    'Enhancing overall equipment effectiveness (OEE) and streamlining cross-functional supply chain interactions.',
    'Améliorer le Taux de Rendement Synthétique (TRS) et fluidifier les interactions transversales de la chaîne logistique.'
)

# ── Key Achievements ──────────────────────────────────────────────
fr = fr.replace('>Impact<', '>Impact<')
fr = fr.replace('>Key Achievements<', '>Réalisations Clés<')
fr = fr.replace(
    '>Streamlined Maintenance Processes<',
    '>Optimisation des Processus de Maintenance<'
)
fr = fr.replace(
    'Engineered predictive performance dashboards directly\n                                        tracking fleet reliability across maintenance cycles, minimizing blind-spots.',
    'Développement de tableaux de bord prédictifs suivant la fiabilité des équipements sur l\'ensemble des cycles de maintenance.'
)
fr = fr.replace(
    '>TPM Productivity Gains<',
    '>Gains de Productivité TPM<'
)
fr = fr.replace(
    'Conducted extensive losses analysis using AMDEC to\n                                        isolate critical capacity bottlenecks, paving the way for increased OEE metrics.',
    'Analyse approfondie des pertes via AMDEC pour identifier les goulots d\'étranglement critiques et améliorer le TRS.'
)
fr = fr.replace(
    '>Maintenance Cycle Optimization<',
    '>Optimisation des Cycles de Maintenance<'
)
fr = fr.replace(
    'Restructured control schedules for critical\n                                        operational systems leveraging rigorous PDCA loops, leading to tighter quality\n                                        controls.',
    'Restructuration des plans de contrôle des systèmes opérationnels critiques via des boucles PDCA rigoureuses, aboutissant à un meilleur contrôle qualité.'
)
fr = fr.replace(
    '>Cross-Functional Coordination<',
    '>Coordination Transversale<'
)
fr = fr.replace(
    'Synchronized complex material workflows spanning\n                                        procurement, planning, and manufacturing to resolve delays.',
    'Synchronisation des flux matières complexes couvrant les achats, la planification et la production pour éliminer les retards.'
)

# ── Experience ────────────────────────────────────────────────────
fr = fr.replace('>My Career Path<', '>Mon Parcours Professionnel<')
fr = fr.replace(
    'class="text-sm font-bold text-blue-500 tracking-widest uppercase mb-2">Experience',
    'class="text-sm font-bold text-blue-500 tracking-widest uppercase mb-2">Expérience'
)
fr = fr.replace(
    '>Supply Chain Engineering Consultant<',
    '>Consultant Ingénieur Chaîne Logistique<'
)
fr = fr.replace(
    'class="text-blue-400 font-semibold text-lg">SEGULA Technologies',
    'class="text-blue-400 font-semibold text-lg">SEGULA Technologies'
)
fr = fr.replace(
    '<span><strong>Optimized</strong> complex material flows and logistics processes, architecting scalable solutions for supply chain improvement.</span>',
    '<span><strong>Optimisation</strong> des flux matières complexes et des processus logistiques, conception de solutions évolutives pour l\'amélioration de la chaîne logistique.</span>'
)
fr = fr.replace(
    '<span><strong>Executed</strong> proactive supply planning and procurement alignment, ensuring robust performance tracking systems.</span>',
    '<span><strong>Exécution</strong> d\'une planification proactive des approvisionnements et alignement des achats, garantissant des systèmes de suivi de performance robustes.</span>'
)
fr = fr.replace(
    '>Systems Reliability Engineer<',
    '>Ingénieur Fiabilité des Systèmes<'
)
fr = fr.replace(
    '>Royal Air Maroc (B787 Fleet)<',
    '>Royal Air Maroc (Flotte B787)<'
)
fr = fr.replace(
    'Project: Reliability Study of the\n                                Boeing 787 Fleet',
    'Projet : Étude de Fiabilité de la Flotte Boeing 787'
)
fr = fr.replace(
    '<span><strong>Analyzed</strong> complex maintenance datasets to pinpoint critical system failures and mitigate costly operational downtimes.</span>',
    '<span><strong>Analyse</strong> de bases de données de maintenance complexes pour identifier les défaillances critiques et réduire les coûts d\'immobilisation.</span>'
)
fr = fr.replace(
    '<span><strong>Developed</strong> automated predictive maintenance dashboards, streamlining large-scale data processing for management review.</span>',
    '<span><strong>Développement</strong> de tableaux de bord de maintenance prédictive automatisés, simplifiant le traitement à grande échelle des données pour la direction.</span>'
)
fr = fr.replace(
    '>Operational Excellence Engineer<',
    '>Ingénieur Excellence Opérationnelle<'
)
fr = fr.replace(
    '>International Paper (DR02 Machine)<',
    '>International Paper (Machine DR02)<'
)
fr = fr.replace(
    'Project: Productivity Improvement\n                                through TPM',
    'Projet : Amélioration de la Productivité par TPM'
)
fr = fr.replace(
    '<span><strong>Diagnosed</strong> root causes of capacity losses, evaluating Overall Equipment Effectiveness (OEE) to target bottlenecks.</span>',
    '<span><strong>Diagnostic</strong> des causes racines des pertes de capacité, évaluation du TRS pour cibler les goulots d\'étranglement.</span>'
)
fr = fr.replace(
    '<span><strong>Implemented</strong> robust FMEA (AMDEC) frameworks, generating prioritized action plans to directly drive plant productivity.</span>',
    '<span><strong>Implémentation</strong> de cadres AMDEC robustes, générant des plans d\'action priorisés pour améliorer directement la productivité de l\'usine.</span>'
)
fr = fr.replace(
    '>Industrial Maintenance Consultant<',
    '>Consultant en Maintenance Industrielle<'
)
fr = fr.replace(
    '>Groupe ONCF<',
    '>Groupe ONCF<'
)
fr = fr.replace(
    'Project: Optimization of VG &amp; GVG\n                                Maintenance Cycles',
    'Projet : Optimisation des Cycles de Maintenance VG &amp; GVG'
)
fr = fr.replace(
    '<span><strong>Standardized</strong> onboard systems maintenance utilizing PDCA loops, resulting in optimized service cycle controls.</span>',
    '<span><strong>Standardisation</strong> de la maintenance des systèmes embarqués via des boucles PDCA, aboutissant à un contrôle optimisé des cycles de service.</span>'
)
fr = fr.replace(
    '<span><strong>Evaluated</strong> technical requirements for key operation systems, improving quality assurance during tight operational windows.</span>',
    '<span><strong>Évaluation</strong> des exigences techniques des systèmes opérationnels clés, améliorant l\'assurance qualité dans des fenêtres opérationnelles contraintes.</span>'
)

# ── Skills ───────────────────────────────────────────────────────
fr = fr.replace(
    'class="text-sm font-bold text-blue-500 tracking-widest uppercase mb-2">Skills',
    'class="text-sm font-bold text-blue-500 tracking-widest uppercase mb-2">Compétences'
)
fr = fr.replace('>Technical Skills<', '>Compétences Techniques<')
fr = fr.replace('>Supply Chain &amp; Operations<', '>Chaîne Logistique &amp; Opérations<')
fr = fr.replace('>End-to-End Logistics Planning<', '>Planification Logistique de Bout en Bout<')
fr = fr.replace('>Procurement &amp; Supplier Risk Analysis<', '>Achats &amp; Analyse Risque Fournisseur<')
fr = fr.replace('>Production Planning &amp; MRP<', '>Planification de Production &amp; MRP<')
fr = fr.replace('>Inventory &amp; Flow Optimization<', '>Optimisation des Stocks &amp; des Flux<')
fr = fr.replace('>Process Improvement<', '>Amélioration des Processus<')
fr = fr.replace('>Lean Manufacturing &amp; Six Sigma<', '>Lean Manufacturing &amp; Six Sigma<')
fr = fr.replace('>TPM, PDCA, 5S, SMED<', '>TPM, PDCA, 5S, SMED<')
fr = fr.replace('>Value Stream Mapping (VSM)<', '>Value Stream Mapping (VSM)<')
fr = fr.replace('>AMDEC / FMEA<', '>AMDEC / FMEA<')
fr = fr.replace('>Data Analysis<', '>Analyse de Données<')
fr = fr.replace('>Python (Pandas, NumPy) &amp; SQL<', '>Python (Pandas, NumPy) &amp; SQL<')
fr = fr.replace('>Advanced Excel &amp; Macros<', '>Excel Avancé &amp; Macros<')
fr = fr.replace('>Data Mining &amp; Statistical Modeling<', '>Exploration de Données &amp; Modélisation Statistique<')
fr = fr.replace('>Root Cause Analysis Data Tracking<', '>Suivi des Données d\'Analyse des Causes Racines<')
fr = fr.replace('>Performance Tracking<', '>Suivi de Performance<')
fr = fr.replace('>Power BI &amp; Interactive Dashboards<', '>Power BI &amp; Tableaux de Bord Interactifs<')
fr = fr.replace('>OEE / TRS Evaluation<', '>Évaluation TRS / OEE<')
fr = fr.replace('>Business Intelligence Reporting<', '>Reporting Business Intelligence<')
fr = fr.replace('>Cost-Quality-Lead Time Balances<', '>Équilibres Coût-Qualité-Délai<')
fr = fr.replace('>Automation &amp; Systems<', '>Automatisation &amp; Systèmes<')
fr = fr.replace('>Process Automation (Python/Scripts)<', '>Automatisation des Processus (Python/Scripts)<')
fr = fr.replace('>ERP Systems (SAP Understanding)<', '>Systèmes ERP (Maîtrise SAP)<')
fr = fr.replace('>Streamlit Application Building<', '>Développement d\'Applications Streamlit<')
fr = fr.replace('>Digital Transformation Initiatives<', '>Initiatives de Transformation Digitale<')

# ── Projects ─────────────────────────────────────────────────────
fr = fr.replace(
    'class="text-sm font-bold text-blue-500 tracking-widest uppercase mb-2">Portfolio',
    'class="text-sm font-bold text-blue-500 tracking-widest uppercase mb-2">Portfolio'
)
fr = fr.replace('>Featured Projects<', '>Projets Phares<')
fr = fr.replace(
    '>Product Lifecycle Management – AutoMed Optimization<',
    '>Gestion du Cycle de Vie Produit – Optimisation AutoMed<'
)
fr = fr.replace(
    '><strong>Problem:</strong> Need for a structured development process for an automated medical device.</li>',
    '><strong>Problème :</strong> Besoin d\'un processus de développement structuré pour un dispositif médical automatisé.</li>'
)
fr = fr.replace(
    '><strong>Action:</strong> Engineered the functional architecture, driving user requirement analysis.</li>',
    '><strong>Action :</strong> Conception de l\'architecture fonctionnelle, pilotage de l\'analyse des besoins utilisateurs.</li>'
)
fr = fr.replace(
    '><strong>Method:</strong> Applied rigorous PLM methodologies and technical feasibility studies.</li>',
    '><strong>Méthode :</strong> Application rigoureuse des méthodologies PLM et études de faisabilité technique.</li>'
)
fr = fr.replace(
    '>Result: Delivered a comprehensive architectural blueprint optimizing design-to-deployment time.</li>',
    '>Résultat : Livraison d\'un plan architectural complet optimisant le délai de conception à déploiement.</li>'
)
fr = fr.replace(
    '>Supply Chain Simulation Strategy<',
    '>Stratégie de Simulation Chaîne Logistique<'
)
fr = fr.replace(
    '><strong>Problem:</strong> Misaligned cross-functional operations hurting overall ROI.</li>',
    '><strong>Problème :</strong> Opérations transversales désalignées nuisant au ROI global.</li>'
)
fr = fr.replace(
    '><strong>Action:</strong> Orchestrated S&amp;OP planning, optimizing the balance between purchasing, production capacity, and sales demand.</li>',
    '><strong>Action :</strong> Orchestration de la planification S&amp;OP, équilibrage des achats, de la capacité de production et de la demande commerciale.</li>'
)
fr = fr.replace(
    '><strong>Method:</strong> End-to-end simulated capacity/load analysis and strategic scenario testing.</li>',
    '><strong>Méthode :</strong> Analyse capacité/charge simulée de bout en bout et tests de scénarios stratégiques.</li>'
)
fr = fr.replace(
    '>Result: Achieved positive ROI by significantly reducing bottlenecks and optimizing inventory.</li>',
    '>Résultat : ROI positif atteint grâce à la réduction significative des goulots d\'étranglement et l\'optimisation des stocks.</li>'
)
fr = fr.replace(
    '>Data-Driven Supply Chain Optimization<',
    '>Optimisation Data-Driven de la Chaîne Logistique<'
)
fr = fr.replace(
    '><strong>Problem:</strong> Suboptimal supplier selection and inefficient inventory management driving costs.</li>',
    '><strong>Problème :</strong> Sélection sous-optimale des fournisseurs et gestion des stocks inefficace entraînant des surcoûts.</li>'
)
fr = fr.replace(
    '><strong>Action:</strong> Executed advanced stock analysis and formalized supplier risk scoring.</li>',
    '><strong>Action :</strong> Analyse avancée des stocks et formalisation d\'un score de risque fournisseur.</li>'
)
fr = fr.replace(
    '><strong>Method:</strong> Applied TOPSIS methodology, TPOI calculation, and Lean cost balancing.</li>',
    '><strong>Méthode :</strong> Application de la méthodologie TOPSIS, calcul TPOI et équilibre des coûts Lean.</li>'
)
fr = fr.replace(
    '>Result: Delivered an optimized resilient supply chain framework maximizing cost efficiency.</li>',
    '>Résultat : Cadre de chaîne logistique optimisée et résiliente maximisant l\'efficacité des coûts.</li>'
)

# ── Software Marquee label (scroll hint) ─────────────────────────
fr = fr.replace(
    '>Scroll or drag to explore<',
    '>Faites défiler ou glissez pour explorer<'
)

# ── Education ────────────────────────────────────────────────────
fr = fr.replace('>Education</', '>Formation</')
fr = fr.replace('>Education\n                    </h3>', '>Formation\n                    </h3>')
fr = fr.replace(
    '>Key Subjects by Domain\n                        </p>',
    '>Matières Clés par Domaine\n                        </p>'
)
fr = fr.replace(
    '>Key Subjects by Domain<',
    '>Matières Clés par Domaine<'
)
fr = fr.replace('>5-Year\n                                        Program</span>', '>Programme\n                                        5 ans</span>')
fr = fr.replace('>5-Year Program</span>', '>Programme 5 ans</span>')
fr = fr.replace('>Expected\n                                        2026</span>', '>Diplôme\n                                        Prévu 2026</span>')
fr = fr.replace('>Expected 2026</span>', '>Diplôme Prévu 2026</span>')
fr = fr.replace('> Supply Chain</p>', '> Chaîne Logistique</p>')
fr = fr.replace('> IE &amp; Operations</p>', '> GI &amp; Opérations</p>')
fr = fr.replace('> Data &amp; Digital</p>', '> Données &amp; Digital</p>')
fr = fr.replace('> Engineering Core</p>', '> Ingénierie Fondamentale</p>')
fr = fr.replace('• Logistics &amp; Transportation', '• Logistique &amp; Transport')
fr = fr.replace('• Procurement &amp; Purchasing', '• Achats &amp; Approvisionnement')
fr = fr.replace('• Inventory Management', '• Gestion des Stocks')
fr = fr.replace('• S&amp;OP / MRP / MPS', '• S&amp;OP / MRP / MPS')
fr = fr.replace('• Lean Manufacturing', '• Lean Manufacturing')
fr = fr.replace('• TPM / SMED / 5S', '• TPM / SMED / 5S')
fr = fr.replace('• Facility Layout &amp; Design', '• Implantation &amp; Conception Industrielle')
fr = fr.replace('• Quality Management (AMDEC)', '• Gestion Qualité (AMDEC / FMEA)')
fr = fr.replace('• Statistics &amp; Data Analysis', '• Statistiques &amp; Analyse de Données')
fr = fr.replace('• Python / SQL / Excel', '• Python / SQL / Excel')
fr = fr.replace('• ERP Systems &amp; Digital Tools', '• Systèmes ERP &amp; Outils Digitaux')
fr = fr.replace('• Simulation (Arena)', '• Simulation (Arena)')
fr = fr.replace('• Industrial Project Management', '• Gestion de Projets Industriels')
fr = fr.replace('• CAD / CATIA', '• CAO / CATIA')
fr = fr.replace('• Reliability &amp; Maintenance', '• Fiabilité &amp; Maintenance')
fr = fr.replace('• PLM &amp; Systems Engineering', '• PLM &amp; Ingénierie Systèmes')
fr = fr.replace(
    '>Academic Highlights</p>',
    '>Points Forts Académiques</p>'
)
fr = fr.replace('>Academic\n                                Highlights</p>', '>Points Forts\n                                Académiques</p>')
fr = fr.replace('>Supply Chain Strategy</span>', '>Stratégie Chaîne Logistique</span>')
fr = fr.replace('>Process Optimization</span>', '>Optimisation des Processus</span>')
fr = fr.replace('>Data Analytics</span>', '>Analyse de Données</span>')
fr = fr.replace('>Lean / Six Sigma</span>', '>Lean / Six Sigma</span>')
fr = fr.replace('>Simulation</span>', '>Simulation</span>')

# ── Certifications ───────────────────────────────────────────────
fr = fr.replace('>Certifications</', '>Certifications</')
fr = fr.replace(
    'Supply Chain Excellence\u003c/h4\u003e',
    'Excellence Chaîne Logistique</h4>'
)
fr = fr.replace('>Supply\n                                        Chain Excellence</h4>', '>Excellence\n                                        Chaîne Logistique</h4>')
fr = fr.replace(
    'Supply Chain Strategy, S&amp;OP,\n                                    Performance Metrics',
    'Stratégie Logistique, S&amp;OP,\n                                    Indicateurs de Performance'
)
fr = fr.replace('>Supply\n                                        Chain Management</h4>', '>Gestion\n                                        Chaîne Logistique</h4>')
fr = fr.replace(
    'Procurement, Logistics,\n                                    Forecasting',
    'Achats, Logistique,\n                                    Prévisions'
)
fr = fr.replace(
    '>Google Data Analysis with Python</h4>',
    '>Analyse de Données avec Python – Google</h4>'
)
fr = fr.replace(
    '>Google Data Analysis\n                                        with Python</h4>',
    '>Analyse de Données\n                                        avec Python – Google</h4>'
)
fr = fr.replace('>Google Certification</p>', '>Certification Google</p>')
fr = fr.replace('>Six\n                                        Sigma Yellow Belt</h4>', '>Six Sigma\n                                        Yellow Belt</h4>')
fr = fr.replace(
    '>Six Sigma Yellow Belt</h4>',
    '>Six Sigma Yellow Belt</h4>'
)

# ── Activities ───────────────────────────────────────────────────
fr = fr.replace('>Engagement<', '>Engagement<')
fr = fr.replace('>Activities &amp; Events<', '>Activités &amp; Événements<')
fr = fr.replace(
    '<p class="text-gray-500 text-sm mt-3 flex items-center justify-center gap-2">\n                    <i data-lucide="hand" class="w-4 h-4"></i> Scroll or drag to explore\n                </p>',
    '<p class="text-gray-500 text-sm mt-3 flex items-center justify-center gap-2">\n                    <i data-lucide="hand" class="w-4 h-4"></i> Faites défiler ou glissez pour explorer\n                </p>'
)
fr = fr.replace('>Industry\n                            Networking Forum</h3>', '>Forum\n                            d\'Entreprises</h3>')
fr = fr.replace('>Industry Networking Forum</h3>', '>Forum d\'Entreprises</h3>')
fr = fr.replace(
    '>Participation in networking sessions with\n                                industry partners</li>',
    '>Participation aux sessions de networking avec\n                                des partenaires industriels</li>'
)
fr = fr.replace(
    '>Professional development and career\n                                exploration</li>',
    '>Développement professionnel et exploration\n                                de carrière</li>'
)
fr = fr.replace('>Industrial Day\n                            (2024)</h3>', '>Journée Industrielle\n                            (2024)</h3>')
fr = fr.replace('>Industrial Day (2024)</h3>', '>Journée Industrielle (2024)</h3>')
fr = fr.replace(
    '>Organizing team member: logistics, company\n                                coordination, communication</li>',
    '>Membre de l\'équipe organisatrice : logistique,\n                                coordination entreprises, communication</li>'
)
fr = fr.replace('>WAM 2026 –\n                            Participant</h3>', '>WAM 2026 –\n                            Participant</h3>')
fr = fr.replace(
    '>National competition in engineering,\n                                innovation, and manufacturing</li>',
    '>Compétition nationale en ingénierie,\n                                innovation et fabrication</li>'
)
fr = fr.replace(
    '>AGRIWATER 4.0 International Conference</h3>',
    '>Conférence Internationale AGRIWATER 4.0</h3>'
)
fr = fr.replace(
    '>International\n                            Conference AGRIWATER 4.0</h3>',
    '>Conférence Internationale\n                            AGRIWATER 4.0</h3>'
)
fr = fr.replace(
    '>Participation in conferences on water\n                                management and industrial innovation</li>',
    '>Participation à des conférences sur la gestion\n                                de l\'eau et l\'innovation industrielle</li>'
)
fr = fr.replace(
    '>Participation in one of Africa\'s largest tech events, engaging with startups, industry experts, and enterprises\n                            </li>',
    '>Participation à l\'un des plus grands événements technologiques d\'Afrique, avec des startups, experts industriels et entreprises\n                            </li>'
)

# ── Contact Section ───────────────────────────────────────────────
fr = fr.replace(
    'class="text-sm font-bold text-blue-500 tracking-widest uppercase mb-2">Contact<',
    'class="text-sm font-bold text-blue-500 tracking-widest uppercase mb-2">Contact<'
)
fr = fr.replace('>Let\'s Connect<', '>Entrons en Contact<')
fr = fr.replace(
    '>Ready to drive your supply chain, operations, and industrial engineering\n                    excellence</p>',
    '>Prêt à piloter votre excellence en chaîne logistique, opérations et génie industriel</p>'
)
fr = fr.replace('>Email<', '>E-mail<')
fr = fr.replace('>LinkedIn<', '>LinkedIn<')
fr = fr.replace(
    '>My Resume<',
    '>Mon Curriculum Vitae<'
)
fr = fr.replace(
    '>Preview or download — choose your preferred version<',
    '>Prévisualiser ou télécharger — choisissez votre version préférée<'
)
fr = fr.replace(
    '>Preview CV English</span>',
    '>Prévisualiser CV Anglais</span>'
)
fr = fr.replace(
    '>Preview CV Français</span>',
    '>Prévisualiser CV Français</span>'
)
fr = fr.replace(
    '> Download PDF\n                        </a>',
    '> Télécharger PDF\n                        </a>'
)
fr = fr.replace(
    '> Télécharger PDF\n                        </a>',
    '> Télécharger PDF\n                        </a>'
)

# ── Footer ────────────────────────────────────────────────────────
fr = fr.replace(
    '>© 2026 Rida Alhili. All rights reserved.<',
    '>© 2026 Rida Alhili. Tous droits réservés.<'
)

# ══════════════════════════════════════════════════════════════════
# 3. WRITE index-fr.html
# ══════════════════════════════════════════════════════════════════
with open('index-fr.html', 'w', encoding='utf-8') as f:
    f.write(fr)

print("OK: index-fr.html created successfully")
print("OK: Language switcher active in both files")
