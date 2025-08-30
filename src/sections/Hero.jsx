import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, Environment, Center } from '@react-three/drei';
import { ChevronDown, Mouse, ArrowRight, Sparkles, Zap, Target } from 'lucide-react';

// 3D Components
import RotatingLogo from '../components/3D/RotatingLogo';
import FloatingElements from '../components/3D/FloatingElements';
import AdvancedParticleSystem from '../components/3D/AdvancedParticleSystem';

const Hero = () => {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springMouseX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springMouseY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Advanced parallax transforms
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const x = (clientX - innerWidth / 2) / innerWidth;
      const y = (clientY - innerHeight / 2) / innerHeight;
      
      mouseX.set(x);
      mouseY.set(y);
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    // Simulate loading completion
    setTimeout(() => setIsLoaded(true), 1000);
    
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const scrollToProjects = () => {
    console.log('Scroll to projects clicked!');
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Advanced 3D Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 75 }}
          gl={{ antialias: false, alpha: true }}
          dpr={[1, 1.5]}
          performance={{ min: 0.5 }}
          style={{ pointerEvents: 'none' }}
        >
          <Environment preset="night" />
          <ambientLight intensity={0.5} />
          
          {/* Optimized Particle System - Reduced count for better performance */}
          <AdvancedParticleSystem count={500} mousePosition={mousePosition} />
          
          {/* Floating Elements */}
          <FloatingElements />
          
          {/* Interactive 3D Logo */}
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <RotatingLogo />
          </Float>
          
          {/* Dynamic Text - 3D Text without external font dependency */}
          <Center position={[0, 2, 0]}>
            <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
              <mesh>
                <boxGeometry args={[3, 0.5, 0.2]} />
                <meshStandardMaterial 
                  color="#00ffff" 
                  emissive="#00ffff"
                  emissiveIntensity={0.5}
                  metalness={0.8}
                  roughness={0.2}
                />
              </mesh>
            </Float>
          </Center>
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            enableRotate={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        </Canvas>
      </div>

      {/* Advanced Gradient Overlays */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-blue-900/40 to-cyan-900/40"
        style={{ y }}
      />
      
      <motion.div 
        className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black/90"
        style={{ y: useTransform(scrollYProgress, [0, 1], ['0%', '50%']) }}
      />

      {/* Interactive Grid */}
      <motion.div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 255, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 255, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
          transform: `translate(${mousePosition.x * 50}px, ${mousePosition.y * 50}px) rotate(${rotate}deg)`
        }}
      />

      {/* Main Content */}
      <motion.div 
        className="relative z-10 text-center px-4 max-w-7xl mx-auto"
        style={{ opacity, scale }}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 100 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        {/* Professional Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 rounded-full backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-sm font-medium">Professional Developer</span>
          </div>
        </motion.div>

        {/* Name and Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="mb-8"
        >
          <motion.h1 
            className="text-7xl md:text-9xl font-black text-white mb-6"
            style={{
              x: useTransform(springMouseX, [-1, 1], [-30, 30]),
              y: useTransform(springMouseY, [-1, 1], [-30, 30]),
              textShadow: `
                0 0 30px rgba(0, 255, 255, 0.8),
                0 0 60px rgba(0, 255, 255, 0.4),
                0 0 90px rgba(0, 255, 255, 0.2)
              `
            }}
          >
            KEITH MWAI
          </motion.h1>
          <motion.h2 
            className="text-3xl md:text-5xl font-light text-cyan-400 mb-8"
            style={{
              x: useTransform(springMouseX, [-1, 1], [-15, 15]),
              y: useTransform(springMouseY, [-1, 1], [-15, 15])
            }}
          >
            Software Developer
          </motion.h2>
        </motion.div>

        {/* Professional Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
        >
          Crafting <span className="text-cyan-400 font-semibold">immersive digital experiences</span> with cutting-edge technology. 
          Specializing in <span className="text-blue-400 font-semibold">React</span>, <span className="text-green-400 font-semibold">Three.js</span>, and modern web development.
        </motion.p>

        {/* Professional Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="flex justify-center gap-8 mb-12"
        >
          {[
            { number: "5+", label: "Years Experience", icon: Target },
            { number: "50+", label: "Projects Completed", icon: Zap },
            { number: "100%", label: "Client Satisfaction", icon: Sparkles }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.6 + index * 0.2 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-cyan-400 mb-2">{stat.number}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Professional CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
        >
          <motion.button
            onClick={scrollToProjects}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 40px rgba(0, 255, 255, 0.5)"
            }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center gap-4 px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-full text-xl overflow-hidden transition-all duration-300 hover:from-cyan-400 hover:to-blue-400 shadow-2xl shadow-cyan-500/25 cursor-pointer"
          >
            <span>View My Work</span>
            <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
            
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
          </motion.button>
        </motion.div>

        {/* Professional Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center text-gray-400"
          >
            <Mouse className="w-6 h-6 mb-2" />
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Interactive Mouse Follower */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 bg-cyan-400 rounded-full pointer-events-none z-50 mix-blend-difference"
        style={{
          x: springMouseX,
          y: springMouseY,
        }}
        animate={{
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </section>
  );
};

export default Hero;
