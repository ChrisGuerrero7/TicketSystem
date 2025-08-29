import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [addingComment, setAddingComment] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const fetchTicket = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.getTicket(id);
      setTicket(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar el ticket');
      console.error('Error fetching ticket:', err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchTicket();
  }, [id, fetchTicket]);

  const handleStatusChange = async (newStatus) => {
    try {
      setUpdatingStatus(true);
      const response = await api.updateTicket(id, { status: newStatus });
      setTicket(response.data);
      alert('Estado actualizado exitosamente');
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Error al actualizar el estado');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleRequestStatusChange = async (requestId, newStatus) => {
    try {
      setUpdatingStatus(true);
      const response = await api.updateRequest(id, requestId, { status: newStatus });
      setTicket(response.data);
      alert('Estado de solicitud actualizado exitosamente');
    } catch (err) {
      console.error('Error updating request status:', err);
      alert('Error al actualizar el estado de la solicitud');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      setAddingComment(true);
      const response = await api.addComment(id, newComment);
      setTicket(response.data);
      setNewComment('');
      alert('Comentario agregado exitosamente');
    } catch (err) {
      console.error('Error adding comment:', err);
      alert('Error al agregar el comentario');
    } finally {
      setAddingComment(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    const baseClass = "px-3 py-1 text-sm font-semibold rounded-full";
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
    const baseClass = "px-3 py-1 text-sm font-semibold rounded-full";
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
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getActionIcon = (action) => {
    switch (action) {
      case 'creado':
        return '✨';
      case 'estado_cambiado':
        return '🔄';
      case 'comentario_agregado':
        return '💬';
      default:
        return '📝';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !ticket) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-md p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Error</h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error || 'Ticket no encontrado'}</p>
            </div>
            <div className="mt-4 space-x-2">
              <button
                onClick={() => navigate('/tickets')}
                className="bg-red-600 text-white px-3 py-1 text-sm rounded hover:bg-red-700"
              >
                Volver a Tickets
              </button>
              {error && (
                <button
                  onClick={fetchTicket}
                  className="bg-gray-600 text-white px-3 py-1 text-sm rounded hover:bg-gray-700"
                >
                  Reintentar
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate('/tickets')}
              className="text-blue-600 hover:text-blue-800 flex items-center space-x-1"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Volver a Tickets</span>
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <span className={getTypeBadgeClass(ticket.type)}>
              {ticket.type === 'prefactibilidad' ? 'Prefactibilidad' : 'Factibilidad'}
            </span>
            <span className={getStatusBadgeClass(ticket.status)}>
              {ticket.status === 'abierto' ? 'Abierto' : 
               ticket.status === 'en_proceso' ? 'En Proceso' : 'Cerrado'}
            </span>
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Ticket #{ticket.id}: {ticket.title}
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
          <div>
            <span className="font-medium">Área:</span> {ticket.area}
          </div>
          <div>
            <span className="font-medium">Creado:</span> {formatDate(ticket.createdAt)}
          </div>
          <div>
            <span className="font-medium">Actualizado:</span> {formatDate(ticket.updatedAt)}
          </div>
        </div>
      </div>

      {/* Ticket Information */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Información del Ticket</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600"><strong>Solicitante:</strong></p>
            <p className="text-gray-900">{ticket.applicantName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600"><strong>Proyecto:</strong></p>
            <p className="text-gray-900">{ticket.project}</p>
          </div>
        </div>
      </div>

      {/* Nodes Information */}
      {ticket.nodes && ticket.nodes.length > 0 && (
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Nodos y Requerimientos</h2>
          <div className="space-y-4">
            {ticket.nodes.map((node) => (
              <div key={node.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-medium text-gray-900">{node.nodeName}</h3>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    node.requirementType === 'alta_servicio' ? 'bg-green-100 text-green-800' :
                    node.requirementType === 'aumento_capacidad' ? 'bg-blue-100 text-blue-800' :
                    node.requirementType === 'baja_servicio' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {node.requirementType === 'alta_servicio' ? 'Alta de Servicio' :
                     node.requirementType === 'aumento_capacidad' ? 'Aumento de Capacidad' :
                     node.requirementType === 'baja_servicio' ? 'Baja de Servicio' :
                     'Disminución de Capacidad'}
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600"><strong>Capacidad:</strong></p>
                    <p className="text-gray-900">{node.capacity}</p>
                  </div>
                  <div>
                    <p className="text-gray-600"><strong>Código del Circuito:</strong></p>
                    <p className="text-gray-900">{node.circuitCode || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-gray-600"><strong>VLAN ID:</strong></p>
                    <p className="text-gray-900">{node.vlanId || 'N/A'}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Requests Section */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Solicitudes por Área</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ticket.requests?.map((request) => (
            <div key={request.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-gray-900">{request.area}</h3>
                <span className={getStatusBadgeClass(request.status)}>
                  {request.status === 'abierto' ? 'Abierto' : 
                   request.status === 'en_proceso' ? 'En Proceso' : 'Cerrado'}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">{request.description}</p>
              <div className="text-xs text-gray-500">
                <p><strong>Asignado a:</strong> {request.assignedTo}</p>
                <p><strong>Actualizado:</strong> {formatDate(request.updatedAt)}</p>
              </div>
              <div className="mt-3 flex space-x-2">
                {request.status === 'abierto' && (
                  <button
                    onClick={() => handleRequestStatusChange(request.id, 'en_proceso')}
                    className="px-3 py-1 text-xs bg-yellow-600 text-white rounded hover:bg-yellow-700"
                  >
                    En Proceso
                  </button>
                )}
                {request.status === 'en_proceso' && (
                  <>
                    <button
                      onClick={() => handleRequestStatusChange(request.id, 'abierto')}
                      className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Abierto
                    </button>
                    <button
                      onClick={() => handleRequestStatusChange(request.id, 'cerrado')}
                      className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      Cerrar
                    </button>
                  </>
                )}
                {request.status === 'cerrado' && (
                  <button
                    onClick={() => handleRequestStatusChange(request.id, 'abierto')}
                    className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Reabrir
                  </button>
                )}
              </div>
            </div>
          )) || (
            <div className="col-span-full text-center text-gray-500 py-8">
              No hay solicitudes distribuidas para este ticket
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Acciones</h2>
        <div className="flex flex-wrap gap-2">
          {ticket.status === 'abierto' && (
            <button
              onClick={() => handleStatusChange('en_proceso')}
              disabled={updatingStatus}
              className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {updatingStatus ? 'Actualizando...' : 'Marcar En Proceso'}
            </button>
          )}
          {ticket.status === 'en_proceso' && (
            <>
              <button
                onClick={() => handleStatusChange('abierto')}
                disabled={updatingStatus}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {updatingStatus ? 'Actualizando...' : 'Marcar Abierto'}
              </button>
              <button
                onClick={() => handleStatusChange('cerrado')}
                disabled={updatingStatus}
                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {updatingStatus ? 'Actualizando...' : 'Cerrar Ticket'}
              </button>
            </>
          )}
          {ticket.status === 'cerrado' && (
            <button
              onClick={() => handleStatusChange('abierto')}
              disabled={updatingStatus}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {updatingStatus ? 'Actualizando...' : 'Reabrir Ticket'}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* History */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Historial de Cambios</h2>
          <div className="space-y-4">
            {ticket.history && ticket.history.length > 0 ? (
              ticket.history.map((entry) => (
                <div key={entry.id} className="flex space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-sm">{getActionIcon(entry.action)}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{entry.description}</p>
                    <div className="text-xs text-gray-500">
                      {entry.user} • {formatDate(entry.timestamp)}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No hay historial disponible</p>
            )}
          </div>
        </div>

        {/* Comments */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Comentarios</h2>
          
          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="mb-6">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Agregar un comentario..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows={3}
            />
            <div className="mt-2 flex justify-end">
              <button
                type="submit"
                disabled={addingComment || !newComment.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {addingComment ? 'Agregando...' : 'Agregar Comentario'}
              </button>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-4">
            {ticket.comments && ticket.comments.length > 0 ? (
              ticket.comments.map((comment) => (
                <div key={comment.id} className="border-l-4 border-blue-200 pl-4 py-2">
                  <p className="text-sm text-gray-900 mb-1">{comment.content}</p>
                  <div className="text-xs text-gray-500">
                    {comment.user} • {formatDate(comment.timestamp)}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No hay comentarios aún</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;
