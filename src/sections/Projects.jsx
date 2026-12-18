import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center, OrbitControls } from '@react-three/drei';

import { myProjects } from '../constants/index.js';
import CanvasLoader from '../components/Loading.jsx';
import DemoComputer from '../components/DemoComputer.jsx';

const projectCount = myProjects.length;

const Projects = () => {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);

  const handleNavigation = (direction) => {
    setSelectedProjectIndex((prevIndex) => {
      if (direction === 'previous') {
        return prevIndex === 0 ? projectCount - 1 : prevIndex - 1;
      } else {
        return prevIndex === projectCount - 1 ? 0 : prevIndex + 1;
      }
    });
  };

  useGSAP(() => {
    gsap.fromTo(`.animatedText`, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' });
  }, [selectedProjectIndex]);

  const currentProject = myProjects[selectedProjectIndex];

  return (
    <section id="proyectos" className="c-space mb-1 mx-1 mt-[14%] pb-20">

      <div className="flex flex-col items-center justify-center text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black-300 border border-black-200 mb-6">
          <span className="text-xs font-semibold text-white-600 uppercase tracking-wider">Proyectos Destacados</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-3 animatedText">
          Mis Proyectos
        </h2>
        <p className="text-[#afb0b6] text-lg max-w-xl animatedText" style={{ animationDelay: '0.1s' }}>
          Desarrollo de aplicaciones web interactivas con React, Three.js y tecnologías modernas de frontend y backend.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 grid-cols-1 gap-8 w-full items-start">

        {/* Navigation & Info Column */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="sticky top-24">
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={() => handleNavigation('previous')}
                className="w-12 h-12 rounded-full bg-black-200 border border-black-300 flex items-center justify-center hover:bg-black-300 hover:border-black-400 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={selectedProjectIndex === 0}
              >
                <img src={`${import.meta.env.BASE_URL}assets/left-arrow.png`} alt="Anterior" className="w-5 h-5" />
              </button>
              <div className="flex flex-col items-center">
                <span className="text-xs font-semibold text-white-500 uppercase tracking-wider mb-1">Proyecto</span>
                <span className="text-xl font-black text-white">{selectedProjectIndex + 1}</span>
                <span className="text-xs font-semibold text-white-500 uppercase tracking-wider mt-1">de {projectCount}</span>
              </div>
              <button
                onClick={() => handleNavigation('next')}
                className="w-12 h-12 rounded-full bg-black-200 border border-black-300 flex items-center justify-center hover:bg-black-300 hover:border-black-400 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={selectedProjectIndex === projectCount - 1}
              >
                <img src={`${import.meta.env.BASE_URL}assets/right-arrow.png`} alt="Siguiente" className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-black-200 border border-black-300">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-white-500 uppercase">Logo</span>
                  <a href={currentProject.href} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
                    Ver proyecto →
                  </a>
                </div>
                <div className="p-2 rounded-lg bg-black-300/50 backdrop-blur-sm" style={currentProject.logoStyle}>
                  <img className="w-[100px] h-auto object-contain shadow-lg shadow-black/20" src={currentProject.logo} alt="logo" />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-black-200 border border-black-300">
                <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Tecnologías</h3>
                <div className="flex flex-wrap gap-2">
                  {currentProject.tags.map((tag, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center w-10 h-10 rounded-lg bg-black-300/50 border border-black-400/50 backdrop-blur-sm hover:bg-black-400 transition-all group cursor-default"
                    >
                      <img src={tag.path} alt={tag.name} className="w-5 h-5 object-contain rounded group-hover:scale-110 transition-transform" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3D Preview Column */}
        <div className="lg:col-span-6 order-first lg:order-none">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black-200 border border-black-300 shadow-2xl shadow-black/40">
            <div className="absolute inset-0 flex items-center justify-center">
              <Canvas className="w-full h-full">
                <ambientLight intensity={Math.PI} />
                <directionalLight position={[10, 10, 5]} intensity={1.5} />
                <Center>
                  <Suspense fallback={<CanvasLoader />}>
                    <group scale={2.3} position={[-0.2, -4, -1]} rotation={[0, -0.1, 0]}>
                      <DemoComputer texture={currentProject.texture} />
                    </group>
                  </Suspense>
                </Center>
                <OrbitControls maxPolarAngle={Math.PI / 2} enableZoom={true} minDistance={2} maxDistance={10} />
              </Canvas>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>

        {/* Description Column */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="p-6 rounded-2xl bg-black-200 border border-black-300 backdrop-blur-sm shadow-xl shadow-black/30">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-black-300 flex items-center justify-center flex-shrink-0" style={currentProject.logoStyle}>
                <img className="w-8 h-8 object-contain" src={currentProject.logo} alt="logo" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white mb-1 animatedText">{currentProject.title}</h3>
                <p className="text-xs font-medium text-blue-400 animatedText" style={{ animationDelay: '0.05s' }}>{currentProject.subdesc || 'Desarrollo web full stack'}</p>
              </div>
            </div>

            <p className="text-[#afb0b6] text-base leading-relaxed mb-6 animatedText" style={{ animationDelay: '0.1s' }}>
              {currentProject.desc}
            </p>

            <a
              href={currentProject.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 font-semibold text-white hover:from-blue-500 hover:to-indigo-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all active:scale-[0.98] animatedText"
              style={{ animationDelay: '0.15s' }}
            >
              Ver proyecto en vivo <span className="ml-2">→</span>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Projects;
