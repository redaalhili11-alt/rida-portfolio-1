import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# ── 1. Add CSS for activities scroll container ──────────────────────────────
css_to_add = """
        /* Activities Horizontal Scroll */
        .activities-scroll-container {
            display: flex;
            gap: 1.5rem;
            overflow-x: scroll;
            -webkit-overflow-scrolling: touch;
            scroll-behavior: smooth;
            padding: 1rem 0.5rem 2rem;
            cursor: grab;
            mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
            -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
        }
        .activities-scroll-container:active { cursor: grabbing; }
        .activities-scroll-container::-webkit-scrollbar { display: none; }
        .activities-scroll-container { -ms-overflow-style: none; scrollbar-width: none; }

        .activity-card {
            min-width: 500px;
            max-width: 500px;
            flex-shrink: 0;
        }
        @media (max-width: 640px) {
            .activity-card { min-width: 85vw; max-width: 85vw; }
        }
"""

# Insert before closing </style>
content = content.replace('    </style>\n</head>', css_to_add + '    </style>\n</head>')

# ── 2. Rewrite the activities section ──────────────────────────────────────
old_section = re.compile(
    r'(<section id="activities".*?)<div class="grid md:grid-cols-2 gap-8">',
    re.DOTALL
)
new_header = r'''\1<div class="activities-scroll-container" id="activities-scroll">'''
content = old_section.sub(new_header, content, count=1)

# Replace all individual activity card divs: remove data-aos attrs, add activity-card class
# Replace each glass-card inside activities with activity-card class
def fix_activity_cards(content):
    # Find the activities section boundaries
    start = content.find('<section id="activities"')
    end = content.find('</section>', start) + len('</section>')
    section = content[start:end]
    
    # Remove data-aos attributes from activity cards
    section = re.sub(r'\s+data-aos="[^"]*"', '', section)
    section = re.sub(r'\s+data-aos-delay="[^"]*"', '', section)
    
    # Add activity-card class to glass-card divs that don't have it
    section = re.sub(
        r'(<div class=")(glass-card rounded-2xl overflow-hidden group)',
        r'\1activity-card \2',
        section
    )
    
    # Remove "ENSAM Casablanca" text from Forum title (keep neutral)
    section = section.replace('Forum\n                            Entreprises – ENSAM Casablanca', 'Industry Networking Forum')
    section = section.replace('<span\n                                class="px-3 py-1 rounded-full bg-teal-500/20 text-teal-400 text-xs border border-teal-500/30 backdrop-blur-md ml-2">ENSAM</span>', 
                              '<span class="px-3 py-1 rounded-full bg-teal-500/20 text-teal-400 text-xs border border-teal-500/30 backdrop-blur-md ml-2">Industry Event</span>')
    
    # Remove "ENSA Agadir" from Industrial Day
    section = section.replace('Industrial Day –\n                            ENSA Agadir (2024)', 'Industrial Day (2024)')
    section = section.replace('<span\n                                class="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs border border-cyan-500/30 backdrop-blur-md ml-2">ENSA\n                                Agadir</span>',
                              '<span class="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs border border-cyan-500/30 backdrop-blur-md ml-2">2024</span>')
    
    # Remove "Morocco" from WAM
    section = section.replace('WAM Morocco\n                            2026 – Participant', 'WAM 2026 – Participant')
    
    # Close div properly
    section = section.replace('<div class="grid md:grid-cols-2 gap-8">', '')
    
    return content[:start] + section + content[end:]

content = fix_activity_cards(content)

# Fix the closing of the activities scroll container - replace </div>\n            </div>\n        </div>
# The grid div was removed so we need to fix closing tags
# Find activities section and fix the closing
content = content.replace(
    'id="activities-scroll">',
    'id="activities-scroll">'
)

# ── 3. Add JS for activities scroll (wheel + touch + mouse drag) ──────────
js_activities = """
        // Activities Section: Horizontal drag/touch/wheel scroll
        (function () {
            const ac = document.getElementById('activities-scroll');
            if (!ac) return;

            let isDown = false;
            let startX = 0;
            let scrollStart = 0;

            // Mouse drag
            ac.addEventListener('mousedown', function (e) {
                isDown = true;
                startX = e.clientX;
                scrollStart = ac.scrollLeft;
                ac.style.cursor = 'grabbing';
                e.preventDefault();
            });
            document.addEventListener('mousemove', function (e) {
                if (!isDown) return;
                ac.scrollLeft = scrollStart - (e.clientX - startX);
            });
            document.addEventListener('mouseup', function () {
                isDown = false;
                ac.style.cursor = '';
            });

            // Touchpad two-finger horizontal scroll (wheel deltaX)
            ac.addEventListener('wheel', function (e) {
                if (Math.abs(e.deltaX) > 0) {
                    // native horizontal scroll – already works, just prevent page zoom
                    e.stopPropagation();
                }
            }, { passive: true });

            // Touch swipe
            let touchStart = 0;
            let scrollAtTouch = 0;
            ac.addEventListener('touchstart', function (e) {
                touchStart = e.touches[0].clientX;
                scrollAtTouch = ac.scrollLeft;
            }, { passive: true });
            ac.addEventListener('touchmove', function (e) {
                ac.scrollLeft = scrollAtTouch - (e.touches[0].clientX - touchStart);
            }, { passive: true });
        })();
"""

# Insert before closing </script>
content = content.replace(
    '        // Initialize Three.js\n        initThreeJS();\n    </script>',
    '        // Initialize Three.js\n        initThreeJS();\n' + js_activities + '    </script>'
)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Activities section converted to horizontal scroll successfully.")
