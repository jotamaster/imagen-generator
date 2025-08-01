# 🎨 Generador de Imágenes - Avatar Creator

Una aplicación web moderna para crear avatares e imágenes personalizadas para tus proyectos de desarrollo. Perfecta para generar imágenes de perfil, avatares de usuario, o cualquier imagen personalizada que necesites.

## ✨ Características

### 🎯 Funcionalidades Principales
- **Generación de avatares** con diferentes estilos
- **Vista previa en tiempo real** de los cambios
- **Descarga de imágenes** en múltiples formatos (PNG, JPG, SVG)
- **Personalización completa** de colores, tamaños y estilos
- **Galería de ejemplos** para inspirarte

### 🎨 Estilos de Avatar Disponibles
1. **Iniciales** - Avatar clásico con texto personalizado
2. **Geométrico** - Diseño con formas geométricas
3. **Gradiente** - Fondos con gradientes coloridos
4. **Patrón** - Diseños con patrones sutiles
5. **Minimalista** - Estilo limpio y moderno

### 📏 Opciones de Tamaño
- **Ancho personalizable**: De 32 a 2048 píxeles
- **Alto personalizable**: De 32 a 2048 píxeles
- **Tamaño por defecto**: 256x256 píxeles
- **Soporte para imágenes rectangulares**: Ancho y alto independientes

### 🎨 Personalización
- **Colores de fondo** - Selector de color completo
- **Colores de texto** - Personalización del texto
- **Tamaño de fuente** - Ajuste del 20% al 80%
- **Bordes redondeados** - De 0px a 50px
- **Sombras** - Efectos de sombra opcionales
- **Tipos de gradiente** - Lineal, radial, diagonal

## 🚀 Cómo Usar

### Instalación
1. Descarga todos los archivos del proyecto
2. Abre `index.html` en tu navegador web
3. ¡Listo! La aplicación está lista para usar

### Uso Básico
1. **Configuración básica**:
   - Escribe el nombre de tu imagen
   - Ingresa el ancho y alto deseados
   - Elige el formato de salida

2. **Personalización del avatar**:
   - Selecciona el estilo de avatar
   - Escribe el texto personalizado (hasta 20 caracteres)
   - Elige los colores de fondo y texto
   - Ajusta el tamaño de la fuente

3. **Opciones avanzadas**:
   - Ajusta los bordes redondeados
   - Activa/desactiva las sombras
   - Selecciona el tipo de gradiente

4. **Generación y descarga**:
   - Usa "Regenerar" para aplicar cambios
   - Usa "Aleatorio" para generar configuraciones aleatorias
   - Usa "Descargar" para guardar tu imagen

### Funciones Especiales
- **Botón Aleatorio**: Genera configuraciones aleatorias para inspirarte
- **Galería de Ejemplos**: Haz clic en cualquier ejemplo para cargar esa configuración
- **Vista Previa en Tiempo Real**: Ve los cambios instantáneamente

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Diseño moderno y responsive
- **JavaScript ES6+** - Funcionalidad dinámica
- **Canvas API** - Generación de imágenes
- **Inter Font** - Tipografía moderna

## 📱 Diseño Responsive

La aplicación está completamente optimizada para:
- 📱 Dispositivos móviles
- 💻 Tablets
- 🖥️ Computadoras de escritorio
- 🖥️ Pantallas grandes

## 🎯 Casos de Uso

### Para Desarrolladores
- **Avatares de usuario** en aplicaciones web
- **Imágenes de perfil** para sistemas de autenticación
- **Placeholders** para desarrollo
- **Iconos personalizados** para proyectos

### Para Diseñadores
- **Prototipos rápidos** de avatares
- **Exploración de colores** y estilos
- **Generación de assets** para proyectos
- **Inspiración visual** para diseños

## 🔧 Personalización Avanzada

### Agregar Nuevos Estilos
Para agregar nuevos estilos de avatar, modifica el archivo `script.js`:

```javascript
// En la función generateBackground()
case 'nuevo-estilo':
    this.createNuevoEstilo(backgroundColor);
    break;

// Agregar la función correspondiente
createNuevoEstilo(baseColor) {
    // Tu lógica de generación aquí
}
```

### Modificar Colores Predeterminados
Cambia el array de colores en la función `generateRandomConfig()`:

```javascript
const colors = [
    '#3B82F6', '#EF4444', '#10B981', // Tus colores aquí
];
```

## 📄 Formatos de Salida

### PNG
- Formato sin pérdida
- Ideal para imágenes con transparencia
- Tamaño de archivo moderado

### JPG
- Formato con compresión
- Ideal para fotografías
- Tamaño de archivo reducido

### SVG
- Formato vectorial
- Escalable sin pérdida de calidad
- Ideal para iconos y logos

## 🎨 Paleta de Colores

La aplicación incluye una paleta de colores moderna:
- 🔵 Azul: `#3B82F6`
- 🔴 Rojo: `#EF4444`
- 🟢 Verde: `#10B981`
- 🟡 Amarillo: `#F59E0B`
- 🟣 Púrpura: `#8B5CF6`
- 🟠 Naranja: `#F97316`
- 🌈 Y muchos más...

## 🚀 Optimizaciones

- **Rendering optimizado** con Canvas API
- **Carga rápida** sin dependencias externas
- **Memoria eficiente** para generación de imágenes
- **Código modular** para fácil mantenimiento

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si tienes ideas para mejorar la aplicación:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📞 Soporte

Si tienes preguntas o problemas:
- Revisa la documentación
- Abre un issue en el repositorio
- Contacta al desarrollador

---

**¡Disfruta creando hermosas imágenes para tus proyectos!** 🎨✨ 