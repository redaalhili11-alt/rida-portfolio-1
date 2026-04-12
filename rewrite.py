import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Hero
content = re.sub(
    r'<h1 class="text-5xl md:text-7xl font-bold font-display mb-6 leading-tight">.*?<div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">',
    '''<h1 class="text-5xl md:text-7xl font-bold font-display mb-6 leading-tight">
                        Hi, I'm <br>
                        <span class="text-gradient">Rida Alhili</span>
                    </h1>

                    <div class="text-xl md:text-2xl text-gray-400 mb-8 h-10 font-light">
                        <span class="text-white font-semibold">Industrial Engineer</span> | Supply Chain & Operations
                    </div>

                    <div class="text-gray-400 max-w-xl mb-10 text-lg leading-relaxed glass p-6 rounded-2xl border-l-4 border-blue-500">
                        <p class="mb-4">Driving operational excellence and supply chain efficiency through data-driven methodologies and structured problem-solving.</p>
                        <ul class="space-y-2 text-sm text-gray-300">
                            <li class="flex items-center gap-2"><i data-lucide="check-circle" class="w-4 h-4 text-blue-400"></i> Process Optimization (Lean, TPM)</li>
                            <li class="flex items-center gap-2"><i data-lucide="check-circle" class="w-4 h-4 text-purple-400"></i> Data Analysis & Automation</li>
                            <li class="flex items-center gap-2"><i data-lucide="check-circle" class="w-4 h-4 text-pink-400"></i> Supply Chain & Logistics Performance</li>
                        </ul>
                    </div>

                    <div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">''',
    content, flags=re.DOTALL
)

# Typing effect remove
content = re.sub(r'const texts = \[.*?\];.*?document\.addEventListener\(\'DOMContentLoaded\', type\);', '// Typing effect removed', content, flags=re.DOTALL)

# Hero phone removal
content = re.sub(r'<a href="tel:.*?</a>', '', content, flags=re.DOTALL)

# Footer location removal
content = re.sub(r'<p class="mt-2">Based in Casablanca–Settat, Morocco</p>', '', content)

# 2. About Section
content = re.sub(
    r'<div class="space-y-6 text-gray-400 text-lg leading-relaxed">.*?</div>',
    '''<div class="space-y-6 text-gray-400 text-lg leading-relaxed">
                        <p>I am an Industrial Engineer specializing in Supply Chain Management, Operations Optimization, and Industrial Performance. I focus on bridging the gap between highly technical engineering concepts and broader business objectives.</p>
                        <p>With a strong foundation in process optimization and supply chain mechanics, I leverage <span class="text-blue-400">data analysis</span>, <span class="text-purple-400">advanced automation</span>, and <span class="text-pink-400">Lean methodologies</span> to solve complex problems and deliver measurable operational improvements.</p>
                    </div>''',
    content, count=1, flags=re.DOTALL
)

# 3. Add Key Achievements & What I Deliver
value_prop = '''
    <!-- Value Proposition Section -->
    <section id="value" class="py-24 bg-black/20 relative">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-2 gap-16">
                <!-- What I Deliver -->
                <div data-aos="fade-right">
                    <h2 class="text-sm font-bold text-blue-500 tracking-widest uppercase mb-2">My Value</h2>
                    <h3 class="text-3xl font-bold font-display mb-8">What I Deliver</h3>
                    <div class="space-y-4">
                        <div class="glass p-6 rounded-xl border-l-4 border-blue-500 hover:bg-white/5 transition-colors">
                            <h4 class="text-xl font-bold text-white mb-2 flex items-center gap-3"><i data-lucide="trending-up" class="w-5 h-5 text-blue-400"></i> Measurable Efficiency Improvements</h4>
                            <p class="text-gray-400 text-sm">Driving down downtime, identifying bottlenecks, and optimizing continuous material flows to maximize output.</p>
                        </div>
                        <div class="glass p-6 rounded-xl border-l-4 border-purple-500 hover:bg-white/5 transition-colors">
                            <h4 class="text-xl font-bold text-white mb-2 flex items-center gap-3"><i data-lucide="database" class="w-5 h-5 text-purple-400"></i> Data-Driven Decision Making</h4>
                            <p class="text-gray-400 text-sm">Translating raw operational datasets into actionable insights, robust dashboards, and predictive scenarios.</p>
                        </div>
                        <div class="glass p-6 rounded-xl border-l-4 border-pink-500 hover:bg-white/5 transition-colors">
                            <h4 class="text-xl font-bold text-white mb-2 flex items-center gap-3"><i data-lucide="git-merge" class="w-5 h-5 text-pink-400"></i> Structured Problem-Solving</h4>
                            <p class="text-gray-400 text-sm">Deploying rigorous Lean methodologies (DMAIC, PDCA) to permanently resolve complex operational challenges.</p>
                        </div>
                        <div class="glass p-6 rounded-xl border-l-4 border-green-500 hover:bg-white/5 transition-colors">
                            <h4 class="text-xl font-bold text-white mb-2 flex items-center gap-3"><i data-lucide="factory" class="w-5 h-5 text-green-400"></i> Optimization of Industrial Processes</h4>
                            <p class="text-gray-400 text-sm">Enhancing overall equipment effectiveness (OEE) and streamlining cross-functional supply chain interactions.</p>
                        </div>
                    </div>
                </div>

                <!-- Key Achievements -->
                <div data-aos="fade-left">
                    <h2 class="text-sm font-bold text-purple-500 tracking-widest uppercase mb-2">Impact</h2>
                    <h3 class="text-3xl font-bold font-display mb-8">Key Achievements</h3>
                    
                    <div class="glass-card p-8 rounded-2xl h-full border border-gray-800">
                        <ul class="space-y-6">
                            <li class="flex items-start gap-4">
                                <div class="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                                    <span class="text-blue-400 font-bold text-xl">1</span>
                                </div>
                                <div>
                                    <h4 class="text-lg font-bold text-white">Streamlined Maintenance Processes</h4>
                                    <p class="text-gray-400 mt-1">Engineered predictive performance dashboards directly tracking fleet reliability across maintenance cycles, minimizing blind-spots.</p>
                                </div>
                            </li>
                            <li class="flex items-start gap-4">
                                <div class="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                                    <span class="text-purple-400 font-bold text-xl">2</span>
                                </div>
                                <div>
                                    <h4 class="text-lg font-bold text-white">TPM Productivity Gains</h4>
                                    <p class="text-gray-400 mt-1">Conducted extensive losses analysis using AMDEC to isolate critical capacity bottlenecks, paving the way for increased OEE metrics.</p>
                                </div>
                            </li>
                            <li class="flex items-start gap-4">
                                <div class="w-12 h-12 rounded-full bg-pink-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                                    <span class="text-pink-400 font-bold text-xl">3</span>
                                </div>
                                <div>
                                    <h4 class="text-lg font-bold text-white">Maintenance Cycle Optimization</h4>
                                    <p class="text-gray-400 mt-1">Restructured control schedules for critical operational systems leveraging rigorous PDCA loops, leading to tighter quality controls.</p>
                                </div>
                            </li>
                            <li class="flex items-start gap-4">
                                <div class="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                                    <span class="text-green-400 font-bold text-xl">4</span>
                                </div>
                                <div>
                                    <h4 class="text-lg font-bold text-white">Cross-Functional Coordination</h4>
                                    <p class="text-gray-400 mt-1">Synchronized complex material workflows spanning procurement, planning, and manufacturing to resolve delays.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>
'''
content = content.replace('<!-- Experience Section -->', value_prop + '\n    <!-- Experience Section -->')

# Remove physical locations in experience
content = re.sub(r'<p class="text-gray-500 text-sm mt-1">.*?Morocco</p>', '', content)

# 4. Experience Rewrite
content = content.replace('Supply Chain Assistant Engineer', 'Supply Chain Engineering Consultant')
content = content.replace('Assistant Engineer – Reliability Analysis', 'Systems Reliability Engineer')
content = content.replace('Industrial Engineering Intern – TPM Project', 'Operational Excellence Engineer')
content = content.replace('Maintenance Engineering Intern', 'Industrial Maintenance Consultant')

# SEGULA Bullets
content = re.sub(
    r'<ul class="space-y-3 text-gray-400 mb-6">.*?Support in optimizing material flows.*?Contribution to planning.*?</ul>',
    '''<ul class="space-y-3 text-gray-400 mb-6">
                            <li class="flex items-start gap-3">
                                <i data-lucide="check-circle-2" class="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0"></i>
                                <span><strong>Optimized</strong> complex material flows and logistics processes, architecting scalable solutions for supply chain improvement.</span>
                            </li>
                            <li class="flex items-start gap-3">
                                <i data-lucide="check-circle-2" class="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0"></i>
                                <span><strong>Executed</strong> proactive supply planning and procurement alignment, ensuring robust performance tracking systems.</span>
                            </li>
                        </ul>''',
    content, flags=re.DOTALL
)

# RAM Bullets
content = re.sub(
    r'<ul class="space-y-3 text-gray-400 mb-6">.*?Analyzed maintenance history datasets.*?Built a performance dashboard with Excel \+ Streamlit.*?</ul>',
    '''<ul class="space-y-3 text-gray-400 mb-6">
                            <li class="flex items-start gap-3">
                                <i data-lucide="check-circle-2" class="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0"></i>
                                <span><strong>Analyzed</strong> complex maintenance datasets to pinpoint critical system failures and mitigate costly operational downtimes.</span>
                            </li>
                            <li class="flex items-start gap-3">
                                <i data-lucide="check-circle-2" class="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0"></i>
                                <span><strong>Developed</strong> automated predictive maintenance dashboards, streamlining large-scale data processing for management review.</span>
                            </li>
                        </ul>''',
    content, flags=re.DOTALL
)

# International Paper Bullets
content = re.sub(
    r'<ul class="space-y-3 text-gray-400 mb-6">.*?Conducted losses analysis, bottleneck identification.*?Developed AMDEC sheets for prioritized actions.*?</ul>',
    '''<ul class="space-y-3 text-gray-400 mb-6">
                            <li class="flex items-start gap-3">
                                <i data-lucide="check-circle-2" class="w-5 h-5 text-pink-500 mt-0.5 flex-shrink-0"></i>
                                <span><strong>Diagnosed</strong> root causes of capacity losses, evaluating Overall Equipment Effectiveness (OEE) to target bottlenecks.</span>
                            </li>
                            <li class="flex items-start gap-3">
                                <i data-lucide="check-circle-2" class="w-5 h-5 text-pink-500 mt-0.5 flex-shrink-0"></i>
                                <span><strong>Implemented</strong> robust FMEA (AMDEC) frameworks, generating prioritized action plans to directly drive plant productivity.</span>
                            </li>
                        </ul>''',
    content, flags=re.DOTALL
)

# ONCF Bullets
content = re.sub(
    r'<ul class="space-y-3 text-gray-400 mb-6">.*?Applied PDCA methodology to improve control.*?Studied key onboard systems.*?</ul>',
    '''<ul class="space-y-3 text-gray-400 mb-6">
                            <li class="flex items-start gap-3">
                                <i data-lucide="check-circle-2" class="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0"></i>
                                <span><strong>Standardized</strong> onboard systems maintenance utilizing PDCA loops, resulting in optimized service cycle controls.</span>
                            </li>
                            <li class="flex items-start gap-3">
                                <i data-lucide="check-circle-2" class="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0"></i>
                                <span><strong>Evaluated</strong> technical requirements for key operation systems, improving quality assurance during tight operational windows.</span>
                            </li>
                        </ul>''',
    content, flags=re.DOTALL
)

# 5. Remove Education names
content = re.sub(
    r'<p class="text-gray-400 mt-2">École nationale des sciences appliquées d\'Agadir</p>',
    '',
    content
)
content = re.sub(
    r'<img src="images/logos/ensa-logo.jpg".*?>',
    '<span class="text-gray-400 text-xs font-bold">ENG</span>',
    content
)

# 6. Rewrite Projects
content = re.sub(
    r'<h3 class="text-xl font-bold mb-4 group-hover:text-blue-400 transition-colors">PLM – AutoMed.*?</ul>',
    '''<h3 class="text-xl font-bold mb-4 group-hover:text-blue-400 transition-colors">Product Lifecycle Management – AutoMed Optimization</h3>
                        <ul class="space-y-3 text-gray-400 text-sm mb-6">
                            <li class="flex items-start gap-2"><i data-lucide="chevron-right" class="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0"></i><strong>Problem:</strong> Need for a structured development process for an automated medical device.</li>
                            <li class="flex items-start gap-2"><i data-lucide="chevron-right" class="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0"></i><strong>Action:</strong> Engineered the functional architecture, driving user requirement analysis.</li>
                            <li class="flex items-start gap-2"><i data-lucide="chevron-right" class="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0"></i><strong>Method:</strong> Applied rigorous PLM methodologies and technical feasibility studies.</li>
                            <li class="flex items-start gap-2 mt-4 text-indigo-300 font-semibold"><i data-lucide="arrow-right" class="w-4 h-4 mt-0.5 flex-shrink-0"></i>Result: Delivered a comprehensive architectural blueprint optimizing design-to-deployment time.</li>
                        </ul>''',
    content, flags=re.DOTALL
)

content = re.sub(
    r'<h3 class="text-xl font-bold mb-4 group-hover:text-purple-400 transition-colors">The FreshConnection.*?</ul>',
    '''<h3 class="text-xl font-bold mb-4 group-hover:text-purple-400 transition-colors">Supply Chain Simulation Strategy</h3>
                        <ul class="space-y-3 text-gray-400 text-sm mb-6">
                            <li class="flex items-start gap-2"><i data-lucide="chevron-right" class="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0"></i><strong>Problem:</strong> Misaligned cross-functional operations hurting overall ROI.</li>
                            <li class="flex items-start gap-2"><i data-lucide="chevron-right" class="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0"></i><strong>Action:</strong> Orchestrated S&OP planning, optimizing the balance between purchasing, production capacity, and sales demand.</li>
                            <li class="flex items-start gap-2"><i data-lucide="chevron-right" class="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0"></i><strong>Method:</strong> End-to-end simulated capacity/load analysis and strategic scenario testing.</li>
                            <li class="flex items-start gap-2 mt-4 text-blue-300 font-semibold"><i data-lucide="arrow-right" class="w-4 h-4 mt-0.5 flex-shrink-0"></i>Result: Achieved positive ROI by significantly reducing bottlenecks and optimizing inventory.</li>
                        </ul>''',
    content, flags=re.DOTALL
)

content = re.sub(
    r'<h3 class="text-xl font-bold mb-4 group-hover:text-pink-400 transition-colors">ASCM Case.*?</ul>',
    '''<h3 class="text-xl font-bold mb-4 group-hover:text-pink-400 transition-colors">Data-Driven Supply Chain Optimization</h3>
                        <ul class="space-y-3 text-gray-400 text-sm mb-6">
                            <li class="flex items-start gap-2"><i data-lucide="chevron-right" class="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0"></i><strong>Problem:</strong> Suboptimal supplier selection and inefficient inventory management driving costs.</li>
                            <li class="flex items-start gap-2"><i data-lucide="chevron-right" class="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0"></i><strong>Action:</strong> Executed advanced stock analysis and formalized supplier risk scoring.</li>
                            <li class="flex items-start gap-2"><i data-lucide="chevron-right" class="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0"></i><strong>Method:</strong> Applied TOPSIS methodology, TPOI calculation, and Lean cost balancing.</li>
                            <li class="flex items-start gap-2 mt-4 text-purple-300 font-semibold"><i data-lucide="arrow-right" class="w-4 h-4 mt-0.5 flex-shrink-0"></i>Result: Delivered an optimized resilient supply chain framework maximizing cost efficiency.</li>
                        </ul>''',
    content, flags=re.DOTALL
)

# 7. Contact Info Phone Removal & CTA update
content = re.sub(
    r'<div class="glass-card p-8 rounded-2xl hover:bg-pink-500/10 hover:border-pink-500/50 transition-all text-center group".*?</div>',
    '',
    content, flags=re.DOTALL
)

content = content.replace("Ready to contribute to your supply chain and operations excellence", "Ready to drive your supply chain, operations, and industrial engineering excellence")


# 8. Skills section rewriting
skills_new = '''
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Supply Chain -->
                <div class="tilt-card glass-card p-8 rounded-2xl hover:border-blue-500/50 transition-all group" data-tilt data-aos="fade-up" data-aos-delay="0">
                    <div class="tilt-content">
                        <div class="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <i data-lucide="truck" class="w-8 h-8 text-blue-400"></i>
                        </div>
                        <h3 class="text-xl font-bold mb-6 text-blue-400">Supply Chain & Operations</h3>
                        <ul class="space-y-3 text-gray-400 text-sm">
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-blue-500"></i>End-to-End Logistics Planning</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-blue-500"></i>Procurement & Supplier Risk Analysis</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-blue-500"></i>Production Planning & MRP</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-blue-500"></i>Inventory & Flow Optimization</li>
                        </ul>
                    </div>
                </div>

                <!-- Process Improvement -->
                <div class="tilt-card glass-card p-8 rounded-2xl hover:border-purple-500/50 transition-all group" data-tilt data-aos="fade-up" data-aos-delay="100">
                    <div class="tilt-content">
                        <div class="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <i data-lucide="settings" class="w-8 h-8 text-purple-400"></i>
                        </div>
                        <h3 class="text-xl font-bold mb-6 text-purple-400">Process Improvement</h3>
                        <ul class="space-y-3 text-gray-400 text-sm">
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-purple-500"></i>Lean Manufacturing & Six Sigma</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-purple-500"></i>TPM, PDCA, 5S, SMED</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-purple-500"></i>Value Stream Mapping (VSM)</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-purple-500"></i>AMDEC / FMEA</li>
                        </ul>
                    </div>
                </div>

                <!-- Data Analysis -->
                <div class="tilt-card glass-card p-8 rounded-2xl hover:border-pink-500/50 transition-all group" data-tilt data-aos="fade-up" data-aos-delay="200">
                    <div class="tilt-content">
                        <div class="w-16 h-16 rounded-2xl bg-pink-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <i data-lucide="bar-chart-3" class="w-8 h-8 text-pink-400"></i>
                        </div>
                        <h3 class="text-xl font-bold mb-6 text-pink-400">Data Analysis</h3>
                        <ul class="space-y-3 text-gray-400 text-sm">
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-pink-500"></i>Python (Pandas, NumPy) & SQL</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-pink-500"></i>Advanced Excel & Macros</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-pink-500"></i>Data Mining & Statistical Modeling</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-pink-500"></i>Root Cause Analysis Data Tracking</li>
                        </ul>
                    </div>
                </div>

                <!-- Performance & KPI Tracking -->
                <div class="tilt-card glass-card p-8 rounded-2xl hover:border-green-500/50 transition-all group" data-tilt data-aos="fade-up" data-aos-delay="300">
                    <div class="tilt-content">
                        <div class="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <i data-lucide="activity" class="w-8 h-8 text-green-400"></i>
                        </div>
                        <h3 class="text-xl font-bold mb-6 text-green-400">Performance Tracking</h3>
                        <ul class="space-y-3 text-gray-400 text-sm">
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-green-500"></i>Power BI & Interactive Dashboards</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-green-500"></i>OEE / TRS Evaluation</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-green-500"></i>Business Intelligence Reporting</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-green-500"></i>Cost-Quality-Lead Time Balances</li>
                        </ul>
                    </div>
                </div>

                <!-- Automation / Systems -->
                <div class="tilt-card glass-card p-8 rounded-2xl hover:border-orange-500/50 transition-all group " data-tilt data-aos="fade-up" data-aos-delay="400">
                    <div class="tilt-content">
                        <div class="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <i data-lucide="cpu" class="w-8 h-8 text-orange-400"></i>
                        </div>
                        <h3 class="text-xl font-bold mb-6 text-orange-400">Automation & Systems</h3>
                        <ul class="space-y-3 text-gray-400 text-sm">
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-orange-500"></i>Process Automation (Python/Scripts)</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-orange-500"></i>ERP Systems (SAP Understanding)</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-orange-500"></i>Streamlit Application Building</li>
                            <li class="flex items-center gap-3"><i data-lucide="check" class="w-4 h-4 text-orange-500"></i>Digital Transformation Initiatives</li>
                        </ul>
                    </div>
                </div>
            </div>
'''
content = re.sub(
    r'<div class="grid md:grid-cols-3 gap-8">.*?<div class="text-center mb-16".*?Portfolio',
    skills_new + '\n        </div>\n    </section>\n\n    <!-- Projects Section -->\n    <section id="projects" class="py-24 bg-black/20">\n        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">\n            <div class="text-center mb-16" data-aos="fade-up">\n                <h2 class="text-sm font-bold text-blue-500 tracking-widest uppercase mb-2">Portfolio',
    content, flags=re.DOTALL
)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Rewritten file content successfully.")
