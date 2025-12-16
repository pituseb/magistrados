import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-blue-950 to-blue-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-blue-200">Sede Central</h3>
            <div className="space-y-3 text-blue-100">
              <div className="flex items-start gap-3">
                <MapPin className="flex-shrink-0 mt-1" size={18} />
                <span>Av. de Mayo 1234, CABA<br />Buenos Aires, Argentina</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+54 11 4567-8900</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>ReddeMagistradors@gmail.com</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-blue-200">Delegación NOA</h3>
            <div className="space-y-3 text-blue-100">
              <div className="flex items-start gap-3">
                <MapPin className="flex-shrink-0 mt-1" size={18} />
                <span>San Miguel de Tucumán<br />Tucumán</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+54 381 456-7890</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-blue-200">Delegación Cuyo</h3>
            <div className="space-y-3 text-blue-100">
              <div className="flex items-start gap-3">
                <MapPin className="flex-shrink-0 mt-1" size={18} />
                <span>Ciudad de Mendoza<br />Mendoza</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+54 261 456-7890</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-blue-200">Delegación Patagonia</h3>
            <div className="space-y-3 text-blue-100">
              <div className="flex items-start gap-3">
                <MapPin className="flex-shrink-0 mt-1" size={18} />
                <span>San Carlos de Bariloche<br />Río Negro</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+54 294 456-7890</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-6">
              <a href="#" className="hover:text-blue-300 transition">
                <Facebook size={24} />
              </a>
              <a href="#" className="hover:text-blue-300 transition">
                <Twitter size={24} />
              </a>
              <a href="#" className="hover:text-blue-300 transition">
                <Instagram size={24} />
              </a>
              <a href="#" className="hover:text-blue-300 transition">
                <Youtube size={24} />
              </a>
            </div>

            <p className="text-blue-200 text-sm text-center">
              © 2025 Red Nacional de Jueces, Fiscales y Defensores. Todos los derechos reservados.
            </p>

            <button
              onClick={scrollToTop}
              className="bg-blue-700 hover:bg-blue-600 p-3 rounded-full transition"
              aria-label="Volver arriba"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
