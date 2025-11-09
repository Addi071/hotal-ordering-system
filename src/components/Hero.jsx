import { Link } from 'react-router-dom';
import { Phone, MessageCircle, UtensilsCrossed } from 'lucide-react';
import { brandConfig } from '../utils/brandConfig';

export default function Hero() {
  return (
    <div className="relative h-[600px] flex items-center justify-center bg-gradient-to-r from-primary/90 to-primary/70">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${brandConfig.heroImage})` }}
      />
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Welcome to {brandConfig.name}
        </h1>
        <p className="text-xl md:text-2xl mb-8">
          Authentic Indian Cuisine • Fresh & Fast Delivery
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/menu"
            className="bg-accent hover:bg-accent/90 text-white px-8 py-3 rounded-full font-semibold flex items-center gap-2 transition-transform hover:scale-105"
          >
            <UtensilsCrossed className="w-5 h-5" />
            View Menu
          </Link>
          <a
            href={`tel:${brandConfig.phone}`}
            className="bg-white/20 hover:bg-white/30 text-white px-8 py-3 rounded-full font-semibold flex items-center gap-2 backdrop-blur-sm transition-transform hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            Call Now
          </a>
          <a
            href={`https://wa.me/${brandConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/20 hover:bg-white/30 text-white px-8 py-3 rounded-full font-semibold flex items-center gap-2 backdrop-blur-sm transition-transform hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

