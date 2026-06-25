const caseStudies = {
    nexus: {
        title: "Nexus Core Middleware Engine",
        role: "Lead Software Engineer",
        stack: "Node.js / Go / Redis / Docker",
        challenge: "Re-architecting an unoptimized transactional API ecosystem that stalled during severe peak congestion cycles.",
        solution: "Engineered a message buffering pipeline with Redis memory clustering and decoupled heavy payloads across container-managed microservices, dropping response lag from 420ms to 18ms."
    },
    aura: {
        title: "Aura Smart Asset Wallet",
        role: "UX/UI Lead Designer",
        stack: "Figma / ProtoPie / React Native",
        challenge: "Web3/Crypto data schemas are notoriously confusing, leading to accidental error-states and transaction failures for casual consumers.",
        solution: "Conducted continuous user research to establish a layout structure focusing heavily on clear visual hierarchies. Modeled simplified verification dialog flows and state notifications."
    },
    veloce: {
        title: "Veloce Neural Render Framework",
        role: "Creative technologist / Researcher",
        stack: "WebGL / Three.js / TypeScript",
        challenge: "Processing extensive visual node graphs on client browsers causes significant rendering stutter and UI locks.",
        solution: "Shifted compute execution matrices into parallelized Web Workers and configured dynamic instanced-mesh modules, preserving a flat 60FPS fluid experience."
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            document.querySelector(".filter-btn.active").classList.remove("active");
            button.classList.add("active");

            const selectedFilter = button.getAttribute("data-filter");

            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                if (selectedFilter === "all" || category === selectedFilter) {
                    card.style.display = "block";
                    setTimeout(() => card.style.opacity = "1", 50);
                } else {
                    card.style.opacity = "0";
                    setTimeout(() => card.style.display = "none", 300);
                }
            });
        });
    });
});

function openCaseStudy(key) {
    const drawer = document.getElementById("caseStudyDrawer");
    const body = document.getElementById("drawerBody");
    const data = caseStudies[key];

    if (!data) return;

    body.innerHTML = `
        <span style="color:#ff0055; font-weight:700; font-size:0.85rem; letter-spacing:2px;">CASE STUDY</span>
        <h2 style="font-family:'Syncopate', sans-serif; font-size:2rem; margin:1rem 0 2rem 0; line-height:1.2; color:#fff;">${data.title}</h2>
        
        <div style="margin-bottom:2rem; padding:1rem; border-left:3px solid #00f0ff; background:rgba(255,255,255,0.02)">
            <p style="margin-bottom:0.4rem;"><strong>Role:</strong> ${data.role}</p>
            <p><strong>Stack:</strong> ${data.stack}</p>
        </div>

        <h4 style="color:#00f0ff; margin-bottom:0.5rem; text-transform:uppercase; font-size:0.9rem; letter-spacing:1px;">The Challenge</h4>
        <p style="color:#8f929e; margin-bottom:2rem; line-height:1.7; font-size:0.95rem;">${data.challenge}</p>

        <h4 style="color:#ff0055; margin-bottom:0.5rem; text-transform:uppercase; font-size:0.9rem; letter-spacing:1px;">The Engineering Solution</h4>
        <p style="color:#8f929e; line-height:1.7; font-size:0.95rem;">${data.solution}</p>
    `;

    drawer.style.display = "flex";
}

function closeCaseStudy() {
    document.getElementById("caseStudyDrawer").style.display = "none";
}