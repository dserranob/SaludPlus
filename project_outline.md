# Estructura del Proyecto - App de Salud

## Archivos Principales

### HTML Pages
1. **index.html** - Página principal con buscador de centros médicos
2. **citas.html** - Sistema de agendamiento de citas médicas
3. **informacion.html** - Base de datos médica y artículos de salud
4. **perfil.html** - Gestión personal del usuario

### Recursos
- **main.js** - Lógica principal de la aplicación
- **resources/** - Carpeta con imágenes médicas y assets

## Contenido por Página

### Index.html - Página Principal
**Secciones:**
- Header con buscador principal y partículas animadas
- Mapa interactivo con centros médicos cercanos
- Carrusel de centros médicos destacados
- Filtros avanzados de búsqueda
- Lista de resultados con tarjetas informativas
- Footer con información de contacto

**Funcionalidades:**
- Búsqueda por ubicación, especialidad o nombre
- Geolocalización automática
- Filtros por tipo de centro, horarios, servicios
- Visualización en mapa y lista
- Sistema de calificación y reseñas

### Citas.html - Sistema de Citas
**Secciones:**
- Formulario de registro de paciente
- Selector de médico y especialidad
- Calendario interactivo para fecha/hora
- Confirmación de cita
- Historial de citas

**Funcionalidades:**
- Validación de formularios
- Disponibilidad en tiempo real
- Notificaciones por email
- Modificación y cancelación de citas
- Recordatorios automáticos

### Informacion.html - Base de Datos Médica
**Secciones:**
- Buscador de enfermedades y síntomas
- Categorías por sistema del cuerpo
- Artículos detallados con tratamientos
- Consejos de salud preventiva
- Glosario médico

**Funcionalidades:**
- Búsqueda avanzada por palabras clave
- Filtros por categoría
- Contenido multimedia (imágenes, videos)
- Compartir información
- Guardar artículos favoritos

### Perfil.html - Gestión Personal
**Secciones:**
- Datos personales del usuario
- Historial médico
- Medicamentos actuales
- Alertas y recordatorios
- Documentos médicos

**Funcionalidades:**
- Edición de perfil
- Carga de documentos
- Configuración de alertas
- Exportación de historial
- Privacidad y seguridad

## Características Técnicas

### Bibliotecas Implementadas
- **Anime.js**: Animaciones de UI y transiciones
- **ECharts.js**: Visualización de datos estadísticos
- **Splide.js**: Carruseles y galerías
- **p5.js**: Efectos visuales y partículas
- **Matter.js**: Física en interacciones
- **PIXI.js**: Efectos visuales avanzados

### Sistema de Datos
- **Centros Médicos**: Base de datos con 15+ centros
- **Especialidades**: Cardiología, Dermatología, etc.
- **Médicos**: Perfiles con especialidades y horarios
- **Artículos Médicos**: Base de conocimientos
- **Usuarios**: Sistema de perfiles y citas

### Responsive Design
- Mobile-first approach
- Breakpoints: 320px, 768px, 1024px, 1440px
- Touch-friendly interactions
- Optimización para tablets

### Accesibilidad
- WCAG 2.1 AA compliance
- Navegación por teclado
- Screen reader compatible
- Alto contraste
- Textos alternativos