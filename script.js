
/* =========================
   AI TOOLS DATABASE
========================= */

const tools = [

    // CHAT & ASSISTANTS

    {
        name: "ChatGPT",
        category: "Chat",
        price: "Freemium",
        icon: "C",
        color: "#16a085",
        description: "AI assistant for writing, learning, brainstorming and everyday tasks.",
        link: "https://chatgpt.com"
    },

    {
        name: "Claude",
        category: "Chat",
        price: "Freemium",
        icon: "✳",
        color: "#d97757",
        description: "AI assistant for writing, analysis and coding.",
        link: "https://claude.ai"
    },

    {
        name: "Google Gemini",
        category: "Chat",
        price: "Freemium",
        icon: "✦",
        color: "#4285f4",
        description: "Google AI assistant for research and creative tasks.",
        link: "https://gemini.google.com"
    },

    {
        name: "Microsoft Copilot",
        category: "Chat",
        price: "Freemium",
        icon: "∞",
        color: "#0ea5e9",
        description: "AI assistant for answers, creativity and productivity.",
        link: "https://copilot.microsoft.com"
    },

    {
        name: "Perplexity",
        category: "Research",
        price: "Freemium",
        icon: "P",
        color: "#20b8a6",
        description: "AI search engine for finding answers and sources.",
        link: "https://www.perplexity.ai"
    },

    {
        name: "Poe",
        category: "Chat",
        price: "Freemium",
        icon: "P",
        color: "#a855f7",
        description: "Chat with different AI bots in one place.",
        link: "https://poe.com"
    },

    {
        name: "HuggingChat",
        category: "Chat",
        price: "Free",
        icon: "H",
        color: "#fbbf24",
        description: "Explore open-source AI chat models.",
        link: "https://huggingface.co/chat"
    },

    {
        name: "Character AI",
        category: "Chat",
        price: "Freemium",
        icon: "C",
        color: "#6366f1",
        description: "Create and interact with AI characters.",
        link: "https://character.ai"
    },


    // IMAGE GENERATION

    {
        name: "Midjourney",
        category: "Image",
        price: "Paid",
        icon: "M",
        color: "#475569",
        description: "Generate beautiful AI images from text prompts.",
        link: "https://www.midjourney.com"
    },

    {
        name: "Adobe Firefly",
        category: "Image",
        price: "Freemium",
        icon: "✦",
        color: "#ec4899",
        description: "Create and edit images using generative AI.",
        link: "https://firefly.adobe.com"
    },

    {
        name: "Leonardo AI",
        category: "Image",
        price: "Freemium",
        icon: "L",
        color: "#0ea5e9",
        description: "Generate AI images and creative assets.",
        link: "https://leonardo.ai"
    },

    {
        name: "Ideogram",
        category: "Image",
        price: "Freemium",
        icon: "I",
        color: "#f97316",
        description: "Create images and graphics with AI.",
        link: "https://ideogram.ai"
    },

    {
        name: "Canva AI",
        category: "Image",
        price: "Freemium",
        icon: "C",
        color: "#06b6d4",
        description: "Design graphics and presentations using AI.",
        link: "https://www.canva.com"
    },

    {
        name: "Playground AI",
        category: "Image",
        price: "Freemium",
        icon: "P",
        color: "#8b5cf6",
        description: "Generate and edit creative images.",
        link: "https://playground.com"
    },

    {
        name: "Recraft",
        category: "Image",
        price: "Freemium",
        icon: "R",
        color: "#f43f5e",
        description: "Create vector art, icons and illustrations.",
        link: "https://www.recraft.ai"
    },

    {
        name: "FLUX",
        category: "Image",
        price: "Freemium",
        icon: "F",
        color: "#334155",
        description: "Explore AI image generation models.",
        link: "https://blackforestlabs.ai"
    },


    // VIDEO GENERATION

    {
        name: "Runway",
        category: "Video",
        price: "Freemium",
        icon: "R",
        color: "#64748b",
        description: "AI video generation and editing tools.",
        link: "https://runwayml.com"
    },

    {
        name: "Kling AI",
        category: "Video",
        price: "Freemium",
        icon: "K",
        color: "#2563eb",
        description: "Generate videos from text and images.",
        link: "https://klingai.com"
    },

    {
        name: "Pika",
        category: "Video",
        price: "Freemium",
        icon: "P",
        color: "#ec4899",
        description: "Turn ideas into AI-generated videos.",
        link: "https://pika.art"
    },

    {
        name: "Luma AI",
        category: "Video",
        price: "Freemium",
        icon: "L",
        color: "#0f766e",
        description: "Create cinematic videos with AI.",
        link: "https://lumalabs.ai"
    },

    {
        name: "Synthesia",
        category: "Video",
        price: "Paid",
        icon: "S",
        color: "#6366f1",
        description: "Create videos using AI avatars.",
        link: "https://www.synthesia.io"
    },

    {
        name: "HeyGen",
        category: "Video",
        price: "Freemium",
        icon: "H",
        color: "#8b5cf6",
        description: "Create AI avatar videos and translations.",
        link: "https://www.heygen.com"
    },

    {
        name: "InVideo AI",
        category: "Video",
        price: "Freemium",
        icon: "I",
        color: "#f97316",
        description: "Create videos from text prompts.",
        link: "https://invideo.io"
    },

    {
        name: "OpusClip",
        category: "Video",
        price: "Freemium",
        icon: "O",
        color: "#7c3aed",
        description: "Convert long videos into short clips.",
        link: "https://www.opus.pro"
    },


    // WRITING TOOLS

    {
        name: "Grammarly",
        category: "Writing",
        price: "Freemium",
        icon: "G",
        color: "#16a34a",
        description: "Improve grammar and writing quality.",
        link: "https://www.grammarly.com"
    },

    {
        name: "Jasper",
        category: "Writing",
        price: "Paid",
        icon: "J",
        color: "#7c3aed",
        description: "AI writing for marketing and business.",
        link: "https://www.jasper.ai"
    },

    {
        name: "QuillBot",
        category: "Writing",
        price: "Freemium",
        icon: "Q",
        color: "#22c55e",
        description: "Paraphrase and summarize your text.",
        link: "https://quillbot.com"
    },

    {
        name: "Writesonic",
        category: "Writing",
        price: "Freemium",
        icon: "W",
        color: "#6366f1",
        description: "AI writing and content creation.",
        link: "https://writesonic.com"
    },

    {
        name: "DeepL Write",
        category: "Writing",
        price: "Freemium",
        icon: "D",
        color: "#2563eb",
        description: "Improve your writing and sentence structure.",
        link: "https://www.deepl.com/write"
    },

    {
        name: "Copy.ai",
        category: "Writing",
        price: "Freemium",
        icon: "C",
        color: "#f59e0b",
        description: "AI copywriting and marketing content.",
        link: "https://www.copy.ai"
    },


    // CODING TOOLS

    {
        name: "Cursor",
        category: "Coding",
        price: "Freemium",
        icon: "⌘",
        color: "#334155",
        description: "AI-powered code editor for developers.",
        link: "https://cursor.com"
    },

    {
        name: "GitHub Copilot",
        category: "Coding",
        price: "Paid",
        icon: "⌘",
        color: "#475569",
        description: "AI coding assistant and autocomplete.",
        link: "https://github.com/features/copilot"
    },

    {
        name: "Replit",
        category: "Coding",
        price: "Freemium",
        icon: "R",
        color: "#f97316",
        description: "Build and deploy applications online.",
        link: "https://replit.com"
    },

    {
        name: "Bolt",
        category: "Coding",
        price: "Freemium",
        icon: "⚡",
        color: "#eab308",
        description: "Build web applications using AI prompts.",
        link: "https://bolt.new"
    },

    {
        name: "v0",
        category: "Coding",
        price: "Freemium",
        icon: "v0",
        color: "#475569",
        description: "Generate modern user interfaces with AI.",
        link: "https://v0.dev"
    },

    {
        name: "Windsurf",
        category: "Coding",
        price: "Freemium",
        icon: "W",
        color: "#06b6d4",
        description: "AI-first coding environment.",
        link: "https://windsurf.com"
    },

    {
        name: "Codeium",
        category: "Coding",
        price: "Freemium",
        icon: "C",
        color: "#0d9488",
        description: "AI code autocomplete and assistance.",
        link: "https://codeium.com"
    },


    // AUDIO TOOLS

    {
        name: "ElevenLabs",
        category: "Audio",
        price: "Freemium",
        icon: "11",
        color: "#64748b",
        description: "Generate realistic AI voices.",
        link: "https://elevenlabs.io"
    },

    {
        name: "Suno",
        category: "Audio",
        price: "Freemium",
        icon: "S",
        color: "#f97316",
        description: "Generate music using AI.",
        link: "https://suno.com"
    },

    {
        name: "Udio",
        category: "Audio",
        price: "Freemium",
        icon: "U",
        color: "#8b5cf6",
        description: "Create AI-generated songs and music.",
        link: "https://www.udio.com"
    },

    {
        name: "Adobe Podcast",
        category: "Audio",
        price: "Freemium",
        icon: "A",
        color: "#ec4899",
        description: "Enhance voice recordings and audio quality.",
        link: "https://podcast.adobe.com"
    },

    {
        name: "Descript",
        category: "Audio",
        price: "Freemium",
        icon: "D",
        color: "#0ea5e9",
        description: "Edit audio and video using transcripts.",
        link: "https://www.descript.com"
    },

    {
        name: "Speechify",
        category: "Audio",
        price: "Freemium",
        icon: "S",
        color: "#f59e0b",
        description: "Convert text into natural-sounding speech.",
        link: "https://speechify.com"
    },


    // PRODUCTIVITY

    {
        name: "Notion AI",
        category: "Productivity",
        price: "Paid",
        icon: "N",
        color: "#64748b",
        description: "AI for notes, documents and teamwork.",
        link: "https://www.notion.so/product/ai"
    },

    {
        name: "Zapier",
        category: "Productivity",
        price: "Freemium",
        icon: "Z",
        color: "#f97316",
        description: "Automate tasks between different apps.",
        link: "https://zapier.com"
    },

    {
        name: "Make",
        category: "Productivity",
        price: "Freemium",
        icon: "M",
        color: "#8b5cf6",
        description: "Create automated workflows visually.",
        link: "https://www.make.com"
    },

    {
        name: "Gamma",
        category: "Productivity",
        price: "Freemium",
        icon: "G",
        color: "#7c3aed",
        description: "Create presentations and documents with AI.",
        link: "https://gamma.app"
    },

    {
        name: "Otter.ai",
        category: "Productivity",
        price: "Freemium",
        icon: "O",
        color: "#2563eb",
        description: "Transcribe meetings and create notes.",
        link: "https://otter.ai"
    },


    // RESEARCH

    {
        name: "NotebookLM",
        category: "Research",
        price: "Free",
        icon: "N",
        color: "#0d9488",
        description: "Research and learn from your own sources.",
        link: "https://notebooklm.google.com"
    },

    {
        name: "Elicit",
        category: "Research",
        price: "Freemium",
        icon: "E",
        color: "#16a34a",
        description: "AI research assistant for academic papers.",
        link: "https://elicit.com"
    },

    {
        name: "Consensus",
        category: "Research",
        price: "Freemium",
        icon: "C",
        color: "#0891b2",
        description: "Find evidence-based answers from research.",
        link: "https://consensus.app"
    }

];


/* =========================
   SELECT HTML ELEMENTS
========================= */

const toolsGrid = document.getElementById("toolsGrid");

const searchInput = document.getElementById("searchInput");

const searchBtn = document.getElementById("searchBtn");

const pricingFilter = document.getElementById("pricingFilter");

const categoryButtons = document.querySelectorAll(".category-btn");

const resultCount = document.getElementById("resultCount");

const totalTools = document.getElementById("totalTools");


/* =========================
   CURRENT FILTERS
========================= */

let selectedCategory = "All";


/* =========================
   DISPLAY TOOLS
========================= */

function displayTools() {

    const searchValue = searchInput.value
        .toLowerCase()
        .trim();

    const selectedPrice = pricingFilter.value;


    const filteredTools = tools.filter(function(tool) {

        const matchesCategory =
            selectedCategory === "All" ||
            tool.category === selectedCategory;


        const matchesPrice =
            selectedPrice === "All" ||
            tool.price === selectedPrice;


        const matchesSearch =
            tool.name.toLowerCase().includes(searchValue) ||
            tool.category.toLowerCase().includes(searchValue) ||
            tool.description.toLowerCase().includes(searchValue);


        return matchesCategory &&
               matchesPrice &&
               matchesSearch;

    });


    resultCount.textContent = filteredTools.length;


    if (filteredTools.length === 0) {

        toolsGrid.innerHTML = `
            <div class="no-results">
                <h3>No AI tools found!</h3>
                <p>Try another search or category.</p>
            </div>
        `;

        return;
    }


    toolsGrid.innerHTML = filteredTools.map(function(tool) {

        return `

            <article class="tool-card">

                <div class="card-top">

                    <div
                        class="tool-icon"
                        style="background:linear-gradient(135deg, ${tool.color}, #17243b)"
                    >
                        ${tool.icon}
                    </div>

                    <span class="tool-category">
                        ${tool.category}
                    </span>

                </div>


                <h3>${tool.name}</h3>

                <p>${tool.description}</p>


                <div class="card-bottom">

                    <span class="tool-price">
                        ${tool.price}
                    </span>

                    <a
                        class="visit-link"
                        href="${tool.link}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Visit Website ↗
                    </a>

                </div>

            </article>

        `;

    }).join("");

}


/* =========================
   CATEGORY FILTER
========================= */

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        document
            .querySelector(".category-btn.active")
            .classList.remove("active");


        button.classList.add("active");


        selectedCategory = button.dataset.category;


        displayTools();

    });

});


/* =========================
   SEARCH FUNCTION
========================= */

searchInput.addEventListener("input", displayTools);


searchBtn.addEventListener("click", displayTools);


searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        displayTools();
    }

});


/* =========================
   PRICING FILTER
========================= */

pricingFilter.addEventListener("change", displayTools);


/* =========================
   KEYBOARD SHORTCUT
========================= */

document.addEventListener("keydown", function(event) {

    if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
    ) {

        event.preventDefault();

        searchInput.focus();

    }

});


/* =========================
   INITIALIZE WEBSITE
========================= */

totalTools.textContent = tools.length + "+";

displayTools();
