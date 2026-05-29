# RadYield Analytics Dashboard

Dashboard profesional B2B para simulación y análisis biotecnológico agrícola. Sistema de irradiación y reducción de patógenos en cultivos.

## 🎯 Descripción General

**RadYield Analytics** es una plataforma enterprise de análisis científico que permite:
- Simular parámetros de irradiación en diferentes cultivos
- Visualizar datos complejos en 3D y 2D
- Monitorear cumplimiento regulatorio (FDA, Codex)
- Gestionar restricciones de dosis y validación de cultivos

**Tech Stack:**
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Recharts (visualización de datos)
- Radix UI / shadcn/ui (componentes accesibles)
- Lucide React (iconos)

---

## 📁 Estructura del Proyecto

```
/app
  └── page.tsx                 # Punto de entrada - renderiza RadYieldDashboard
  └── layout.tsx               # Layout raíz con metadatos y fuentes

/components
  └── radyield-dashboard.tsx   # Componente principal del dashboard
  └── ui/                      # Componentes shadcn/ui pre-instalados
    ├── button.tsx
    ├── card.tsx
    ├── dropdown-menu.tsx
    ├── select.tsx
    ├── slider.tsx
    └── [otros componentes]

/lib
  └── utils.ts                 # Funciones utilitarias (cn para clases)

/public
  └── [assets estáticos]

globals.css                     # Estilos globales + tokens de diseño
next.config.mjs                 # Configuración de Next.js
tsconfig.json                   # Configuración de TypeScript
tailwind.config.ts              # Configuración de Tailwind v4
postcss.config.mjs              # Configuración de PostCSS
package.json                    # Dependencias del proyecto
```

---

## 🎨 Sistema de Diseño

### Paleta de Colores

```
PRIMARY:
- Deep Slate: #0F172A (fondo sidebar, elementos principales)
- Emerald Green: #10B981 (botones de acción, success)

NEUTRALS:
- White: #FFFFFF (fondos claros, texto)
- Gray: #E5E7EB, #F3F4F6 (bordes, fondos secundarios)
- Dark Gray: #6B7280, #9CA3AF (texto secundario)

ACCENT:
- Red: #EF4444 (alertas críticas, errores)
- Teal: #14B8A6 (gráficos, líneas de datos)
- Emerald: #059669 (checkmarks, success)
```

### Fuentes

- **Headings**: Geist (already configured)
- **Body**: Geist (already configured)
- **Mono**: Geist Mono (para datos técnicos si es necesario)

### Tokens de Diseño (en globals.css)

```css
--background: #FFFFFF
--foreground: #0F172A
--muted: #E5E7EB
--muted-foreground: #6B7280
--border: #E5E7EB
--primary: #10B981
--primary-foreground: #FFFFFF
--destructive: #EF4444
```

---

## 🏗️ Arquitectura de Componentes

### Componente Principal: `radyield-dashboard.tsx`

**Estructura:**
```
RadYieldDashboard (contenedor principal)
├── Sidebar
│   ├── Logo/Branding
│   ├── NavMenu (Dashboard, Simulation Lab, Analytics, Reports, Settings)
│   ├── User Profile
│   └── Settings
│
├── MainContent (flex 1 / grid principal)
│   ├── TopBar
│   │   ├── Simulation Status
│   │   ├── Current Project
│   │   └── Recent Compliance Check
│   │
│   ├── ContentGrid (3 columnas)
│   │   ├── LeftPanel: Scientific Parameters
│   │   │   ├── Target Crop (Dropdown Select)
│   │   │   ├── Applied Dose (Slider)
│   │   │   └── Run Simulation (Button)
│   │   │
│   │   ├── CenterPanel: Data Visualization
│   │   │   ├── Dose-Effect Interpolation (Recharts)
│   │   │   └── Microbial Reduction (Recharts)
│   │   │
│   │   └── RightPanel: Compliance Alerts
│   │       ├── FDA Safety Limits (Card)
│   │       └── Critical Constraint (Alert)
```

### Componentes Reutilizables Disponibles

**shadcn/ui Components** (ya instalados):
- `Button` - botones de acción
- `Card` - contenedores de contenido
- `Select` - dropdowns de selección
- `Slider` - sliders interactivos
- `Alert` - alertas y notificaciones
- `DropdownMenu` - menús desplegables

**Acceso:**
```tsx
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Select } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Alert } from '@/components/ui/alert';
```

---

## 📊 Datos y Visualización

### Datos de Cultivos

```typescript
const CROPS = [
  { id: 'potato', label: 'Potato', icon: '🥔' },
  { id: 'strawberry', label: 'Strawberry', icon: '🍓' },
  { id: 'wheat', label: 'Wheat', icon: '🌾' },
  { id: 'tomato', label: 'Tomato', icon: '🍅' },
  // ... más cultivos
];
```

### Gráficos Recharts

**Dose-Effect Interpolation:**
- Tipo: LineChart + ComposedChart (3D simulado)
- Líneas por bacteria: E. coli O157:H7, Salmonella spp., etc.
- XAxis: Applied Dose (kGy)
- YAxis: Log Reduction (millones)

**Microbial Reduction over Time:**
- Tipo: AreaChart
- Áreas apiladas: diferentes patógenos
- XAxis: Días
- YAxis: Norma Value Retention (%)

### Estado del Componente

```typescript
const [selectedCrop, setSelectedCrop] = useState('potato');
const [appliedDose, setAppliedDose] = useState(0.5);
const [isSimulating, setIsSimulating] = useState(false);
```

---

## 🔧 Patrones Comunes

### Estructura de Componente

```tsx
'use client'; // Si necesita interactividad

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function MyComponent() {
  const [state, setState] = useState(initialValue);

  return (
    <div className="space-y-4">
      {/* contenido */}
    </div>
  );
}
```

### Uso de Clases Tailwind

**Nunca usar valores arbitrarios si existen en la escala:**
```tsx
// ✅ CORRECTO
className="p-4 mx-2 py-6 gap-4"

// ❌ EVITAR
className="p-[16px] mx-[8px] py-[24px]"
```

**Responsive Design:**
```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
```

**Espaciado:**
```tsx
// Usar gap para espaciar children
<div className="flex gap-2">
  <Item />
  <Item />
</div>

// Usar space-* SOLO si no hay gap parent
<div className="space-y-4">
  <p>Párrafo 1</p>
  <p>Párrafo 2</p>
</div>
```

### Colores y Temas

```tsx
// Usar clases semánticas (NO directas)
className="bg-primary text-primary-foreground"  // ✅
className="bg-emerald-500 text-white"           // ❌

// Componentes con estilos personalizados
className={cn(
  "px-4 py-2 rounded-lg",
  "bg-gradient-to-r from-emerald-500 to-teal-600", // si es necesario
  "hover:shadow-lg transition-shadow"
)}
```

---

## 🛠️ Guía de Extensión y Modificación

### Agregar Nuevos Cultivos

**Archivo: `/components/radyield-dashboard.tsx`**

Localizar array `CROPS` y añadir:
```typescript
const CROPS = [
  // ... cultivos existentes
  { 
    id: 'nuevo-cultivo', 
    label: 'Nuevo Cultivo', 
    icon: '🌱' 
  },
];
```

### Agregar Nuevos Parámetros Científicos

**Opción 1: Extender el Slider Actual**
```tsx
// Modificar rango o paso
<Slider
  value={[appliedDose]}
  onValueChange={(value) => setAppliedDose(value[0])}
  min={0.5}
  max={20}  // aumentar máximo
  step={0.1} // cambiar precisión
/>
```

**Opción 2: Agregar Nuevo Control**
```tsx
// En Scientific Parameters
<div className="space-y-4">
  {/* Dose Slider existente */}
  
  {/* Nuevo parámetro */}
  <div>
    <label className="text-sm font-medium">Temperature (°C)</label>
    <Slider
      value={[temperature]}
      onValueChange={(v) => setTemperature(v[0])}
      min={15}
      max={40}
      step={1}
    />
    <span className="text-xs text-muted-foreground">{temperature}°C</span>
  </div>
</div>
```

### Agregar Nuevos Gráficos

**Patrón:**
```tsx
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const NewChart = () => {
  const data = [
    { name: 'Item 1', value: 100 },
    { name: 'Item 2', value: 200 },
    // ...
  ];

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Título del Gráfico</CardTitle>
        <CardDescription>Descripción</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#10B981" 
              fill="#D1FAE5" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
```

### Agregar Nuevas Secciones/Paneles

**Estructura base:**
```tsx
// En el grid principal, agregar nueva columna
<div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
  {/* Paneles existentes */}
  
  {/* Nuevo Panel */}
  <Card className="col-span-1 lg:col-span-1">
    <CardHeader>
      <CardTitle>Nuevo Panel</CardTitle>
    </CardHeader>
    <CardContent>
      {/* Contenido */}
    </CardContent>
  </Card>
</div>
```

### Modificar Estilos Globalmente

**Archivo: `globals.css`**

```css
@theme inline {
  /* Cambiar colores */
  --primary: #YOUR_COLOR;
  --primary-foreground: #YOUR_TEXT_COLOR;
  
  /* Cambiar fuentes */
  --font-sans: 'Tu Font';
}
```

---

## 📱 Responsive Design

**Breakpoints Tailwind (usados en proyecto):**
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

**Ejemplos en código:**
```tsx
// 1 columna en mobile, 2 en tablet, 3 en desktop
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

// Texto más pequeño en mobile
className="text-sm md:text-base lg:text-lg"

// Padding responsive
className="p-2 md:p-4 lg:p-6"
```

---

## 🚀 Mejoras Modulares Sugeridas

### Módulo 1: Sistema de Autenticación
- Agregar login/logout
- Integración con Better Auth o Supabase
- Persistencia de usuario en sidebar

### Módulo 2: Persistencia de Datos
- Guardar simulaciones (base de datos)
- Historial de parámetros
- Exportar reportes (PDF/CSV)

### Módulo 3: Dashboard Interactivo Avanzado
- Real-time updates
- Filtros más complejos
- Gráficos comparativos multi-cultivo

### Módulo 4: Sistema de Notificaciones
- Alertas de compliance en tiempo real
- Webhooks de eventos críticos
- Panel de notificaciones

### Módulo 5: Análisis y Reportería
- Generación de reportes automáticos
- Visualizaciones adicionales
- Descarga de datos

---

## 🧪 Testing y Debugging

### Console Logs para Debugging

```tsx
// Cuando cambias estado
const handleDoseChange = (value: number) => {
  console.log("[v0] Dose changed to:", value);
  setAppliedDose(value);
};

// Cuando renderizas gráficos
console.log("[v0] Chart data:", chartData);

// Cuando haces fetches
console.log("[v0] Fetching simulation results...");
```

**IMPORTANTE:** Remover todos los `console.log("[v0]...")` cuando termines de debuggear.

---

## 📋 Checklist para Cambios Nuevos

Antes de realizar cambios, verifica:

- [ ] He entendido la estructura actual del componente
- [ ] He identificado el archivo exacto a modificar
- [ ] He usado componentes shadcn/ui existentes cuando es posible
- [ ] He seguido los patrones de clase Tailwind (sin valores arbitrarios)
- [ ] He usado colores del sistema de tokens (no hardcoded)
- [ ] He testado el cambio en diferentes breakpoints (mobile, tablet, desktop)
- [ ] He removido cualquier `console.log("[v0]...")` de debugging
- [ ] He verificado que no hay imports no utilizados

---

## 🎓 Comando de Inicialización para Otras IAs

Si otra IA necesita trabajar en este proyecto, proporciónale este prompt:

```
Eres un desarrollador experto en Next.js 16, React 19, TypeScript y Tailwind CSS v4.

Trabajarás en el proyecto RadYield Analytics Dashboard.

ANTES DE HACER CUALQUIER CAMBIO:
1. Lee COMPLETAMENTE este README.md
2. Explora la estructura actual en /components/radyield-dashboard.tsx
3. Entiende los patrones de datos, colores y componentes
4. Identifica exactamente QUÉ archivo necesitas modificar

REGLAS OBLIGATORIAS:
- Usar SOLO componentes shadcn/ui (ya instalados)
- NO usar valores arbitrarios de Tailwind (p-[16px]) - usar escala (p-4)
- NO usar colores directos (text-white) - usar tokens (text-foreground)
- SIEMPRE hacer cambios modulares y reutilizables
- Remover console.log("[v0]...") después de debuggear
- Usar cn() para combinar clases condicionalmente

ESTRUCTURA DE CAMBIOS:
1. Lee el código actual
2. Identifica el componente/sección a modificar
3. Explica qué vas a cambiar y por qué
4. Implementa de forma modular
5. Verifica en diferentes breakpoints

Estás listo para trabajar en este proyecto.
```

---

## 📞 Soporte y Referencias

**Documentación Externa:**
- [Next.js 16 Docs](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Recharts Documentation](https://recharts.org)
- [Radix UI](https://www.radix-ui.com)

**Problemas Comunes:**

| Problema | Solución |
|----------|----------|
| Estilos no se aplican | Verifica que uses clases Tailwind (no inline styles) |
| Componente no renderiza | Asegúrate que el componente esté importado en page.tsx |
| Gráfico no muestra datos | Verifica estructura de datos en ResponsiveContainer |
| Responsive no funciona | Usa prefijos (md:, lg:) en lugar de media queries |
| Imports no encontrados | Verifica rutas relativas (@/ para absolute path) |

---

**Última actualización:** 28/05/2026  
**Versión:** 1.0  
**Estado:** Production Ready
