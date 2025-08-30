import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, Environment } from '@react-three/drei';
import { 
  Code, 
  Heart, 
  Coffee, 
  Music, 
  Camera, 
  Gamepad2,
  ArrowRight,
  Download
} from 'lucide-react';

// 3D Components
import Avatar3D from '../components/3D/Avatar3D';
import TechStack3D from '../components/3D/TechStack3D';

const About = () => {
  const containerRef = useRef(null);
  const [activeTab, setActiveTab] = useState('about');
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const tabs = [
    { id: 'about', label: 'About Me', icon: Heart },
    { id: 'experience', label: 'Experience', icon: Code },
    { id: 'interests', label: 'Interests', icon: Coffee }
  ];

  const interests = [
    { name: 'Coding', icon: Code, description: 'Building amazing digital experiences' },
    { name: 'Music', icon: Music, description: 'Electronic and ambient sounds' },
    { name: 'Photography', icon: Camera, description: 'Capturing moments in time' },
    { name: 'Gaming', icon: Gamepad2, description: 'Exploring virtual worlds' }
  ];

  return (
    <section 
      ref={containerRef}
      id="about"
      className="relative min-h-screen py-20 overflow-hidden"
    >
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 75 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Environment preset="night" />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff00ff" />
          
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <Avatar3D />
          </Float>
          
          <TechStack3D />
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            enableRotate={true}
            autoRotate
            autoRotateSpeed={0.3}
          />
        </Canvas>
      </div>

      {/* Gradient Overlays */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20"
        style={{ y }}
      />
      
      <motion.div 
        className="absolute inset-0 bg-gradient-radial from-transparent via-black/40 to-black/80"
        style={{ y: useTransform(scrollYProgress, [0, 1], ['0%', '25%']) }}
      />

      {/* Main Content */}
      <motion.div 
        className="relative z-10 container mx-auto px-4"
        style={{ opacity }}
      >
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-white mb-6"
            style={{
              textShadow: `
                0 0 20px rgba(0, 255, 255, 0.5),
                0 0 40px rgba(0, 255, 255, 0.3)
              `
            }}
          >
            ABOUT
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Passionate software developer creating immersive digital experiences
          </motion.p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Left Column - Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Tab Navigation */}
            <div className="flex space-x-2 mb-8">
              {tabs.map((tab, index) => (
                <motion.button
                  key={tab.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25'
                      : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-600/50'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </motion.button>
              ))}
            </div>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8"
            >
              {activeTab === 'about' && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Hello, I'm Keith Mwai! 👋
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    I'm a passionate software developer with a love for creating immersive digital experiences. 
                    My journey in tech started with curiosity and has evolved into a deep passion for 
                    cutting-edge technologies and innovative solutions.
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    I specialize in React, Three.js, and modern web development, always pushing the boundaries 
                    of what's possible in the digital realm. When I'm not coding, you'll find me exploring 
                    new technologies, contributing to open-source projects, or sharing knowledge with the community.
                  </p>
                  
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 pt-6">
                    {[
                      { label: 'Projects', value: '50+' },
                      { label: 'Experience', value: '5+ Years' },
                      { label: 'Technologies', value: '20+' }
                    ].map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                        viewport={{ once: true }}
                        className="text-center"
                      >
                        <div className="text-2xl font-bold text-cyan-400">{stat.value}</div>
                        <div className="text-sm text-gray-400">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'experience' && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Professional Journey
                  </h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: 'Senior Software Developer',
                        company: 'Tech Innovations Inc.',
                        period: '2022 - Present',
                        description: 'Leading development of cutting-edge web applications with React and Three.js'
                      },
                      {
                        title: 'Full Stack Developer',
                        company: 'Digital Solutions Co.',
                        period: '2020 - 2022',
                        description: 'Built scalable applications using modern JavaScript frameworks and cloud technologies'
                      },
                      {
                        title: 'Frontend Developer',
                        company: 'Creative Agency',
                        period: '2019 - 2020',
                        description: 'Created engaging user interfaces and interactive experiences'
                      }
                    ].map((exp, index) => (
                      <motion.div
                        key={exp.title}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="border-l-2 border-cyan-400 pl-4"
                      >
                        <h4 className="text-lg font-semibold text-white">{exp.title}</h4>
                        <p className="text-cyan-400 text-sm">{exp.company}</p>
                        <p className="text-gray-400 text-sm mb-2">{exp.period}</p>
                        <p className="text-gray-300 text-sm">{exp.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'interests' && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Beyond Code
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {interests.map((interest, index) => (
                      <motion.div
                        key={interest.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05 }}
                        className="bg-gray-800/30 rounded-xl p-4 text-center border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300"
                      >
                        <interest.icon className="w-8 h-8 mx-auto mb-2 text-cyan-400" />
                        <h4 className="font-semibold text-white mb-1">{interest.name}</h4>
                        <p className="text-sm text-gray-400">{interest.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              viewport={{ once: true }}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open('/resume.pdf', '_blank')}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full text-lg overflow-hidden transition-all duration-300 hover:from-cyan-400 hover:to-blue-400"
              >
                <span>Check Resume</span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Column - 3D Elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Floating Elements */}
            <div className="absolute inset-0">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 360]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: i * 0.5
                  }}
                  className="absolute w-4 h-4 bg-cyan-400 rounded-full opacity-60"
                  style={{
                    left: `${20 + i * 15}%`,
                    top: `${30 + i * 10}%`
                  }}
                />
              ))}
            </div>

            {/* Tech Stack Visualization */}
            <div className="backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🚀</div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Tech Stack
                </h3>
                <p className="text-gray-400">
                  Interactive 3D visualization
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
