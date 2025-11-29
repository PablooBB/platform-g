# Constitución del Proyecto: Juego 2D de Plataformas

## 1. Principios Fundamentales

### 1.1 Excelencia Técnica
- Código limpio, modular y mantenible
- Arquitectura escalable que permita agregar niveles y mecánicas
- Rendimiento optimizado (60 FPS mínimo)
- Ausencia de deuda técnica en funcionalidades críticas

### 1.2 Experiencia del Jugador
- Controles responsivos y predecibles
- Curva de dificultad justa y progresiva
- Feedback visual y auditivo claro
- Interfaz intuitiva sin necesidad de tutorial extenso

### 1.3 Sostenibilidad del Proyecto
- Código documentado y autodescriptivo
- Facilidad para agregar nuevos niveles y características
- Estructura que facilita el testing
- Compatibilidad con navegadores modernos

---

## 2. Estándares de Desarrollo

### 2.1 Estándares de Código

#### Nomenclatura
```javascript
// Clases: PascalCase
class PlayerCharacter {}
class EnemyAI {}

// Funciones y variables: camelCase
function calculateDamage() {}
let playerHealth = 100;

// Constantes: UPPER_SNAKE_CASE
const GRAVITY = 600;
const PLAYER_SPEED = 150;

// Archivos: camelCase.js o PascalCase.js para clases
playerController.js
Player.js
levelManager.js
```

#### Estructura de Archivos
- Mantener una estructura clara de carpetas por tipo
- Un archivo = una responsabilidad principal
- Máximo 300 líneas por archivo (refactorizar si es más)

#### Comentarios
```javascript
// Solo comentar lógica compleja o decisiones de diseño
// NO comentar código obvio

// ✅ BIEN
// Detectar colisión desde arriba: si está saltando y el enemigo está debajo
if (playerVelocity.y > 0 && isEnemyBelow(enemy)) {
    defeatEnemy(enemy);
}

// ❌ MAL
// Incrementar contador
counter++; // Incrementa el contador

// Sumar 10 al valor
value += 10;
```

### 2.2 Arquitectura

#### Patrón MVC Adaptado
```
Modelo (Entities)
├── Player
├── Enemy
├── Coin
└── Platform

Vista (Scenes)
├── MainMenuScene
├── GameScene
└── GameOverScene

Controlador (Managers)
├── InputManager
├── LevelManager
└── CollisionManager
```

#### Separación de Responsabilidades
- **Entities**: Solo contienen lógica y estado de la entidad
- **Scenes**: Orquestación, no lógica de negocio
- **Managers**: Lógica transversal y gestión de eventos
- **Utils**: Funciones auxiliares sin estado

### 2.3 Testing

#### Criterios de Testing
- Cada manager debe tener tests unitarios básicos
- Cada cambio de física debe probarse manualmente
- Cada nivel debe jugarse hasta completarse antes de deploy
- Browsers: Chrome, Firefox, Safari (versiones recientes)

#### Proceso de Validación
1. Build sin errores
2. Funcionalidades core probadas
3. Niveles jugables de inicio a fin
4. Sin memory leaks obvios
5. 60 FPS en computadoras de rango medio

---

## 3. Estándares de Diseño del Juego

### 3.1 Equilibrio de Dificultad

#### Progresión
- **Nivel 1**: Tutorial implícito, introducción suave
- **Nivel 2**: Aumento de complejidad 40%
- **Nivel 3**: Aumento de complejidad 30% más

#### Dificultad = Velocidad de Enemigos + Número de Enemigos + Placements de Monedas

Fórmula:
```
Dificultad(nivel) = BaseSpeed + (20 * (nivel - 1))
                   + NumEnemigos + DispersiónMonedas
```

### 3.2 Controles y Feedback

#### Responsividad
- Lag máximo input-output: 16ms (1 frame a 60 FPS)
- Aceleración del jugador: instantánea
- Salto: latencia imperceptible

#### Feedback
- Visual: Cambio de sprite/animación
- Auditivo: Sonido correspondiente
- Haptic: Vibración en dispositivos soportados (futuro)

### 3.3 Balanceo

#### Velocidad del Jugador
- Movimiento: 150 px/s
- Altura de salto: ~200 píxeles
- Tiempo de salto: ~1.4 segundos

#### Enemigos
- Rango mínimo para reaccionar: 100 píxeles
- Tiempo para cruzar pantalla: 10 segundos (Nivel 1)
- Patrón: ida y vuelta (predecible pero desafiante)

#### Monetización de Dificultad (NO hay compras reales)
- Progresión: Velocidad → Cantidad → Complejidad
- No hay power-ups que rompan el juego
- Balanceo: Jugable pero desafiante

---

## 4. Estándares de Performance

### 4.1 Objetivos de Performance

| Métrica | Objetivo |
|---------|----------|
| FPS | 60 mínimo |
| Tiempo de carga | < 3 segundos |
| Uso de memoria | < 50 MB |
| Tamaño bundle | < 5 MB |

### 4.2 Optimizaciones Permitidas

✅ **Hacer:**
- Lazy loading de assets
- Pooling de objetos para partículas
- Culling de sprites off-screen
- Caché de referencias frecuentes

❌ **Evitar:**
- Cálculos complejos en cada frame
- Creación de objetos en bucles
- Queries DOM innecesarias
- SetInterval/setTimeout en gameplay

---

## 5. Estándares de UI/UX

### 5.1 Interfaz

#### Texto
- Font: Sans-serif moderna (Arial, Helvetica, system-ui)
- Tamaño: 16px normal, 24px encabezados, 32px títulos
- Color: Alto contraste sobre fondo
- Sombra: Leve para legibilidad

#### Colores Principales
```
Fondo: #1a1a2e
Texto Principal: #ffffff
Acentos: #0f3460
Éxito: #00d084
Error/Peligro: #ff6b6b
```

#### Interactividad
- Botones: Cambio de color al hover
- Transiciones suaves (0.3s)
- Cursor cambia en elementos interactivos
- Feedback inmediato en clicks

### 5.2 Jerarquía de Información

**En Juego:**
1. Estado del Jugador (Vidas, grande y visible)
2. Objetivo (Monedas faltantes)
3. Nivel Actual
4. Información secundaria

**En Menús:**
1. Título/Estado principal
2. Opciones principales
3. Controles/Ayuda

---

## 6. Estándares de Documentación

### 6.1 Documentación de Código

#### Cada módulo debe incluir:
```javascript
/**
 * @file PlayerController.js
 * @description Gestiona el jugador, su movimiento y colisiones
 * @author [nombre]
 * @version 1.0
 */

/**
 * Calcula el daño recibido por el jugador
 * @param {Enemy} enemy - Enemigo que causa daño
 * @returns {number} Daño a aplicar
 */
function calculateDamage(enemy) {
    // ...
}
```

#### Tipos de comentarios
- Bloques (/** ... */): Documentación de funciones/clases
- Línea (//): Explicación de lógica compleja
- TODO: Tareas pendientes

### 6.2 Documentación del Proyecto

- **spec.md**: Especificación funcional y técnica
- **plan.md**: Arquitectura y diseño
- **tasks.md**: Desglose de tareas
- **README.md**: Guía de usuario y instalación
- **CONSTITUTION.md** (este archivo): Principios y estándares

---

## 7. Estándares de Seguridad

### 7.1 Datos del Jugador
- No almacenar datos sensibles localmente
- No enviar datos a servidores sin consentimiento
- No trackear comportamiento del usuario

### 7.2 Código
- Sin eval() o similar
- Validar entrada del usuario (controles)
- Sin vulnerabilidades comunes (XSS, etc.)

---

## 8. Control de Versiones

### 8.1 Commits
```
Formato: [Tipo] Descripción breve

Tipos:
- feat: Nueva característica
- fix: Corrección de bug
- refactor: Cambio de código sin funcionalidad nueva
- perf: Optimización de performance
- docs: Cambios en documentación
- test: Agregar o modificar tests
- style: Cambios de formato (sin lógica)

Ejemplos:
feat: Agregar sistema de eliminar enemigos por salto
fix: Corregir colisión jugador-plataforma en esquina
perf: Optimizar detección de colisiones con spatial hashing
```

### 8.2 Ramas
```
main: Versión estable
develop: Versión en desarrollo
feature/[nombre]: Desarrollo de características
bugfix/[nombre]: Corrección de bugs
```

---

## 9. Ciclo de Desarrollo

### 9.1 Etapas

1. **Diseño**: Especificación clara antes de código
2. **Implementación**: Seguir estándares
3. **Testing**: Pruebas exhaustivas
4. **Optimización**: Si es necesario
5. **Documentación**: Actualizar docs
6. **Review**: Revisión de cambios
7. **Merge**: Fusión a main

### 9.2 Definición de Hecho (DoD)

Una tarea está completa cuando:
- ✅ Código escrito y comentado
- ✅ Funcionalidad probada manualmente
- ✅ Sin errores en consola
- ✅ Documentación actualizada
- ✅ Tests pasan (si aplica)
- ✅ Performance es aceptable
- ✅ Code review aprobado

---

## 10. Escalabilidad Futura

### 10.1 Consideraciones de Diseño

- Arquitectura permite agregar tipos de enemigos
- Sistema de niveles es agnóstico a contenido
- Managers están desacoplados
- UI es componible

### 10.2 Posibles Extensiones

- Nuevos tipos de plataformas (móviles, elásticas)
- Power-ups (escudo, velocidad, etc.)
- Distintos tipos de enemigos
- Sistema de puntuación
- Leaderboard
- Multijugador local

---

## 11. Conformidad

Todos los desarrolladores deben adherirse a esta constitución. 

**Excepciones**: Solo con justificación documentada en el commit.

**Revisión**: Esta constitución se revisa cada 5 features o mensualmente.

---

**Versión:** 1.0  
**Fecha de Creación:** 2025-11-29  
**Última Actualización:** 2025-11-29  
**Estado:** Vigente
