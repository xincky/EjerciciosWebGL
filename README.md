# Ejercicios prácticos en WebGL

Tarea del curso de **Computación Gráfica**. Son 6 ejercicios hechos con las librerías y los ejemplos que dio el docente, sin usar otras librerías.

## Estructura del repositorio

```
EjerciciosWebGL/
├── librerias/
│   ├── weblib/        glMatrix-0.9.5, jQuery 2.1.0, webgl-utils (ejemplos del docente)
│   └── Common/        MV.js, initShaders.js, webgl-utils.js
├── ejercicio1-transformaciones/   Traslación, escala y rotación de un cubo 3D
├── ejercicio2-estirar/            Cizallamiento (shear) del cubo en cada eje
├── ejercicio3-mapeo-ambiente/     Environment map con texturas cambiadas
├── ejercicio4-mapeo-rugoso/       Bump/displacement map con texturas cambiadas
├── ejercicio5-filtros-mipmap/     Ejemplos de filtros y mipmaps (análisis)
├── ejercicio6-tablero/            Tablero de ajedrez con colores cambiados
└── capturas/                      Capturas de pantalla de cada ejercicio
```

## Cómo ejecutarlo

Los ejercicios 3 a 6 cargan imágenes y archivos, así que el navegador los bloquea si se abren con doble clic. Hay que usar un servidor local desde la carpeta del repositorio:

```
py -m http.server 8000
```

Luego se abre `http://localhost:8000/` en Chrome y se entra a la carpeta de cada ejercicio. Los ejercicios 1 y 2 también funcionan con doble clic.

---

## Ejercicio 1: Traslación, escala y rotación en 3D
**Archivo:** `ejercicio1-transformaciones/transformaciones3D.html`

Está basado en el ejemplo `4wgl3D.htm` del docente y usa glMatrix. Se dibuja un cubo de colores y con deslizadores se cambian:
- **Traslación** en X, Y, Z con `mat4.translate`
- **Escala** en X, Y, Z con `mat4.scale`
- **Rotación** en X, Y, Z con `mat4.rotate` (también se puede animar)

La matriz de modelo se arma como **M = T · R · S**.

![Ejercicio 1](capturas/ej1-transformaciones.png)

## Ejercicio 2: Estirar el objeto en cada eje (cizallamiento)
**Archivo:** `ejercicio2-estirar/estirar3D.html`

Se aplica la matriz de cizallamiento **H(θ)** del enunciado, una por cada eje:

| Eje | Ecuación | Elemento de la matriz |
|-----|----------|-----------------------|
| X | x' = x + y·cot θ | fila 0, columna 1 |
| Y | y' = y + z·cot θ | fila 1, columna 2 |
| Z | z' = z + x·cot θ | fila 2, columna 0 |

Con θ = 90° no hay deformación, porque cot 90° = 0. glMatrix guarda las matrices por columnas, por eso el elemento (fila f, columna c) está en la posición `c*4 + f`.

![Ejercicio 2 - eje X](capturas/ej2-eje-x.png)
![Ejercicio 2 - eje Y](capturas/ej2-eje-y.png)
![Ejercicio 2 - eje Z](capturas/ej2-eje-z.png)

## Ejercicio 3: Mapeo de ambiente
**Archivo:** `ejercicio3-mapeo-ambiente/webgl-environment-map.html`

Las 6 caras del cube map (`computer-history-museum`) se cambiaron por las de un parque, que están en `resources/images/parque/`.

![Ejercicio 3](capturas/ej3-mapeo-ambiente.png)

## Ejercicio 4: Mapeo rugoso
**Archivo:** `ejercicio4-mapeo-rugoso/webgl-qna-apply-a-displacement-map-and-specular-map-example-3.html`

Se cambiaron las texturas de color, relieve (bump/displacement) y especular. Las nuevas están en `resource/nuevas/`:
- Sol → esfera de **lava**
- Tierra → esfera de **ladrillos** (relieve en las juntas y mapa especular)
- Luna → otra **luna** con su relieve

**Observación:** en el shader original, `pow(dot(r, v), shiness)` puede recibir una base negativa, y en algunas tarjetas de video eso da NaN (manchas negras). Se cambió a `pow(max(dot(r, v), 0.0), shiness)`.

![Ejercicio 4](capturas/ej4-mapeo-rugoso.png)

## Ejercicio 5: Filtros y mipmap
**Archivos:** `ejercicio5-filtros-mipmap/webgl-3d-textures-mips.html` y `webgl-3d-textures-mips-tri-linear.html`

**¿Cuál es la mejor configuración para baja resolución?**

Cuando la textura se ve pequeña o lejana (minificación), lo mejor es generar mipmaps con `gl.generateMipmap()` y usar:

```js
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); // trilineal
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
```

| Filtro | Resultado |
|--------|-----------|
| `NEAREST` | Se ve pixelado y parpadea a lo lejos (aliasing) |
| `LINEAR` (sin mipmap) | Suave de cerca, pero con ruido de lejos |
| `NEAREST_MIPMAP_NEAREST` / `LINEAR_MIPMAP_NEAREST` / `NEAREST_MIPMAP_LINEAR` | Mejoran, pero se notan cortes entre niveles |
| **`LINEAR_MIPMAP_LINEAR`** | **La más suave: interpola los píxeles y también los niveles de mipmap** |

En WebGL 1, para usar mipmaps la textura debe tener tamaño potencia de 2. Si no lo es, solo se puede usar `LINEAR` con `CLAMP_TO_EDGE` (ver los ejemplos `good-npot` y `bad-npot`).

![Ejercicio 5 - mips](capturas/ej5-mips.png)
![Ejercicio 5 - trilineal](capturas/ej5-trilinear-a.png)

## Ejercicio 6: Colores del tablero de ajedrez
**Archivo:** `ejercicio6-tablero/HTML/tablero.html` (los cambios están en `ejercicio6-tablero/MontaMalha.js`)

Los colores, que antes estaban repetidos en el código, se pusieron en 3 variables al inicio de `MontaMalha.js`:

| Parte | Antes | Después |
|-------|-------|---------|
| Borde | madera `[0.67, 0.46, 0.31]` | gris `[0.35, 0.35, 0.42]` |
| Casilla oscura | marrón `[0.42, 0.32, 0.17]` | azul `[0.20, 0.40, 0.70]` |
| Casilla clara | crema `[0.93, 0.89, 0.76]` | blanco azulado `[0.92, 0.95, 1.00]` |

![Ejercicio 6 - antes](capturas/ej6-antes.png)
![Ejercicio 6 - después](capturas/ej6-despues.png)

---

## Créditos de las texturas
- Cube map del parque (ejercicio 3): Emil Persson ("Humus"), http://www.humus.name. Se permite su uso no comercial dando crédito al autor (ver `LEEME-licencia.txt`).
- Texturas de ladrillo, lava y luna (ejercicio 4): tomadas de los ejemplos del repositorio three.js (`examples/textures`).
- Todos los demás archivos y librerías son los ejemplos proporcionados por el docente.
