import { Menu, X, Phone, Mail } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:+541145678900" className="flex items-center gap-2 hover:text-blue-200 transition">
              <Phone size={16} />
              <span>+54 3815842136</span>
            </a>
            <a href="mailto:contacto@rnjfd.gov.ar" className="flex items-center gap-2 hover:text-blue-200 transition">
              <Mail size={16} />
              <span>ReddeMagistrados@gmail.com</span>
            </a>
          </div>
          <div className="hidden md:block text-sm">
            
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/whatsapp_image_2025-12-13_at_10.09.57_am.jpeg"
              alt="Red Nacional de Jueces, Fiscales y Defensores"
              className="w-20 h-20 object-contain"
            />
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-blue-900">
                Red Nacional de Jueces, Fiscales y Defensores
              </h1>
              <p className="text-sm text-gray-600 hidden md:block">
                República Argentina
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-blue-900 p-2"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <nav className={`${isMenuOpen ? 'block' : 'hidden'} md:block mt-4`}>
          <ul className="flex flex-col md:flex-row md:items-center md:gap-8 space-y-2 md:space-y-0">
            <li>
              <a href="#inicio" className="block py-2 text-blue-900 hover:text-blue-600 font-medium transition">
                Inicio
              </a>
            </li>
            <li>
              <a href="#institucional" className="block py-2 text-blue-900 hover:text-blue-600 font-medium transition">
                Institucional
              </a>
            </li>
            <li>
              <a href="#miembros" className="block py-2 text-blue-900 hover:text-blue-600 font-medium transition">
                Miembros
              </a>
            </li>
            <li>
              <a href="#novedades" className="block py-2 text-blue-900 hover:text-blue-600 font-medium transition">
                Novedades
              </a>
            </li>
            <li>
              <a href="#servicios" className="block py-2 text-blue-900 hover:text-blue-600 font-medium transition">
                Servicios
              </a>
            </li>
            <li>
              <a href="#capacitacion" className="block py-2 text-blue-900 hover:text-blue-600 font-medium transition">
                Capacitación
              </a>
            </li>
            <li>
              <a href="#contacto" className="block py-2 text-blue-900 hover:text-blue-600 font-medium transition">
                Contacto
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
