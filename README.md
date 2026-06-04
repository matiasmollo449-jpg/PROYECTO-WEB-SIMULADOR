# 📊 Simulador de Escenarios Económicos y Consumo Familiar

¡Bienvenido al **Simulador Económico Interactivo**! Esta aplicación web es una herramienta analítica y educativa diseñada para evaluar el impacto de diversas variables macro y microeconómicas en las finanzas del hogar. El proyecto está construido con un enfoque de arquitectura limpia, utilizando tecnologías nativas de desarrollo frontend y manipulación dinámica de la interfaz.

## 🚀 Demo En Vivo
Puedes probar la aplicación e interactuar con los 6 escenarios directamente en tu navegador aquí:  


---

## 🛠️ Características Técnicas y Arquitectura
El proyecto ha sido desarrollado bajo estrictas buenas prácticas de desarrollo web, manteniendo una separación total de entornos:

*   **HTML5 Semántico:** Estructuración limpia, accesible y jerárquica del documento utilizando etiquetas fundamentales (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer_>`).
*   **CSS3 Modern-Dashboard (Paleta Slate & Indigo Premium):** Interfaz fluida basada en variables globales (`:root`). Cuenta con un diseño responsivo adaptado a dispositivos móviles (`@media queries`), transiciones suaves y un sistema de ventanas emergentes (modales) con sombras tridimensionales de tres capas para simular profundidad.
*   **JavaScript Vanilla & Manipulación del DOM:** Lógica matemática independiente y pura (sin librerías externas). Se utiliza la API del **DOM (Document Object Model)** para:
    *   Capturar los datos ingresados por el usuario limpiando variables con `parseFloat()`.
    *   Inyectar dinámicamente los resultados matemáticos y los análisis económicos.
    *   Manipular dinámicamente las clases de estado visual (`.estado-normal`, `.estado-alerta`, `.estado-critico`).

---

## 📈 Los 6 Escenarios Económicos Analizados
La aplicación evalúa de forma independiente 6 problemáticas del entorno económico familiar, ofreciendo retroalimentación visual inmediata basada en **3 estados semánticos (Verde / Amarillo / Rojo)**:

1.  **Canasta Básica vs. Salario Mínimo:** Evalúa el poder de compra real calculando el superávit o déficit del ingreso familiar frente al costo de la canasta básica total.
2.  **Impacto de la Inflación en el Ahorro:** Calcula la pérdida del poder adquisitivo real del dinero acumulado a lo largo de un año aplicando tasas inflacionarias.
3.  **Capacidad de Endeudamiento (Regla del 30%):** Analiza la viabilidad financiera de una deuda, alertando si el compromiso mensual supera el límite seguro del 30% de los ingresos.
4.  **Presupuesto Familiar:** Realiza un balance neto detallado sumando los gastos fijos/variables y restándolos de los ingresos totales del hogar.
5.  **Abastecimiento y Stock de Productos:** Evalúa la relación oferta/demanda en el mercado local y genera alertas críticas ante escenarios de quiebre de stock o escasez.
6.  **Índice de Precios de Alimentos Específicos:** Mide la variación porcentual de los precios de los artículos de primera necesidad en comparación con periodos anteriores.

---

## 📂 Estructura del Repositorio
```text
├── index.html          # Estructura e interfaz principal en HTML5
├── css/
│   └── estilos.css     # Estilos globales, variables de diseño y modales
└── js/
    └── script.js       # Lógica matemática y manipulación del DOM