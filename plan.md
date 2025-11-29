# Plan de Implementación: Juego 2D de Plataformas

## 1. Fases de Desarrollo

### Fase 1: Configuración Inicial (2-3 días)
- Crear estructura de proyecto
- Configurar Phaser.js
- Crear estructura HTML/CSS base
- Configurar sistema de escenas

### Fase 2: Implementación del Jugador (3-4 días)
- Crear sprite del jugador
- Implementar movimiento horizontal
- Implementar sistema de salto con gravedad
- Implementar detección de colisiones con plataformas
- Crear sistema de vidas y daño

### Fase 3: Implementación de Monedas (1-2 días)
- Crear sprite de moneda
- Implementar lógica de recolección
- Implementar contador de monedas
- Crear efectos visuales de recolección

### Fase 4: Implementación de Enemigos (3-4 días)
- Crear sprite de enemigo
- Implementar movimiento patrón
- Implementar detección de daño lateral
- Implementar eliminación por salto
- Implementar aumento de velocidad por nivel

### Fase 5: Sistema de Niveles (2-3 días)
- Crear mapas de plataformas para 3 niveles
- Implementar progresión de niveles
- Implementar sistema de dificultad progresiva
- Crear pantalla de nivel completado

### Fase 6: UI y Menús (2 días)
- Crear menú principal
- Crear HUD en juego (vidas, monedas, nivel)
- Crear pantalla de game over
- Crear pantalla de pausa

### Fase 7: Polish y Testing (2-3 días)
- Ajustar balanceo del juego
- Agregar sonidos y música
- Realizar testing exhaustivo
- Optimizar rendimiento

**Tiempo Total Estimado: 15-22 días**

---

## 2. Arquitectura del Proyecto

```
platform-g/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── scenes/
│   │   ├── BootScene.js
│   │   ├── MainMenuScene.js
│   │   ├── GameScene.js
│   │   ├── LevelCompleteScene.js
│   │   └── GameOverScene.js
│   ├── entities/
│   │   ├── Player.js
│   │   ├── Enemy.js
│   │   ├── Coin.js
│   │   └── Platform.js
│   ├── managers/
│   │   ├── LevelManager.js
│   │   ├── InputManager.js
│   │   └── CollisionManager.js
│   └── utils/
│       ├── constants.js
│       └── helpers.js
├── assets/
│   ├── images/
│   │   ├── player.png
│   │   ├── enemy.png
│   │   ├── coin.png
│   │   └── platform.png
│   └── audio/
│       ├── bgm.mp3
│       ├── coin_collect.mp3
│       ├── enemy_defeated.mp3
│       └── jump.mp3
└── levels/
    ├── level1.json
    ├── level2.json
    └── level3.json
```

---

## 3. Componentes Clave

### 3.1 Gestor de Niveles
**Responsabilidades:**
- Cargar configuración de nivel
- Crear plataformas
- Posicionar monedas
- Spawnear enemigos
- Calcular velocidad de enemigos

**Métodos:**
- `loadLevel(levelNumber)`
- `createPlatforms()`
- `createCoins()`
- `createEnemies()`
- `getEnemySpeed()`

### 3.2 Sistema de Colisiones
**Responsabilidades:**
- Detectar colisión jugador-plataforma
- Detectar colisión enemigos-plataforma (terreno)
- Detectar colisión monedas-plataforma (terreno)
- Detectar colisión jugador-moneda (trigger)
- Detectar colisión jugador-enemigo (trigger)
- Determinar tipo de colisión y prioridad

**Métodos:**
- `checkPlayerPlatformCollision()`
- `checkEnemyTerrainCollision()` ← NUEVO
- `checkCoinTerrainCollision()` ← NUEVO
- `checkPlayerCoinCollision()`
- `checkPlayerEnemyCollision()`
- `isCollidingFromAbove()`

### 3.3 Gestor de Entrada
**Responsabilidades:**
- Capturar input del teclado
- Enviar comandos al jugador

**Métodos:**
- `handleLeftKey()`
- `handleRightKey()`
- `handleJumpKey()`

### 3.4 Objeto Jugador
**Responsabilidades:**
- Moverse según input
- Mantener física de salto
- Gestionar estado de vidas
- Renderizarse

**Métodos:**
- `moveLeft()`
- `moveRight()`
- `jump()`
- `takeDamage()`
- `isDead()`

---

## 4. Flujo de Datos

```
Input (Teclado)
  ↓
InputManager
  ↓
Player (actualiza posición/estado)
  ↓
Phaser Physics Engine
  ↓
CollisionManager (detecta colisiones con prioridad)
  ├─ ¿Moneda-Terreno? → Posicionar moneda sobre plataforma
  ├─ ¿Enemigo-Terreno? → Posicionar enemigo sobre plataforma
  ├─ ¿Moneda-Jugador? → Recolectar → HUD
  ├─ ¿Enemigo desde arriba? → Eliminar enemigo
  ├─ ¿Enemigo lateral? → Daño → HUD
  └─ ¿Jugador-Plataforma? → Sobre plataforma
  ↓
LevelManager (verifica condiciones de victoria)
  ├─ ¿Todas monedas? → Nivel completado
  └─ ¿Vidas = 0? → Game over
  ↓
Renderizar escena
```

---

## 5. Sistema de Eventos

| Evento | Trigeador | Efecto |
|--------|-----------|--------|
| `coinCollected` | Jugador toca moneda | Suma puntos, actualiza HUD |
| `enemyDefeated` | Jugador salta sobre enemigo | Elimina enemigo |
| `playerDamaged` | Jugador choca enemigo | Reduce vidas, efecto visual |
| `levelComplete` | Todas monedas recolectadas | Pantalla de victoria |
| `gameOver` | Vidas = 0 | Pantalla de game over |
| `levelTransition` | Victoria de nivel | Carga siguiente nivel |

---

## 6. Especificaciones de Física

### Gravedad
- Valor: 600 píxeles/segundo²

### Velocidad del Jugador
- Horizontal: 150 píxeles/segundo
- Salto inicial: 300 píxeles/segundo (upward)

### Velocidad de Enemigos
- Nivel 1: 80 píxeles/segundo
- Nivel 2: 100 píxeles/segundo
- Nivel 3: 120 píxeles/segundo
- Incremento posterior: +20 píxeles/segundo por nivel

---

## 7. Casos de Uso por Componente

### Escena de Juego Principal
1. Inicializar nivel
2. Spawnear jugador en posición inicial
3. Loop principal:
   - Procesar input
   - Actualizar física
   - Detectar colisiones
   - Actualizar HUD
   - Renderizar

### Gestión de Daño
1. Detectar colisión jugador-enemigo
2. Verificar tipo de colisión
3. Si es lateral: aplicar daño
4. Reproducir efecto de daño
5. Verificar game over

### Recolección de Moneda
1. Detectar contacto
2. Eliminar moneda del nivel
3. Incrementar contador
4. Reproducir efecto de recolección
5. Verificar victoria de nivel

---

## 8. Dependencias

### Librerías Principales
- **Phaser 3.55+**: Motor de juegos 2D
- **HTML5 Canvas**: Renderización gráfica

### Herramientas de Desarrollo
- **Node.js**: Runtime JavaScript
- **npm**: Gestor de paquetes
- **Webpack** (opcional): Bundler

---

## 9. Criterios de Aceptación por Fase

### Fase 1
- [ ] Proyecto configurado y ejecutable
- [ ] Estructura de carpetas creada
- [ ] Phaser inicializado correctamente

### Fase 2
- [ ] Jugador se mueve con flechas
- [ ] Salto funciona correctamente
- [ ] Colisión con plataformas activa

### Fase 3
- [ ] Monedas se recolectan
- [ ] Contador actualiza correctamente

### Fase 4
- [ ] Enemigos se mueven
- [ ] Daño se aplica correctamente
- [ ] Enemigos se eliminan al saltar

### Fase 5
- [ ] 3 niveles funcionales
- [ ] Dificultad aumenta
- [ ] Progresión correcta

### Fase 6
- [ ] Menú funcional
- [ ] HUD muestra información
- [ ] Game over y victoria funcionan

### Fase 7
- [ ] Sin bugs críticos
- [ ] Rendimiento óptimo
- [ ] Juego balanceado

---

**Versión:** 1.0
**Última Actualización:** 2025-11-29
**Estado:** Aprobado para Implementación
