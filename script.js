// ================= TYPEWRITER =================
const text = "I write things that stay. I build things that last.";
let index = 0;

function typeWriter() {
    const element = document.getElementById("typewriter");
    if (!element) return;

    if (index < text.length) {
        element.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, 50); // Speed
    }
}

// Start typing after slight delay for drama
setTimeout(typeWriter, 800);


/* ===========================================================
   PROJECTS DATA
   =========================================================== */
const technicalProjects = [
    {
        title: "WanderWise",
        description: "AI-powered itinerary planner + local stories + trip journal.",
        details: "Built for SIH. End-to-end travel engine with full planning, storytelling, and personalization."
    },
    {
        title: "Moodle Revamp",
        description: "Complete redesign from dull to stunning.",
        details: "Rebuilt UI/UX for the learning platform with a clean modern visual system."
    },
    {
        title: "Virtual Mouse",
        description: "Gesture-based mouse using hand tracking.",
        details: "Built using CV + Python. First-year capstone project winner."
    },
    {
        title: "SkillNest",
        description: "A curated hub of all learning resources.",
        details: "Clean static website organizing learning material from across the internet."
    }
];

const creativeProjects = [
    {
        title: "Kalchakra",
        description: "Suspense + emotional short film script.",
        details: "A story exploring destiny, grief, and the looping nature of life."
    },
    {
        title: "Latent Script",
        description: "Dark comedy stage script.",
        details: "A theatrical narrative blending humor, psychology & absurdity."
    },
    {
        title: "Sanvad Podcast Writing",
        description: "Lead scriptwriter for DYPSEM podcasts.",
        details: "Created structured narrations, episode breakdowns & story flows."
    }
];


/* ===========================================================
   PROJECT RENDERING
   =========================================================== */
const grid = document.getElementById("projects-grid");

function loadProjects(list) {
    grid.innerHTML = ""; // clear old

    list.forEach(project => {
        const card = document.createElement("div");
        card.classList.add("project-card");

        card.innerHTML = `
            <h4>${project.title}</h4>
            <p>${project.description}</p>
        `;

        card.addEventListener("click", () => openModal(project));
        grid.appendChild(card);
    });
}

/* Load technical projects by default */
loadProjects(technicalProjects);


/* ===========================================================
   TAB SWITCHING
   =========================================================== */
document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".tab-btn.active").classList.remove("active");
        btn.classList.add("active");

        if (btn.dataset.tab === "technical") {
            loadProjects(technicalProjects);
        } else {
            loadProjects(creativeProjects);
        }
    });
});


/* ===========================================================
   PROJECT MODAL
   =========================================================== */
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-description");
const modalDetails = document.getElementById("modal-details");
const modalClose = document.querySelector(".modal-close");

function openModal(project) {
    modalTitle.innerText = project.title;
    modalDesc.innerText = project.description;
    modalDetails.innerText = project.details;
    modal.style.display = "flex";
}

modalClose.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
});


/* ===========================================================
   SKILL BAR ANIMATION ON SCROLL
   =========================================================== */
const skillFills = document.querySelectorAll(".skill-fill");

const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const level = entry.target.dataset.level;
            entry.target.style.width = level + "%";
        }
    });
}, { threshold: 0.4 });

skillFills.forEach(fill => skillObserver.observe(fill));
