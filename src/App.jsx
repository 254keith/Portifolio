import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

// Components
import Header from './components/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import Footer from './components/Footer';

// 3D Components
import FloatingParticles from './components/3D/FloatingParticles';
import InteractiveBackground from './components/3D/InteractiveBackground';
import MouseFollower from './components/3D/MouseFollower';
import AdvancedParticleSystem from './components/3D/AdvancedParticleSystem';
import DynamicLighting from './components/3D/DynamicLighting';

// Styles
import './index.css';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showLoader, setShowLoader] = useState(true); // loader state
  const { scrollYProgress } = useScroll();
  
  // Advanced parallax transforms
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const foregroundY = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  useEffect(() => {
    // Advanced mouse tracking
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      setMousePosition({
        x: (clientX - innerWidth / 2) / innerWidth,
        y: (clientY - innerHeight / 2) / innerHeight
      });
    };

    // Advanced scroll tracking
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrolled / maxScroll;
      setScrollProgress(progress);

      // Parallax effect
      const parallax = document.querySelectorAll('.parallax');
      parallax.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-black overflow-hidden">
      {/* Advanced 3D Background Canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 75 }}
          gl={{ 
            antialias: false, 
            alpha: true,
            powerPreference: "high-performance",
            stencil: false,
            depth: true
          }}
          dpr={[1, 1.5]}
          performance={{ min: 0.5 }}
          style={{ pointerEvents: 'none' }}
        >
          <Suspense fallback={null}>
            <Environment preset="night" />
            <DynamicLighting mousePosition={mousePosition} scrollProgress={scrollProgress} />
            
            {/* Optimized Particle Systems */}
            <AdvancedParticleSystem count={300} mousePosition={mousePosition} />
            <FloatingParticles />
            
            {/* Interactive Elements */}
            <InteractiveBackground />
            <MouseFollower mousePosition={mousePosition} />
            
            {/* Test Mesh */}
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="cyan" />
            </mesh>
            
            {/* Post-processing Effects */}
            <EffectComposer>
              <Bloom threshold={1} intensity={0.5} luminanceThreshold={0.4} />
            </EffectComposer>
          </Suspense>
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            enableRotate={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        </Canvas>
      </div>

      {/* Advanced Parallax Background Layers */}
      <motion.div 
        className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-br from-purple-900/30 via-blue-900/30 to-cyan-900/30 parallax"
        data-speed="0.8"
        style={{ y: backgroundY, scale }}
      />
      
      <motion.div 
        className="fixed inset-0 z-0 pointer-events-none bg-gradient-radial from-transparent via-black/60 to-black parallax"
        data-speed="0.4"
        style={{ y: foregroundY }}
      />

      {/* Interactive Grid Overlay */}
      <motion.div 
        className="fixed inset-0 z-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`
        }}
      />

      {/* Main Content */}
      <div className="relative z-20">
        <Header />
        
        <main className="relative">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>
        
        <Footer />
      </div>

      {/* Professional Loading Screen (Unmounts after fade-out) */}
      {showLoader && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 3, delay: 2 }}
          onAnimationComplete={() => setShowLoader(false)} // unmount after animation
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
        >
          <div className="text-center">
            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "linear",
                scale: { duration: 1, repeat: Infinity, ease: "easeInOut" }
              }}
              className="w-20 h-20 border-4 border-cyan-400 border-t-transparent rounded-full mx-auto mb-8"
            />
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-4xl font-bold text-white mb-4"
            >
              KEITH MWAI
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="text-cyan-400 text-lg"
            >
              Loading Keith's Portfolio...
            </motion.p>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2, delay: 1.5 }}
              className="w-64 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4 rounded-full"
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default App;
