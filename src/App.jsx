import { useState, useRef, useEffect, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import { motion } from 'framer-motion'
import './App.css'
import Contact from './components/Contact'
import ProjectCard from './components/ProjectCard'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Cursor from './components/Cursor'
import Marquee from './components/Marquee'
import About from './components/About'
import SocialSidebar from './components/SocialSidebar'

const FloatingWord = ({ word, delay = 0 }) => {
    const letters = useMemo(() => word.split(''), [word]);
    const randoms = useMemo(() => letters.map(() => ({
        x: (Math.random() - 0.5) * 800,
        y: (Math.random() - 0.5) * 600,
        rotate: (Math.random() - 0.5) * 360
    })), [letters]);

    return (
        <h1 style={{ display: 'flex', justifyContent: 'center', overflow: 'visible', gap: '0.2rem' }}>
            {letters.map((char, i) => (
                <motion.span
                    key={i}
                    initial={{
                        opacity: 0,
                        x: randoms[i].x,
                        y: randoms[i].y,
                        rotate: randoms[i].rotate,
                        scale: 0.5
                    }}
                    animate={{
                        opacity: 1,
                        x: 0,
                        y: 0,
                        rotate: 0,
                        scale: 1
                    }}
                    transition={{
                        duration: 1.2,
                        ease: [0.22, 1, 0.36, 1],
                        delay: delay + i * 0.08
                    }}
                    style={{ display: 'inline-block' }}
                >
                    {char}
                </motion.span>
            ))}
        </h1>
    );
};

// Industrial Design Inspired Piece
function IndustrialArtifact() {
    const meshRef = useRef()
    const outerRef = useRef()

    useFrame((state, delta) => {
        meshRef.current.rotation.y += delta * 0.2
        meshRef.current.rotation.x += delta * 0.1
        outerRef.current.rotation.y -= delta * 0.1
        outerRef.current.rotation.z += delta * 0.05
    })

    return (
        <group scale={0.6}>
            {/* Inner Solid Core */}
            <mesh ref={meshRef}>
                <octahedronGeometry args={[1.2, 0]} />
                <meshStandardMaterial
                    color="#1a1a1a"
                    roughness={0.1}
                    metalness={0.9}
                    flatShading={true}
                />
            </mesh>

            {/* Outer Wireframe Tech Shell */}
            <mesh ref={outerRef}>
                <icosahedronGeometry args={[2.2, 1]} />
                <meshStandardMaterial
                    color="#39ff14"
                    wireframe={true}
                    transparent={true}
                    opacity={0.4}
                    emissive="#39ff14"
                    emissiveIntensity={0.2}
                />
            </mesh>

            {/* Floating Orbital Accents */}
            <mesh position={[2, 1, 0]}>
                <boxGeometry args={[0.2, 0.2, 0.2]} />
                <meshStandardMaterial color="#39ff14" emissive="#39ff14" emissiveIntensity={0.8} />
            </mesh>
            <mesh position={[-2, -1, 0.5]}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.8} />
            </mesh>
        </group>
    )
}

function Scene() {
    return (
        <>
            <ambientLight intensity={0.2} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#39ff14" />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <IndustrialArtifact />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </>
    )
}

function App() {
    useEffect(() => {
        window.history.scrollRestoration = 'manual'
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="app-container">
            <Cursor />
            <SocialSidebar />

            <nav className="navbar">
                <div className="logo">Rudransh</div>
                <div className="links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#work">Work</a>
                    <a href="#contact">Contact</a>
                </div>
            </nav>

            <section id="home" className="hero-section">
                <div className="hero-content">
                    {/* Top Group: H1 Title */}
                    <div className="hero-top">
                        <FloatingWord word="RUDRANSH" delay={0} />
                        <FloatingWord word="SINHA" delay={0.5} />
                    </div>

                    {/* Bottom Group: Role and Description */}
                    <div className="hero-bottom">
                        <motion.p
                            className="role"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                        >
                            Full-Stack Developer | AI-Powered Web Engineer
                        </motion.p>
                        <motion.p
                            className="description"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2 }}
                        >
                            Building scalable, intelligent web solutions using modern tech stacks and AI-driven workflows.
                        </motion.p>
                    </div>
                </div>
                <div className="hero-3d">
                    <Canvas camera={{ position: [0, 0, 5] }}>
                        <Scene />
                    </Canvas>
                </div>
            </section>

            <Marquee />

            <section id="about" className="section">
                <h2>About Me</h2>
                <About />
            </section>

            <section id="skills" className="section">
                <h2>My Skills</h2>
                <Skills />
            </section>

            <section id="experience" className="section">
                <h2>Experience</h2>
                <Experience />
            </section>

            <section id="work" className="section">
                <h2>Projects</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <ProjectCard
                        title="Student Management System"
                        description="Database-driven application for managing records, grades, and attendance."
                        tags={['Python', 'MySQL', 'Database']}
                        image="assets/student-mgmt.png"
                    />
                    <ProjectCard
                        title="Portfolio Website"
                        description="Responsive personal portfolio website designed with classic web technologies."
                        tags={['HTML', 'CSS', 'JavaScript']}
                        image="assets/portfolio-ws.png"
                    />
                    <ProjectCard
                        title="Deloitte Job Sim"
                        description="Virtual job simulation involving development, coding, and dashboard proposal."
                        tags={['Development', 'Coding', 'Simulation']}
                        image="assets/deloitte-sim.png"
                    />
                </div>
            </section>

            <section id="contact" className="section">
                <h2>Contact Me</h2>
                <Contact />
            </section>
        </div>
    )
}

export default App
