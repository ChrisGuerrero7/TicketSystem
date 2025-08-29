import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <div className="mb-8">
          <span className="text-9xl">🎫</span>
        </div>
        
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Página no encontrada
        </h2>
        
        <p className="text-lg text-gray-600 mb-8 max-w-md">
          Lo sentimos, la página que estás buscando no existe o ha sido movida.
        </p>
        
        <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
          <Link
            to="/"
            className="w-full sm:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-block text-center"
          >
            Ir al Inicio
          </Link>
          
          <Link
            to="/tickets"
            className="w-full sm:w-auto bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors inline-block text-center"
          >
            Ver Tickets
          </Link>
        </div>
        
        <div className="mt-12 text-sm text-gray-500">
          <p>Si crees que esto es un error, por favor contacta al administrador del sistema.</p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

