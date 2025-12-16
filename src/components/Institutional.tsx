import { Target, Eye, Users } from 'lucide-react';

export default function Institutional() {
  return (
    <section id="institucional" className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-12">
          Sobre la Red
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="bg-blue-900 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <Target className="text-white" size={28} />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Misión</h3>
            <p className="text-gray-700 leading-relaxed">
              Fortalecer el sistema de justicia argentino mediante la integración y colaboración de jueces,
              fiscales y defensores, promoviendo el intercambio de experiencias y buenas prácticas para
              garantizar un servicio de justicia más eficiente y accesible.
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="bg-blue-900 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <Eye className="text-white" size={28} />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Visión</h3>
            <p className="text-gray-700 leading-relaxed">
              Ser la principal red de articulación institucional del Poder Judicial argentino, reconocida
              por su liderazgo en la formación continua, innovación judicial y generación de políticas que
              mejoren el acceso a la justicia de todos los ciudadanos.
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="bg-blue-900 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <Users className="text-white" size={28} />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Valores</h3>
            <ul className="text-gray-700 leading-relaxed space-y-2">
              <li>• Independencia judicial</li>
              <li>• Transparencia y rendición de cuentas</li>
              <li>• Colaboración interinstitucional</li>
              <li>• Excelencia profesional</li>
              <li>• Compromiso con la justicia social</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-xl p-8 md:p-12 shadow-lg max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-blue-900 mb-6">Historia y Trayectoria</h3>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              La Red Nacional de Jueces, Fiscales y Defensores fue fundada con el objetivo de crear
              un espacio de encuentro y articulación entre los diferentes actores del sistema judicial argentino.
              Desde sus inicios, la Red ha trabajado incansablemente para promover el diálogo institucional
              y el desarrollo profesional de sus miembros.
            </p>
            <p>
              A lo largo de los años, hemos organizado numerosos encuentros nacionales, jornadas de
              capacitación y proyectos de investigación que han contribuido significativamente al
              fortalecimiento del sistema de justicia en todo el país.
            </p>
            <p>
              Hoy, con presencia en las 24 provincias argentinas, la Red continúa trabajando para
              consolidarse como un actor clave en la modernización y mejora continua del servicio de
              justicia, siempre con el objetivo de garantizar el acceso a la justicia para todos los ciudadanos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
