// Mock data para simular una API
const mockTickets = [
  {
    id: 1,
    applicantName: "Juan Pérez",
    project: "expansion_red",
    type: "factibilidad",
    status: "abierto",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
    nodes: [
      {
        id: 1,
        nodeName: "NODO_CENTRAL_01",
        requirementType: "alta_servicio",
        capacity: "10Gbps",
        circuitCode: "CIRC-001-2024",
        vlanId: "100"
      },
      {
        id: 2,
        nodeName: "NODO_NORTE_02",
        requirementType: "aumento_capacidad",
        capacity: "5Gbps",
        circuitCode: "CIRC-002-2024",
        vlanId: "200"
      }
    ],
    // Solicitudes distribuidas entre áreas
    requests: [
      {
        id: 1,
        area: "DRM",
        status: "abierto",
        description: "Evaluación de recursos humanos necesarios para el proyecto",
        assignedTo: "Ana García",
        createdAt: "2024-01-15T10:30:00Z",
        updatedAt: "2024-01-15T10:30:00Z"
      },
      {
        id: 2,
        area: "D&T",
        status: "en_proceso",
        description: "Análisis técnico de la implementación del sistema",
        assignedTo: "Carlos Mendez",
        createdAt: "2024-01-15T10:30:00Z",
        updatedAt: "2024-01-16T14:20:00Z"
      },
      {
        id: 3,
        area: "RDFNO",
        status: "abierto",
        description: "Evaluación de infraestructura de red requerida",
        assignedTo: "Pedro Jimenez",
        createdAt: "2024-01-15T10:30:00Z",
        updatedAt: "2024-01-15T10:30:00Z"
      }
    ],
    history: [
      {
        id: 1,
        action: "creado",
        description: "Ticket creado por usuario admin",
        timestamp: "2024-01-15T10:30:00Z",
        user: "Admin User"
      },
      {
        id: 2,
        action: "solicitudes_creadas",
        description: "Solicitudes distribuidas entre DRM, D&T y RDFNO",
        timestamp: "2024-01-15T10:35:00Z",
        user: "Admin User"
      }
    ],
    comments: [
      {
        id: 1,
        content: "Se necesita más información sobre el presupuesto disponible",
        timestamp: "2024-01-15T14:20:00Z",
        user: "Ana García"
      }
    ]
  },
  {
    id: 2,
    applicantName: "María González",
    project: "migracion_servicios",
    type: "prefactibilidad",
    status: "en_proceso",
    createdAt: "2024-01-20T09:15:00Z",
    updatedAt: "2024-01-22T16:45:00Z",
    nodes: [
      {
        id: 3,
        nodeName: "NODO_SUR_03",
        requirementType: "alta_servicio",
        capacity: "1Gbps",
        circuitCode: "CIRC-003-2024",
        vlanId: "300"
      }
    ],
    requests: [
      {
        id: 4,
        area: "DRM",
        status: "abierto",
        description: "Evaluación de recursos humanos para la expansión",
        assignedTo: "Maria Rodriguez",
        createdAt: "2024-01-20T09:15:00Z",
        updatedAt: "2024-01-20T09:15:00Z"
      },
      {
        id: 5,
        area: "D&T",
        status: "en_proceso",
        description: "Análisis técnico de la expansión de red",
        assignedTo: "Carlos Mendez",
        createdAt: "2024-01-20T09:15:00Z",
        updatedAt: "2024-01-22T16:45:00Z"
      },
      {
        id: 6,
        area: "RDFNO",
        status: "en_proceso",
        description: "Evaluación de infraestructura de fibra óptica",
        assignedTo: "Luis Torres",
        createdAt: "2024-01-20T09:15:00Z",
        updatedAt: "2024-01-22T16:45:00Z"
      }
    ],
    history: [
      {
        id: 1,
        action: "creado",
        description: "Ticket creado por usuario técnico",
        timestamp: "2024-01-20T09:15:00Z",
        user: "Carlos Mendez"
      },
      {
        id: 2,
        action: "solicitudes_creadas",
        description: "Solicitudes distribuidas entre DRM, D&T y RDFNO",
        timestamp: "2024-01-20T09:20:00Z",
        user: "Carlos Mendez"
      },
      {
        id: 3,
        action: "estado_cambiado",
        description: "Estado cambiado de 'abierto' a 'en_proceso'",
        timestamp: "2024-01-22T16:45:00Z",
        user: "Maria Rodriguez"
      }
    ],
    comments: [
      {
        id: 1,
        content: "Se ha iniciado el análisis técnico preliminar",
        timestamp: "2024-01-22T16:45:00Z",
        user: "Maria Rodriguez"
      },
      {
        id: 2,
        content: "Necesitamos coordinar con el equipo de campo",
        timestamp: "2024-01-23T08:30:00Z",
        user: "Luis Torres"
      }
    ]
  },
  {
    id: 3,
    applicantName: "Carlos Rodríguez",
    project: "optimizacion_capacidad",
    type: "factibilidad",
    status: "cerrado",
    createdAt: "2024-01-10T14:20:00Z",
    updatedAt: "2024-01-25T11:30:00Z",
    nodes: [
      {
        id: 4,
        nodeName: "NODO_ESTE_04",
        requirementType: "baja_servicio",
        capacity: "2Gbps",
        circuitCode: "CIRC-004-2024",
        vlanId: "400"
      }
    ],
    requests: [
      {
        id: 7,
        area: "DRM",
        status: "cerrado",
        description: "Evaluación de recursos humanos para la migración",
        assignedTo: "Ana García",
        createdAt: "2024-01-10T14:20:00Z",
        updatedAt: "2024-01-20T10:00:00Z"
      },
      {
        id: 8,
        area: "D&T",
        status: "cerrado",
        description: "Análisis técnico de la migración cloud",
        assignedTo: "Carlos Mendez",
        createdAt: "2024-01-10T14:20:00Z",
        updatedAt: "2024-01-22T15:00:00Z"
      },
      {
        id: 9,
        area: "RDFNO",
        status: "cerrado",
        description: "Evaluación de infraestructura de red para cloud",
        assignedTo: "Pedro Jimenez",
        createdAt: "2024-01-10T14:20:00Z",
        updatedAt: "2024-01-25T11:30:00Z"
      }
    ],
    history: [
      {
        id: 1,
        action: "creado",
        description: "Ticket creado por usuario sistema",
        timestamp: "2024-01-10T14:20:00Z",
        user: "Sistema"
      },
      {
        id: 2,
        action: "solicitudes_creadas",
        description: "Solicitudes distribuidas entre DRM, D&T y RDFNO",
        timestamp: "2024-01-10T14:25:00Z",
        user: "Sistema"
      },
      {
        id: 3,
        action: "estado_cambiado",
        description: "Estado cambiado de 'abierto' a 'en_proceso'",
        timestamp: "2024-01-15T10:00:00Z",
        user: "Pedro Jimenez"
      },
      {
        id: 4,
        action: "estado_cambiado",
        description: "Estado cambiado de 'en_proceso' a 'cerrado'",
        timestamp: "2024-01-25T11:30:00Z",
        user: "Pedro Jimenez"
      }
    ],
    comments: [
      {
        id: 1,
        content: "Análisis completado. Migración viable con presupuesto de $50,000",
        timestamp: "2024-01-25T11:30:00Z",
        user: "Pedro Jimenez"
      }
    ]
  },
  {
    id: 4,
    applicantName: "Ana López",
    project: "nuevo_cliente",
    type: "prefactibilidad",
    status: "abierto",
    createdAt: "2024-01-28T13:45:00Z",
    updatedAt: "2024-01-28T13:45:00Z",
    nodes: [
      {
        id: 5,
        nodeName: "NODO_OESTE_05",
        requirementType: "alta_servicio",
        capacity: "20Gbps",
        circuitCode: "CIRC-005-2024",
        vlanId: "500"
      }
    ],
    requests: [
      {
        id: 10,
        area: "DRM",
        status: "abierto",
        description: "Evaluación de recursos humanos para seguridad",
        assignedTo: "Sandra Lopez",
        createdAt: "2024-01-28T13:45:00Z",
        updatedAt: "2024-01-28T13:45:00Z"
      },
      {
        id: 11,
        area: "D&T",
        status: "abierto",
        description: "Análisis técnico de medidas de seguridad",
        assignedTo: "Roberto Silva",
        createdAt: "2024-01-28T13:45:00Z",
        updatedAt: "2024-01-28T13:45:00Z"
      },
      {
        id: 12,
        area: "RDFNO",
        status: "abierto",
        description: "Evaluación de infraestructura de seguridad",
        assignedTo: "Luis Torres",
        createdAt: "2024-01-28T13:45:00Z",
        updatedAt: "2024-01-28T13:45:00Z"
      }
    ],
    history: [
      {
        id: 1,
        action: "creado",
        description: "Ticket creado por usuario seguridad",
        timestamp: "2024-01-28T13:45:00Z",
        user: "Sandra Lopez"
      },
      {
        id: 2,
        action: "solicitudes_creadas",
        description: "Solicitudes distribuidas entre DRM, D&T y RDFNO",
        timestamp: "2024-01-28T13:50:00Z",
        user: "Sandra Lopez"
      }
    ],
    comments: []
  },
  {
    id: 5,
    applicantName: "Roberto Silva",
    project: "mantenimiento",
    type: "factibilidad",
    status: "en_proceso",
    createdAt: "2024-01-25T16:20:00Z",
    updatedAt: "2024-01-26T09:15:00Z",
    nodes: [
      {
        id: 6,
        nodeName: "NODO_CENTRAL_06",
        requirementType: "disminucion_capacidad",
        capacity: "1Gbps",
        circuitCode: "CIRC-006-2024",
        vlanId: "600"
      }
    ],
    requests: [
      {
        id: 13,
        area: "DRM",
        status: "abierto",
        description: "Evaluación de recursos humanos para optimización",
        assignedTo: "Ana García",
        createdAt: "2024-01-25T16:20:00Z",
        updatedAt: "2024-01-25T16:20:00Z"
      },
      {
        id: 14,
        area: "D&T",
        status: "en_proceso",
        description: "Análisis técnico de optimización de base de datos",
        assignedTo: "Roberto Silva",
        createdAt: "2024-01-25T16:20:00Z",
        updatedAt: "2024-01-26T09:15:00Z"
      },
      {
        id: 15,
        area: "RDFNO",
        status: "abierto",
        description: "Evaluación de infraestructura de red para BD",
        assignedTo: "Pedro Jimenez",
        createdAt: "2024-01-25T16:20:00Z",
        updatedAt: "2024-01-25T16:20:00Z"
      }
    ],
    history: [
      {
        id: 1,
        action: "creado",
        description: "Ticket creado por usuario DBA",
        timestamp: "2024-01-25T16:20:00Z",
        user: "Roberto Silva"
      },
      {
        id: 2,
        action: "solicitudes_creadas",
        description: "Solicitudes distribuidas entre DRM, D&T y RDFNO",
        timestamp: "2024-01-25T16:25:00Z",
        user: "Roberto Silva"
      },
      {
        id: 3,
        action: "estado_cambiado",
        description: "Estado cambiado de 'abierto' a 'en_proceso'",
        timestamp: "2024-01-26T09:15:00Z",
        user: "Roberto Silva"
      }
    ],
    comments: [
      {
        id: 1,
        content: "Iniciando análisis de performance queries",
        timestamp: "2024-01-26T09:15:00Z",
        user: "Roberto Silva"
      }
    ]
  }
];

// Simulación de delay de red
const simulateNetworkDelay = (ms = 500) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// API Mock Functions
export const api = {
  // Obtener todos los tickets
  getTickets: async () => {
    await simulateNetworkDelay();
    return { data: mockTickets };
  },

  // Obtener un ticket por ID
  getTicket: async (id) => {
    await simulateNetworkDelay();
    const ticket = mockTickets.find(t => t.id === parseInt(id));
    if (!ticket) {
      throw new Error('Ticket no encontrado');
    }
    return { data: ticket };
  },

  // Crear un nuevo ticket
  createTicket: async (ticketData) => {
    await simulateNetworkDelay();
    
    // Generar solicitudes automáticamente para cada área
    const areas = ['DRM', 'D&T', 'RDFNO'];
    const requests = areas.map((area, index) => ({
      id: Math.max(...mockTickets.flatMap(t => t.requests?.map(r => r.id) || [0])) + index + 1,
      area: area,
      status: 'abierto',
      description: `Solicitud para ${area} - ${ticketData.project}`,
      assignedTo: `Usuario ${area}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }));

    const newTicket = {
      id: Math.max(...mockTickets.map(t => t.id)) + 1,
      ...ticketData,
      status: 'abierto',
      requests: requests,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      history: [
        {
          id: 1,
          action: "creado",
          description: "Ticket creado",
          timestamp: new Date().toISOString(),
          user: ticketData.applicantName
        },
        {
          id: 2,
          action: "solicitudes_creadas",
          description: `Solicitudes distribuidas entre ${areas.join(', ')}`,
          timestamp: new Date().toISOString(),
          user: ticketData.applicantName
        }
      ],
      comments: []
    };
    mockTickets.push(newTicket);
    return { data: newTicket };
  },

  // Actualizar un ticket
  updateTicket: async (id, updates) => {
    await simulateNetworkDelay();
    const ticketIndex = mockTickets.findIndex(t => t.id === parseInt(id));
    if (ticketIndex === -1) {
      throw new Error('Ticket no encontrado');
    }
    
    const updatedTicket = {
      ...mockTickets[ticketIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    // Agregar entrada al historial si cambió el estado
    if (updates.status && updates.status !== mockTickets[ticketIndex].status) {
      updatedTicket.history.push({
        id: updatedTicket.history.length + 1,
        action: "estado_cambiado",
        description: `Estado cambiado de '${mockTickets[ticketIndex].status}' a '${updates.status}'`,
        timestamp: new Date().toISOString(),
        user: "Usuario Actual"
      });
    }

    mockTickets[ticketIndex] = updatedTicket;
    return { data: updatedTicket };
  },

  // Agregar comentario a un ticket
  addComment: async (ticketId, comment) => {
    await simulateNetworkDelay();
    const ticketIndex = mockTickets.findIndex(t => t.id === parseInt(ticketId));
    if (ticketIndex === -1) {
      throw new Error('Ticket no encontrado');
    }

    const newComment = {
      id: mockTickets[ticketIndex].comments.length + 1,
      content: comment,
      timestamp: new Date().toISOString(),
      user: "Usuario Actual"
    };

    mockTickets[ticketIndex].comments.push(newComment);
    mockTickets[ticketIndex].updatedAt = new Date().toISOString();

    // Agregar entrada al historial
    mockTickets[ticketIndex].history.push({
      id: mockTickets[ticketIndex].history.length + 1,
      action: "comentario_agregado",
      description: "Nuevo comentario agregado",
      timestamp: new Date().toISOString(),
      user: "Usuario Actual"
    });

    return { data: mockTickets[ticketIndex] };
  },

  // Obtener métricas del dashboard
  getDashboardMetrics: async () => {
    await simulateNetworkDelay();
    
    const totalTickets = mockTickets.length;
    const openTickets = mockTickets.filter(t => t.status === 'abierto').length;
    const inProgressTickets = mockTickets.filter(t => t.status === 'en_proceso').length;
    const closedTickets = mockTickets.filter(t => t.status === 'cerrado').length;
    
    // Calcular distribución por área basada en las solicitudes
    const allRequests = mockTickets.flatMap(t => t.requests || []);
    const areaDistribution = {
      DRM: allRequests.filter(r => r.area === 'DRM').length,
      'D&T': allRequests.filter(r => r.area === 'D&T').length,
      RDFNO: allRequests.filter(r => r.area === 'RDFNO').length
    };

    const typeDistribution = {
      prefactibilidad: mockTickets.filter(t => t.type === 'prefactibilidad').length,
      factibilidad: mockTickets.filter(t => t.type === 'factibilidad').length
    };

    return {
      data: {
        totalTickets,
        openTickets,
        inProgressTickets,
        closedTickets,
        areaDistribution,
        typeDistribution
      }
    };
  },

  // Actualizar estado de una solicitud específica
  updateRequest: async (ticketId, requestId, updates) => {
    await simulateNetworkDelay();
    const ticketIndex = mockTickets.findIndex(t => t.id === parseInt(ticketId));
    if (ticketIndex === -1) {
      throw new Error('Ticket no encontrado');
    }

    const ticket = mockTickets[ticketIndex];
    const requestIndex = ticket.requests?.findIndex(r => r.id === parseInt(requestId));
    if (requestIndex === -1) {
      throw new Error('Solicitud no encontrada');
    }

    // Actualizar la solicitud
    ticket.requests[requestIndex] = {
      ...ticket.requests[requestIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    // Actualizar el ticket
    ticket.updatedAt = new Date().toISOString();

    // Agregar entrada al historial
    ticket.history.push({
      id: ticket.history.length + 1,
      action: "solicitud_actualizada",
      description: `Solicitud ${requestId} (${ticket.requests[requestIndex].area}) actualizada`,
      timestamp: new Date().toISOString(),
      user: "Usuario Actual"
    });

    return { data: ticket };
  },

  // Obtener todas las solicitudes por área
  getRequestsByArea: async (area) => {
    await simulateNetworkDelay();
    const allRequests = mockTickets.flatMap(t => 
      (t.requests || []).map(r => ({
        ...r,
        ticketId: t.id,
        ticketTitle: t.title,
        ticketType: t.type
      }))
    );
    
    const filteredRequests = area === 'all' 
      ? allRequests 
      : allRequests.filter(r => r.area === area);

    return { data: filteredRequests };
  }
};

export default api;
