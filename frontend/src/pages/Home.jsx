import { Link } from 'react-router-dom';

const Home = () => {
  const features = [
    {
      icon: '📝',
      title: 'Crear Tickets',
      description: 'Crea solicitudes de prefactibilidad y factibilidad de manera sencilla',
      link: '/tickets'
    },
    {
      icon: '📊',
      title: 'Dashboard',
      description: 'Visualiza métricas y estadísticas del sistema de tickets',
      link: '/dashboard'
    },
    {
      icon: '🔍',
      title: 'Gestionar Tickets',
      description: 'Administra, filtra y da seguimiento a todos los tickets',
      link: '/tickets'
    }
  ];

  const areas = [
    {
      name: 'DRM',
      fullName: 'Dirección de Recursos y Materiales',
      description: 'Gestión de recursos humanos y materiales para proyectos'
    },
    {
      name: 'D&T',
      fullName: 'Desarrollo y Tecnología',
      description: 'Desarrollo de soluciones tecnológicas e innovación'
    },
    {
      name: 'RDFNO',
      fullName: 'Red de Fibra Óptica Nacional',
      description: 'Infraestructura y expansión de red de fibra óptica'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              Sistema de Gestión de Tickets
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Plataforma integral para la gestión de solicitudes de prefactibilidad y factibilidad. 
              Optimiza tus procesos de evaluación y seguimiento de proyectos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/tickets"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Ver Tickets
              </Link>
              <Link
                to="/dashboard"
                className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors border border-blue-500"
              >
                Ver Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Funcionalidades Principales
          </h2>
          <p className="text-lg text-gray-600">
            Todo lo que necesitas para gestionar tus solicitudes de manera eficiente
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.link}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Areas Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Áreas de Trabajo
            </h2>
            <p className="text-lg text-gray-600">
              Nuestro sistema abarca las principales áreas organizacionales
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {areas.map((area, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 font-bold text-xl">{area.name}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {area.fullName}
                </h3>
                <p className="text-gray-600">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Process Section */}
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Proceso de Evaluación
            </h2>
            <p className="text-lg text-gray-600">
              Flujo simplificado para tus solicitudes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Prefactibilidad
                  </h3>
                  <p className="text-gray-600">
                    Evaluación inicial para determinar la viabilidad general del proyecto o iniciativa.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Factibilidad
                  </h3>
                  <p className="text-gray-600">
                    Análisis detallado que incluye aspectos técnicos, económicos y operativos del proyecto.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Seguimiento
                  </h3>
                  <p className="text-gray-600">
                    Monitoreo continuo del progreso y gestión de comentarios hasta la resolución.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                ¿Listo para comenzar?
              </h3>
              <p className="text-gray-600 mb-6">
                Crea tu primera solicitud y comienza a gestionar tus proyectos de manera más eficiente.
              </p>
              <Link
                to="/tickets"
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-block text-center"
              >
                Crear Nuevo Ticket
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">100%</div>
              <div className="text-blue-100">Digital</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Disponible</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">3</div>
              <div className="text-blue-100">Áreas</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">∞</div>
              <div className="text-blue-100">Tickets</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

