# Sistema de Gestión de Tickets - Frontend

Sistema para gestionar solicitudes de prefactibilidad y factibilidad, desarrollado con React, Vite y TailwindCSS. Actualmente funciona con una Mock API local (persistencia en memoria durante la sesión).

## 🚀 Características (implementadas)

- **Creación de tickets con validación**: datos del solicitante, proyecto y tipo.
- **Nodos del ticket**: alta de múltiples nodos con tipo de requerimiento, capacidad, código de circuito y VLAN.
- **Distribución automática por áreas**: al crear un ticket se generan solicitudes para `DRM`, `D&T` y `RDFNO`.
- **Listado con filtros**: por estado, tipo y área; navegación al detalle.
- **Detalle de ticket**: información general, nodos, historial, comentarios y solicitudes por área.
- **Cambio de estados**: del ticket y de cada solicitud por área (abierto, en_proceso, cerrado) con registro en historial.
- **Comentarios**: alta de comentarios con timestamp y usuario.
- **Dashboard**: métricas (abiertos/en proceso/cerrados), distribuciones por área y por tipo, resumen ejecutivo y vista de solicitudes por área.
- **UI responsive**: TailwindCSS y patrones de carga/errores.

## 🛠️ Tecnologías

- **React** - UI
- **Vite** - desarrollo y build
- **React Router DOM** - enrutamiento
- **TailwindCSS** - estilos
- **Mock API local** - `src/services/api.js`

## 📁 Estructura del Proyecto

```
src/
├── components/           # Componentes reutilizables
│   ├── Dashboard.jsx     # Dashboard con métricas
│   ├── Navbar.jsx        # Barra de navegación
│   ├── RequestsByArea.jsx# Tarjetas de solicitudes por área
│   ├── TicketDetail.jsx  # Detalle de ticket
│   ├── TicketForm.jsx    # Formulario de creación
│   └── TicketList.jsx    # Lista/tabla de tickets
├── pages/                # Páginas
│   ├── Home.jsx
│   ├── NotFound.jsx
│   └── Tickets.jsx
├── services/
│   └── api.js            # Mock API con datos en memoria
├── App.jsx               # Rutas
├── index.css             # Estilos globales
└── main.jsx              # Entrada
```

## 🚦 Instalación y Uso

### Prerrequisitos
- Node.js 16+
- npm o yarn

### Instalación

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Ejecutar en modo desarrollo:
   ```bash
   npm run dev
   ```

3. Construir para producción:
   ```bash
   npm run build
   ```

4. Previsualizar build de producción:
   ```bash
   npm run preview
   ```

## 📊 Funcionalidades en detalle

### 1) Gestión de Tickets
- Crear tickets con validaciones de campos requeridos.
- Agregar/Eliminar nodos del ticket antes de crear.
- Listar y filtrar por estado, tipo y área; navegación al detalle.
- Cambiar estado del ticket (abierto ⇄ en_proceso ⇄ cerrado) con registro en historial.

### 2) Solicitudes por Área (distribución automática)
- Se crean solicitudes para `DRM`, `D&T`, `RDFNO` al generar el ticket.
- En el detalle, cambiar estado individual por solicitud (incluye actualización de historial).

### 3) Comentarios e Historial
- Agregar comentarios al ticket.
- Historial automático: creación, cambios de estado y actualizaciones de solicitudes.

### 4) Dashboard
- Cards con totales: abiertos, en proceso, cerrados.
- Barras de distribución por estado y por área.
- Conteo por tipo: prefactibilidad vs factibilidad.
- Resumen ejecutivo con tasa de resolución y área más activa.

## 📋 Modelos de Datos (Mock API)

### Ticket
```javascript
{
  id: number,
  applicantName: string,
  project: 'expansion_red' | 'migracion_servicios' | 'optimizacion_capacidad' | 'nuevo_cliente' | 'mantenimiento' | 'otro',
  type: 'prefactibilidad' | 'factibilidad',
  status: 'abierto' | 'en_proceso' | 'cerrado',
  createdAt: string, // ISO
  updatedAt: string, // ISO
  nodes: Node[],
  requests: Request[],
  history: HistoryEntry[],
  comments: Comment[]
}
```

### Node
```javascript
{
  id: number,
  nodeName: string,
  requirementType: 'alta_servicio' | 'aumento_capacidad' | 'baja_servicio' | 'disminucion_capacidad',
  capacity: string,
  circuitCode?: string,
  vlanId?: string
}
```

### Request
```javascript
{
  id: number,
  area: 'DRM' | 'D&T' | 'RDFNO',
  status: 'abierto' | 'en_proceso' | 'cerrado',
  description: string,
  assignedTo: string,
  createdAt: string, // ISO
  updatedAt: string  // ISO
}
```

### Comment
```javascript
{
  id: number,
  content: string,
  timestamp: string, // ISO
  user: string
}
```

### HistoryEntry
```javascript
{
  id: number,
  action: 'creado' | 'solicitudes_creadas' | 'estado_cambiado' | 'comentario_agregado' | 'solicitud_actualizada',
  description: string,
  timestamp: string, // ISO
  user: string
}
```

### Métricas del Dashboard
```javascript
{
  totalTickets: number,
  openTickets: number,
  inProgressTickets: number,
  closedTickets: number,
  areaDistribution: { DRM: number, 'D&T': number, RDFNO: number },
  typeDistribution: { prefactibilidad: number, factibilidad: number }
}
```

## 🔄 Estados y Catálogos

- **Estados**: `abierto`, `en_proceso`, `cerrado`
- **Áreas**: `DRM`, `D&T`, `RDFNO`
- **Tipos**: `prefactibilidad`, `factibilidad`

## 📱 Rutas

- `/` → Home
- `/tickets` → Listado y creación
- `/tickets/:id` → Detalle de ticket
- `/dashboard` → Métricas y solicitudes por área

## 🎯 Próximas Funcionalidades

- [ ] Autenticación de usuarios
- [ ] Roles y permisos
- [ ] Notificaciones en tiempo real
- [ ] Exportación de reportes
- [ ] Integración con backend real (FastAPI existente)
- [ ] Archivos adjuntos
- [ ] Búsqueda avanzada y filtros compuestos

## 🤝 Contribuir

1. Fork del proyecto
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit (`git commit -m 'feat: AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

MIT. Ver [LICENSE](LICENSE).

## 📞 Soporte

Para soporte o preguntas, contacta al equipo de desarrollo.

---

**Desarrollado con ❤️ para optimizar la gestión de solicitudes de prefactibilidad y factibilidad**