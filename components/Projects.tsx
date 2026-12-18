import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import WindowCard from './ui/WindowCard';
import RetroButton from './ui/RetroButton';
import ScrollReveal from './ui/ScrollReveal';
import Parallax from './ui/Parallax';
import ProjectGalleryModal from './ProjectGalleryModal';
import { ExternalLink, Eye } from 'lucide-react';

export const projects = [
  {
    id: 12,
    title: 'Kaikansen',
    filename: 'kaikansen.apk',
    type: 'MOBILE_APP',
    description: 'Anime tracking app for Android with AniList sync, playlists and a NestJS API backend.',
    imageUrl: '/projects/kaikansen.jpg',
    color: 'bg-vivid-yellow',
    websiteUrl: 'https://github.com/Xantonozar/kaikansen-app',
    techStack: ['Expo', 'React Native', 'NestJS', 'MongoDB'],
    images: ['/projects/kaikansen.jpg']
  },
  {
    id: 13,
    title: 'Restiva',
    filename: 'restiva.shop',
    type: 'E-COMMERCE',
    description: 'Live comforter shop with COD checkout, order tracking, coupons and a full admin panel.',
    imageUrl: '/projects/restiva.jpg',
    color: 'bg-vivid-green',
    websiteUrl: 'https://restiva.shop',
    techStack: ['Next.js', 'Cloudflare D1', 'Tailwind'],
    images: ['/projects/restiva.jpg']
  },
  {
    id: 14,
    title: 'Roast My AniList',
    filename: 'roast.exe',
    type: 'WEB_APP',
    description: 'AI roasts your AniList taste from your real stats — shareable roast cards included.',
    imageUrl: '/projects/roast-my-anilist.jpg',
    color: 'bg-vivid-pink',
    websiteUrl: 'https://roast-my-anilist.vercel.app/',
    techStack: ['Next.js', 'Gemini AI', 'AniList API'],
    images: ['/projects/roast-my-anilist.jpg']
  },
  {
    id: 15,
    title: 'Danzer',
    filename: 'danzer.agency',
    type: 'ORGANIZATIONAL',
    description: 'Software agency site for Danzer — web shops and order systems for small businesses.',
    imageUrl: '/projects/danzer.jpg',
    color: 'bg-vivid-purple',
    websiteUrl: 'https://dport-eight.vercel.app/',
    techStack: ['Next.js', 'MERN', 'Tailwind'],
    images: ['/projects/danzer.jpg']
  },
  {
    id: 16,
    title: 'Shitronga Tickets',
    filename: 'shitronga.tix',
    type: 'WEB_APP',
    description: 'Organizer-only ticket booking and counter-sales system for a university film festival.',
    imageUrl: '/projects/shitronga-tickets.jpg',
    color: 'bg-vivid-blue',
    websiteUrl: 'https://shit-ronga-tickets.vercel.app',
    techStack: ['Next.js', 'Tailwind', 'Vercel'],
    images: ['/projects/shitronga-tickets.jpg']
  },
  {
    id: 17,
    title: 'VELMARA HOMME',
    filename: 'velmara.look',
    type: 'UI_DESIGN',
    description: 'Fictional luxury menswear atelier site — multipage lookbook with editorial photography.',
    imageUrl: 'https://velmara-homme.vercel.app/images/photo-p3.jpg',
    color: 'bg-vivid-yellow',
    websiteUrl: 'https://velmara-homme.vercel.app',
    techStack: ['Next.js', 'GSAP', 'Tailwind'],
    images: ['https://velmara-homme.vercel.app/images/photo-p3.jpg']
  },
  {
    id: 18,
    title: 'ANIMEYA',
    filename: 'animeya.shop',
    type: 'E-COMMERCE',
    description: 'Retro city-pop anime merch shop demo with COD-first shopping for Bangladesh.',
    imageUrl: '/projects/animeya.jpg',
    color: 'bg-vivid-green',
    websiteUrl: 'https://animeya-nine.vercel.app',
    techStack: ['JavaScript', 'GSAP', 'CSS'],
    images: ['/projects/animeya.jpg']
  },
  {
    id: 19,
    title: 'Meridian Premium Travel',
    filename: 'meridian.travel',
    type: 'WEB_APP',
    description: 'Fictional premium travel site with a 3D clay globe and enquiry flow, MERN backed.',
    imageUrl: '/projects/meridian-premium-travel.jpg',
    color: 'bg-vivid-pink',
    websiteUrl: 'https://meridian-mern.onrender.com',
    techStack: ['React', 'Node.js', 'Three.js', 'MongoDB'],
    images: ['/projects/meridian-premium-travel.jpg']
  },
  {
    id: 1,
    title: 'BillKhata',
    filename: 'bill_khata.exe',
    type: 'WEB_APP',
    description: 'A comprehensive bill and meal management system designed for bachelor and shared-living environments.',
    imageUrl: 'https://res.cloudinary.com/chirkut/image/upload/v1770390838/Screenshot_2026-02-06_210623_wqovdt.png',
    color: 'bg-vivid-yellow',
    websiteUrl: 'https://bilkhata.vercel.app',
    techStack: ['React', 'Node.js', 'MongoDB', 'Express'],
    images: ['https://res.cloudinary.com/chirkut/image/upload/v1770390838/Screenshot_2026-02-06_210623_wqovdt.png']
  },
  {
    id: 5,
    title: 'AUST ESWC',
    filename: 'eswc_main.exe',
    type: 'ORGANIZATIONAL',
    description: 'Official website for AUST Environmental and Social Welfare Club. Solo developed project.',
    imageUrl: 'https://res.cloudinary.com/chirkut/image/upload/v1770390839/Screenshot_2026-02-06_210740_b7shfb.png',
    color: 'bg-vivid-blue',
    websiteUrl: 'https://austeswc.org',
    techStack: ['React', 'Node.js', 'Tailwind'],
    images: ['https://res.cloudinary.com/chirkut/image/upload/v1770390839/Screenshot_2026-02-06_210740_b7shfb.png']
  },
  {
    id: 20,
    title: 'Fxology Clone',
    filename: 'fxology.clone',
    type: 'UI_DESIGN',
    description: 'Clone study of a prop-firm landing — Three.js helix, globe and scroll-driven 3D, all code.',
    imageUrl: '/projects/fxology-clone.jpg',
    color: 'bg-vivid-purple',
    websiteUrl: 'https://fxology-clone.pages.dev/',
    techStack: ['Next.js', 'Three.js', 'GSAP'],
    images: ['/projects/fxology-clone.jpg']
  },
  {
    id: 21,
    title: 'Zyra Accessories',
    filename: 'zyra.shop',
    type: 'E-COMMERCE',
    description: 'Luxury accessories store concept with full cart, checkout and order-tracking flow.',
    imageUrl: '/projects/zyra-accessories.jpg',
    color: 'bg-vivid-blue',
    websiteUrl: 'https://zyra-accessories.pages.dev/',
    techStack: ['Next.js', 'GSAP', 'Tailwind'],
    images: ['/projects/zyra-accessories.jpg']
  },
  {
    id: 22,
    title: 'Maison Claire+',
    filename: 'maison.claire',
    type: 'E-COMMERCE',
    description: 'Fashion store concept — multipage shop, wishlist, cart and demo checkout.',
    imageUrl: '/projects/maison-claire.jpg',
    color: 'bg-vivid-yellow',
    websiteUrl: 'https://maison-claire-7om.pages.dev/',
    techStack: ['Next.js', 'GSAP', 'Tailwind'],
    images: ['/projects/maison-claire.jpg']
  },
  {
    id: 23,
    title: 'Bruma Lookbook',
    filename: 'bruma.look',
    type: 'UI_DESIGN',
    description: 'Menswear lookbook clone — nine-look coverflow runway with garment click-to-focus.',
    imageUrl: '/projects/bruma-lookbook.jpg',
    color: 'bg-vivid-green',
    websiteUrl: 'https://bruma-lookbook.pages.dev/',
    techStack: ['Next.js', 'GSAP', 'Tailwind'],
    images: ['/projects/bruma-lookbook.jpg']
  },
  {
    id: 24,
    title: 'Find Your Right Place',
    filename: 'right_place.travel',
    type: 'UI_DESIGN',
    description: 'Travel stays concept with pinned scroll parallax, stays, places and trip planning.',
    imageUrl: '/projects/find-your-right-place.jpg',
    color: 'bg-vivid-pink',
    websiteUrl: 'https://find-your-right-place.pages.dev/',
    techStack: ['Next.js', 'GSAP', 'Tailwind'],
    images: ['/projects/find-your-right-place.jpg']
  },
  {
    id: 25,
    title: 'Autumn Nature Reserve',
    filename: 'autumn.reserve',
    type: 'WEB_APP',
    description: 'Nature reserve site clone — parallax illustrated scenes, tours, tickets and journal.',
    imageUrl: '/projects/autumn-nature-reserve.jpg',
    color: 'bg-vivid-purple',
    websiteUrl: 'https://autumn-nature-reserve.pages.dev/',
    techStack: ['JavaScript', 'GSAP', 'CSS'],
    images: ['/projects/autumn-nature-reserve.jpg']
  },
  {
    id: 26,
    title: 'Meow & More',
    filename: 'meow.more',
    type: 'E-COMMERCE',
    description: 'Paw-doodle cat shop clone with playful micro-animations and fly-to-cart.',
    imageUrl: '/projects/meow-and-more.jpg',
    color: 'bg-vivid-blue',
    websiteUrl: 'https://mewnmore-paw-clone.pages.dev/',
    techStack: ['React', 'GSAP', 'Tailwind'],
    images: ['/projects/meow-and-more.jpg']
  },
  {
    id: 27,
    title: 'Remove Poverty',
    filename: 'remove_poverty.org',
    type: 'ORGANIZATIONAL',
    description: 'Membership organisation site built from a Bangla brief, presented in English.',
    imageUrl: '/projects/remove-poverty.jpg',
    color: 'bg-vivid-yellow',
    websiteUrl: 'https://remove-poverty.vercel.app/',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    images: ['/projects/remove-poverty.jpg']
  },
  {
    id: 28,
    title: 'Poetry Flipbook',
    filename: 'poetry.book',
    type: 'CREATIVE',
    description: 'My poems and stories as a drag-to-flip diary with handwritten Bangla type and page sound.',
    imageUrl: '/projects/poetry-flipbook.jpg',
    color: 'bg-vivid-green',
    websiteUrl: 'https://zadid-poetry-flipbook.pages.dev/',
    techStack: ['JavaScript', 'StPageFlip', 'CSS'],
    images: ['/projects/poetry-flipbook.jpg']
  },
  {
    id: 29,
    title: 'Murakami Book Clone',
    filename: 'murakami.book',
    type: 'UI_DESIGN',
    description: 'Book-discovery clone — FLIP morph into a physical book-open excerpt reader.',
    imageUrl: '/projects/murakami-book-clone.jpg',
    color: 'bg-vivid-pink',
    websiteUrl: 'https://murakami-book-clone.pages.dev/',
    techStack: ['Next.js', 'GSAP', 'Tailwind'],
    images: ['/projects/murakami-book-clone.jpg']
  },
  {
    id: 2,
    title: 'CivilHub',
    filename: 'civil_hub.sys',
    type: 'ACADEMIC',
    description: 'An academic resource platform for university students, centralizing notes and engineering tools.',
    imageUrl: 'https://res.cloudinary.com/chirkut/image/upload/v1770390845/Screenshot_2026-02-06_210645_ztpkx8.png',
    color: 'bg-vivid-green',
    websiteUrl: 'https://civilhub.vercel.app',
    techStack: ['Next.js', 'Tailwind CSS', 'Firebase'],
    images: ['https://res.cloudinary.com/chirkut/image/upload/v1770390845/Screenshot_2026-02-06_210645_ztpkx8.png']
  },
  {
    id: 3,
    title: 'Poetroo',
    filename: 'poetroo.log',
    type: 'CREATIVE',
    description: 'A poetry platform supporting anonymous reactions, comments, and email submissions.',
    imageUrl: 'https://res.cloudinary.com/chirkut/image/upload/v1770390838/Screenshot_2026-02-06_210702_gzx42e.png',
    color: 'bg-vivid-pink',
    websiteUrl: 'https://poetroo.vercel.app',
    techStack: ['React', 'Socket.io', 'MERN'],
    images: ['https://res.cloudinary.com/chirkut/image/upload/v1770390838/Screenshot_2026-02-06_210702_gzx42e.png']
  },
  {
    id: 4,
    title: 'AAMGOP',
    filename: 'aamgop.bat',
    type: 'E-COMMERCE',
    description: 'Online Mango Sales Platform co-founded by Zadid. Full website design and development.',
    imageUrl: 'https://res.cloudinary.com/chirkut/image/upload/v1770390854/Screenshot_2026-02-06_210723_tl2ulb.png',
    color: 'bg-vivid-purple',
    websiteUrl: 'https://aamgo.vercel.app',
    techStack: ['Next.js', 'Tailwind', 'E-commerce'],
    images: ['https://res.cloudinary.com/chirkut/image/upload/v1770390854/Screenshot_2026-02-06_210723_tl2ulb.png']
  },
  {
    id: 11,
    title: 'Restoriaa',
    filename: 'restoriaa.sys',
    type: 'RESTAURANT',
    description: 'A scalable restaurant web application built for modern dining.',
    imageUrl: 'https://res.cloudinary.com/chirkut/image/upload/v1770390840/Screenshot_2026-02-06_211018_eaqnfu.png',
    color: 'bg-vivid-pink',
    websiteUrl: 'https://restoriaa.vercel.app',
    techStack: ['MERN', 'shadcn/ui', 'Tailwind'],
    images: ['https://res.cloudinary.com/chirkut/image/upload/v1770390840/Screenshot_2026-02-06_211018_eaqnfu.png']
  },
  {
    id: 6,
    title: 'Ozly',
    filename: 'ozly.sh',
    type: 'UTILITY',
    description: 'High-performance URL shortening service with clean UI and fast redirection.',
    imageUrl: 'https://res.cloudinary.com/chirkut/image/upload/v1770390845/Screenshot_2026-02-06_210801_k7bfuf.png',
    color: 'bg-vivid-pink',
    websiteUrl: 'https://ozly.vercel.app',
    techStack: ['Node.js', 'Express', 'Vite'],
    images: ['https://res.cloudinary.com/chirkut/image/upload/v1770390845/Screenshot_2026-02-06_210801_k7bfuf.png']
  },
  {
    id: 7,
    title: 'Festoriaa',
    filename: 'festoriaa.cfg',
    type: 'RESTAURANT',
    description: 'Modern restaurant website featuring a clean layout and menu showcase.',
    imageUrl: 'https://res.cloudinary.com/chirkut/image/upload/v1770390839/Screenshot_2026-02-06_210848_lz6yoc.png',
    color: 'bg-vivid-yellow',
    websiteUrl: 'https://festoriaa.vercel.app',
    techStack: ['React', 'Tailwind', 'UI/UX'],
    images: ['https://res.cloudinary.com/chirkut/image/upload/v1770390839/Screenshot_2026-02-06_210848_lz6yoc.png']
  },
  {
    id: 8,
    title: 'Keithstoon',
    filename: 'keithstoon.mid',
    type: 'CAFE',
    description: 'Boutique coffee shop website with aesthetic design and cozy interface.',
    imageUrl: 'https://res.cloudinary.com/chirkut/image/upload/v1770390840/Screenshot_2026-02-06_210903_vencpe.png',
    color: 'bg-vivid-green',
    websiteUrl: 'https://keithstoon.vercel.app',
    techStack: ['Vite', 'CSS Modules', 'React'],
    images: ['https://res.cloudinary.com/chirkut/image/upload/v1770390840/Screenshot_2026-02-06_210903_vencpe.png']
  },
  {
    id: 9,
    title: 'Floarista',
    filename: 'floarista.app',
    type: 'RESTAURANT',
    description: 'Elegant dining experience website with focus on high-quality visuals.',
    imageUrl: 'https://res.cloudinary.com/chirkut/image/upload/v1770390841/Screenshot_2026-02-06_210931_yc0iwm.png',
    color: 'bg-vivid-blue',
    websiteUrl: 'https://floarista.vercel.app',
    techStack: ['Next.js', 'Tailwind', 'Framermotion'],
    images: ['https://res.cloudinary.com/chirkut/image/upload/v1770390841/Screenshot_2026-02-06_210931_yc0iwm.png']
  },
  {
    id: 10,
    title: 'Unidinee',
    filename: 'unidinee.log',
    type: 'RESTAURANT',
    description: 'A unique restaurant portal for high-end dining services.',
    imageUrl: 'https://res.cloudinary.com/chirkut/image/upload/v1770390840/Screenshot_2026-02-06_211002_degu1u.png',
    color: 'bg-vivid-purple',
    websiteUrl: 'https://unidinee.vercel.app',
    techStack: ['React', 'DaisyUI', 'Chakra UI'],
    images: ['https://res.cloudinary.com/chirkut/image/upload/v1770390840/Screenshot_2026-02-06_211002_degu1u.png']
    }
];

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const navigate = useNavigate();

  return (
    <section id="projects" className="w-full border-b-2 border-black bg-pastel-blue py-16 relative overflow-hidden">
       <div className="absolute inset-0 z-0 h-[120%] -top-[10%] opacity-20">
          <Parallax speed={0.05} className="w-full h-full">
            <div className="w-full h-full bg-grid"></div>
          </Parallax>
       </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex items-baseline justify-between">
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl uppercase italic">Project Archives</h2>
            <button onClick={() => navigate('/projects')} className="font-mono text-sm font-black underline decoration-2 hover:text-vivid-pink">VIEW_ALL_SECTORS</button>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {projects.slice(0, 6).map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 100}>
              <WindowCard 
                title={project.filename} 
                className="h-full transition-transform duration-300 hover:-translate-y-2 hover:shadow-retro-xl flex flex-col"
                headerClassName={project.color}
              >
                <div className="flex flex-col h-full bg-white">
                  <div 
                      className="w-full h-48 sm:h-64 border-b-2 border-black overflow-hidden relative group shrink-0 cursor-pointer"
                      onClick={() => setSelectedProject(project)}
                  >
                    <img 
                      src={project.imageUrl} 
                      alt={project.title} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  
                  <div className="flex flex-1 flex-col p-6 lg:p-8">
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                         <h3 className="text-2xl font-black text-black uppercase">{project.title}</h3>
                         <span className="font-mono text-[10px] bg-black text-white px-1.5 py-0.5">{project.type}</span>
                      </div>
                      <p className="mb-6 text-sm leading-relaxed text-black font-bold">
                        {project.description}
                      </p>
                    </div>
                    
                    <div className="flex flex-row gap-3 mt-4">
                      <RetroButton onClick={() => navigate(`/project/${project.id}`)} className="flex-1 py-2 bg-white">
                        <div className="flex items-center justify-center gap-2 text-xs font-black"><Eye size={16} /> Details</div>
                      </RetroButton>
                      <RetroButton onClick={() => window.open(project.websiteUrl, '_blank')} className={`flex-1 py-2 ${project.color}`}>
                        <div className="flex items-center justify-center gap-2 text-xs font-black"><ExternalLink size={16} /> Live</div>
                      </RetroButton>
                    </div>
                  </div>
                </div>
              </WindowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectGalleryModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
};

export default Projects;