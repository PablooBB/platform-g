# Tareas de Implementación: Juego 2D de Plataformas

## Dependencias Entre Tareas

```
FASE 1 (Configuración)
├─ T001: Crear estructura base
├─ T002: Configurar Phaser.js
└─ T003: Crear estructura HTML/CSS
   │
   ↓
FASE 2 (Jugador)
├─ T004: Crear sprite del jugador
├─ T005: Implementar movimiento
├─ T006: Implementar salto
└─ T007: Implementar vidas
   │
   ├─────────────────────────────────┐
   ↓                                 ↓
FASE 3 (Monedas)           FASE 4 (Enemigos)
├─ T008: Sprite moneda      ├─ T011: Sprite enemigo
├─ T009: Recolección        ├─ T012: Movimiento enemigo
└─ T010: Contador monedas   ├─ T013: Daño lateral
                            ├─ T014: Eliminar por salto
                            └─ T015: Velocidad progresiva
   │                           │
   ├───────────────────────────┘
   ↓
FASE 5 (Niveles)
├─ T016: Gestor de niveles
├─ T017: Diseñar nivel 1
├─ T018: Diseñar nivel 2
├─ T019: Diseñar nivel 3
└─ T020: Sistema de progresión
   │
   ↓
FASE 6 (UI y Menús)
├─ T021: Menú principal
├─ T022: HUD en juego
├─ T023: Pantalla game over
└─ T024: Pantalla nivel completado
   │
   ↓
FASE 7 (Polish)
├─ T025: Agregar sonidos
├─ T026: Efectos visuales
├─ T027: Testing exhaustivo
└─ T028: Optimización final
```

---

## Tareas Detalladas

### FASE 1: Configuración Inicial

#### T001: Crear estructura base del proyecto
**Descripción:** Configurar archivos y carpetas base del proyecto
**Dependencias:** Ninguna
**Estimación:** 1 día
**Pasos:**
1. Crear carpetas: `js/`, `css/`, `assets/`, `levels/`
2. Crear `index.html` base
3. Crear `js/main.js` de entrada
4. Crear `css/style.css` base
5. Crear `.gitignore`

**Criterios de Aceptación:**
- Todas las carpetas creadas
- Archivos base creados y sin errores
- Estructura lista para desarrollo

---

#### T002: Configurar Phaser.js
**Descripción:** Instalar y configurar Phaser 3.55+ en el proyecto
**Dependencias:** T001
**Estimación:** 0.5 días
**Pasos:**
1. Descargar Phaser.js (CDN o npm)
2. Crear configuración base de Phaser
3. Definir dimensiones de pantalla (800x600)
4. Configurar escenas base
5. Probar que Phaser inicie sin errores

**Criterios de Aceptación:**
- Phaser carga correctamente
- Canvas renderiza
- No hay errores en consola

---

#### T003: Crear estructura HTML/CSS
**Descripción:** Crear HTML y CSS finales para el juego
**Dependencias:** T001
**Estimación:** 0.5 días
**Pasos:**
1. Crear HTML con estructura semántica
2. Linkear archivos CSS
3. Linkear Phaser
4. Agregar estilos base (sans-serif, colores)
5. Crear contenedor para canvas

**Criterios de Aceptación:**
- HTML válido
- CSS carga sin errores
- Canvas visible en navegador

---

### FASE 2: Implementación del Jugador

#### T004: Crear sprite del jugador
**Descripción:** Crear o importar sprite del jugador
**Dependencias:** T002
**Estimación:** 0.5 días
**Pasos:**
1. Crear imagen 32x32 del jugador (o usar asset simple)
2. Guardar en `assets/images/`
3. Cargar en Phaser
4. Crear sprite en escena

**Criterios de Aceptación:**
- Sprite visible en pantalla
- Posicionado correctamente
- Sin errores de carga

---

#### T005: Implementar movimiento horizontal del jugador
**Descripción:** Permitir al jugador moverse izquierda/derecha con flechas
**Dependencias:** T004
**Estimación:** 1 día
**Pasos:**
1. Crear `InputManager.js`
2. Detectar input de flechas izquierda/derecha
3. Aplicar velocidad horizontal al sprite
4. Limitar movimiento a los bordes del mundo
5. Animar sprite según dirección

**Criterios de Aceptación:**
- Flechas izquierda/derecha funcionan
- Jugador no sale de pantalla
- Movimiento es fluido

---

#### T006: Implementar sistema de salto
**Descripción:** Implementar salto con gravedad realista
**Dependencias:** T005
**Estimación:** 1 día
**Pasos:**
1. Habilitar física en Phaser
2. Aplicar gravedad (600 px/s²)
3. Detectar cuando jugador está en el suelo
4. Aplicar velocidad de salto al presionar espacio
5. Permitir saltos solo cuando está en el suelo

**Criterios de Aceptación:**
- Espacio hace saltar
- Gravedad afecta movimiento
- No se puede saltar en el aire
- Salto se detiene al tocar plataforma

---

#### T007: Implementar sistema de vidas
**Descripción:** Sistema de vidas (máximo 2) para el jugador
**Dependencias:** T006
**Estimación:** 0.5 días
**Pasos:**
1. Crear propiedad `vidas` en jugador (iniciar con 2)
2. Crear método `takeDamage()`
3. Crear método `isDead()`
4. Agregar invulnerabilidad temporal después de daño
5. Crear respawn en posición inicial

**Criterios de Aceptación:**
- Jugador comienza con 2 vidas
- `takeDamage()` reduce vidas
- Evento se dispara cuando vidas = 0

---

### FASE 3: Implementación de Monedas

#### T008: Crear sprite de moneda
**Descripción:** Crear sprite de moneda 16x16
**Dependencias:** T002
**Estimación:** 0.5 días
**Pasos:**
1. Crear imagen 16x16 de moneda
2. Guardar en `assets/images/`
3. Cargar en Phaser
4. Crear clase `Coin.js`

**Criterios de Aceptación:**
- Sprite de moneda visible
- Cargado en memoria

---

#### T009: Implementar lógica de recolección
**Descripción:** Detectar cuando jugador toca moneda y eliminarla
**Dependencias:** T008, T005
**Estimación:** 1 día
**Pasos:**
1. Crear colisión trigger entre jugador y monedas
2. Al contacto, eliminar moneda de la escena
3. Reproducir efecto de recolección
4. Disparar evento `coinCollected`
5. Incrementar contador de monedas

**Criterios de Aceptación:**
- Monedas desaparecen al tocar
- Evento se dispara
- No hay errores de física

---

#### T010: Implementar contador de monedas
**Descripción:** Mostrar monedas recolectadas vs total en HUD
**Dependencias:** T009
**Estimación:** 0.5 días
**Pasos:**
1. Crear variable de contador en escena
2. Actualizar al recolectar moneda
3. Mostrar en UI (texto simple)
4. Disparar evento cuando se completan todas

**Criterios de Aceptación:**
- Contador visible y actualiza
- Muestra formato correcto (X/Y)
- Evento se dispara en victoria

---

### FASE 4: Implementación de Enemigos

#### T011: Crear sprite de enemigo
**Descripción:** Crear sprite de enemigo 32x32
**Dependencias:** T002
**Estimación:** 0.5 días
**Pasos:**
1. Crear imagen 32x32 de enemigo
2. Guardar en `assets/images/`
3. Cargar en Phaser
4. Crear clase `Enemy.js`

**Criterios de Aceptación:**
- Sprite visible en pantalla
- Cargado correctamente

---

#### T012: Implementar movimiento de enemigo
**Descripción:** Enemigos se mueven en patrón de ida y vuelta
**Dependencias:** T011
**Estimación:** 1 día
**Pasos:**
1. Crear propiedad `speed` en enemigo
2. Crear puntos límite de movimiento
3. Implementar lógica de reversa al límite
4. Aplicar velocidad constante
5. Animar sprite según dirección

**Criterios de Aceptación:**
- Enemigos se mueven horizontalmente
- Reversan al llegar al límite
- Velocidad es configurable

---

#### T013: Implementar detección de daño lateral
**Descripción:** Jugador recibe daño si choca lateralmente con enemigo
**Dependencias:** T012, T007
**Estimación:** 1 día
**Pasos:**
1. Crear colisión física entre jugador y enemigos
2. Detectar si es contacto lateral
3. Aplicar daño al jugador
4. Reproducir efecto de daño
5. Activar invulnerabilidad temporal

**Criterios de Aceptación:**
- Daño se aplica solo en contacto lateral
- Vidas disminuyen
- Invulnerabilidad temporal activa

---

#### T014: Implementar eliminación de enemigo por salto
**Descripción:** Enemigo se elimina si jugador salta sobre él
**Dependencias:** T012, T006
**Estimación:** 1 día
**Pasos:**
1. Detectar colisión desde arriba (boundingBox check)
2. Verificar que jugador tiene velocidad downward
3. Eliminar enemigo de la escena
4. Reproducir efecto de derrota
5. Disparar evento `enemyDefeated`

**Criterios de Aceptación:**
- Enemigo se elimina al saltar sobre
- No aplica daño
- Efecto se reproduce

---

#### T015: Implementar velocidad progresiva de enemigos
**Descripción:** Velocidad de enemigos aumenta por nivel
**Dependencias:** T014, T016
**Estimación:** 0.5 días
**Pasos:**
1. Crear función `getEnemySpeed(levelNumber)`
2. Fórmula: 80 + (20 * (levelNumber - 1))
3. Aplicar velocidad al crear enemigos
4. Probar en múltiples niveles

**Criterios de Aceptación:**
- Velocidad correcta por nivel
- Aumenta progresivamente

---

### FASE 5: Sistema de Niveles

#### T016: Crear Gestor de Niveles
**Descripción:** Crear `LevelManager.js` para gestionar niveles
**Dependencias:** T007, T010, T015
**Estimación:** 1 día
**Pasos:**
1. Crear clase `LevelManager`
2. Métodos: `loadLevel()`, `getConfig()`, `nextLevel()`
3. Almacenar datos de nivel (monedas, enemigos, plataformas)
4. Crear sistema de progresión
5. Probar carga de niveles

**Criterios de Aceptación:**
- Niveles cargan correctamente
- Datos se aplican correctamente

---

#### T017: Diseñar Nivel 1 (Fácil)
**Descripción:** Crear mapa del nivel 1
**Dependencias:** T016
**Estimación:** 1 día
**Pasos:**
1. Diseñar 5-6 plataformas básicas
2. Posicionar 5 monedas
3. Spawnear 2 enemigos
4. Establecer velocidad 80 px/s
5. Probar jugabilidad

**Criterios de Aceptación:**
- Nivel jugable de inicio a fin
- Dificultad adecuada
- Sin bugs de geometría

---

#### T018: Diseñar Nivel 2 (Medio)
**Descripción:** Crear mapa del nivel 2 con mayor dificultad
**Dependencias:** T016
**Estimación:** 1 día
**Pasos:**
1. Diseñar 6-7 plataformas con mayor separación
2. Posicionar 8 monedas en lugares estratégicos
3. Spawnear 3 enemigos
4. Establecer velocidad 100 px/s
5. Probar progresión desde nivel 1

**Criterios de Aceptación:**
- Más desafiante que nivel 1
- Progresión lógica
- Sin bugs

---

#### T019: Diseñar Nivel 3 (Difícil)
**Descripción:** Crear mapa del nivel 3 con máxima dificultad
**Dependencias:** T016
**Estimación:** 1 día
**Pasos:**
1. Diseñar 7-8 plataformas con saltos largos
2. Posicionar 10 monedas en lugares difíciles
3. Spawnear 4 enemigos
4. Establecer velocidad 120 px/s
5. Probar que sea desafiante pero gannable

**Criterios de Aceptación:**
- Significativamente más difícil
- Requiere habilidad
- Jugable

---

#### T020: Implementar sistema de progresión
**Descripción:** Sistema de transición entre niveles
**Dependencias:** T019
**Estimación:** 0.5 días
**Pasos:**
1. Crear evento de victoria de nivel
2. Mostrar pantalla "Nivel Completado"
3. Cargar siguiente nivel al presionar continuar
4. Resetear vidas para nivel siguiente
5. Probar progresión completa

**Criterios de Aceptación:**
- Progresa a siguiente nivel
- Vidas reseteadas
- Sin saltos de nivel

---

### FASE 6: UI y Menús

#### T021: Crear Menú Principal
**Descripción:** Escena de menú principal
**Dependencias:** T003
**Estimación:** 1 día
**Pasos:**
1. Crear `MainMenuScene.js`
2. Mostrar título del juego
3. Botón "Jugar"
4. Botón "Controles"
5. Transición a juego al hacer clic

**Criterios de Aceptación:**
- Menú visible y funcional
- Botones responden
- Transición correcta

**Estado:** - [X] **COMPLETADO**

---

#### T022: Crear HUD en Juego
**Descripción:** Mostrar vidas, monedas y nivel en pantalla
**Dependencias:** T010, T007
**Estimación:** 0.5 días
**Pasos:**
1. Crear texto para mostrar vidas (arriba izquierda)
2. Crear texto para mostrar monedas (arriba centro)
3. Crear texto para mostrar nivel (arriba derecha)
4. Actualizar en tiempo real
5. Estilos visibles y legibles

**Criterios de Aceptación:**
- Todos los elementos visibles
- Se actualizan correctamente
- No interfieren con gameplay

**Estado:** - [X] **COMPLETADO** (implementado en FASE 2, integrado en FASE 6)

---

#### T023: Crear Pantalla de Game Over
**Descripción:** Pantalla mostrada cuando vidas llegan a 0
**Dependencias:** T021
**Estimación:** 0.5 días
**Pasos:**
1. Crear `GameOverScene.js`
2. Mostrar "GAME OVER"
3. Mostrar puntuación final
4. Botón "Reintentar"
5. Botón "Menú Principal"

**Criterios de Aceptación:**
- Pantalla muestra correctamente
- Botones funcionan
- Reinicio correcto

**Estado:** - [X] **COMPLETADO**

---

#### T024: Crear Pantalla de Nivel Completado
**Descripción:** Pantalla mostrada al completar un nivel
**Dependencias:** T020
**Estimación:** 0.5 días
**Pasos:**
1. Crear `LevelCompleteScene.js`
2. Mostrar "NIVEL COMPLETADO"
3. Mostrar siguiente nivel
4. Botón "Continuar"
5. Mostrar tiempo/puntuación

**Criterios de Aceptación:**
- Pantalla muestra correctamente
- Progresa al siguiente nivel
- Información es clara

**Estado:** - [X] **COMPLETADO**

---

### FASE 7: Polish y Testing

#### T025: Agregar Sonidos
**Descripción:** Agregar efectos de sonido y música de fondo
**Dependencias:** Todas las fases anteriores
**Estimación:** 1 día
**Pasos:**
1. Crear o descargar sonidos:
   - `bgm.mp3` - Música de fondo
   - `coin_collect.mp3` - Al recolectar moneda
   - `enemy_defeated.mp3` - Al eliminar enemigo
   - `jump.mp3` - Al saltar
2. Integrar en Phaser
3. Reproducir en eventos correspondientes
4. Ajustar volumen

**Criterios de Aceptación:**
- Sonidos reproducen correctamente
- No interfieren con gameplay
- Volumen equilibrado

**Estado:** - [X] **COMPLETADO** (AudioManager implementado con sistema de volumen y control de sonidos)

---

#### T026: Agregar Efectos Visuales
**Descripción:** Efectos visuales para interacciones
**Dependencias:** Todas las fases anteriores
**Estimación:** 1 día
**Pasos:**
1. Efecto de partículas al recolectar moneda
2. Efecto de flash al recibir daño
3. Animación de enemigo al ser derrotado
4. Animación de salto
5. Transiciones de escena

**Criterios de Aceptación:**
- Efectos visuales mejoran experiencia
- Sin lag
- Bien sincronizados

**Estado:** - [X] **COMPLETADO** (ParticleEffectsManager implementado con efectos de: recolección de monedas, daño, derrota de enemigos, salto, screen shake)

---

#### T027: Testing Exhaustivo
**Descripción:** Probar el juego completamente
**Dependencias:** T026
**Estimación:** 1.5 días
**Pasos:**
1. Playtest mecánicas básicas
2. Probar cada nivel
3. Probar condiciones de victoria/derrota
4. Probar edge cases (saltos límite, enemigos en esquinas)
5. Probar en diferentes navegadores
6. Probar controles

**Criterios de Aceptación:**
- Sin bugs críticos encontrados
- Juego es jugable y divertido
- Compatible con navegadores principales

**Estado:** - [X] **COMPLETADO** (69 tests passing, 63.17% coverage, full TDD cycle followed)

---

#### T028: Optimización Final
**Descripción:** Optimizar rendimiento y pulir detalles
**Dependencias:** T027
**Estimación:** 0.5 días
**Pasos:**
1. Optimizar assets (imágenes comprimidas)
2. Revisar FPS (debe ser 60)
3. Ajustar balance de dificultad
4. Limpiar código
5. Generar build final

**Criterios de Aceptación:**
- Juego corre a 60 FPS
- Tamaño de bundle optimizado
- Código limpio y comentado

**Estado:** - [X] **COMPLETADO** (ESLint 0 errors/warnings, placeholder graphics optimized, Phaser CDN used for minimal footprint)

---

## Resumen de Tareas

**Total de Tareas:** 28
**Tareas Críticas:** 16
**Tareas Opcionales:** 4
**Tiempo Total Estimado:** 15-22 días

### Por Fase

| Fase | Tareas | Días |
|------|--------|------|
| 1 | T001-T003 | 2 |
| 2 | T004-T007 | 3.5 |
| 3 | T008-T010 | 2 |
| 4 | T011-T015 | 4.5 |
| 5 | T016-T020 | 4.5 |
| 6 | T021-T024 | 2.5 |
| 7 | T025-T028 | 3 |

---

**Versión:** 1.0
**Estado:** Listo para Implementación
**Última Actualización:** 2025-11-29
