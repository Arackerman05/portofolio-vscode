import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaJava, FaPython, FaNodeJs, FaGitAlt, FaGithub } from "react-icons/fa";
import { SiTypescript, SiNextdotjs, SiTailwindcss, SiFlutter, SiDart, SiMysql, SiFigma } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { useState, useRef } from "react";
import Typewriter from "../components/Typewriter";
import profileImg from "../assets/profile.jpeg";
import ultramanImg from "../assets/image.png";
const About = () => {
    const techStack = [
        { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
        { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" /> },
        { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
        { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
        { name: "React", icon: <FaReact className="text-blue-400" /> },
        { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
        { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-400" /> },
        { name: "Flutter", icon: <SiFlutter className="text-cyan-500" /> },
        { name: "Dart", icon: <SiDart className="text-blue-400" /> },
        { name: "Java", icon: <FaJava className="text-red-500" /> },
        { name: "Python", icon: <FaPython className="text-blue-300" /> },
        { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
        { name: "MySQL", icon: <SiMysql className="text-blue-500" /> },
        { name: "Figma", icon: <SiFigma className="text-pink-500" /> },
        { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
        { name: "GitHub", icon: <FaGithub className="text-white" /> },
        { name: "VS Code", icon: <VscVscode className="text-blue-500" /> },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 1.5 } // Delay icon muncul nunggu text agak banyak
        }
    };

    const item = {
        hidden: { opacity: 0, scale: 0.8 },
        show: { opacity: 1, scale: 1 }
    };

    // Teks Deskripsi Panjang
    const descriptionText = " Halo! Saya Abd. Rouf. Saya berasal dari Jawa Timur. Saya memiliki ketertarikan mendalam dalam membangun aplikasi web dan mobile yang modern, efisien, dan mudah digunakan. Suka bereksperimen dengan teknologi baru dan mengubah baris kode menjadi solusi nyata.";

    const [isHovering, setIsHovering] = useState(false);
    const [isRevealed, setIsRevealed] = useState(false);
    const [isGlitching, setIsGlitching] = useState(false);
    const imgRef = useRef<HTMLDivElement>(null);
    
    // Framer motion values for smooth mouse tracking
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springX = useSpring(mouseX, { stiffness: 300, damping: 20 });
    const springY = useSpring(mouseY, { stiffness: 300, damping: 20 });
    
    const maskRadius = useSpring(70, { stiffness: 200, damping: 20 });
    const maskImage = useMotionTemplate`radial-gradient(circle ${maskRadius}px at ${springX}px ${springY}px, black 0%, transparent 100%)`;

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!imgRef.current) return;
        const rect = imgRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    const handleClick = () => {
        if (isRevealed) {
            // Kembalikan ke mode awal (hover saja)
            setIsRevealed(false);
            maskRadius.set(70);
            return;
        }
        
        // Picu animasi rusak/glitch lalu tampilkan penuh
        setIsGlitching(true);
        setTimeout(() => {
            setIsRevealed(true);
            maskRadius.set(1000); // Perbesar radius agar menutupi seluruh gambar
            setIsGlitching(false);
        }, 600); // durasi animasi glitch (0.6s)
    };

    return (
        <div className="p-6 md:p-10 font-sans text-gray-300">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-10 max-w-3xl flex flex-col md:flex-row gap-6 items-start"
            >
                {/* CONCEPT: Spotlight Hover Reveal (Mini VS Code Window) */}
                <div className="shrink-0 flex flex-col bg-[#1e1e1e] rounded-xl overflow-hidden border border-gray-700 hover:border-vscode-accent transition-colors duration-300 shadow-2xl w-48">
                    {/* Window Header */}
                    <div className="h-6 bg-[#2d2d2d] flex items-center px-3 gap-1.5 border-b border-gray-700">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                    </div>
                    
                    {/* Window Body (Image Container) */}
                    <div 
                        ref={imgRef}
                        onClick={handleClick}
                        className={`relative h-48 w-full overflow-hidden group cursor-crosshair ${isGlitching ? 'animate-glitch' : ''}`}
                        onMouseMove={handleMouseMove}
                        onMouseEnter={() => setIsHovering(true)}
                        onMouseLeave={() => setIsHovering(false)}
                    >
                    {/* Front - Normal Photo */}
                    <img 
                        src={profileImg} 
                        alt="Profile" 
                        className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                    />
                    
                    {/* Spotlight Mask - Ultraman Photo */}
                    <motion.div 
                        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                        style={{ 
                            opacity: (isHovering || isRevealed || isGlitching) ? 1 : 0,
                            WebkitMaskImage: maskImage,
                            maskImage: maskImage
                        }}
                    >
                        <img 
                            src={ultramanImg} 
                            alt="Ultraman Spotlight" 
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </div>
                </div>

                <div className="flex-1">
                    <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-2">
                        About Me <span className="text-vscode-accent text-lg font-mono animate-pulse">_</span>
                    </h2>
                    
                    {/* ANIMASI TYPEWRITER UNTUK DESKRIPSI */}
                    <div className="leading-relaxed text-gray-400 text-lg min-h-[100px]">
                        <Typewriter 
                            text={descriptionText} 
                            speed={20}       // Lebih cepat biar gak nunggu lama
                            delay={500}      // Delay dikit pas masuk
                            hideCursorOnComplete 
                        />
                    </div>
                </div>
            </motion.div>

            <h3 className="text-xl font-bold text-white mb-6">Tech Stack</h3>
            
            {/* Grid Tech Stack (Muncul setelah text mulai ngetik) */}
            <motion.div 
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
            >
                {techStack.map((tech, idx) => (
                    <motion.div 
                        key={idx} 
                        variants={item}
                        className="flex flex-col items-center justify-center p-4 bg-[#252526] rounded-lg hover:bg-[#2d2d2d] transition-colors border border-transparent hover:border-vscode-accent group"
                    >
                        <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                            {tech.icon}
                        </div>
                        <span className="text-xs font-mono text-gray-400">{tech.name}</span>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default About;