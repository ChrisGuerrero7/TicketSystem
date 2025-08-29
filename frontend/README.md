# Sistema de Gestión de Tickets - Frontend

Sistema completo de gestión de tickets para solicitudes de prefactibilidad y factibilidad, desarrollado con React, Vite y TailwindCSS.

## 🚀 Características

- **Gestión completa de tickets**: Crear, ver, actualizar y dar seguimiento a tickets
- **Tipos de solicitud**: Prefactibilidad y Factibilidad
- **Áreas organizacionales**: DRM, D&T, RDFNO
- **Estados de tickets**: Abierto, En Proceso, Cerrado
- **Dashboard con métricas**: Visualización de estadísticas y distribuciones
- **Historial de cambios**: Seguimiento completo de modificaciones
- **Sistema de comentarios**: Comunicación y colaboración
- **Interfaz moderna**: Diseño responsivo con TailwindCSS
- **Navegación intuitiva**: Rutas organizadas con React Router

## 🛠️ Tecnologías

- **React 19** - Framework de UI
- **Vite** - Herramienta de build y desarrollo
- **React Router DOM** - Navegación y rutas
- **TailwindCSS** - Framework de CSS utilitario
- **Mock API** - Simulación de backend con datos de prueba

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Dashboard.jsx   # Dashboard con métricas
│   ├── Navbar.jsx      # Barra de navegación
│   ├── TicketDetail.jsx # Detalle de ticket individual
│   ├── TicketForm.jsx  # Formulario de creación
│   └── TicketList.jsx  # Lista y tabla de tickets
├── pages/              # Páginas principales
│   ├── Home.jsx        # Página de inicio
│   ├── NotFound.jsx    # Página 404
│   └── Tickets.jsx     # Página de gestión de tickets
├── services/           # Servicios y APIs
│   └── api.js          # Mock API con datos de prueba
├── App.jsx             # Componente principal con rutas
├── index.css           # Estilos globales con TailwindCSS
└── main.jsx            # Punto de entrada
```

## 🚦 Instalación y Uso

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Instalación

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo**:
   ```bash
   npm run dev
   ```

3. **Construir para producción**:
   ```bash
   npm run build
   ```

4. **Previsualizar build de producción**:
   ```bash
   npm run preview
   ```

## 📊 Funcionalidades Principales

### 1. Gestión de Tickets
- **Crear tickets**: Formulario completo con validaciones
- **Listar tickets**: Tabla con filtros por estado, tipo y área
- **Ver detalles**: Información completa con historial y comentarios
- **Actualizar estado**: Cambio de estados con seguimiento automático

### 2. Dashboard
- **Métricas generales**: Total de tickets, abiertos, en proceso, cerrados
- **Distribución por área**: Visualización de tickets por DRM, D&T, RDFNO
- **Distribución por tipo**: Prefactibilidad vs Factibilidad
- **Gráficos de barras**: Representación visual de las métricas

### 3. Sistema de Comentarios
- **Agregar comentarios**: Comunicación entre usuarios
- **Historial automático**: Registro de todas las acciones
- **Timestamps**: Fecha y hora de cada actividad

## 🎨 Diseño y UX

- **Interfaz moderna**: Diseño limpio y profesional
- **Responsivo**: Adaptado para desktop, tablet y móvil
- **Accesibilidad**: Cumple con estándares de accesibilidad web
- **Feedback visual**: Loading states, mensajes de error y éxito
- **Navegación intuitiva**: Breadcrumbs y navegación clara

## 📋 Tipos de Datos

### Ticket
```javascript
{
  id: number,
  title: string,
  description: string,
  type: 'prefactibilidad' | 'factibilidad',
  area: 'DRM' | 'D&T' | 'RDFNO',
  status: 'abierto' | 'en_proceso' | 'cerrado',
  createdAt: string,
  updatedAt: string,
  history: Array,
  comments: Array
}
```

### Métricas del Dashboard
```javascript
{
  totalTickets: number,
  openTickets: number,
  inProgressTickets: number,
  closedTickets: number,
  areaDistribution: Object,
  typeDistribution: Object
}
```

## 🔄 Estados de Tickets

1. **Abierto**: Ticket recién creado, pendiente de revisión
2. **En Proceso**: Ticket siendo trabajado o evaluado
3. **Cerrado**: Ticket completado o resuelto

## 📱 Páginas Principales

- **Inicio (/)**: Landing page con información del sistema
- **Tickets (/tickets)**: Gestión completa de tickets
- **Ticket Detail (/tickets/:id)**: Detalle individual con historial
- **Dashboard (/dashboard)**: Métricas y estadísticas del sistema

## 🎯 Próximas Funcionalidades

- [ ] Autenticación de usuarios
- [ ] Roles y permisos
- [ ] Notificaciones en tiempo real
- [ ] Exportación de reportes
- [ ] Integración con backend real
- [ ] Sistema de archivos adjuntos
- [ ] Búsqueda avanzada
- [ ] Filtros personalizados

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 📞 Soporte

Para soporte o preguntas, por favor contacta al equipo de desarrollo.

---

**Desarrollado con ❤️ para optimizar la gestión de solicitudes de prefactibilidad y factibilidad**