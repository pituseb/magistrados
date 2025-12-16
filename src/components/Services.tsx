import { FileText, BookOpen, Video, Calendar, Database, MessageSquare } from 'lucide-react';

const services = [
  {
    icon: FileText,
    title: 'Consulta de Resoluciones',
    description: 'Acceda al repositorio digital de resoluciones y dictámenes de la Red.'
  },
  {
    icon: BookOpen,
    title: 'Biblioteca Digital',
    description: 'Material bibliográfico, doctrina y jurisprudencia actualizada.'
  },
  {
    icon: Video,
    title: 'Capacitación Virtual',
    description: 'Plataforma de cursos y seminarios en línea para magistrados.'
  },
  {
    icon: Calendar,
    title: 'Agenda de Eventos',
    description: 'Calendario de jornadas, congresos y encuentros institucionales.'
  },
  {
    icon: Database,
    title: 'Base de Datos Integrada',
    description: 'Sistema unificado de consulta de información judicial.'
  },
  {
    icon: MessageSquare,
    title: 'Mesa de Consultas',
    description: 'Canal directo de comunicación y asesoramiento técnico.'
  }
];

export default function Services() {
  return (
    <section id="servicios" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-4">
          Servicios Disponibles
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Herramientas y recursos diseñados para facilitar el trabajo de magistrados y funcionarios judiciales
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-xl p-6 hover:shadow-xl hover:border-blue-300 transition-all duration-300 cursor-pointer group"
              >
                <div className="bg-blue-900 w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-700 transition">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
