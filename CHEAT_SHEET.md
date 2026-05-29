# ⚡ CHEAT SHEET - RadYield Analytics

Referencia rápida de todo lo que necesitas para trabajar en el proyecto.

---

## 📍 RUTAS RÁPIDAS

```
Componente principal:    /components/radyield-dashboard.tsx
Página de entrada:       /app/page.tsx
Estilos globales:        globals.css
Componentes UI:          /components/ui/*
```

---

## 🎨 COLORES (Copia/Pega)

```css
/* Primarios */
--primary: #10B981;              /* Botones, acciones */
--primary-foreground: #FFFFFF;   /* Texto en primario */

/* Fondos */
--background: #FFFFFF;           /* Fondo general */
--foreground: #0F172A;           /* Texto principal */

/* Secundarios */
--muted: #E5E7EB;               /* Fondos secundarios */
--muted-foreground: #9CA3AF;    /* Texto secundario */

/* Especiales */
--destructive: #EF4444;         /* Errores, alertas */
--border: #E5E7EB;              /* Bordes */
```

**Usar así:**
```tsx
className="bg-primary text-primary-foreground"  // ✅
className="bg-green-500 text-white"              // ❌
```

---

## 📦 IMPORTACIONES COMUNES

```tsx
// UI Components
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';

// Icons
import { AlertCircle, BarChart3, Settings, LogOut, TrendingUp, Loader2 } from 'lucide-react';

// Utils
import { useState, useCallback } from 'react';
import { cn } from '@/lib/utils';

// Gráficos
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
```

---

## 🎯 ESTRUCTURA DEL DASHBOARD

```
RadYieldDashboard
│
├─ SIDEBAR (Deep Slate)
│  ├─ Logo RadYield
│  ├─ Nav: Dashboard, Simulation Lab, Analytics, Reports, Settings
│  └─ User Profile
│
└─ MAIN (Flex)
   ├─ TOP BAR (Status, Project, Compliance)
   └─ GRID (3 columnas)
      ├─ LEFT (25%): Scientific Parameters
      │  ├─ Target Crop (Select)
      │  ├─ Applied Dose (Slider)
      │  └─ Run Simulation (Button)
      │
      ├─ CENTER (50%): Visualizations
      │  ├─ Dose-Effect Interpolation
      │  └─ Microbial Reduction over Time
      │
      └─ RIGHT (25%): Compliance
         ├─ FDA Safety Limits
         └─ Critical Constraint
```

---

## ⚡ CAMBIOS RÁPIDOS (30 segundos cada uno)

### Agregar cultivo
```typescript
// En CROPS array (~línea 40)
{ id: 'apple', label: 'Apple', icon: '🍎' }
```

### Cambiar color primario
```css
/* En globals.css */
--primary: #YOUR_COLOR;
```

### Agregar acción a botón
```tsx
<Button onClick={() => {
  console.log("[v0] Action triggered");
  // tu lógica aquí
}}>
  Mi Botón
</Button>
```

### Cambiar layout a 2 columnas
```tsx
// Cambiar de: grid grid-cols-1 lg:grid-cols-3
className="grid grid-cols-1 lg:grid-cols-2"
```

### Agregar alerta
```tsx
<Alert className="border-amber-200 bg-amber-50">
  <AlertCircle className="h-4 w-4 text-amber-600" />
  <AlertDescription>Tu mensaje</AlertDescription>
</Alert>
```

---

## 🔧 TAILWIND CHEAT SHEET

```
ESPACIADO (nunca usar arbitrarios como p-[16px])
p-2, p-4, p-6, p-8        Padding
m-2, m-4, m-6, m-8        Margin
gap-2, gap-4, gap-6       Gap entre items
px-4, py-2                Padding horizontal/vertical

DISPLAY
flex, grid, block, inline
items-center, justify-between, justify-center
w-full, h-full, w-1/2

RESPONSIVE (primero mobile, luego agregar breakpoints)
md:grid-cols-2    Tablet (768px)
lg:grid-cols-3    Desktop (1024px)
xl:grid-cols-4    Grande (1280px)

COLORES (siempre usar tokens)
bg-primary, bg-background, bg-muted
text-foreground, text-muted-foreground, text-primary

BORDES
border, border-2, border-l, border-t
rounded-lg, rounded-full
border-border (usa el token)

EFECTOS
hover:bg-primary/90, hover:shadow-lg
transition-all, transition-colors
opacity-50, opacity-75, opacity-100

TEXTO
text-sm, text-base, text-lg, text-xl, text-2xl
font-semibold, font-medium, font-normal
text-center, text-left, text-right
```

---

## 📊 RECHARTS QUICK REFERENCE

### LineChart (Líneas)
```tsx
<ResponsiveContainer width="100%" height={300}>
  <LineChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Line type="monotone" dataKey="value" stroke="#10B981" />
  </LineChart>
</ResponsiveContainer>
```

### AreaChart (Áreas)
```tsx
<ResponsiveContainer width="100%" height={300}>
  <AreaChart data={data}>
    <defs>
      <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
        <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
      </linearGradient>
    </defs>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Area type="monotone" dataKey="value" stroke="#10B981" fill="url(#colorArea)" />
  </AreaChart>
</ResponsiveContainer>
```

### BarChart (Barras)
```tsx
<ResponsiveContainer width="100%" height={300}>
  <BarChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Bar dataKey="value" fill="#10B981" />
  </BarChart>
</ResponsiveContainer>
```

---

## 🔄 ESTADO COMÚN

```typescript
// Cultivo seleccionado
const [selectedCrop, setSelectedCrop] = useState('potato');

// Dosis aplicada
const [appliedDose, setAppliedDose] = useState(0.5);

// Simulación en progreso
const [isSimulating, setIsSimulating] = useState(false);

// Mostrar/ocultar
const [isOpen, setIsOpen] = useState(false);

// Datos del formulario
const [formData, setFormData] = useState({ name: '', email: '' });
```

---

## 🎯 PATRONES ÚTILES

### Usar cn() para clases condicionales
```tsx
className={cn(
  "px-4 py-2 rounded-lg",
  "bg-primary text-primary-foreground",
  isActive && "bg-emerald-600",
  isDisabled && "opacity-50 cursor-not-allowed"
)}
```

### Select dropdown
```tsx
<Select value={value} onValueChange={setValue}>
  <SelectTrigger>
    <SelectValue placeholder="Select option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>
```

### Slider con display
```tsx
<div>
  <label>Parameter: <span>{value}</span></label>
  <Slider
    value={[value]}
    onValueChange={(v) => setValue(v[0])}
    min={0}
    max={100}
    step={1}
  />
</div>
```

### Card con contenido
```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Subtitle</CardDescription>
  </CardHeader>
  <CardContent>
    Content here
  </CardContent>
</Card>
```

---

## 🚀 COMANDOS DESARROLLO

```bash
# Instalar dependencias
pnpm install

# Desarrollo (hot reload)
pnpm dev

# Build para producción
pnpm build

# Ejecutar producción localmente
pnpm start

# Lint/Format (si existe)
pnpm lint
pnpm format
```

---

## 📋 ARCHIVO: Ubicación de Cambios Comunes

| Cambio | Archivo | Línea ~aprox |
|--------|---------|-------------|
| Agregar cultivo | radyield-dashboard.tsx | 40 |
| Left Panel | radyield-dashboard.tsx | 150 |
| Center Panel | radyield-dashboard.tsx | 250 |
| Right Panel | radyield-dashboard.tsx | 350 |
| Colores globales | globals.css | 10-30 |
| Fuentes | layout.tsx | 1-15 |

---

## ✨ COMPONENTES SHADCN DISPONIBLES

```
✅ Button           - Botones
✅ Card             - Contenedores
✅ Select           - Dropdowns
✅ Slider           - Sliders interactivos
✅ Alert            - Alertas
✅ Input            - Campos de texto
✅ DropdownMenu     - Menús
✅ Dialog/Modal     - Modales
✅ Tabs             - Pestañas
✅ Badge            - Etiquetas
✅ Progress         - Barras de progreso
✅ Tooltip          - Tooltips
✅ Popover          - Popovers
```

**Usar:** `import { ComponentName } from '@/components/ui/component-name';`

---

## 🐛 DEBUG TRICKS

```typescript
// Logear estado
console.log("[v0] Current state:", state);

// Logear eventos
const handleClick = () => {
  console.log("[v0] Clicked at:", new Date().toISOString());
};

// Verificar props
console.log("[v0] Component props:", props);

// IMPORTANTE: Remover console.log antes de finalizare
```

---

## ⚠️ NO HAGAS

```tsx
// ❌ Valores arbitrarios en Tailwind
className="p-[16px] m-[12px] w-[400px]"

// ✅ Usa escala estándar
className="p-4 m-3 w-full"

// ❌ Colores hardcodeados
className="bg-green-500 text-white"

// ✅ Usa tokens
className="bg-primary text-primary-foreground"

// ❌ Inline styles
style={{ color: 'red', fontSize: '16px' }}

// ✅ Usa Tailwind
className="text-red-500 text-base"

// ❌ fetch en useEffect
useEffect(() => {
  fetch('/api').then(r => r.json())
}, [])

// ✅ O usa SWR o fetch en Server Component
```

---

## 🎓 PARA OTRA IA

Si necesitas que otra IA trabaje, copia esto:

```
1. Lee COMPLETAMENTE: SUPER_PROMPT.md
2. Usa MODULAR_EXAMPLES.md para código
3. Sigue patrones de README.md
4. Verifica en mobile, tablet, desktop
5. Removee console.log("[v0]...")
```

---

## 📞 AYUDA RÁPIDA

**¿Dónde está X?**
- Sidebar → línea ~50
- Left Panel → línea ~150
- Center Panel → línea ~250
- Right Panel → línea ~350

**¿Cómo cambio X?**
- Colores → globals.css
- Cultivos → CROPS array en dashboard
- Parámetros → Scientific Parameters section
- Gráficos → Center Panel section

**¿Necesito X?**
- Código listo → MODULAR_EXAMPLES.md
- Cambio rápido → QUICK_START.md
- Documentación → README.md
- Instrucciones IA → SUPER_PROMPT.md

---

## 🎯 WORKFLOW TÍPICO

```
1. Lee QUICK_START.md o busca en DOCUMENTATION_INDEX.md
2. Encuentra tu caso de uso
3. Lee el doc relevante (README, SUPER_PROMPT, o MODULAR_EXAMPLES)
4. Copiar código si es necesario
5. Implementa en radyield-dashboard.tsx
6. Testea en 3 pantallas (mobile, tablet, desktop)
7. Removee console.log("[v0]...")
8. ¡Listo!
```

---

## 🚀 SHORTCUTS FINALES

**Cambio de 1 minuto:** Agregar cultivo → CROPS array  
**Cambio de 2 minutos:** Cambiar color → globals.css  
**Cambio de 5 minutos:** Agregar parámetro → MODULAR_EXAMPLES.md #1  
**Cambio de 10 minutos:** Agregar gráfico → MODULAR_EXAMPLES.md #...  
**Cambio complejo:** Lee SUPER_PROMPT.md, sigue flujo paso a paso  

---

**Última actualización:** 28/05/2026  
**Versión:** 1.0 - Cheat Sheet Completo

