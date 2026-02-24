import { motion, useScroll, useTransform } from 'motion/react';
import { 
  ArrowUpRight, 
  BarChart3, 
  Code2, 
  Globe, 
  Instagram, 
  Linkedin, 
  Mail, 
  MapPin, 
  MessageSquare, 
  Phone, 
  Search, 
  Share2, 
  Zap 
} from 'lucide-react';
import { useRef } from 'react';
import { cn } from './utils';

const services = [
  {
    title: "Advanced Analytics",
    description: "Data-driven insights that fuel strategic decision making and growth.",
    icon: BarChart3,
  },
  {
    title: "Content Marketing",
    description: "Captivating stories and visuals that leave a lasting impression on your audience.",
    icon: Share2,
  },
  {
    title: "SEO Optimization",
    description: "Dominating search results to ensure your brand is seen by the right people.",
    icon: Search,
  },
  {
    title: "Social Media",
    description: "Strategic management and growth across all major digital platforms.",
    icon: Instagram,
  },
  {
    title: "UI/UX Design",
    description: "Crafting intuitive and beautiful digital experiences that convert.",
    icon: Globe,
  },
  {
    title: "Development",
    description: "High-performance websites and applications built for the modern web.",
    icon: Code2,
  }
];

const portfolio = [
  { name: "Catchup", category: "Brand Design, UI/UX", image: "https://picsum.photos/seed/catchup/800/600" },
  { name: "Halsca", category: "Brand Design, UI/UX", image: "https://picsum.photos/seed/halsca/800/600" },
  { name: "Magic", category: "Brand Design, UI/UX", image: "https://picsum.photos/seed/magic/800/600" },
  { name: "Pets Gallery", category: "Brand Design, UI/UX", image: "https://picsum.photos/seed/pets/800/600" },
];

const testimonials = [
  {
    text: "The team is extremely knowledgeable and helpful, it is a delight to work with them, I highly recommend this business.",
    author: "Magic Music Instruments Trading LLC",
  },
  {
    text: "One of the best teams I have worked with. Very professional and comfortable service delivery.",
    author: "HALSCA",
  },
  {
    text: "Effective marketing and great working with these guys.",
    author: "Wingrou",
  }
];

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-brand-bg selection:bg-brand-primary selection:text-black">
      {/* Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none bg-noise z-50" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-40 p-6 flex justify-between items-center mix-blend-difference">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display tracking-tighter"
        >
          PROVIEW<span className="text-brand-primary">.</span>
        </motion.div>
        <div className="hidden md:flex gap-8 text-xs font-mono uppercase tracking-widest">
          {['About', 'Services', 'Portfolio', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-brand-primary transition-colors">
              {item}
            </a>
          ))}
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 bg-white text-black font-display text-sm uppercase tracking-tighter hover:bg-brand-primary transition-colors"
        >
          Let's Talk
        </motion.button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover opacity-40 grayscale"
          >
            <source src="https://drive.google.com/uc?id=1hoBaqMQpZT7EdI6ZMYNYqWRsUbLWG7fl" type="video/mp4" />
          </video>
          {/* Gradient Overlay for Readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-bg via-transparent to-brand-bg opacity-80" />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="text-center z-10 px-4"
        >
          <div className="overflow-hidden mb-4">
            <motion.h1 
              className="text-[15vw] md:text-[20vw] leading-[0.8] flex justify-center"
            >
              {"PROVIEW".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ 
                    duration: 1, 
                    delay: i * 0.05, 
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  className="inline-block text-glow"
                >
                  {char}
                </motion.span>
              ))}
            </motion.h1>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12"
          >
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 }}
              className="font-mono text-xs uppercase tracking-[0.3em] text-white/70"
            >
              Creating Impressions
            </motion.p>
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.6, duration: 0.8 }}
              className="h-px w-12 bg-brand-primary hidden md:block origin-left" 
            />
            <motion.p 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 }}
              className="font-mono text-xs uppercase tracking-[0.3em] text-white/70"
            >
              Digital Success Stories
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="mt-12"
          >
            <a 
              href="#showreel"
              className="inline-flex items-center gap-4 px-8 py-4 border border-white/20 hover:border-brand-primary group transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-primary transition-colors">
                <Zap className="w-5 h-5 text-white group-hover:text-black transition-colors" />
              </div>
              <span className="font-display text-xl uppercase tracking-tighter">Watch Showreel</span>
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Showreel Section */}
      <section id="showreel" className="py-32 px-6 bg-brand-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
            <h2 className="text-6xl md:text-8xl">Showreel</h2>
            <p className="font-mono text-xs uppercase tracking-widest text-brand-primary mb-4">
              Visual Excellence (2024)
            </p>
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative aspect-video w-full border-loud overflow-hidden group cursor-pointer"
          >
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-set-of-abstract-futuristic-shapes-32861-large.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors">
              <div className="w-24 h-24 rounded-full border-2 border-brand-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                <Zap className="w-10 h-10 text-brand-primary fill-brand-primary" />
              </div>
            </div>
            <div className="absolute bottom-8 left-8">
              <p className="font-display text-4xl uppercase">The Proview Impact</p>
              <p className="font-mono text-xs uppercase tracking-widest opacity-50">Motion Graphics & Strategy</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="py-12 bg-brand-primary text-black overflow-hidden whitespace-nowrap border-y-4 border-black">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 items-center"
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-6xl font-display uppercase italic">
              Quality Over Quantity • Strategic Research • Digital Presence • 
            </span>
          ))}
        </motion.div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">
          <div>
            <h2 className="text-7xl md:text-9xl mb-8">Services</h2>
            <p className="text-xl text-white/60 max-w-md font-light leading-relaxed">
              We believe that every brand has a story. Through careful and strategic research, we plan and provide services that boost your digital presence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((service, i) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-brand-surface border-loud group"
              >
                <service.icon className="w-8 h-8 mb-6 text-brand-primary group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl mb-4">{service.title}</h3>
                <p className="text-sm text-white/50 font-light leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-32 bg-white text-black">
        <div className="px-6 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-20">
            <h2 className="text-7xl md:text-9xl">Work</h2>
            <p className="font-mono text-xs uppercase tracking-widest mb-4">
              Selected Cases (04)
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolio.map((item, i) => (
              <motion.div 
                key={item.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden mb-6">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl mb-1">{item.name}</h3>
                    <p className="font-mono text-[10px] uppercase tracking-widest opacity-50">{item.category}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-7xl mb-20 text-center">What They Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <MessageSquare className="w-12 h-12 text-brand-primary/20 absolute -top-6 -left-6" />
                <p className="text-xl italic font-light mb-8 leading-relaxed">
                  "{t.text}"
                </p>
                <p className="font-mono text-xs uppercase tracking-widest text-brand-primary">
                  — {t.author}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-32 px-6 bg-brand-primary text-black">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[10vw] leading-none mb-12">Let's Ignite Your Journey</h2>
          <div className="flex flex-wrap justify-center gap-8">
            <motion.a 
              whileHover={{ scale: 1.1 }}
              href="mailto:grow@proviewmktg.com"
              className="flex items-center gap-3 text-2xl font-display uppercase"
            >
              <Mail className="w-6 h-6" /> grow@proviewmktg.com
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1 }}
              href="tel:+971501246642"
              className="flex items-center gap-3 text-2xl font-display uppercase"
            >
              <Phone className="w-6 h-6" /> +971 50 124 6642
            </motion.a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="text-4xl font-display mb-8">PROVIEW<span className="text-brand-primary">.</span></div>
            <p className="text-white/50 max-w-sm font-light leading-relaxed mb-8">
              Bin Thani Building - M07 - Al Qusais 2 - Dubai, United Arab Emirates.
              Turning your brand presence into a digital success story.
            </p>
            <div className="flex gap-6">
              <Linkedin className="w-5 h-5 hover:text-brand-primary cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 hover:text-brand-primary cursor-pointer transition-colors" />
              <Zap className="w-5 h-5 hover:text-brand-primary cursor-pointer transition-colors" />
            </div>
          </div>
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest mb-8 text-white/30">Navigation</h4>
            <ul className="space-y-4 font-display uppercase text-lg">
              <li><a href="#" className="hover:text-brand-primary transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-brand-primary transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-brand-primary transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-brand-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest mb-8 text-white/30">Contact</h4>
            <div className="space-y-4 font-light text-white/50">
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-primary" /> Dubai, UAE</p>
              <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-brand-primary" /> grow@proviewmktg.com</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-brand-primary" /> +971 50 124 6642</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-white/20">
          <p>© 2024 Proview Marketing. All rights reserved.</p>
          <p>Designed for Impact</p>
        </div>
      </footer>
    </div>
  );
}
