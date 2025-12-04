# Especificación de Proyecto: Juego 2D de Plataformas

## 1. Descripción General

**Nombre del Proyecto:** Juego 2D de Plataformas - Recolector de Monedas

**Objetivo:** Crear un juego 2D de estilo plataformas donde el jugador recolecta monedas, evita y elimina enemigos, y completa niveles con dificultad progresiva.

**Versión:** 1.0

---

## 2. Requisitos Funcionales

### 2.1 Mecánicas del Jugador

| Requisito | Descripción |
|-----------|-------------|
| RF-001 | El jugador debe poder moverse a izquierda y derecha usando las teclas de flecha |
| RF-002 | El jugador debe poder saltar usando la barra espaciadora |
| RF-003 | El jugador debe poder navegar sobre plataformas estáticas |
| RF-004 | El jugador debe ser eliminado tras recibir 2 daños (game over) |
| RF-005 | El jugador debe poder eliminar enemigos saltando sobre ellos desde arriba |

### 2.2 Mecánicas de Monedas

| Requisito | Descripción |
|-----------|-------------|
| RF-010 | Las monedas deben estar distribuidas en distintas plataformas del nivel |
| RF-011 | El jugador debe recolectar todas las monedas para completar el nivel |
| RF-012 | Al recolectar una moneda, debe desaparecer del mapa |
| RF-013 | Debe mostrarse el contador de monedas recolectadas vs. total |
| RF-014 | Las monedas deben detectar colisión con el terreno (plataformas) |
| RF-015 | Las monedas se mantienen sobre las plataformas estáticas y sobre el piso |

### 2.3 Mecánicas de Enemigos

| Requisito | Descripción |
|-----------|-------------|
| RF-020 | Los enemigos deben moverse continuamente en patrones predefinidos |
| RF-021 | Si el jugador choca lateralmente con un enemigo, recibe 1 daño |
| RF-022 | Si el jugador salta sobre un enemigo, el enemigo debe ser eliminado |
| RF-023 | El enemigo no causa daño si el jugador salta sobre él correctamente |
| RF-024 | La velocidad de los enemigos aumenta con cada nivel |
| RF-025 | Los enemigos deben detectar colisión con el terreno (plataformas) |
| RF-026 | Los enemigos se mantienen sobre plataformas estáticas y piso |

### 2.4 Sistema de Niveles

| Requisito | Descripción |
|-----------|-------------|
| RF-030 | Cada nivel debe tener un diseño de plataformas único |
| RF-031 | Cada nivel debe contener un conjunto de monedas |
| RF-032 | Cada nivel debe contener enemigos con velocidad progresiva |
| RF-033 | Al completar un nivel, el jugador avanza al siguiente |
| RF-034 | La dificultad aumenta incrementando la velocidad de enemigos en cada nivel |

### 2.5 Sistema de Vidas y Daño

| Requisito | Descripción |
|-----------|-------------|
| RF-040 | El jugador comienza con 2 vidas |
| RF-041 | Recibir daño reduce la cantidad de vidas en 1 |
| RF-042 | Al llegar a 0 vidas, el juego termina (game over) |
| RF-043 | Debe mostrarse el contador de vidas actual |

### 2.6 Interfaz de Usuario

| Requisito | Descripción |
|-----------|-------------|
| RF-050 | Debe mostrarse el contador de monedas (recolectadas / total) |
| RF-051 | Debe mostrarse el contador de vidas actual |
| RF-052 | Debe mostrarse el número de nivel actual |
| RF-053 | Debe existir pantalla de game over al perder todas las vidas |
| RF-054 | Debe existir pantalla de nivel completado al recolectar todas las monedas |

---

## 3. Requisitos No Funcionales

| Requisito | Descripción |
|-----------|-------------|
| RNF-001 | El juego debe ejecutarse a 60 FPS |
| RNF-002 | La detección de colisiones debe ser precisa en todas las entidades (jugador, enemigos, monedas, plataformas) |
| RNF-003 | El código debe ser modular y escalable |
| RNF-004 | Debe funcionar en navegadores modernos (Chrome, Firefox, Safari, Edge) |
| RNF-005 | Las monedas y enemigos deben detectar colisión con terreno de forma consistente |
---

## 3.1 Correcciones y Clarificaciones de Diseño

- Detección de suelo del jugador: Se establece mediante `collider` con plataformas y verificación continua en `worldstep`, priorizando `blocked.down` sobre `touching.down` para mayor estabilidad.
- Monedas: Cuerpos físicos estáticos y agrupadas en `staticGroup` para evitar caída y garantizar compatibilidad con el sistema Arcade; recolección marca estado `collected`, deshabilita el cuerpo y destruye con leve retraso.
- Enemigos: Patrullan dentro de límites de plataforma con margen de 16px en cada borde; movimiento horizontal sólo cuando están en suelo; al ser saltados, deshabilitan su cuerpo y se destruyen con un retraso breve para evitar errores durante `worldstep`.
- Posicionamiento relativo de niveles: Validación de separación mínima entre monedas y enemigos (≥50px), auto-expansión de plataformas con enemigos a ≥120px de ancho, y conversión a coordenadas absolutas incluyendo límites de plataforma para enemigos.
- Menú Inicio: Botón “JUGAR” con debounce, estado deshabilitado durante transición, enfoque del canvas y habilitación de teclado antes de iniciar `GameScene`; transiciones protegidas con `try/catch`.

---

---

## 4. Especificación Técnica

### 4.1 Plataforma de Desarrollo

- **Motor:** Canvas 2D / Phaser.js (recomendado)
- **Lenguaje:** JavaScript / TypeScript
- **Plataforma:** Web (HTML5)

### 4.2 Entidades del Juego

#### 4.2.1 Jugador
- Tamaño: 32x32 píxeles (aproximado)
- Velocidad de movimiento: 150 píxeles/segundo
- Altura de salto: variable según gravedad
- Estados: Parado, Moviendo, Saltando, Muerto

#### 4.2.2 Monedas
- Tamaño: 16x16 píxeles
- Efecto visual: Rotación continua
- Tipo de colisión: Trigger (no física) con el jugador
- **Tipo de colisión con terreno**: Física (detecta y se posiciona sobre plataformas)
- **Comportamiento**: Al caer, detecta colisión con plataformas y se posiciona sobre ellas
- **No afecta**: No interfiere con movimiento de enemigos ni otras monedas

#### 4.2.3 Enemigos
- Tamaño: 32x32 píxeles
- Velocidad inicial (Nivel 1): 80 píxeles/segundo
- Incremento de velocidad por nivel: +20 píxeles/segundo
- Tipos de movimiento: Patrón de ida y vuelta
- Rango de detección: Píxel perfecto
- **Tipo de colisión con terreno**: Física (detecta y se posiciona sobre plataformas)
- **Comportamiento**: Al caer, detecta colisión con plataformas y se posiciona sobre ellas
- **Afecta a**: Movimiento horizontal continuo sobre el terreno detectado

#### 4.2.4 Plataformas
- Tamaños variables
- Física: Sólidas para el jugador, enemigos y monedas
- Tipo de colisión: Física
- Se generan en lugares alcanzables para el jugador, sea desde el piso en su nivel mas bajo o desde otras plataformas cercanas que permitan alcanzarlas con la distancia de 1 salto como maximo.

### 4.3 Sistema de Detección de Colisiones

#### Tipos de Colisiones

**Colisiones Físicas (afectan movimiento)**:
- Jugador ↔ Plataformas: Soporta al jugador
- Enemigos ↔ Plataformas: **Detectan terreno, se mantienen sobre él**
- Monedas ↔ Plataformas: **Detectan terreno, se posicionan sobre él**

**Colisiones Trigger (no afectan movimiento)**:
- Jugador ↔ Monedas: Recolección (desaparece moneda)
- Jugador ↔ Enemigos (lateral): Aplicar daño
- Jugador ↔ Enemigos (salto desde arriba): Eliminar enemigo

#### Especificaciones de Detección

**Monedas con Terreno**:
- Detectan colisión con todas las plataformas
- Se posicionan sobre la plataforma al contacto
- Gravedad aplicada hasta detectar colisión
- No rebotan (se quedan estáticas una vez en terreno)
- Colisión detectada con precisión de píxel

**Enemigos con Terreno**:
- Detectan colisión con todas las plataformas
- Se posicionan sobre la plataforma al contacto
- Gravedad aplicada hasta detectar colisión
- Continúan movimiento horizontal sobre terreno detectado
- Patrón de ida y vuelta respeta límites de plataforma

**Prioridad de Colisiones**:
1. Terreno (Plataformas) - Primero
2. Trigger (Monedas, Daño) - Segundo
3. Salida de pantalla - Tercero

### 4.4 Sistema de Controles

| Control | Acción |
|---------|--------|
| Flecha Izquierda | Mover jugador a la izquierda |
| Flecha Derecha | Mover jugador a la derecha |
| Barra Espaciadora | Saltar |

---

## 5. Progresión de Niveles

### Nivel 1
- Dificultad: Fácil
- Velocidad de enemigos: 80 px/s
- Cantidad de monedas: 5
- Cantidad de enemigos: 2

### Nivel 2
- Dificultad: Media
- Velocidad de enemigos: 100 px/s
- Cantidad de monedas: 8
- Cantidad de enemigos: 3

### Nivel 3
- Dificultad: Difícil
- Velocidad de enemigos: 120 px/s
- Cantidad de monedas: 10
- Cantidad de enemigos: 4

### Niveles Posteriores
- Incremento: +20 px/s de velocidad
- Incremento: +2-3 monedas adicionales
- Incremento: +1 enemigo adicional

---

## 6. Flujo del Juego

```
Inicio
  ↓
Menú Principal
  ↓
Cargar Nivel 1
  ↓
┌─ Jugando Nivel
│   ├─ ¿Todas las monedas recolectadas?
│   │   └─ Sí → Pantalla de Nivel Completado → Siguiente Nivel
│   │   └─ No → Continuar jugando
│   └─ ¿Vidas = 0?
│       └─ Sí → Pantalla de Game Over → Menú Principal
│       └─ No → Continuar jugando
│
└─ Fin de Juego
```

---

## 7. Casos de Uso Principal

### Caso de Uso 1: Recolectar Moneda
**Precondición:** Jugador está en el mismo nivel que una moneda
**Acciones:**
1. Jugador se mueve hacia la moneda
2. Jugador entra en colisión con la moneda
3. Moneda desaparece
4. Contador de monedas aumenta en 1

### Caso de Uso 2: Eliminar Enemigo Saltando
**Precondición:** Enemigo está en el nivel, jugador está saltando
**Acciones:**
1. Jugador salta sobre un enemigo
2. Sistema detecta colisión desde arriba
3. Enemigo desaparece
4. Jugador continúa saltando

### Caso de Uso 3: Recibir Daño de Enemigo
**Precondición:** Jugador tiene vidas > 0, enemigo en el nivel
**Acciones:**
1. Jugador choca lateralmente con enemigo
2. Sistema detecta daño
3. Vidas disminuyen en 1
4. Si vidas > 0: Jugador respawned
5. Si vidas = 0: Pantalla de Game Over

---

## 8. Aceptación y Criterios

| Criterio | Condición |
|----------|-----------|
| AC-001 | El jugador puede moverse sin problemas con las flechas del teclado |
| AC-002 | El jugador puede saltar con la barra espaciadora |
| AC-003 | Las monedas se recolectan al contacto |
| AC-004 | Los enemigos se mueven correctamente a la velocidad especificada |
| AC-005 | El daño se aplica correctamente al choque lateral |
| AC-006 | Los enemigos se eliminan al saltar sobre ellos |
| AC-007 | El juego termina cuando vidas llegan a 0 |
| AC-008 | El nivel se completa cuando todas las monedas se recolectan |
| AC-009 | La dificultad aumenta correctamente en cada nuevo nivel |
| AC-010 | La UI se actualiza correctamente con vidas, monedas y nivel |

---

## 9. Restricciones

- No debe haber fondos lejanos parallax (para simplificar)
- Los niveles deben caber en una pantalla visible sin scroll
- Máximo 5 enemigos por nivel
- Máximo 15 monedas por nivel

---

## 10. Entregables

1. ✅ Código fuente del juego
2. ✅ Documento de especificación (este archivo)
3. ✅ Archivo HTML ejecutable
4. ✅ README con instrucciones de juego
5. ✅ Diseño de niveles documentado

---

**Fecha de Creación:** 2025-11-29
**Última Actualización:** 2025-11-29
**Estado:** Especificación Aprobada
