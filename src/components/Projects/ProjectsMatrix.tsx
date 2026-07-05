import { ProjectCard } from './ProjectCard';
import { motion } from 'framer-motion';

const projects = [
    {
        title: "CrowdGuard",
        description: "Real-Time Edge AI Crowd Safety & Analytics System. Built a 5-layer edge vision pipeline using a multi-threaded asynchronous frame buffer mechanism, optimizing data ingestion throughput with absolute zero visual frame lag.",
        features: [
            "Analytical Telemetry: Integrated a YOLOv8-Pose network with a tracking engine (ByteTrack) to parse complex spatial coordinates.",
            "Dashboard Visualization: Orchestrated a high-speed FastAPI backend broadcasting 15Hz analytical JSON metadata.",
            "Digital Twin Minimap: Renders an interactive React dashboard showing top-down real-time coordinate projections."
        ],
        tags: ["Python", "YOLOv8", "FastAPI", "React", "ByteTrack"],
        color: "#ef4444", // Cyberpunk Red
        status: "ACTIVE",
        githubUrl: "https://github.com/LogicalGagan/CrowdGuard"
    },
    {
        title: "DevDuel",
        description: "High-performance, real-time competitive programming platform designed to host large-scale contests and 1v1 coding battles. Engineered real-time matchmaking arena sustaining over 2,000+ concurrent stateful connections.",
        features: [
            "Matchmaking Arena: Skill-based matchmaking system powered by Redis to find opponents in seconds.",
            "Secure Code Execution: Multi-language isolated code execution pipeline using containerized Docker Judge0.",
            "Scalable Queuing: Automated background grading tasks using a Redis-backed BullMQ task queue, evaluating 90+ tasks under 7s."
        ],
        tags: ["React 19", "Node.js", "Redis", "BullMQ", "Docker", "Socket.io"],
        color: "#3b82f6", // Electric Blue
        status: "LIVE",
        githubUrl: "https://github.com/LogicalGagan/DevDuel"
    },
    {
        title: "Candor",
        description: "Autonomous multi-agent forensic analysis system designed to detect 'credibility drift' in public companies by cross-checking management narratives against SEC filings.",
        features: [
            "Narrative Divergence: Cross-checks earnings call transcripts against quarterly and annual regulatory statements (10-Q/10-K).",
            "Structured Claims: Parses transcripts into structured falsifiable claims using specialized LLM agents.",
            "Financial Auditing: Computes corresponding financial ratios and rates management statements as Confirmed or Contradicted."
        ],
        tags: ["Python", "Multi-Agent System", "SEC EDGAR", "LLMs", "Streamlit"],
        color: "#10b981", // Emerald
        status: "STABLE",
        githubUrl: "https://github.com/LogicalGagan/Candor"
    },
    {
        title: "Nexus",
        description: "Self-healing AI agent designed for advanced Windows automation. Combines Local Vision, Speech-to-Text, and COM/PowerShell integrations to act as a truly autonomous desktop assistant.",
        features: [
            "Self-Healing GUI: Automatically captures screen on failure, diagnoses error using Moondream2, and rewrites plan.",
            "Jarvis Mode: Real-time voice interface using Faster-Whisper for recognition and pyttsx3 for offline TTS.",
            "Human Behavior Engine: Implements natural mouse movements, scrolling, and visual click detection."
        ],
        tags: ["Python", "Moondream2", "Whisper", "COM API", "Playwright"],
        color: "#a855f7", // Cyberpunk Purple
        status: "EVOLVING",
        githubUrl: "https://github.com/LogicalGagan/Nexus"
    },
    {
        title: "CipherSight",
        description: "Real-time network traffic classification system that identifies active applications (Streaming, Video, Downloads, Malware) without decrypting or inspecting packet payloads, working even behind VPNs.",
        features: [
            "1D-CNN Sequence Classifier: Classifies traffic within 1-2 seconds using PyTorch on packet size and direction sequences.",
            "VPN Silhouetting: Generative data augmentation pipeline simulating VPN routing delays and headers (91.31% accuracy).",
            "Real-time Scapy Capture: Reconstructs 5-tuple flow statistics and feeds them to Random Forest and Deep Learning models."
        ],
        tags: ["PyTorch", "Scapy", "Streamlit", "1D-CNN", "Random Forest"],
        color: "#f59e0b", // Orange
        status: "PRODUCTION",
        githubUrl: "https://github.com/LogicalGagan/CipherSight"
    },
    {
        title: "AutoCorrect",
        description: "Lightweight, offline system-wide typo-correction assistant for Windows. Listens to keys globally and corrects common typing mistakes instantly upon Space or Enter keystrokes.",
        features: [
            "Local Correction Engine: Uses symspellpy for ultra-fast local spelling suggestions without sending data online.",
            "System Tray Integration: Lightweight tray icon control built using pystray, with a settings window via tkinter.",
            "Key Interception: Low-overhead key listening using pynput to capture words in real time."
        ],
        tags: ["Python", "symspellpy", "pynput", "pystray", "tkinter"],
        color: "#6366f1", // Indigo
        status: "ACTIVE",
        githubUrl: "https://github.com/LogicalGagan/AutoCorrect"
    }
];

export function ProjectsMatrix() {
    return (
        <section id="projects" className="relative w-full min-h-screen py-32 z-10">
            <div className="max-w-7xl mx-auto px-6">

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="mb-20"
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-[2px] w-12 bg-primary"></div>
                        <h2 className="text-4xl md:text-6xl font-bold font-mono tracking-tighter">
                            Projects_Matrix
                        </h2>
                    </div>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl pl-16">
                        Core systems engineered for scale, security, and intelligence.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={index}
                            {...project}
                            delay={index * 0.1}
                        />
                    ))}
                </div>

            </div>

            {/* Decorative background grid */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
                    backgroundSize: `50px 50px`
                }}
            />
        </section>
    );
}
