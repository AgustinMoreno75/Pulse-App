# PULSE

Landing page de demo para una startup de salud enfocada en triage inteligente, acceso medico rapido y presentacion visual para competencia.

## Stack

- Next.js 16
- React 19
- Tailwind CSS v4
- Framer Motion

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Validacion

```bash
npm run lint
npm run build
```

## Deploy rapido en Vercel

No requiere servicios externos, base de datos ni variables de entorno.

### Opcion 1: desde GitHub

1. Subir el proyecto a un repositorio.
2. Entrar a Vercel e importar el repositorio.
3. Vercel detecta Next.js automaticamente.
4. Dejar los valores por defecto y desplegar.

### Opcion 2: desde CLI

```bash
npm i -g vercel
vercel
vercel --prod
```

## Nota tecnica

- Runtime recomendado: Node.js 20.9 o superior.
- El proyecto esta pensado como demo visual frontend-only.
