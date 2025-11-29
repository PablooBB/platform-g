# Juego 2D de Plataformas - Recolector de Monedas

## 📋 Descripción

Un juego web 2D de plataformas donde el jugador debe recolectar todas las monedas de cada nivel evitando enemigos y saltando sobre plataformas. El jugador tiene 2 vidas y debe completar niveles progresivamente más difíciles.

## 🎮 Características

- **Mecánica de Recolección**: Recoge todas las monedas para completar el nivel
- **Enemigos Dinámicos**: Enemigos que se mueven y pueden ser eliminados saltando sobre ellos
- **Sistema de Vidas**: 2 vidas por juego
- **Progresión de Dificultad**: Cada nivel es más desafiante con enemigos más rápidos
- **3 Niveles Jugables**: Desde fácil hasta difícil
- **Controles Simples**: Flechas para moverse, espacio para saltar

## 🕹️ Controles

| Tecla | Acción |
|-------|--------|
| **←** Flecha Izquierda | Moverse a la izquierda |
| **→** Flecha Derecha | Moverse a la derecha |
| **Espacio** | Saltar |

## 🎯 Objetivos del Jugador

1. **Recolectar Monedas**: Obtén todas las monedas del nivel
2. **Evitar Enemigos**: No dejes que los enemigos te toquen lateralmente
3. **Eliminar Enemigos**: Salta sobre enemigos para eliminarlos
4. **Completar Niveles**: Termina los 3 niveles disponibles
5. **Mantener Vidas**: No pierdas ambas vidas

## 📊 Mecánicas de Juego

### Sistema de Daño
- El jugador comienza con **2 vidas**
- Al contacto lateral con un enemigo: **-1 vida**
- Al llegar a 0 vidas: **Game Over**
- Al saltar sobre un enemigo: **Enemigo eliminado**

### Progresión de Niveles

#### Nivel 1 (Fácil)
- 5 monedas para recolectar
- 2 enemigos
- Velocidad de enemigos: 80 px/s
- Dificultad: ⭐ Introducción

#### Nivel 2 (Medio)
- 8 monedas para recolectar
- 3 enemigos
- Velocidad de enemigos: 100 px/s
- Dificultad: ⭐⭐ Desafiante

#### Nivel 3 (Difícil)
- 10 monedas para recolectar
- 4 enemigos
- Velocidad de enemigos: 120 px/s
- Dificultad: ⭐⭐⭐ Muy Desafiante

## 🛠️ Tecnologías

- **Lenguaje**: JavaScript
- **Motor de Juegos**: Phaser 3.55+
- **Plataforma**: HTML5 Canvas
- **Navegadores Soportados**: Chrome, Firefox, Safari, Edge (modernos)

## 📦 Instalación y Ejecución

### Opción 1: Abrir directamente
1. Descarga los archivos
2. Abre `index.html` en tu navegador
3. ¡A jugar!

### Opción 2: Con servidor local
```bash
# Navega a la carpeta del proyecto
cd platform-g

# Inicia un servidor (si tienes Python)
python -m http.server 8000

# O si tienes Node.js con http-server
npx http-server

# Abre en tu navegador
http://localhost:8000
```

## 📁 Estructura del Proyecto

```
platform-g/
├── index.html              # Archivo principal HTML
├── css/
│   └── style.css          # Estilos del juego
├── js/
│   ├── main.js            # Punto de entrada
│   ├── scenes/            # Escenas del juego
│   │   ├── BootScene.js
│   │   ├── MainMenuScene.js
│   │   ├── GameScene.js
│   │   └── GameOverScene.js
│   ├── entities/          # Entidades del juego
│   │   ├── Player.js
│   │   ├── Enemy.js
│   │   ├── Coin.js
│   │   └── Platform.js
│   ├── managers/          # Gestores
│   │   ├── LevelManager.js
│   │   ├── InputManager.js
│   │   └── CollisionManager.js
│   └── utils/             # Utilidades
│       ├── constants.js
│       └── helpers.js
├── assets/                # Recursos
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
├── levels/                # Configuración de niveles
│   ├── level1.json
│   ├── level2.json
│   └── level3.json
└── README.md             # Este archivo
```

## 🎓 Cómo Jugar - Guía Rápida

1. **Inicia el Juego**: Desde el menú principal, haz clic en "Jugar"
2. **Nivel 1**: Recolecta las 5 monedas evitando los 2 enemigos
3. **Consejos**:
   - Planifica tu ruta antes de moverte
   - Salta sobre enemigos para eliminarlos (no los toques lateralmente)
   - Ten cuidado con las plataformas estrechas
4. **Victoria**: Recolecta todas las monedas → Siguiente nivel
5. **Derrota**: 2 contactos con enemigos → Game Over

## 🐛 Bugs Conocidos

- Ninguno reportado (en versión estable)

## 🚀 Mejoras Futuras

- [ ] Sistema de puntuación
- [ ] Leaderboard local
- [ ] Más niveles
- [ ] Movimiento de plataformas
- [ ] Power-ups
- [ ] Diferentes tipos de enemigos
- [ ] Modo infinito
- [ ] Guardado de progreso

## 📝 Créditos

Desarrollado como ejercicio de programación de juegos 2D.

**Especificación**: 2025-11-29  
**Última Actualización**: 2025-11-29  
**Versión**: 1.0

## 📄 Licencia

Este proyecto está disponible bajo la licencia MIT.

---

## Documentación Adicional

- **[Especificación Completa](spec.md)**: Requisitos técnicos y funcionales
- **[Plan de Implementación](plan.md)**: Arquitectura y diseño del sistema
- **[Lista de Tareas](tasks.md)**: Desglose de tareas de desarrollo

---

**¿Necesitas ayuda?** Consulta los archivos de documentación o revisa el código comentado.

¡Que disfrutes del juego! 🎮
