import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Globe, BrainCircuit, TerminalSquare, Star } from 'lucide-react';

interface Skill {
    name: string;
    level: string;
    description: string;
}

interface SkillCategory {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    glow: string;
    skills: Skill[];
}

const skillsCategories: SkillCategory[] = [
    {
        id: 'languages',
        title: 'Languages',
        description: 'Primary program syntaxes used for building robust backend services, numerical modeling, and systems engineering.',
        icon: <Code2 className="w-6 h-6" />,
        color: '#3b82f6', // electric blue
        glow: 'rgba(59, 130, 246, 0.15)',
        skills: [
            { name: 'Python', level: 'Expert', description: 'Used extensively for AI pipelines (YOLOv8, PyTorch) and script engineering.' },
            { name: 'C++', level: 'Advanced', description: 'Applied in high-performance competitive programming and low-level algorithms.' },
            { name: 'JavaScript', level: 'Expert', description: 'Core engine of interactive web applications, frontend and backend scripts.' },
            { name: 'SQL', level: 'Intermediate', description: 'Structured query formulation across PostgreSQL and SQLite databases.' }
        ]
    },
    {
        id: 'web',
        title: 'Full-Stack Web',
        description: 'End-to-end framework assembly delivering responsive visual architectures synchronized with low-latency APIs.',
        icon: <Globe className="w-6 h-6" />,
        color: '#a855f7', // cyber purple
        glow: 'rgba(168, 85, 247, 0.15)',
        skills: [
            { name: 'React', level: 'Expert', description: 'SPA design with hooks, real-time client sockets, state, and framer animations.' },
            { name: 'Node.js', level: 'Expert', description: 'Scalable event-driven server runtime handling concurrent requests.' },
            { name: 'Express', level: 'Expert', description: 'Robust backend API router architected cleanly for high concurrent traffic.' },
            { name: 'Next.js', level: 'Advanced', description: 'Server-side rendering, API endpoints, and clean optimization layouts.' },
            { name: 'FastAPI', level: 'Advanced', description: 'High-speed Python REST APIs hosting active machine learning inference models.' },
            { name: 'WebSockets', level: 'Expert', description: 'Real-time bidirectional event transport (Socket.io) for live tracking & telemetry.' }
        ]
    },
    {
        id: 'ai',
        title: 'AI & Data Analytics',
        description: 'Mathematical arrays, convolutional networks, time-series, and edge vision models deployed for analysis and automation.',
        icon: <BrainCircuit className="w-6 h-6" />,
        color: '#4ade80', // neon green
        glow: 'rgba(74, 222, 128, 0.15)',
        skills: [
            { name: 'Pandas', level: 'Expert', description: 'Large-scale matrix manipulation, data wrangling, and numerical aggregation.' },
            { name: 'NumPy', level: 'Expert', description: 'High-performance vector operations and multidimensional array telemetry.' },
            { name: 'PyTorch', level: 'Advanced', description: 'Designed 1D-CNN sequence classifiers for encrypted packet flow signatures.' },
            { name: 'YOLOv8', level: 'Advanced', description: 'Edge-AI vision detection pipeline using pose estimation and ByteTrack.' },
            { name: 'Scikit-Learn', level: 'Advanced', description: 'Applied machine learning models including Random Forests and baseline classifiers.' }
        ]
    },
    {
        id: 'tools',
        title: 'Infrastructure & Tools',
        description: 'Container runtimes, message brokers, caching strategies, and environment configurations designed for resilience.',
        icon: <TerminalSquare className="w-6 h-6" />,
        color: '#f59e0b', // warm orange
        glow: 'rgba(245, 158, 11, 0.15)',
        skills: [
            { name: 'Docker', level: 'Advanced', description: 'Containerized judge execution nodes to isolate runtime code sandboxing.' },
            { name: 'Redis', level: 'Expert', description: 'In-memory caching and rapid queue backing for high-concurrency matchmaking.' },
            { name: 'BullMQ', level: 'Advanced', description: 'Worker/broker architecture executing background evaluation task pipelines.' },
            { name: 'PostgreSQL', level: 'Advanced', description: 'Optimized relational schemas, query indices, and transaction reliability.' },
            { name: 'SQLite', level: 'Advanced', description: 'Lightweight local filesystem databases for desktop tools.' },
            { name: 'Git & GitHub', level: 'Expert', description: 'Distributed version control, team workflows, and active repository management.' }
        ]
    }
];

export function SkillsLab() {
    const [activeCategory, setActiveCategory] = useState<string>('languages');

    const selectedCategory = skillsCategories.find(cat => cat.id === activeCategory) || skillsCategories[0];

    return (
        <section id="skills" className="relative w-full min-h-screen py-32 flex flex-col items-center overflow-hidden z-20">
            {/* Deep Background Ambient Lights */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-6xl font-black font-mono tracking-tighter mb-4">
                        &lt;<span className="text-secondary">System_Capabilities</span> /&gt;
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl font-light">
                        Interactive capability matrix spanning program syntax, visual systems, neural pipelines, and container infrastructure.
                    </p>
                </motion.div>

                {/* Dashboard Interface */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column: Category Selector Buttons */}
                    <div className="lg:col-span-4 flex flex-col gap-4">
                        {skillsCategories.map((category) => {
                            const isActive = category.id === activeCategory;
                            return (
                                <motion.button
                                    key={category.id}
                                    onClick={() => setActiveCategory(category.id)}
                                    className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex items-center gap-5 cursor-none relative overflow-hidden group
                                        ${isActive 
                                            ? 'bg-white/[0.04] border-white/20' 
                                            : 'bg-black/40 border-white/5 hover:border-white/10 hover:bg-white/[0.01]'
                                        }
                                    `}
                                    whileHover={{ x: isActive ? 0 : 5 }}
                                >
                                    {/* Accent background line on active */}
                                    {isActive && (
                                        <motion.div 
                                            layoutId="activeCategoryIndicator"
                                            className="absolute left-0 top-0 bottom-0 w-[4px]"
                                            style={{ backgroundColor: category.color }}
                                        />
                                    )}

                                    {/* Icon Box */}
                                    <div 
                                        className="p-3 rounded-xl transition-colors duration-300"
                                        style={{ 
                                            backgroundColor: isActive ? `${category.color}20` : 'rgba(255,255,255,0.03)',
                                            color: isActive ? category.color : '#9ca3af'
                                        }}
                                    >
                                        {category.icon}
                                    </div>

                                    <div>
                                        <h3 className={`font-mono font-bold text-lg transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                                            {category.title}
                                        </h3>
                                        <p className="text-xs text-gray-500 mt-1 font-sans line-clamp-1">
                                            {category.description}
                                        </p>
                                    </div>
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* Right Column: Dynamic Category Details Panel */}
                    <div className="lg:col-span-8">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedCategory.id}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.3 }}
                                className="w-full rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md p-8 md:p-10 relative"
                                style={{
                                    boxShadow: `0 0 40px -10px ${selectedCategory.glow}`
                                }}
                            >
                                {/* Category Header */}
                                <div className="border-b border-white/10 pb-6 mb-8">
                                    <div className="flex items-center gap-3 mb-3">
                                        <span style={{ color: selectedCategory.color }}>{selectedCategory.icon}</span>
                                        <h3 className="text-2xl font-bold font-mono tracking-tight">{selectedCategory.title}</h3>
                                    </div>
                                    <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed">
                                        {selectedCategory.description}
                                    </p>
                                </div>

                                {/* Skills Cards List */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {selectedCategory.skills.map((skill, index) => (
                                        <motion.div
                                            key={skill.name}
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: index * 0.05 }}
                                            className="p-5 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-300 flex flex-col justify-between group"
                                        >
                                            <div>
                                                <div className="flex items-center justify-between mb-3">
                                                    <h4 className="font-mono font-bold text-white group-hover:text-primary transition-colors text-base">
                                                        {skill.name}
                                                    </h4>
                                                    
                                                    {/* Skill Badge */}
                                                    <div className="flex items-center gap-1 text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded border"
                                                        style={{ 
                                                            color: selectedCategory.color, 
                                                            borderColor: `${selectedCategory.color}30`, 
                                                            backgroundColor: `${selectedCategory.color}08` 
                                                        }}
                                                    >
                                                        <Star className="w-2.5 h-2.5 fill-current" />
                                                        {skill.level}
                                                    </div>
                                                </div>
                                                <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
                                                    {skill.description}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
