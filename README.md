# Registro Civil de Mascotas

Proyecto de evaluación desarrollado con Node.js + Express + HBS, con persistencia en archivo JSON y frontend que consume la API con Axios.

## Stack utilizado
- Node.js
- Express
- HBS (Handlebars)
- Nodemon
- HTML/CSS/JavaScript
- Axios (CDN en frontend)

## Requisitos
- Node.js 18+ (recomendado 20+)
- npm

## Instalación
```bash
npm install
```

## Ejecución
Modo desarrollo:
```bash
npm run dev
```

Modo normal:
```bash
npm start
```

Abrir en navegador:
`http://localhost:3000`

## Estructura del proyecto
```text
final-m6/
├─ data/
│  └─ mascotas.json
├─ public/
│  ├─ css/
│  │  └─ estilos.css
│  └─ js/
│     └─ app.js
├─ src/
│  └─ servidor.js
├─ views/
│  └─ inicio.hbs
├─ package.json
└─ README.md
```

## Endpoints de la API
Base URL: `http://localhost:3000`

- `GET /mascotas`
  - Retorna todas las mascotas.

- `GET /mascotas?nombre=Firulais`
  - Retorna una mascota por nombre.

- `GET /mascotas?rut=12.345.678-9`
  - Retorna todas las mascotas asociadas a un RUT.

- `POST /mascotas`
  - Crea una mascota.
  - Body JSON:
  ```json
  {
    "nombre": "Firulais",
    "rut": "12.345.678-9"
  }
  ```

- `DELETE /mascotas?nombre=Firulais`
  - Elimina una mascota por nombre.

- `DELETE /mascotas?rut=12.345.678-9`
  - Elimina todas las mascotas de un RUT.

## Funcionalidades de la interfaz
- Registrar mascota.
- Buscar por nombre.
- Buscar por RUT.
- Eliminar por nombre.
- Eliminar por RUT.
- Listado y actualización de mascotas.
- Validación de RUT en:
  - Registro de mascota.
  - Búsqueda por RUT.
- Modo claro/oscuro con:
  - Íconos de Material Symbols.
  - Tema oscuro por defecto.
  - Persistencia de preferencia en `localStorage`.

## Manejo de errores
- Backend:
  - Validaciones básicas de entrada.
  - Respuestas con códigos HTTP (`400`, `404`, `500`).
  - Middleware para rutas no encontradas.

- Frontend:
  - Captura de errores de Axios.
  - Mensajes de error visibles al usuario.

