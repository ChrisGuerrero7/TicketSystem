import { useState, useEffect } from 'react';
import { api } from '../services/api';

const RequestsByArea = ({ area }) => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRequests();
  }, [area]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const response = await api.getRequestsByArea(area);
      setRequests(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar las solicitudes');
      console.error('Error fetching requests:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    const baseClass = "px-2 py-1 text-xs font-semibold rounded-full";
    switch (status) {
      case 'abierto':
        return `${baseClass} bg-green-100 text-green-800`;
      case 'en_proceso':
        return `${baseClass} bg-yellow-100 text-yellow-800`;
      case 'cerrado':
        return `${baseClass} bg-gray-100 text-gray-800`;
      default:
        return `${baseClass} bg-blue-100 text-blue-800`;
    }
  };

  const getTypeBadgeClass = (type) => {
    const baseClass = "px-2 py-1 text-xs font-semibold rounded-full";
    switch (type) {
      case 'prefactibilidad':
        return `${baseClass} bg-purple-100 text-purple-800`;
      case 'factibilidad':
        return `${baseClass} bg-blue-100 text-blue-800`;
      default:
        return `${baseClass} bg-gray-100 text-gray-800`;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-md p-4">
        <p className="text-sm text-red-700">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Solicitudes - {area === 'all' ? 'Todas las Áreas' : area}
      </h3>
      
      {requests.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          <p>No hay solicitudes para mostrar</p>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((request) => (
            <div key={request.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">
                    Ticket #{request.ticketId}: {request.ticketTitle}
                  </h4>
                  <p className="text-sm text-gray-600 mt-1">{request.description}</p>
                </div>
                <div className="flex flex-col items-end space-y-1">
                  <span className={getStatusBadgeClass(request.status)}>
                    {request.status === 'abierto' ? 'Abierto' : 
                     request.status === 'en_proceso' ? 'En Proceso' : 'Cerrado'}
                  </span>
                  <span className={getTypeBadgeClass(request.ticketType)}>
                    {request.ticketType === 'prefactibilidad' ? 'Prefactibilidad' : 'Factibilidad'}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span><strong>Asignado a:</strong> {request.assignedTo}</span>
                <span><strong>Actualizado:</strong> {formatDate(request.updatedAt)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RequestsByArea;
