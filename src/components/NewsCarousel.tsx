import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

const news = [
  {
    id: 1,
    title: 'Asamblea Nacional de la Red en Buenos Aires',
    date: '10 de Diciembre, 2024',
    description: 'Se llevó a cabo la Asamblea Anual con la participación de representantes de todas las provincias del país.',
    image: 'https://images.pexels.com/photos/8112171/pexels-photo-8112171.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 2,
    title: 'Nuevo Protocolo de Actuación Interinstitucional',
    date: '28 de Noviembre, 2024',
    description: 'Se aprobó el protocolo de colaboración entre fiscales y defensores para casos de violencia de género.',
    image: 'https://images.pexels.com/photos/5668882/pexels-photo-5668882.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 3,
    title: 'Jornadas de Capacitación en Derecho Procesal',
    date: '15 de Noviembre, 2024',
    description: 'Más de 200 magistrados participaron de las jornadas intensivas sobre reformas procesales.',
    image: 'https://images.pexels.com/photos/7713166/pexels-photo-7713166.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export default function NewsCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % news.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % news.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + news.length) % news.length);
  };

  return (
    <section id="novedades" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-12">
          Novedades y Actualidad
        </h2>

        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <div className="relative h-96 md:h-[500px]">
              {news.map((item, index) => (
                <div
                  key={item.id}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
                    <div className="flex items-center gap-2 mb-3 text-blue-200">
                      <Calendar size={18} />
                      <span className="text-sm">{item.date}</span>
                    </div>
                    <h3 className="text-2xl md:text-4xl font-bold mb-4">{item.title}</h3>
                    <p className="text-lg text-gray-200 max-w-3xl">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition"
          >
            <ChevronLeft className="text-blue-900" size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition"
          >
            <ChevronRight className="text-blue-900" size={24} />
          </button>

          <div className="flex justify-center gap-2 mt-6">
            {news.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition ${
                  index === currentSlide ? 'bg-blue-900 w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
