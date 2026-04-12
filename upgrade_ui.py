import re

def process_html(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Add Dependencies to <head>
    deps = """
    <!-- GSAP & Lenis -->
    <script src="https://unpkg.com/lenis@1.1.2/dist/lenis.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
"""
    if "lenis.min.js" not in content:
        content = content.replace('<!-- Fonts -->', deps + '    <!-- Fonts -->')

    # 2. Add Premium CSS
    new_css = """
        /* --- PRO MAX UI UPGRADES --- */
        /* Lenis Smooth Scroll */
        html.lenis, html.lenis body { height: auto; width: 100vw; overflow-x: hidden; }
        .lenis.lenis-smooth { scroll-behavior: auto !important; }
        .lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }
        .lenis.lenis-stopped { overflow: hidden; }
        .lenis.lenis-smooth iframe { pointer-events: none; }

        /* Custom Cursor */
        @media (pointer: fine) {
            body { cursor: none; }
            a, button, .cursor-pointer, .glass-card { cursor: none !important; }
        }

        #custom-cursor-dot, #custom-cursor {
            position: fixed;
            top: 0; left: 0;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%);
        }
        #custom-cursor-dot {
            width: 8px; height: 8px;
            background-color: #3b82f6; /* primary */
            transition: width 0.3s, height 0.3s, background-color 0.3s;
        }
        #custom-cursor {
            width: 40px; height: 40px;
            border: 1px solid rgba(59, 130, 246, 0.5);
            transition: width 0.3s, height 0.3s, border-color 0.3s, border-width 0.3s;
        }
        
        /* Cursor Hover States */
        body.cursor-hover-link #custom-cursor-dot {
            width: 12px; height: 12px;
            background-color: #ec4899;
        }
        body.cursor-hover-link #custom-cursor {
            width: 60px; height: 60px;
            border-color: rgba(236, 72, 153, 0.5);
        }

        /* Noise Overlay */
        .noise-overlay {
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            pointer-events: none;
            z-index: 9998;
            opacity: 0.03;
            background-image: url('data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)"/%3E%3C/svg%3E');
        }

        /* Spotlight Glass Card */
        .glass-card, .cert-card {
            position: relative;
            overflow: hidden; /* Keep glow inside */
        }
        .glass-card::before, .cert-card::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: radial-gradient(600px circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(139, 92, 246, 0.15), transparent 40%);
            z-index: 0;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.5s ease;
        }
        .glass-card:hover::before, .cert-card:hover::before {
            opacity: 1;
        }
        /* Ensure content stays above the glow */
        .glass-card > *, .cert-card > * {
            position: relative;
            z-index: 1;
        }
        /* --- END PRO MAX UI UPGRADES --- */
"""
    if "/* --- PRO MAX UI UPGRADES --- */" not in content:
        content = content.replace('</style>', new_css + '</style>')

    # 3. Add DOM Elements right after <body>
    html_elements = """

    <!-- Pro Max UI Elements -->
    <div class="noise-overlay"></div>
    <div id="custom-cursor"></div>
    <div id="custom-cursor-dot"></div>
"""
    if 'id="custom-cursor"' not in content:
        # Avoid double inject
        content = re.sub(r'(<body[^>]*>)', r'\1' + html_elements, content, count=1)

    # 4. Add JS logic at the end before </body>
    js_logic = """
    <!-- Pro Max Interactions Script -->
    <script>
        document.addEventListener("DOMContentLoaded", () => {
            // 1. Initialize Lenis (Smooth Scroll)
            const lenis = new Lenis({
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                direction: 'vertical',
                gestureDirection: 'vertical',
                smooth: true,
                mouseMultiplier: 1,
                smoothTouch: false,
                touchMultiplier: 2,
                infinite: false,
            });
            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);

            // Sync AOS with Lenis
            lenis.on('scroll', () => {
                AOS.refresh();
            });

            // 2. Custom Cursor Logic (Only on fine pointers)
            if (window.matchMedia("(pointer: fine)").matches) {
                const cursor = document.getElementById("custom-cursor");
                const cursorDot = document.getElementById("custom-cursor-dot");
                
                let mouseX = window.innerWidth / 2;
                let mouseY = window.innerHeight / 2;
                let cursorX = mouseX;
                let cursorY = mouseY;

                window.addEventListener("mousemove", (e) => {
                    mouseX = e.clientX;
                    mouseY = e.clientY;
                    // Move dot instantly
                    gsap.to(cursorDot, { x: mouseX, y: mouseY, duration: 0.1 });
                });

                // Animate outer ring smoothly
                gsap.ticker.add(() => {
                    const dt = 1.0 - Math.pow(1.0 - 0.2, gsap.ticker.deltaRatio()); 
                    cursorX += (mouseX - cursorX) * dt;
                    cursorY += (mouseY - cursorY) * dt;
                    gsap.set(cursor, { x: cursorX, y: cursorY });
                });

                // Hover States for Cursor
                const interactiveElements = document.querySelectorAll("a, button, .cursor-pointer, .software-logo");
                interactiveElements.forEach(el => {
                    el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover-link"));
                    el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover-link"));
                });
            }

            // 3. Spotlight Cards
            const spotlightCards = document.querySelectorAll(".glass-card, .cert-card");
            spotlightCards.forEach(card => {
                card.addEventListener("mousemove", (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    card.style.setProperty("--mouse-x", `${x}px`);
                    card.style.setProperty("--mouse-y", `${y}px`);
                });
            });

            // 4. Magnetic Buttons
            const magneticElements = document.querySelectorAll(".bg-gradient-to-r.from-blue-600, .group.relative.px-8"); // Target the main buttons
            magneticElements.forEach(btn => {
                btn.addEventListener("mousemove", (e) => {
                    const rect = btn.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;
                    
                    // Simple magnetic pull using GSAP
                    gsap.to(btn, {
                        x: x * 0.3,
                        y: y * 0.3,
                        duration: 0.6,
                        ease: "power3.out"
                    });
                });

                btn.addEventListener("mouseleave", () => {
                    gsap.to(btn, {
                        x: 0,
                        y: 0,
                        duration: 0.6,
                        ease: "elastic.out(1, 0.3)"
                    });
                });
            });
        });
    </script>
"""
    if "<!-- Pro Max Interactions Script -->" not in content:
        content = content.replace('</body>', js_logic + '</body>')

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Upgraded {filepath}")

process_html('index.html')
process_html('index-fr.html')
print("UI/UX Pro Max upgrade complete!")
