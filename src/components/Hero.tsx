import { Scale, Users, Shield, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white py-20">
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Red Nacional de Jueces, Fiscales y Defensores
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Fortaleciendo la Justicia Argentina a través de la colaboración institucional
          </p>
          <p className="text-lg mb-12 text-blue-50 leading-relaxed">
            Somos una organización que articula el trabajo de magistrados y funcionarios judiciales de todo el país,
            promoviendo el intercambio de experiencias, la capacitación continua y el desarrollo de políticas públicas
            orientadas a mejorar el servicio de justicia.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-20 transition">
              <Scale className="w-12 h-12 mx-auto mb-4 text-blue-200" />
              <h3 className="text-2xl font-bold mb-2">+500</h3>
              <p className="text-blue-100">Miembros Activos</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-20 transition">
              <Users className="w-12 h-12 mx-auto mb-4 text-blue-200" />
              <h3 className="text-2xl font-bold mb-2">24</h3>
              <p className="text-blue-100">Provincias</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-20 transition">
              <Shield className="w-12 h-12 mx-auto mb-4 text-blue-200" />
              <h3 className="text-2xl font-bold mb-2">+100</h3>
              <p className="text-blue-100">Capacitaciones Anuales</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-20 transition">
              <Award className="w-12 h-12 mx-auto mb-4 text-blue-200" />
              <h3 className="text-2xl font-bold mb-2">15</h3>
              <p className="text-blue-100">Años de Trayectoria</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
