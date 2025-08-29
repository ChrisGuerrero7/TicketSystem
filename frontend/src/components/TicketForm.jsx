import { useState } from 'react';
import { api } from '../services/api';

const TicketForm = ({ onTicketCreated, onCancel }) => {
  const [formData, setFormData] = useState({
    applicantName: '',
    project: '',
    type: 'prefactibilidad',
    nodes: []
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [currentNode, setCurrentNode] = useState({
    nodeName: '',
    requirementType: 'alta_servicio',
    capacity: '',
    circuitCode: '',
    vlanId: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleNodeChange = (e) => {
    const { name, value } = e.target;
    setCurrentNode(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addNode = () => {
    if (!currentNode.nodeName.trim() || !currentNode.capacity.trim()) {
      alert('Por favor complete al menos el nombre del nodo y la capacidad requerida');
      return;
    }

    setFormData(prev => ({
      ...prev,
      nodes: [...prev.nodes, { ...currentNode, id: Date.now() }]
    }));

    // Resetear el formulario de nodo
    setCurrentNode({
      nodeName: '',
      requirementType: 'alta_servicio',
      capacity: '',
      circuitCode: '',
      vlanId: ''
    });
  };

  const removeNode = (nodeId) => {
    setFormData(prev => ({
      ...prev,
      nodes: prev.nodes.filter(node => node.id !== nodeId)
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.applicantName.trim()) {
      newErrors.applicantName = 'El nombre del solicitante es requerido';
    }
    
    if (!formData.project.trim()) {
      newErrors.project = 'El proyecto es requerido';
    }
    
    if (formData.nodes.length === 0) {
      newErrors.nodes = 'Debe agregar al menos un nodo';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await api.createTicket(formData);
      
      // Resetear formulario
      setFormData({
        applicantName: '',
        project: '',
        type: 'prefactibilidad',
        nodes: []
      });
      
      // Notificar al componente padre
      if (onTicketCreated) {
        onTicketCreated(response.data);
      }
      
      alert('Ticket creado exitosamente');
    } catch (error) {
      console.error('Error creating ticket:', error);
      alert('Error al crear el ticket. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const typeOptions = [
    { value: 'prefactibilidad', label: 'Prefactibilidad' },
    { value: 'factibilidad', label: 'Factibilidad' }
  ];

  const projectOptions = [
    { value: 'expansion_red', label: 'Expansión de Red' },
    { value: 'migracion_servicios', label: 'Migración de Servicios' },
    { value: 'optimizacion_capacidad', label: 'Optimización de Capacidad' },
    { value: 'nuevo_cliente', label: 'Nuevo Cliente' },
    { value: 'mantenimiento', label: 'Mantenimiento' },
    { value: 'otro', label: 'Otro' }
  ];

  const requirementTypeOptions = [
    { value: 'alta_servicio', label: 'Alta de Servicio' },
    { value: 'aumento_capacidad', label: 'Aumento de Capacidad' },
    { value: 'baja_servicio', label: 'Baja de Servicio' },
    { value: 'disminucion_capacidad', label: 'Disminución de Capacidad' }
  ];

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Crear Nuevo Ticket
        </h2>
        <p className="text-gray-600">
          Complete el formulario para crear una nueva solicitud de prefactibilidad o factibilidad
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información del Solicitante */}
        <div>
          <label htmlFor="applicantName" className="block text-sm font-medium text-gray-700 mb-2">
            Nombre del Solicitante *
          </label>
          <input
            type="text"
            id="applicantName"
            name="applicantName"
            value={formData.applicantName}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.applicantName ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Ingrese el nombre del solicitante"
          />
          {errors.applicantName && (
            <p className="mt-1 text-sm text-red-600">{errors.applicantName}</p>
          )}
        </div>

        {/* Proyecto */}
        <div>
          <label htmlFor="project" className="block text-sm font-medium text-gray-700 mb-2">
            Proyecto *
          </label>
          <select
            id="project"
            name="project"
            value={formData.project}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.project ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Seleccione un proyecto</option>
            {projectOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.project && (
            <p className="mt-1 text-sm text-red-600">{errors.project}</p>
          )}
        </div>

        {/* Tipo de Solicitud */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
            Tipo de Solicitud *
          </label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {typeOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sección de Nodos */}
        <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Nodos y Requerimientos</h3>
          
          {/* Lista de nodos agregados */}
          {formData.nodes.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Nodos agregados:</h4>
              <div className="space-y-3">
                {formData.nodes.map((node) => (
                  <div key={node.id} className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-medium text-gray-900">{node.nodeName}</h5>
                      <button
                        type="button"
                        onClick={() => removeNode(node.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Eliminar
                      </button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-600">
                      <div><strong>Tipo:</strong> {requirementTypeOptions.find(opt => opt.value === node.requirementType)?.label}</div>
                      <div><strong>Capacidad:</strong> {node.capacity}</div>
                      <div><strong>Circuito:</strong> {node.circuitCode || 'N/A'}</div>
                      <div><strong>VLAN:</strong> {node.vlanId || 'N/A'}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Formulario para agregar nuevo nodo */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Agregar nuevo nodo:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Nombre del Nodo *
                </label>
                <input
                  type="text"
                  name="nodeName"
                  value={currentNode.nodeName}
                  onChange={handleNodeChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ej: NODO_CENTRAL_01"
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Tipo de Requerimiento *
                </label>
                <select
                  name="requirementType"
                  value={currentNode.requirementType}
                  onChange={handleNodeChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {requirementTypeOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Capacidad Requerida *
                </label>
                <input
                  type="text"
                  name="capacity"
                  value={currentNode.capacity}
                  onChange={handleNodeChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ej: 1Gbps, 10Gbps"
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Código del Circuito
                </label>
                <input
                  type="text"
                  name="circuitCode"
                  value={currentNode.circuitCode}
                  onChange={handleNodeChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ej: CIRC-001-2024"
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  VLAN ID
                </label>
                <input
                  type="text"
                  name="vlanId"
                  value={currentNode.vlanId}
                  onChange={handleNodeChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ej: 100, 200"
                />
              </div>
              
              <div className="md:col-span-2">
                <button
                  type="button"
                  onClick={addNode}
                  className="w-full bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Agregar Nodo
                </button>
              </div>
            </div>
          </div>
          
          {errors.nodes && (
            <p className="mt-2 text-sm text-red-600">{errors.nodes}</p>
          )}
        </div>

        {/* Info about automatic distribution */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">Distribución Automática</h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>Al crear este ticket, se generarán automáticamente solicitudes para todas las áreas:</p>
                <ul className="mt-1 list-disc list-inside">
                  <li><strong>DRM</strong> - Dirección de Recursos y Materiales</li>
                  <li><strong>D&T</strong> - Desarrollo y Tecnología</li>
                  <li><strong>RDFNO</strong> - Red de Fibra Óptica Nacional</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Botones */}
        <div className="flex justify-end space-x-3 pt-4">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancelar
            </button>
          )}
          <button
            type="submit"
            disabled={loading}
            className={`px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {loading ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creando...
              </span>
            ) : (
              'Crear Ticket'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TicketForm;
