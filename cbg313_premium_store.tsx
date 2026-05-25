import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  Smartphone, 
  Headphones, 
  BatteryCharging, 
  Shield, 
  Truck, 
  Star, 
  Zap, 
  MessageCircle,
  CheckCircle,
  X,
  ChevronRight,
  Menu
} from 'lucide-react';

// --- DONNÉES PRODUITS ---
const PRODUCTS = [
  {
    id: 1,
    name: "Écouteurs Pro Pods V2",
    price: "15 000",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1606220588913-b3aecb4b0eb1?auto=format&fit=crop&q=80&w=800",
    badges: ["Top Vente", "Stock Limité"],
    rating: 4.9,
    reviews: 128
  },
  {
    id: 2,
    name: "Casque Audio Max Bass",
    price: "25 000",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800",
    badges: ["Premium"],
    rating: 4.8,
    reviews: 84
  },
  {
    id: 3,
    name: "Batterie Externe 20000mAh",
    price: "12 000",
    category: "Énergie",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&q=80&w=800",
    badges: ["Indispensable"],
    rating: 4.7,
    reviews: 210
  },
  {
    id: 4,
    name: "Chargeur Rapide 65W GaN",
    price: "10 000",
    category: "Énergie",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=800",
    badges: ["Ultra Rapide"],
    rating: 4.9,
    reviews: 156
  },
  {
    id: 5,
    name: "Manette Gaming Mobile Pro",
    price: "18 000",
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1606318801954-d46d46d3360a?auto=format&fit=crop&q=80&w=800",
    badges: ["Nouveau"],
    rating: 4.6,
    reviews: 42
  },
  {
    id: 6,
    name: "Coque Blindée CyberPunk",
    price: "5 000",
    category: "Protection",
    image: "https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?auto=format&fit=crop&q=80&w=800",
    badges: ["Populaire"],
    rating: 4.8,
    reviews: 315
  },
  {
    id: 7,
    name: "Trépied Pro + Ring Light",
    price: "22 000",
    category: "Accessoires",
    image: "https://images.unsplash.com/photo-1595779010360-15f1064f2604?auto=format&fit=crop&q=80&w=800",
    badges: ["Créateurs"],
    rating: 4.7,
    reviews: 95
  },
  {
    id: 8,
    name: "Verre Trempé 9D Intégral",
    price: "3 000",
    category: "Protection",
    image: "https://images.unsplash.com/photo-1586953208448-b95a7920392f?auto=format&fit=crop&q=80&w=800",
    badges: ["Essentiel"],
    rating: 4.9,
    reviews: 502
  }
];

// --- COMPOSANT LOGO REUTILISABLE ---
const Logo = ({ className = "", size = "normal" }) => {
  const sizes = {
    small: "text-2xl",
    normal: "text-4xl",
    large: "text-6xl md:text-8xl md:tracking-tighter",
  };

  return (
    <div className={`flex flex-col items-center justify-center font-black ${className}`}>
      {/* Simulation CSS du logo 3D Bleu Métallique */}
      <div className="relative group cursor-pointer">
        <h1 
          className={`${sizes[size]} italic tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-blue-300 via-blue-600 to-blue-900 drop-shadow-[0_0_15px_rgba(0,150,255,0.8)]`}
          style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}
        >
          CBG 313
        </h1>
        {/* Glow effect under logo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/20 blur-3xl -z-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
      {size !== 'small' && (
        <p className="text-blue-200 tracking-[0.2em] text-xs md:text-sm mt-1 uppercase font-semibold drop-shadow-md">
          Cisse Business Global
        </p>
      )}
    </div>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ prenom: '', nom: '', adresse: '', telephone: '' });

  // --- EFFETS ---
  useEffect(() => {
    // Fake loader for premium feel
    setTimeout(() => setIsLoading(false), 2500);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- LOGIQUE COMMANDE ---
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitOrder = (e) => {
    e.preventDefault();
    if(!selectedProduct) return;

    // Formatage du message WhatsApp
    const message = `*NOUVELLE COMMANDE - CBG 313* 🚀\n\n` +
      `📦 *Produit :* ${selectedProduct.name}\n` +
      `💰 *Prix :* ${selectedProduct.price} FCFA\n\n` +
      `👤 *Client :* ${formData.prenom} ${formData.nom}\n` +
      `📍 *Adresse :* ${formData.adresse}\n` +
      `📞 *Tél :* ${formData.telephone}\n\n` +
      `_Merci de confirmer la disponibilité et la livraison._`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = "+221772609777";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Ouvrir WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Fermer la modal et reset
    setSelectedProduct(null);
    setFormData({ prenom: '', nom: '', adresse: '', telephone: '' });
  };

  // --- VUES ---
  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#050B14] flex flex-col items-center justify-center z-50">
        <div className="relative animate-pulse">
           <Logo size="large" />
        </div>
        <div className="mt-8 w-48 h-1 bg-blue-900/50 rounded-full overflow-hidden">
          <div className="h-full bg-cyan-400 w-1/2 animate-[loading_1.5s_ease-in-out_infinite] rounded-full shadow-[0_0_10px_#00ffff]"></div>
        </div>
        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(200%); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050B14] text-slate-200 font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden">
      
      {/* FOND ANIMÉ WEBGL/CSS SIMULATION */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600 rounded-full mix-blend-screen filter blur-[120px] animate-[pulse_8s_infinite]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-600 rounded-full mix-blend-screen filter blur-[150px] animate-[pulse_10s_infinite_reverse]"></div>
      </div>

      {/* NAVBAR STICKY */}
      <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'bg-[#050B14]/80 backdrop-blur-lg border-b border-blue-900/50 py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Logo size="small" />
          
          <div className="hidden md:flex space-x-8">
            <a href="#nouveautes" className="text-sm font-medium hover:text-cyan-400 transition-colors">Nouveautés</a>
            <a href="#produits" className="text-sm font-medium hover:text-cyan-400 transition-colors">Catalogue</a>
            <a href="#avantages" className="text-sm font-medium hover:text-cyan-400 transition-colors">Pourquoi nous ?</a>
          </div>

          <a href="https://wa.me/221772609777" target="_blank" rel="noreferrer" className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 rounded-full text-white font-bold hover:shadow-[0_0_20px_rgba(0,200,255,0.4)] transition-all transform hover:scale-105">
            <MessageCircle size={18} />
            <span>Contact WhatsApp</span>
          </a>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* HERO SECTION MASSIVE */}
      <section className="relative z-10 pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 overflow-hidden min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-[fade-in-up_1s_ease-out]">
            <Logo size="large" className="mb-8" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight animate-[fade-in-up_1.2s_ease-out]">
            L'Équipement Mobile de <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Demain</span>,<br/>
            Disponible Aujourd'hui.
          </h2>
          
          <p className="max-w-2xl mx-auto text-lg text-blue-200/80 mb-10 animate-[fade-in-up_1.4s_ease-out]">
            CBG 313 vous propose les accessoires smartphones les plus premium, robustes et innovants du marché. Livraison express partout au Sénégal.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-5 animate-[fade-in-up_1.6s_ease-out]">
            <a href="#produits" className="group relative px-8 py-4 bg-blue-600 text-white font-bold rounded-full overflow-hidden w-full sm:w-auto text-center">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center justify-center gap-2">
                COMMANDER MAINTENANT <Zap size={18} className="group-hover:animate-bounce" />
              </span>
              {/* Effet reflet */}
              <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-white/20 skew-x-12 group-hover:animate-[shine_1s_ease-in-out]"></div>
            </a>
            
            <div className="flex items-center gap-2 text-sm text-blue-300">
              <Truck size={16} className="text-cyan-400" />
              <span>Livraison rapide à Dakar & Régions</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION AVANTAGES */}
      <section id="avantages" className="relative z-10 py-20 border-y border-blue-900/30 bg-[#070e1c]/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Shield className="w-10 h-10 text-cyan-400" />, title: "Qualité Premium", desc: "Accessoires testés et approuvés pour une durabilité maximale." },
              { icon: <Zap className="w-10 h-10 text-cyan-400" />, title: "Technologie High-Tech", desc: "Les dernières innovations pour maximiser les performances de votre téléphone." },
              { icon: <CheckCircle className="w-10 h-10 text-cyan-400" />, title: "Garantie Satisfaction", desc: "Un service client réactif et dédié à votre entière satisfaction." }
            ].map((item, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 group">
                <div className="mb-4 p-4 bg-blue-900/30 rounded-full w-max group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,255,255,0.1)] group-hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-blue-200/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION PRODUITS */}
      <section id="produits" className="relative z-10 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                Catalogue <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Premium</span>
              </h2>
              <p className="text-blue-200/60 text-lg">Équipez-vous avec ce qui se fait de mieux.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="group relative rounded-2xl bg-[#0a1222] border border-blue-900/50 overflow-hidden hover:border-cyan-500/50 transition-all duration-500 hover:shadow-[0_10px_40px_-15px_rgba(0,255,255,0.3)] flex flex-col h-full">
                
                {/* Badges */}
                <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                  {product.badges.map(badge => (
                    <span key={badge} className="px-3 py-1 text-xs font-bold bg-blue-600/80 backdrop-blur-md text-white rounded-full border border-blue-400/50 shadow-lg">
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Image container with 3D hover effect simulation */}
                <div className="relative h-64 overflow-hidden bg-gradient-to-b from-blue-900/20 to-transparent p-6 flex items-center justify-center">
                  <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay z-10"></div>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="object-contain w-full h-full transform group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-700 ease-out drop-shadow-2xl z-0 rounded-lg"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow border-t border-white/5 bg-gradient-to-t from-black/50 to-transparent">
                  <div className="text-xs text-cyan-400 font-semibold uppercase tracking-wider mb-2">{product.category}</div>
                  <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-cyan-300 transition-colors">{product.name}</h3>
                  
                  <div className="flex items-center gap-1 mb-4 text-yellow-400">
                    <Star size={14} fill="currentColor" />
                    <span className="text-sm font-medium text-slate-300">{product.rating} <span className="text-slate-500">({product.reviews})</span></span>
                  </div>

                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="text-2xl font-black text-white">{product.price} <span className="text-sm font-normal text-blue-300">FCFA</span></span>
                  </div>

                  {/* Bouton Commander Direct */}
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="mt-5 w-full py-3 px-4 bg-white/5 border border-white/10 hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-600 rounded-xl text-white font-bold transition-all duration-300 flex items-center justify-center gap-2 group-hover:border-transparent group-hover:shadow-[0_0_20px_rgba(0,150,255,0.4)] relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">Commander <ChevronRight size={18} /></span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 bg-[#02060d] border-t border-blue-900/50 pt-20 pb-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <Logo size="normal" className="items-start mb-6" />
            <p className="text-blue-200/60 max-w-md">
              La référence en accessoires mobiles premium au Sénégal. Qualité, design futuriste et satisfaction garantie.
            </p>
          </div>
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 blur-3xl rounded-full"></div>
             <h3 className="text-2xl font-bold text-white mb-4">Besoin d'assistance ?</h3>
             <p className="text-blue-200/80 mb-6">Notre équipe est disponible 24/7 sur WhatsApp pour répondre à vos questions.</p>
             <a href="https://wa.me/221772609777" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#20bd5a] transition-colors">
               <MessageCircle size={20} />
               Discuter avec nous
             </a>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 text-center border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-blue-200/40">
          <p>© 2026 CBG 313 - CISSE BUSINESS GLOBAL. Tous droits réservés.</p>
          <p className="mt-2 md:mt-0">Design Ultra Premium</p>
        </div>
      </footer>

      {/* MODAL DE COMMANDE RAPIDE */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}></div>
          
          <div className="relative bg-[#0a1222] border border-cyan-500/30 rounded-3xl w-full max-w-lg overflow-hidden shadow-[0_0_50px_rgba(0,100,255,0.2)] animate-[fade-in-up_0.3s_ease-out]">
            {/* Header Modal */}
            <div className="bg-gradient-to-r from-blue-900/50 to-transparent p-6 border-b border-white/10 flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-white">Finaliser la commande</h3>
                <p className="text-cyan-400 mt-1">{selectedProduct.name}</p>
              </div>
              <button onClick={() => setSelectedProduct(null)} className="text-slate-400 hover:text-white bg-white/5 p-2 rounded-full hover:bg-red-500/20 transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Formulaire */}
            <form onSubmit={submitOrder} className="p-6">
              <div className="flex items-center gap-4 mb-8 bg-black/30 p-4 rounded-xl border border-white/5">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-16 h-16 object-cover rounded-lg bg-white/5" />
                <div>
                  <p className="text-sm text-slate-400">Total à payer à la livraison</p>
                  <p className="text-2xl font-black text-white">{selectedProduct.price} <span className="text-sm font-normal">FCFA</span></p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-blue-300 uppercase mb-1">Prénom</label>
                    <input required name="prenom" value={formData.prenom} onChange={handleInputChange} type="text" className="w-full bg-[#050B14] border border-blue-900/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all" placeholder="Votre prénom" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-blue-300 uppercase mb-1">Nom</label>
                    <input required name="nom" value={formData.nom} onChange={handleInputChange} type="text" className="w-full bg-[#050B14] border border-blue-900/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all" placeholder="Votre nom" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-semibold text-blue-300 uppercase mb-1">Téléphone (WhatsApp)</label>
                  <input required name="telephone" value={formData.telephone} onChange={handleInputChange} type="tel" className="w-full bg-[#050B14] border border-blue-900/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all" placeholder="Ex: 77 000 00 00" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-blue-300 uppercase mb-1">Adresse de livraison (Sénégal)</label>
                  <input required name="adresse" value={formData.adresse} onChange={handleInputChange} type="text" className="w-full bg-[#050B14] border border-blue-900/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all" placeholder="Quartier, Ville..." />
                </div>
              </div>

              <button type="submit" className="w-full mt-8 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(0,150,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] transition-all flex items-center justify-center gap-2 text-lg">
                <CheckCircle size={24} />
                CONFIRMER LA COMMANDE
              </button>
              <p className="text-center text-xs text-slate-500 mt-4 flex justify-center items-center gap-1">
                <Shield size={12} /> Vous serez redirigé vers WhatsApp pour finaliser.
              </p>
            </form>
          </div>
        </div>
      )}

      {/* BOUTON WHATSAPP FLOTTANT */}
      <a 
        href="https://wa.me/221772609777" 
        target="_blank" 
        rel="noreferrer" 
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.5)] hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      >
        <MessageCircle size={32} />
        <span className="absolute right-full mr-4 bg-white text-black text-sm font-bold px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
          Besoin d'aide ?
        </span>
      </a>

      {/* KEYFRAMES CSS ADDITIONNELS */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shine {
          100% { left: 200%; }
        }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}} />

    </div>
  );
}