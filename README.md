# Veterinaria Animal House

Proyecto preparado con Next.js para abrirse en IntelliJ IDEA, guardarse en GitHub y desplegarse en Vercel.

## Abrirlo en IntelliJ

1. Descomprime el ZIP.
2. En IntelliJ IDEA selecciona **File > Open** y abre la carpeta `animal-house`.
3. Abre la terminal integrada y ejecuta:

```bash
npm install
npm run dev
```

4. Visita `http://localhost:3000` en tu navegador.

## Subirlo a GitHub

```bash
git init
git add .
git commit -m "Página de Veterinaria Animal House"
git branch -M main
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```

## Publicarlo en Vercel

1. En Vercel crea un proyecto nuevo e importa el repositorio de GitHub.
2. Vercel detectará automáticamente Next.js.
3. Conserva los comandos predeterminados y selecciona **Deploy**.

Opcionalmente, agrega en Vercel la variable `NEXT_PUBLIC_SITE_URL` con el dominio definitivo para que las etiquetas sociales y el sitemap usen esa dirección.

## Comandos

- `npm run dev`: inicia el sitio localmente.
- `npm run build`: comprueba que la versión de producción compile.
- `npm run start`: abre localmente la versión compilada.
- `npm run lint`: revisa el código.
