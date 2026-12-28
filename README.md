# UNI+

Plataforma de cursos en línea con lecciones, exámenes, minijuegos y seguimiento del progreso. Los módulos son economía, finanzas, creatividad, salud, desarrollo y tecnología.

## Tecnologías

Next.js 15, React 19, MongoDB (Mongoose), JWT y Phaser para los juegos.

## Configuración

Crea `uniplus/.env.local` con estas variables:

- `MONGODB_URI`: conexión a MongoDB
- `JWT_SECRET`: clave para firmar las sesiones

## Uso

Requiere Node.js 20 o superior.

```bash
cd uniplus
npm install
npm run dev
```

Abre http://localhost:3000. Para producción: `npm run build` y `npm start`.
