# Constitución del Proyecto Platform-G

## Principios Fundamentales

### I. SOLID (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion)

**Descripción en inglés para código:**
- Single Responsibility: Each class/function has one reason to change
- Open/Closed: Open for extension, closed for modification
- Liskov Substitution: Derived classes must be substitutable for base classes
- Interface Segregation: Use specific interfaces instead of general ones
- Dependency Inversion: Depend on abstractions, not concretions

**Aplicación al Proyecto:**
El código debe estar organizado en módulos especializados (Player, Enemy, Coin, LevelManager) cada uno con responsabilidad única. Las entidades del juego deben extenderse sin modificar clases base. Los managers deben inyectar dependencias para facilitar testing y cambios futuros.

---

### II. KISS (Keep It Simple, Stupid)

**Descripción en inglés para código:**
Avoid unnecessary complexity; prefer straightforward solutions over convoluted architectures.

**Aplicación al Proyecto:**
Se favorecen implementaciones directas y legibles sobre patrones complejos. Por ejemplo, usar objetos simples de Phaser antes de abstracciones innecesarias. Las funciones deben tener nombres claros que expliquen su propósito. Se evitan capas de indirección innecesarias.

---

### III. YAGNI (You Aren't Gonna Need It)

**Descripción en inglés para código:**
Do not implement features or structures "just in case"; only add what is needed now.

**Aplicación al Proyecto:**
No se implementarán sistemas de persistencia, multijugador, o gráficos avanzados hasta que estén explícitamente requeridos. Cada fase del proyecto implementa exactamente lo necesario para completar esa fase. Se evitan frameworks complejos cuando Phaser ya proporciona la funcionalidad.

---

### IV. Test-First Development (NON-NEGOTIABLE)

**Descripción en inglés para código:**
Write tests before implementation; tests define requirements; Red-Green-Refactor cycle.

**Aplicación al Proyecto:**
Para cada componente (Player movement, collision detection, coin collection), se escriben tests que definan el comportamiento esperado ANTES de implementar. Los tests aseguran que cada sistema funcione independientemente. Durante testing exhaustivo en Fase 7, se valida que todos los criterios de aceptación se cumplan.

---

### V. Simplicidad y Mantenibilidad

**Descripción en inglés para código:**
Prioritize code clarity and maintainability; well-organized structure, descriptive naming, minimal technical debt.

**Aplicación al Proyecto:**
El código está organizado en carpetas lógicas (scenes/, entities/, managers/, utils/). Las funciones no exceden 30 líneas. Los nombres de variables son descriptivos (playerVelocity, enemyPatrolDistance). Se usan comentarios para explicar lógica compleja, especialmente en colisiones y física.

---

## Restricciones Técnicas y de Estándares

### Stack Tecnológico
- **Motor:** Phaser 3.55+
- **Lenguaje:** JavaScript (ES6+)
- **Estructura:** Single-page application en HTML5
- **Assets:** Sprites PNG, audio MP3/WAV
- **Almacenamiento:** LocalStorage para puntuaciones (si se implementa)

### Estándares de Código
- **Idioma:** Código en inglés; documentación en español
- **Estilo:** JavaScript moderno (const/let, arrow functions, classes)
- **Indentación:** 2 espacios
- **Nomenclatura:** camelCase para variables/métodos, PascalCase para clases
- **Máxima complejidad:** Funciones máximo 30 líneas; clases máximo 200 líneas
- **Sin variables globales:** Excepto configuración en constants.js

### Validación de Calidad
- **Linting:** ESLint con configuración standard
- **Cobertura de tests:** Mínimo 80% para lógica crítica (colisiones, puntuación)
- **Performance:** 60 FPS consistentes; uso de memoria < 50MB
- **Accesibilidad:** Soportar controles por teclado; contraste visual mínimo WCAG AA

---

## Flujo de Trabajo y Procesos de Revisión

### Fases de Desarrollo
1. **Fase 1 (Setup):** Configuración base de proyecto y Phaser
2. **Fase 2 (Player):** Movimiento, salto, vidas
3. **Fase 3 (Coins):** Recolección y contador
4. **Fase 4 (Enemies):** Movimiento, daño, eliminación por salto
5. **Fase 5 (Levels):** Mapas de 3 niveles con progresión
6. **Fase 6 (UI):** Menús, HUD, pantallas de transición
7. **Fase 7 (Polish):** Sonidos, efectos, testing, optimización

### Criterios de Aceptación por Tarea
Cada tarea (T001-T028) define criterios explícitos. Una tarea se considera completa cuando:
- Todos los criterios de aceptación se cumplen
- El código pasa linting y tests
- No hay regresiones en funcionalidad anterior
- La documentación está actualizada

### Revisión de Código
- **Responsabilidad:** Desarrollador mantiene SOLID, KISS, YAGNI durante implementation
- **Validación:** Tests deben pasar antes de marcar tarea como completada
- **Refactoring:** Si una función excede 30 líneas, se refactoriza inmediatamente
- **Deuda técnica:** Se documenta en comments y se resuelve en siguiente fase disponible

### Testing
- **Unitarios:** Cada manager y entity tiene suite de tests
- **Integración:** Se prueban interacciones (player + platform, coin + player)
- **Exhaustivo:** Fase 7 incluye testing manual de todos los niveles, UI, edge cases
- **Regresión:** Antes de cada entrega, se ejecuta suite completa

---

## Gobernanza

### Autoridad de la Constitución
Esta constitución es **vinculante** para todas las fases del proyecto. Los principios SOLID, KISS, YAGNI, TDD y Simplicidad **NO son opcionales**. Toda decisión de arquitectura debe justificarse contra estos principios.

### Procedimiento de Enmiendas
Si una restricción o principio debe cambiar:
1. Documentar el cambio propuesto con justificación técnica
2. Registrar fecha y versión anterior
3. Actualizar este documento
4. Notificar a todos los involucrados en el proyecto
5. Re-validar tareas existentes contra nueva constitución

### Versioning
- **MAJOR:** Cambios a principios fundamentales (ej: cambiar de Phaser a Babylon.js)
- **MINOR:** Nuevas restricciones o directrices (ej: soporte para multijugador)
- **PATCH:** Clarificaciones, correcciones de ortografía, actualizaciones menores
- **Formato:** MAJOR.MINOR.PATCH (ej: 1.0.0)

### Cumplimiento
Todos los commits deben cumplir con esta constitución. Las violaciones deben ser documentadas en la tarea correspondiente con justificación clara. El proyecto no puede avanzar a siguiente fase si hay violaciones sin resolver.

---

**Versión:** 1.0.0 | **Ratificada:** 2025-11-28 | **Última Enmienda:** 2025-11-28
