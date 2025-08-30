import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { 
  Code, 
  Database, 
  Globe, 
  Smartphone, 
  Cloud, 
  Server,
  Database as DatabaseIcon,
  Palette
} from 'lucide-react';

// 3D Components
import SkillIcon3D from '../components/3D/SkillIcon3D';

const Skills = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const skills = [
    {
      name: "React",
      icon: Code,
      color: "#61DAFB",
      description: "Modern UI development with hooks and context",
      level: 95
    },
    {
      name: "Three.js",
      icon: Globe,
      color: "#00FF00",
      description: "3D graphics and interactive experiences",
      level: 90
    },
    {
      name: "Node.js",
      icon: Server,
      color: "#339933",
      description: "Server-side JavaScript development",
      level: 88
    },
    {
      name: "TypeScript",
      icon: Code,
      color: "#3178C6",
      description: "Type-safe JavaScript development",
      level: 92
    },
    {
      name: "Database",
      icon: DatabaseIcon,
      color: "#FF6B35",
      description: "SQL, NoSQL, and data modeling",
      level: 85
    },
    {
      name: "UI/UX",
      icon: Palette,
      color: "#FF69B4",
      description: "User interface and experience design",
      level: 87
    }
  ];

  return (
    <section 
      ref={containerRef}
      id="skills"
      className="relative min-h-screen py-20 overflow-hidden"
    >
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas
          camera={{ position: [0, 0, 10], fov: 75 }}
          gl={{ antialias: false, alpha: true }}
          dpr={[1, 1.5]}
          performance={{ min: 0.5 }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          
          {skills.map((skill, index) => (
            <Float
              key={skill.name}
              speed={2}
              rotationIntensity={0.5}
              floatIntensity={0.5}
            >
              <SkillIcon3D
                skill={skill}
                position={[
                  (index % 3 - 1) * 4,
                  Math.floor(index / 3) * -3,
                  0
                ]}
              />
            </Float>
          ))}
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            enableRotate={true}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Canvas>
      </div>

      {/* Gradient Overlay */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20"
        style={{ y }}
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
            SKILLS
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Mastering cutting-edge technologies to create immersive digital experiences
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05,
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              <div className="relative backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-cyan-400/50 transition-all duration-300">
                {/* Glow Effect */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle, ${skill.color}20, transparent)`,
                    boxShadow: `0 0 30px ${skill.color}40`
                  }}
                />
                
                {/* Icon */}
                <div className="relative z-10 text-center mb-6">
                  <div 
                    className="w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${skill.color}20, ${skill.color}10)`,
                      border: `2px solid ${skill.color}40`
                    }}
                  >
                    <skill.icon 
                      className="w-10 h-10" 
                      style={{ color: skill.color }}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10 text-center">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {skill.name}
                  </h3>
                  
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {skill.description}
                  </p>

                  {/* Progress Bar */}
                  <div className="w-full bg-gray-700/50 rounded-full h-2 mb-4">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="h-2 rounded-full transition-all duration-300"
                      style={{
                        background: `linear-gradient(90deg, ${skill.color}, ${skill.color}80)`,
                        boxShadow: `0 0 10px ${skill.color}60`
                      }}
                    />
                  </div>
                  
                  <span className="text-sm text-gray-300">
                    {skill.level}% Proficiency
                  </span>
                </div>

                {/* Hover Glow */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at center, ${skill.color}, transparent)`,
                    filter: 'blur(20px)'
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-block bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 rounded-full px-8 py-4"
          >
            <p className="text-lg text-gray-300">
              Continuously learning and adapting to new technologies
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
