# 🚀 Keith Mwai - Professional Portfolio

A stunning, interactive 3D portfolio built with React, Three.js, and Framer Motion. Experience cutting-edge web development with immersive 3D graphics, smooth animations, and modern design principles.

![Portfolio Preview](https://img.shields.io/badge/Status-Live%20Demo-brightgreen)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Three.js](https://img.shields.io/badge/Three.js-R3F-orange)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11.18.2-purple)

## ✨ Features

### 🎨 **Visual Excellence**
- **3D Interactive Backgrounds** - Dynamic particle systems and floating elements
- **Smooth Animations** - Framer Motion powered transitions and micro-interactions
- **Responsive Design** - Perfect on all devices from mobile to desktop
- **Modern UI/UX** - Clean, professional interface with glassmorphism effects

### 🛠 **Technical Prowess**
- **React 18** - Latest React features with hooks and context
- **Three.js/React Three Fiber** - Immersive 3D graphics and interactions
- **Framer Motion** - Advanced animations and gesture controls
- **Tailwind CSS** - Utility-first styling with custom animations
- **Vite** - Lightning-fast development and build times

### 🎯 **Performance Optimized**
- **Lazy Loading** - Components load only when needed
- **Optimized 3D Models** - Reduced polygon counts for better performance
- **Efficient Rendering** - Smart culling and level-of-detail systems
- **Bundle Optimization** - Tree-shaking and code splitting

## 🏗️ Project Structure

```
r3f-portfolio/
├── public/
│   ├── resume.pdf                 # Professional resume
│   └── fonts/                     # Custom fonts
├── src/
│   ├── components/
│   │   ├── Header.jsx            # Navigation component
│   │   ├── Footer.jsx            # Footer component
│   │   └── 3D/                   # 3D components
│   │       ├── RotatingLogo.jsx
│   │       ├── FloatingElements.jsx
│   │       ├── AdvancedParticleSystem.jsx
│   │       ├── InteractiveBackground.jsx
│   │       ├── MouseFollower.jsx
│   │       ├── DynamicLighting.jsx
│   │       ├── ContactForm3D.jsx
│   │       ├── SocialIcons3D.jsx
│   │       └── SkillIcon3D.jsx
│   ├── sections/
│   │   ├── Hero.jsx              # Landing section
│   │   ├── About.jsx             # About section
│   │   ├── Projects.jsx          # Projects showcase
│   │   ├── Skills.jsx            # Skills section
│   │   └── Contact.jsx           # Contact form
│   ├── App.jsx                   # Main application
│   ├── index.css                 # Global styles
│   └── main.jsx                  # Entry point
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/r3f-portfolio.git
   cd r3f-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready for deployment.

## 🎨 Customization

### Personal Information

Update the following files with your information:

1. **Hero Section** (`src/sections/Hero.jsx`)
   - Name and title
   - Professional description
   - Statistics and achievements

2. **About Section** (`src/sections/About.jsx`)
   - Personal bio and experience
   - Professional journey
   - Interests and hobbies

3. **Projects Section** (`src/sections/Projects.jsx`)
   - Project details and descriptions
   - Technologies used
   - Live demo and GitHub links

4. **Skills Section** (`src/sections/Skills.jsx`)
   - Technical skills and proficiency levels
   - Skill descriptions and icons

5. **Contact Section** (`src/sections/Contact.jsx`)
   - Contact information
   - Social media links
   - Email address

### Styling

- **Colors**: Update the color scheme in `tailwind.config.js`
- **Fonts**: Modify font families in `src/index.css`
- **Animations**: Adjust animation parameters in Framer Motion components

### 3D Elements

- **Particle Systems**: Modify `AdvancedParticleSystem.jsx` for different effects
- **Floating Elements**: Customize `FloatingElements.jsx` for unique 3D objects
- **Lighting**: Adjust `DynamicLighting.jsx` for different atmospheres

## 🛠️ Technologies Used

### Frontend
- **React 18** - UI library with hooks and context
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS framework

### Development Tools
- **Vite** - Build tool and dev server
- **PostCSS** - CSS processing
- **ESLint** - Code linting
- **Prettier** - Code formatting

### 3D & Graphics
- **@react-three/drei** - Three.js helpers
- **@react-three/postprocessing** - Post-processing effects
- **GSAP** - Advanced animations

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:
- **Mobile devices** (320px+)
- **Tablets** (768px+)
- **Desktop** (1024px+)
- **Large screens** (1440px+)

## 🎯 Performance Features

- **Lazy loading** of 3D components
- **Optimized particle counts** for different devices
- **Efficient 3D rendering** with proper culling
- **Minimal bundle size** with tree-shaking
- **Fast loading times** with Vite

## 🌟 Key Features

### Interactive Elements
- **Smooth scrolling** between sections
- **Hover effects** on all interactive elements
- **3D mouse following** effects
- **Parallax scrolling** backgrounds
- **Animated transitions** between sections

### 3D Graphics
- **Dynamic particle systems** that react to mouse movement
- **Floating 3D elements** with physics-based animations
- **Interactive lighting** that changes with scroll position
- **Professional 3D models** for skills and projects

### User Experience
- **Loading screen** with professional branding
- **Smooth animations** throughout the site
- **Accessible design** with proper contrast and navigation
- **Fast performance** on all devices

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Contact

**Keith Mwai**
- **Email**: keithmwai41@gmail.com
- **Phone**: +254 741 008 354
- **Location**: Nairobi, Kenya
- **LinkedIn**: [keithmwai](https://www.linkedin.com/in/keithmwai)
- **GitHub**: [254keith](https://github.com/254keith)
- **Twitter**: [@mq_keith](https://x.com/mq_keith)

## 🙏 Acknowledgments

- **Three.js Community** for amazing 3D graphics tools
- **Framer Motion Team** for smooth animations
- **Tailwind CSS** for the utility-first approach
- **Vite Team** for the lightning-fast build tool

---

⭐ **Star this repository if you found it helpful!**

**Built with ❤️ by Keith Mwai**
