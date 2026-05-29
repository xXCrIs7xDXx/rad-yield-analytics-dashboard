# 🚀 DEPLOYMENT GUIDE - RadYield Analytics

Guía completa para descargar, instalar y desplegar tu dashboard RadYield Analytics.

---

## 📋 PRE-REQUISITOS

Antes de comenzar, verifica que tengas:

- ✅ Node.js 18+ instalado
- ✅ npm o pnpm instalado
- ✅ Git instalado (opcional, para clonar)
- ✅ Terminal/Command Prompt disponible

---

## 🔽 PASO 1: DESCARGAR EL PROYECTO

### Opción A: Desde v0.app (RECOMENDADO)

1. En v0.app, haz clic en el botón **"Publish"** o **"Download ZIP"** (arriba a la derecha)
2. Selecciona **"Download as ZIP"**
3. Extrae el archivo en tu carpeta deseada
4. Abre terminal en esa carpeta

### Opción B: Desde GitHub

```bash
git clone https://github.com/tu-usuario/radyield-analytics.git
cd radyield-analytics
```

### Opción C: Usando shadcn CLI

```bash
npx shadcn-svelte init -d radyield-analytics
cd radyield-analytics
```

---

## 📦 PASO 2: INSTALAR DEPENDENCIAS

### Con pnpm (RECOMENDADO - más rápido)

```bash
pnpm install
```

### Con npm

```bash
npm install
```

### Con yarn

```bash
yarn install
```

---

## ✅ VERIFICACIÓN: Dependencias Instaladas

Verifica que estos packages estén en `package.json`:

```json
"dependencies": {
  "next": "^16.0.0",
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "recharts": "^2.12.0",
  "lucide-react": "^0.x.x",
  "tailwindcss": "^4.x.x",
  "@radix-ui/...": "[packages]"
}
```

---

## 🚀 PASO 3: EJECUTAR LOCALMENTE

### Desarrollo (Con hot reload)

```bash
pnpm dev
# o
npm run dev
```

Verás en terminal:
```
▲ Next.js 16.0.0
- Local: http://localhost:3000
```

✅ Abre [http://localhost:3000](http://localhost:3000) en tu navegador

### Build para Producción

```bash
pnpm build
```

### Ejecutar Build (producción local)

```bash
pnpm start
```

---

## 🧪 PASO 4: VERIFICACIÓN LOCAL

Verifica que el dashboard funcione:

- [ ] Página carga completamente
- [ ] Sidebar aparece correctamente
- [ ] Gráficos se renderizan
- [ ] Dropdown de cultivos funciona
- [ ] Slider funciona
- [ ] Botón "Run Simulation" es clickeable
- [ ] Responsive: prueba en mobile (375px), tablet (768px), desktop (1920px)

---

## 🌐 PASO 5: DESPLEGAR A VERCEL (RECOMENDADO)

### Opción A: Desde v0.app (MÁS FÁCIL)

1. En v0.app, haz clic en **"Publish"** (arriba a la derecha)
2. Selecciona **"Deploy to Vercel"**
3. Autentica con tu cuenta de Vercel
4. Vercel creará automáticamente el proyecto
5. Tu app estará en vivo en: `https://tu-proyecto.vercel.app`

### Opción B: Desde GitHub + Vercel

1. Sube tu código a GitHub:
   ```bash
   git add .
   git commit -m "Initial commit: RadYield Analytics"
   git push origin main
   ```

2. Ve a [vercel.com](https://vercel.com)
3. Haz clic en "New Project"
4. Importa tu repositorio de GitHub
5. Vercel detectará automáticamente Next.js
6. Haz clic en "Deploy"
7. ¡Listo! Tu app estará en vivo

### Opción C: Deploy Manual CLI

```bash
# 1. Instala Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Sigue las instrucciones interactivas
```

---

## 🔧 PASO 6: CONFIGURACIÓN POST-DEPLOY

### Variables de Entorno (si es necesario)

Crea archivo `.env.local` en raíz:

```env
# Ejemplo (agregar según tus necesidades)
NEXT_PUBLIC_API_URL=https://api.example.com
```

En Vercel:
1. Ve a Settings → Environment Variables
2. Agrega tus variables
3. Deploy nuevamente

### Dominio Personalizado

1. En Vercel dashboard
2. Ve a Settings → Domains
3. Agrega tu dominio
4. Sigue instrucciones de DNS

---

## 📊 PASO 7: MONITOREO POST-DEPLOY

### Vercel Analytics
- Dashboard: https://vercel.com/dashboard
- Ve a tu proyecto
- Visualiza tráfico, performance, errores

### Logs en Tiempo Real
```bash
vercel logs
```

### Debugging
```bash
vercel env pull  # Traer variables de producción
pnpm dev        # Ejecutar con variables de producción
```

---

## 🚨 TROUBLESHOOTING

| Problema | Solución |
|----------|----------|
| **"Module not found"** | `pnpm install` nuevamente |
| **"Port 3000 already in use"** | `pnpm dev --port 3001` |
| **"Build fails"** | Ver logs de build en Vercel |
| **"Estilos no cargados"** | Limpia caché: `rm -rf .next` |
| **"Gráficos en blanco"** | Verifica datos en DevTools |
| **"Deploy lento"** | Optimiza imágenes, code splitting |

---

## 📝 ESTRUCTURA POST-DEPLOY

```
Proyecto Vercel
├── Production (main branch)
│   └── https://tu-proyecto.vercel.app ✅
├── Preview (pull requests)
│   └── https://[hash].tu-proyecto.vercel.app
└── Development (dev branch)
    └── Deploy automático en cada push
```

---

## 🔐 SEGURIDAD POST-DEPLOY

### Checklist de Seguridad

- [ ] No hay `.env.local` commiteado
- [ ] No hay secretos en código
- [ ] Headers de seguridad configurados
- [ ] CORS configurado correctamente
- [ ] Rate limiting activado (si hay API)
- [ ] Validación de inputs en servidor

### Agregar Headers de Seguridad

En `next.config.mjs`:

```javascript
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'X-Frame-Options',
          value: 'DENY'
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block'
        }
      ]
    }
  ]
}
```

---

## 📈 OPTIMIZACIÓN POST-DEPLOY

### Rendimiento

```bash
# Analizar bundle
pnpm build

# Ver tamaño de chunks
pnpm build --analyze
```

### Image Optimization (Next.js)

Si usas imágenes:
```tsx
import Image from 'next/image';

<Image 
  src="/images/logo.png" 
  alt="Logo"
  width={200}
  height={100}
/>
```

### Code Splitting

Los routes de Next.js se dividen automáticamente. Para componentes:

```tsx
import dynamic from 'next/dynamic';

const HeavyChart = dynamic(() => import('@/components/heavy-chart'), {
  loading: () => <p>Loading...</p>
});
```

---

## 🔄 CI/CD AUTOMATIZADO

### GitHub Actions (opcional)

Crea `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: pnpm install
      - run: pnpm build
      - run: pnpm lint (si existe)
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## 📚 RECURSOS ÚTILES

### Documentación Oficial
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Comunidad
- [Next.js Discord](https://discord.gg/bUG7V3r)
- [Vercel Community](https://github.com/vercel/next.js/discussions)

---

## ✅ CHECKLIST FINAL

Antes de declarar completo:

**Local:**
- [ ] `pnpm dev` funciona
- [ ] Responsive en 3 tamaños
- [ ] Todos los componentes funcionan
- [ ] No hay errores en consola
- [ ] Build `pnpm build` exitoso

**Deploy:**
- [ ] Desplegado en Vercel
- [ ] URL en vivo funciona
- [ ] Analytics visible
- [ ] Dominio personalizado (si aplica)
- [ ] Logs limpios

**Producción:**
- [ ] Performance aceptable
- [ ] Sin errores en Sentry/Logs
- [ ] Variables de ambiente configuradas
- [ ] Backups configurados
- [ ] Monitoreo activo

---

## 🎉 ¡LISTO PARA PRODUCCIÓN!

Tu RadYield Analytics Dashboard está completamente desplegado y listo para usar.

### Próximos Pasos:

1. **Compartir con equipo:** Envía URL a stakeholders
2. **Recopilar feedback:** ¿Qué les falta?
3. **Iterar:** Usa SUPER_PROMPT.md para nuevos cambios
4. **Escalar:** Agrega más features según necesidad

---

**Versión:** 1.0  
**Última actualización:** 28/05/2026  
**Estado:** ✅ Listo para Producción

