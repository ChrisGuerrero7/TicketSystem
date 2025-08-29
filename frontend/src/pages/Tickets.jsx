import { useState } from 'react';
import TicketList from '../components/TicketList';
import TicketForm from '../components/TicketForm';

const Tickets = () => {
  const [showForm, setShowForm] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleTicketCreated = (newTicket) => {
    setShowForm(false);
    setRefreshTrigger(prev => prev + 1); // Trigger refresh of ticket list
    console.log('New ticket created:', newTicket);
  };

  const handleShowForm = () => {
    setShowForm(true);
  };

  const handleHideForm = () => {
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Gestión de Tickets
              </h1>
              <p className="mt-2 text-gray-600">
                Administra tus solicitudes de prefactibilidad y factibilidad
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <button
                onClick={handleShowForm}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Nuevo Ticket</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        {showForm ? (
          <div className="space-y-6">
            {/* Breadcrumb */}
            <nav className="flex" aria-label="Breadcrumb">
              <ol className="flex items-center space-x-2">
                <li>
                  <button
                    onClick={handleHideForm}
                    className="text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>Volver a la lista</span>
                  </button>
                </li>
                <li className="text-gray-500">/</li>
                <li className="text-gray-900 font-medium">Nuevo Ticket</li>
              </ol>
            </nav>

            {/* Form */}
            <TicketForm 
              onTicketCreated={handleTicketCreated}
              onCancel={handleHideForm}
            />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <button
                  onClick={handleShowForm}
                  className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 text-lg">📝</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-900">Crear Ticket</h3>
                    <p className="text-sm text-gray-500">Nueva solicitud</p>
                  </div>
                </button>

                <div className="flex items-center p-4 border border-gray-200 rounded-lg bg-gray-50 text-left opacity-75">
                  <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-gray-400 text-lg">📊</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-500">Reportes</h3>
                    <p className="text-sm text-gray-400">Próximamente</p>
                  </div>
                </div>

                <div className="flex items-center p-4 border border-gray-200 rounded-lg bg-gray-50 text-left opacity-75">
                  <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-gray-400 text-lg">📤</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-500">Exportar</h3>
                    <p className="text-sm text-gray-400">Próximamente</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">Información</h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <p>
                      • Haz clic en cualquier ticket de la tabla para ver sus detalles completos
                    </p>
                    <p>
                      • Usa los filtros para encontrar tickets específicos por estado, tipo o área
                    </p>
                    <p>
                      • Los tickets pueden estar en estado: Abierto, En Proceso o Cerrado
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Ticket List */}
            <TicketList refreshTrigger={refreshTrigger} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Tickets;

