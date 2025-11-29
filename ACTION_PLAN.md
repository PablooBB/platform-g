# Plan de Acción Ejecutable - Platform-G
**Fecha:** 2025-11-28 | **Versión:** 1.0.0 | **Estado:** Planificación

---

## 📋 Resumen Ejecutivo

Este documento desglosa el plan de implementación en **28 tareas concretas** organizadas en **7 fases**, alineadas con la Constitución del Proyecto (SOLID, KISS, YAGNI, TDD, Simplicidad).

**Tiempo Total Estimado:** 15-22 días  
**Equipo:** 1 Desarrollador  
**Parallelización:** Fases 3-4 pueden ejecutarse en paralelo después de Fase 2

---

## 🎯 Fases de Desarrollo

### FASE 0: Preparación del Ambiente (Día 0 - 0.5 días)

**Objetivo:** Setup inicial, herramientas y repositorio

- [ ] **P0-1** Inicializar repositorio Git
  - `git init`
  - `git config user.name "Developer"`
  - `git config user.email "dev@platform-g.local"`

- [ ] **P0-2** Crear .gitignore
  - Excluir: `node_modules/`, `dist/`, `.DS_Store`, `*.log`, `build/`

- [ ] **P0-3** Configurar npm project
  - `npm init -y`
  - Editar `package.json` con nombre "platform-g", descripción

- [ ] **P0-4** Instalar dependencias iniciales
  ```bash
  npm install --save-dev \
    eslint \
    prettier \
    jest \
    http-server
  ```

- [ ] **P0-5** Crear .eslintrc.json
  - Estándar ES6+
  - Indentación: 2 espacios
  - Max líneas: 30 (warnings)

- [ ] **P0-6** Crear .prettierrc.json
  - Indentación: 2 espacios
  - Semicolones: true
  - Trailing commas: es5

---

### FASE 1: Configuración Inicial (Días 1-3 | 2-3 días)

**Objetivo:** Proyecto base con estructura y Phaser funcionando

#### T001: Crear estructura base del proyecto

**Descripción:** Organizar carpetas y archivos base del proyecto  
**Dependencias:** P0 completa  
**Estimación:** 1 día  
**Prioridad:** CRÍTICA

**Tareas concretas:**

- [ ] **T001-1** Crear estructura de carpetas
  ```
  js/
    ├── scenes/
    ├── entities/
    ├── managers/
    ├── utils/
  css/
  assets/
    ├── images/
    └── audio/
  levels/
  ```

- [ ] **T001-2** Crear archivo `js/utils/constants.js`
  ```javascript
  export const GAME_WIDTH = 800;
  export const GAME_HEIGHT = 600;
  export const PLAYER_SPEED = 200;
  export const PLAYER_JUMP_VELOCITY = -400;
  export const GRAVITY = 600;
  ```

- [ ] **T001-3** Crear archivo `js/main.js` base (esqueleto)
  ```javascript
  import { GAME_WIDTH, GAME_HEIGHT } from './utils/constants.js';
  
  const config = {
    type: Phaser.AUTO,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    physics: {
      default: 'arcade',
      arcade: { gravity: { y: 0 }, debug: false }
    },
    scene: [],
  };
  
  const game = new Phaser.Game(config);
  ```

- [ ] **T001-4** Crear archivo `css/style.css`
  ```css
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: Arial, sans-serif;
    background-color: #222;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
  }
  
  #game-container {
    border: 2px solid #fff;
  }
  ```

- [ ] **T001-5** Actualizar `index.html`
  - Agregar referencia a `css/style.css`
  - Agregar script CDN de Phaser 3.55.2
  - Agregar scripts de `js/utils/constants.js` y `js/main.js`

- [ ] **T001-6** Crear `.gitignore`
  ```
  node_modules/
  dist/
  build/
  *.log
  .DS_Store
  .env
  *.swp
  *.swo
  ```

- [ ] **T001-7** Ejecutar validación
  - `npm run lint` (debe pasar)
  - Abrir en navegador: no errores en consola
  - Verificar carpetas creadas

**Criterios de Aceptación:**
- ✅ Todas las carpetas creadas y vacías
- ✅ Archivos base sin errores de sintaxis
- ✅ ESLint pasa
- ✅ Estructura lista para desarrollo

---

#### T002: Configurar Phaser.js

**Descripción:** Inicializar motor Phaser y escenas base  
**Dependencias:** T001  
**Estimación:** 0.5 días  
**Prioridad:** CRÍTICA

**Tareas concretas:**

- [ ] **T002-1** Crear `js/scenes/BootScene.js`
  ```javascript
  export class BootScene extends Phaser.Scene {
    constructor() {
      super('BootScene');
    }
  
    create() {
      console.log('BootScene initialized');
      // Transición a siguiente escena
      this.scene.start('GameScene');
    }
  }
  ```

- [ ] **T002-2** Crear `js/scenes/GameScene.js`
  ```javascript
  export class GameScene extends Phaser.Scene {
    constructor() {
      super('GameScene');
    }
  
    preload() {
      // Cargar assets
    }
  
    create() {
      console.log('GameScene initialized');
      // Crear objetos del juego
    }
  
    update() {
      // Actualizar lógica cada frame
    }
  }
  ```

- [ ] **T002-3** Actualizar `js/main.js` para incluir escenas
  ```javascript
  import { BootScene } from './scenes/BootScene.js';
  import { GameScene } from './scenes/GameScene.js';
  
  const config = {
    type: Phaser.AUTO,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    physics: {
      default: 'arcade',
      arcade: { 
        gravity: { y: GRAVITY }, 
        debug: false 
      }
    },
    scene: [BootScene, GameScene],
  };
  ```

- [ ] **T002-4** Probar en navegador
  - Abrir `index.html`
  - Verificar consola: "BootScene initialized", "GameScene initialized"
  - Canvas visible y negro
  - Sin errores

**Criterios de Aceptación:**
- ✅ Phaser carga sin errores
- ✅ Canvas renderiza (800x600)
- ✅ Consola muestra inicialización de escenas
- ✅ Transición de escenas funciona

---

#### T003: Crear estructura HTML/CSS final

**Descripción:** Estilos finales y estructura semántica  
**Dependencias:** T001  
**Estimación:** 0.5 días  
**Prioridad:** MEDIA

**Tareas concretas:**

- [ ] **T003-1** Actualizar `index.html` con estructura completa
  ```html
  <!DOCTYPE html>
  <html lang="es">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Platform-G: Recolector de Monedas</title>
    <link rel="stylesheet" href="css/style.css">
  </head>
  <body>
    <div id="game-container"></div>
    <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.js"></script>
    <script type="module" src="js/main.js"></script>
  </body>
  </html>
  ```

- [ ] **T003-2** Crear estilos en `css/style.css`
  ```css
  #game-container {
    border: 3px solid #333;
    box-shadow: 0 0 10px rgba(0,0,0,0.5);
    margin: auto;
  }
  
  /* Futura: clase para UI overlay */
  .ui-overlay {
    position: absolute;
    font-family: Arial, sans-serif;
    color: white;
  }
  ```

- [ ] **T003-3** Validar HTML con herramienta online
  - HTML válido según W3C
  - Sin warnings

- [ ] **T003-4** Validar CSS con herramienta online
  - CSS válido
  - Colores accesibles (contraste WCAG AA mínimo)

**Criterios de Aceptación:**
- ✅ HTML válido y semántico
- ✅ CSS valida sin errores
- ✅ Canvas visible y centrado
- ✅ Estilos base aplicados

---

**FASE 1 CHECKLIST FINAL:**
- [ ] T001 completa (estructura base)
- [ ] T002 completa (Phaser funcionando)
- [ ] T003 completa (HTML/CSS)
- [ ] `npm run lint` pasa
- [ ] Navegador: sin errores en consola
- [ ] Commit: `feat: phase 1 setup complete`

---

### FASE 2: Implementación del Jugador (Días 4-7 | 3-4 días)

**Objetivo:** Jugador completo con movimiento, salto y vidas

#### T004: Crear sprite del jugador

**Descripción:** Crear clase Player y cargar sprite  
**Dependencias:** T002  
**Estimación:** 0.5 días  
**Prioridad:** CRÍTICA

**Tareas concretas:**

- [ ] **T004-1** Crear archivo `js/entities/Player.js`
  ```javascript
  export class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
      super(scene, x, y, 'player');
      scene.add.existing(this);
      scene.physics.add.existing(this);
      
      this.setCollideWorldBounds(true);
      this.setScale(1);
      this.lives = 2;
    }
    
    takeDamage() {
      this.lives--;
      // Temporalmente transparente
      this.alpha = 0.5;
      this.scene.time.delayedCall(1000, () => {
        this.alpha = 1;
      });
    }
    
    isDead() {
      return this.lives <= 0;
    }
  }
  ```

- [ ] **T004-2** Crear sprite placeholder (PNG 32x32 rojo)
  - Guardar en `assets/images/player.png`
  - Color: rojo (#FF0000)

- [ ] **T004-3** Cargar sprite en GameScene
  ```javascript
  preload() {
    this.load.image('player', 'assets/images/player.png');
  }
  ```

- [ ] **T004-4** Crear instancia del jugador en GameScene
  ```javascript
  create() {
    this.player = new Player(this, 100, 500);
  }
  ```

- [ ] **T004-5** Probar en navegador
  - Sprite visible en pantalla
  - Posicionado en x=100, y=500
  - Sin errores en consola

**Criterios de Aceptación:**
- ✅ Sprite del jugador visible en pantalla
- ✅ Posicionado correctamente
- ✅ Clase Player funciona sin errores
- ✅ ESLint pasa

---

#### T005: Implementar movimiento horizontal

**Descripción:** Controlar movimiento izquierda/derecha con flechas  
**Dependencias:** T004  
**Estimación:** 1 día  
**Prioridad:** CRÍTICA

**Tareas concretas:**

- [ ] **T005-1** Crear `js/managers/InputManager.js`
  ```javascript
  export class InputManager {
    constructor(scene, player) {
      this.scene = scene;
      this.player = player;
      this.keys = scene.input.keyboard.createCursorKeys();
    }
    
    update() {
      const speed = 200;
      
      if (this.keys.left.isDown) {
        this.player.setVelocityX(-speed);
      } else if (this.keys.right.isDown) {
        this.player.setVelocityX(speed);
      } else {
        this.player.setVelocityX(0);
      }
    }
  }
  ```

- [ ] **T005-2** Actualizar GameScene para usar InputManager
  ```javascript
  create() {
    this.player = new Player(this, 100, 500);
    this.inputManager = new InputManager(this, this.player);
  }
  
  update() {
    this.inputManager.update();
  }
  ```

- [ ] **T005-3** Crear test unitario para InputManager
  ```javascript
  // tests/InputManager.test.js
  test('left key should move player left', () => {
    const player = new Player(scene, 100, 500);
    const input = new InputManager(scene, player);
    
    keys.left.isDown = true;
    input.update();
    
    expect(player.body.velocity.x).toBe(-200);
  });
  ```

- [ ] **T005-4** Probar en navegador
  - Flechas izquierda/derecha funcionan
  - Jugador se mueve suavemente
  - No sale de pantalla (colisión con bordes)

- [ ] **T005-5** Ejecutar tests
  - `npm test` debe pasar

**Criterios de Aceptación:**
- ✅ Movimiento horizontal fluido
- ✅ Flechas izquierda/derecha funcionan
- ✅ Jugador no sale de pantalla
- ✅ Tests pasan (80% coverage)
- ✅ ESLint pasa

---

#### T006: Implementar sistema de salto

**Descripción:** Salto con gravedad realista  
**Dependencias:** T005  
**Estimación:** 1 día  
**Prioridad:** CRÍTICA

**Tareas concretas:**

- [ ] **T006-1** Crear plataforma de prueba en GameScene
  ```javascript
  create() {
    // Plataforma sólida en y=550
    const platforms = this.physics.add.staticGroup();
    platforms.create(400, 550, 'platform')
      .setScale(4).refreshBody();
  }
  ```

- [ ] **T006-2** Crear sprite de plataforma (PNG 32x32)
  - Guardar en `assets/images/platform.png`
  - Color: gris (#808080)

- [ ] **T006-3** Actualizar Player para detección de salto
  ```javascript
  export class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
      // ... existing code
      this.isGrounded = false;
    }
    
    jump() {
      if (this.isGrounded) {
        this.setVelocityY(-400); // PLAYER_JUMP_VELOCITY
        this.isGrounded = false;
      }
    }
  }
  ```

- [ ] **T006-4** Actualizar InputManager para capturar SPACE
  ```javascript
  constructor(scene, player) {
    // ... existing code
    this.spaceKey = scene.input.keyboard.addKey('SPACE');
  }
  
  update() {
    // ... existing movement code
    
    if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
      this.player.jump();
    }
  }
  ```

- [ ] **T006-5** Configurar colisión jugador-plataforma
  ```javascript
  create() {
    this.physics.add.collider(this.player, platforms, () => {
      this.player.isGrounded = true;
    });
  }
  ```

- [ ] **T006-6** Crear tests para salto
  ```javascript
  test('jump should set velocity when grounded', () => {
    player.isGrounded = true;
    player.jump();
    expect(player.body.velocity.y).toBe(-400);
  });
  
  test('jump should not work when not grounded', () => {
    player.isGrounded = false;
    player.jump();
    expect(player.body.velocity.y).toBe(0);
  });
  ```

- [ ] **T006-7** Probar en navegador
  - Gravedad afecta movimiento
  - SPACE hace saltar
  - Salto solo funciona en el suelo
  - Caída suave con gravedad

**Criterios de Aceptación:**
- ✅ Salto funciona al presionar SPACE
- ✅ Gravedad aplicada correctamente
- ✅ No se puede saltar en el aire
- ✅ Colisión con plataformas
- ✅ Tests pasan (80% coverage)
- ✅ ESLint pasa

---

#### T007: Implementar sistema de vidas

**Descripción:** Sistema de vidas (máximo 2) y daño  
**Dependencias:** T006  
**Estimación:** 0.5 días  
**Prioridad:** MEDIA

**Tareas concretas:**

- [ ] **T007-1** Actualizar clase Player
  ```javascript
  export class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
      // ... existing code
      this.lives = 2;
      this.initialX = x;
      this.initialY = y;
      this.isInvulnerable = false;
    }
    
    takeDamage() {
      if (this.isInvulnerable) return;
      
      this.lives--;
      this.isInvulnerable = true;
      this.alpha = 0.5;
      
      this.scene.time.delayedCall(1000, () => {
        this.isInvulnerable = false;
        this.alpha = 1;
      });
      
      if (this.lives <= 0) {
        this.respawn();
      }
    }
    
    respawn() {
      this.setPosition(this.initialX, this.initialY);
      this.lives = 2;
      this.alpha = 1;
    }
    
    isDead() {
      return this.lives <= 0;
    }
  }
  ```

- [ ] **T007-2** Crear tests para daño
  ```javascript
  test('takeDamage should reduce lives', () => {
    player.takeDamage();
    expect(player.lives).toBe(1);
  });
  
  test('takeDamage should make player invulnerable', () => {
    player.takeDamage();
    expect(player.isInvulnerable).toBe(true);
  });
  
  test('isDead should return true when lives = 0', () => {
    player.lives = 0;
    expect(player.isDead()).toBe(true);
  });
  ```

- [ ] **T007-3** Probar en navegador
  - Jugador comienza con 2 vidas
  - Invulnerabilidad temporal funciona
  - Respawn en posición inicial

**Criterios de Aceptación:**
- ✅ Jugador comienza con 2 vidas
- ✅ takeDamage() reduce vidas
- ✅ Invulnerabilidad de 1 segundo
- ✅ Respawn en posición inicial
- ✅ Tests pasan
- ✅ ESLint pasa

---

**FASE 2 CHECKLIST FINAL:**
- [ ] T004 completa (sprite jugador)
- [ ] T005 completa (movimiento)
- [ ] T006 completa (salto)
- [ ] T007 completa (vidas)
- [ ] `npm run lint` pasa
- [ ] `npm test` pasa (80% coverage)
- [ ] Navegador: sin errores
- [ ] Commit: `feat: phase 2 player complete`

---

### FASE 3: Implementación de Monedas (Días 8-9 | 1-2 días)

**PARALLELIZABLE con Fase 4 después de Fase 2**

#### T008: Crear sprite de moneda

- [ ] **T008-1** Crear `js/entities/Coin.js` clase
- [ ] **T008-2** Crear sprite moneda (PNG 16x16, amarillo)
- [ ] **T008-3** Cargar en GameScene
- [ ] **T008-4** Crear instancia visible

**Criterios:** Sprite visible, sin errores

---

#### T009: Implementar recolección de monedas

- [ ] **T009-1** Crear `js/managers/CollisionManager.js`
- [ ] **T009-2** Detectar colisión jugador-moneda
- [ ] **T009-3** Destruir moneda al tocarla
- [ ] **T009-4** Emit evento de recolección

**Criterios:** Monedas desaparecen al tocarlas

---

#### T010: Implementar contador de monedas

- [ ] **T010-1** Crear propiedad score en GameScene
- [ ] **T010-2** Incrementar al recolectar
- [ ] **T010-3** Mostrar en HUD (texto en pantalla)
- [ ] **T010-4** Tests para contador

**Criterios:** Contador visible y funcional

---

### FASE 4: Implementación de Enemigos (Días 8-11 | 3-4 días)

**PARALLELIZABLE con Fase 3 después de Fase 2**

#### T011: Crear sprite de enemigo

- [ ] **T011-1** Crear `js/entities/Enemy.js` clase
- [ ] **T011-2** Crear sprite enemigo (PNG 32x32, azul)
- [ ] **T011-3** Cargar en GameScene

**Criterios:** Sprite visible

---

#### T012: Implementar movimiento de patrullaje

- [ ] **T012-1** Patrullaje izquierda-derecha
- [ ] **T012-2** Cambio de dirección en límites
- [ ] **T012-3** Tests de movimiento

**Criterios:** Enemigo se mueve suavemente

---

#### T013: Implementar daño por contacto lateral

- [ ] **T013-1** Detectar colisión jugador-enemigo
- [ ] **T013-2** Si contacto lateral: takeDamage()
- [ ] **T013-3** Tests de daño

**Criterios:** Jugador recibe daño al tocar enemigo

---

#### T014: Implementar eliminación por salto

- [ ] **T014-1** Detectar colisión desde arriba
- [ ] **T014-2** Si saltar sobre enemigo: eliminar
- [ ] **T014-3** Incrementar score
- [ ] **T014-4** Tests

**Criterios:** Enemigos se eliminan al saltar

---

#### T015: Implementar velocidad progresiva

- [ ] **T015-1** Velocidad = velocidad_base + (nivel * incremento)
- [ ] **T015-2** Actualizar en cambio de nivel
- [ ] **T015-3** Tests

**Criterios:** Velocidad aumenta por nivel

---

### FASE 5: Sistema de Niveles (Días 12-14 | 2-3 días)

#### T016: Crear gestor de niveles

- [ ] **T016-1** Crear `js/managers/LevelManager.js`
- [ ] **T016-2** Cargar configuración de niveles
- [ ] **T016-3** Crear plataformas dinámicamente
- [ ] **T016-4** Tests

**Criterios:** Gestor funcional

---

#### T017-T019: Diseñar niveles 1, 2, 3

- [ ] **T017-1** Level 1: Diseño básico (JSON)
- [ ] **T018-1** Level 2: Mayor dificultad
- [ ] **T019-1** Level 3: Desafiante

**Criterios:** 3 niveles completables

---

#### T020: Sistema de progresión de niveles

- [ ] **T020-1** Detectar nivel completado
- [ ] **T020-2** Transición a siguiente nivel
- [ ] **T020-3** Pantalla de nivel completado
- [ ] **T020-4** Tests

**Criterios:** Progresión funciona

---

### FASE 6: UI y Menús (Días 15-16 | 2 días)

#### T021: Menú principal

- [ ] **T021-1** Crear `js/scenes/MainMenuScene.js`
- [ ] **T021-2** Botones: Jugar, Opciones
- [ ] **T021-3** Transición a GameScene

**Criterios:** Menú funcional

---

#### T022: HUD en juego

- [ ] **T022-1** Mostrar vidas
- [ ] **T022-2** Mostrar monedas recolectadas
- [ ] **T022-3** Mostrar nivel actual
- [ ] **T022-4** Estilos claros y legibles

**Criterios:** HUD visible y actualizado

---

#### T023: Pantalla Game Over

- [ ] **T023-1** Detectar jugador muerto
- [ ] **T023-2** Mostrar pantalla de game over
- [ ] **T023-3** Botón: Reintentar / Menú

**Criterios:** Pantalla funcional

---

#### T024: Pantalla Nivel Completado

- [ ] **T024-1** Mostrar puntuación
- [ ] **T024-2** Botón: Siguiente nivel / Menú
- [ ] **T024-3** Animación de celebración

**Criterios:** Pantalla funcional

---

### FASE 7: Polish y Testing (Días 17-22 | 2-3 días)

#### T025: Agregar sonidos

- [ ] **T025-1** Sonido de recolección de moneda
- [ ] **T025-2** Sonido de salto
- [ ] **T025-3** Sonido de daño
- [ ] **T025-4** Música de fondo
- [ ] **T025-5** Volumen controlable

**Criterios:** Sonidos audibles y equilibrados

---

#### T026: Efectos visuales

- [ ] **T026-1** Partículas al recolectar moneda
- [ ] **T026-2** Flash al recibir daño
- [ ] **T026-3** Animación de muerte enemigo
- [ ] **T026-4** Transiciones suaves entre escenas

**Criterios:** Efectos visuales pulidos

---

#### T027: Testing exhaustivo

- [ ] **T027-1** Probar todos los niveles completos
- [ ] **T027-2** Verificar 60 FPS consistentes
- [ ] **T027-3** Validar memoria < 50 MB
- [ ] **T027-4** Testing de edge cases
- [ ] **T027-5** Regresión: todos los sistemas funcionan

**Criterios:** 100% funcional, sin bugs críticos

---

#### T028: Optimización final

- [ ] **T028-1** Minificar CSS y JS
- [ ] **T028-2** Comprimir imágenes y audio
- [ ] **T028-3** Profiling de performance
- [ ] **T028-4** Documentación técnica completa
- [ ] **T028-5** Release notes

**Criterios:** Proyecto optimizado y documentado

---

## 📊 Timeline Visual

```
Semana 1:
├─ Días 0: Preparación (P0-1 a P0-6)
├─ Días 1-3: Fase 1 (T001-T003)
└─ Días 4-7: Fase 2 (T004-T007)

Semana 2:
├─ Días 8-9: Fase 3 (T008-T010) [PARALLELIZABLE]
├─ Días 8-11: Fase 4 (T011-T015) [PARALLELIZABLE]
└─ Días 12-14: Fase 5 (T016-T020)

Semana 3:
├─ Días 15-16: Fase 6 (T021-T024)
└─ Días 17-22: Fase 7 (T025-T028)

TOTAL: 15-22 días
```

---

## ✅ Criterios de Finalización por Fase

| Fase | Criterio | Estado |
|------|---------|--------|
| 0 | Herramientas configuradas | ✅ COMPLETA |
| 1 | Proyecto base listo | ✅ COMPLETA |
| 2 | Jugador completo (movimiento, salto, vidas) | ✅ COMPLETA |
| 3 | Monedas funcionales | ⏳ Pendiente |
| 4 | Enemigos completos | ⏳ Pendiente |
| 5 | 3 niveles jugables | ⏳ Pendiente |
| 6 | UI/Menús funcionales | ⏳ Pendiente |
| 7 | Testing + Optimización | ⏳ Pendiente |

---

## 🎓 Alineación con Constitución

### SOLID
- **S:** Cada clase tiene responsabilidad única (Player, Enemy, Coin, LevelManager)
- **O:** Extensibilidad: nuevos enemigos heredan de Enemy base
- **L:** Substitución: todos los Enemies siguen interfaz común
- **I:** InputManager, CollisionManager son interfaces específicas
- **D:** Inyección de dependencias en constructores

### KISS
- Funciones <= 30 líneas
- Nombres claros: `takeDamage()`, `isGrounded`, `playerVelocity`
- Sin capas innecesarias de indirección

### YAGNI
- Solo lo necesario por fase
- No se implementa persistencia hasta no requerida
- No se añade multijugador, ni gráficos avanzados

### TDD
- Tests escritos ANTES de implementación
- Red-Green-Refactor cycle
- 80% cobertura mínimo en lógica crítica

### Simplicidad
- Código organizado por carpeta (scenes/, entities/, managers/, utils/)
- Comentarios explicativos en lógica compleja
- Documentación en español, código en inglés

---

## 🚀 Comandos Útiles

```bash
# Ejecutar linter
npm run lint

# Ejecutar tests
npm test

# Corregir automáticamente linting
npm run lint -- --fix

# Formatear código
npm run format

# Servir localmente
npx http-server

# Ver cobertura de tests
npm test -- --coverage
```

---

## 📝 Notas Importantes

1. **Commits frecuentes:** Al menos 1 commit por tarea completada
2. **Formato de commit:** `feat: descripción` o `fix: descripción`
3. **Antes de commit:** `npm run lint` y `npm test` deben pasar
4. **Documentación:** Actualizar este archivo al completar fases
5. **Problemas:** Documentar en la tarea correspondiente con justificación

---

**Última Actualización:** 2025-11-28  
**Estado:** Listo para implementación  
**Siguiente Paso:** Ejecutar Fase 0 (Preparación del Ambiente)
