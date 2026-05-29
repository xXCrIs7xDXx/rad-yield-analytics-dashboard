# ⚡ QUICK START - Para Cambios Rápidos

Flujo de decisión para implementar cambios sin necesidad de leer toda la documentación.

---

## 🎯 ¿QUÉ QUIERO HACER?

### 1. Agregar un parámetro científico nuevo

**Ejemplo:** Agregar "Humidity (%)" al panel izquierdo

```
✅ RÁPIDO:
1. Copia el código de MODULAR_EXAMPLES.md → "Nuevo Parámetro Científico"
2. Reemplaza "pH" por "Humidity"
3. Ajusta min/max (0-100)
4. Listo en 2 minutos
```

**Archivo a modificar:** `/components/radyield-dashboard.tsx`  
**Sección:** "Scientific Parameters" (izquierda)

---

### 2. Agregar un nuevo cultivo

**Ejemplo:** Agregar "Uva" a la lista de cultivos

```
✅ RÁPIDO:
1. Abre /components/radyield-dashboard.tsx
2. Busca: const CROPS = [
3. Agrega:
   { id: 'grape', label: 'Grape', icon: '🍇' },
4. Listo en 1 minuto
```

**Efecto:** Automáticamente disponible en el dropdown

---

### 3. Cambiar colores

**Ejemplo:** Cambiar botón "Run Simulation" a color rojo

```
✅ RÁPIDO:
1. Abre /components/radyield-dashboard.tsx
2. Busca: className="w-full bg-primary"
3. Cambia a: className="w-full bg-red-500 hover:bg-red-600"
4. Listo en 1 minuto
```

**Colores disponibles:**
```
Buttons: bg-primary (verde), bg-red-500, bg-blue-500, bg-amber-500
Text: text-foreground, text-muted-foreground, text-primary
Background: bg-background, bg-muted
```

---

### 4. Agregar nuevo gráfico

**Ejemplo:** Agregar gráfico de "pH vs Reduction"

```
✅ RÁPIDO:
1. Copia MODULAR_EXAMPLES.md → "Gráficos Recharts"
2. Crea función con datos simulados
3. Agrega en Center Panel (después de otro gráfico)
4. Listo en 5 minutos
```

**Archivo a modificar:** `/components/radyield-dashboard.tsx`  
**Sección:** Center Panel (centro)

---

### 5. Agregar alerta/notificación

**Ejemplo:** Mostrar alerta cuando dose > 5 kGy

```
✅ RÁPIDO:
1. Copia MODULAR_EXAMPLES.md → "Alerta Informativa"
2. Agrega estado: const [showWarning, setShowWarning] = useState(false)
3. En Right Panel, agrega:

{appliedDose > 5 && (
  <Alert className="border-amber-200 bg-amber-50">
    <AlertCircle className="h-4 w-4 text-amber-600" />
    <AlertDescription>
      Dosis muy alta. Verificar límites regulatorios.
    </AlertDescription>
  </Alert>
)}

4. Listo en 3 minutos
```

---

### 6. Cambiar layout (estructura)

**Ejemplo:** Pasar de 3 columnas a 2 columnas

```
✅ RÁPIDO:
1. Busca: grid grid-cols-1 lg:grid-cols-3
2. Cambia a: grid grid-cols-1 lg:grid-cols-2
3. Ajusta span si es necesario
4. Listo en 2 minutos
```

**Breakpoints disponibles:**
```
grid-cols-1    = 1 columna (mobile)
md:grid-cols-2 = 2 columnas (tablet, 768px)
lg:grid-cols-3 = 3 columnas (desktop, 1024px)
```

---

### 7. Cambiar paleta de colores completamente

**Ejemplo:** Cambiar de verde-azul a púrpura-rosa

```
✅ RÁPIDO:
1. Abre globals.css
2. Cambia:
   --primary: #10B981;      → #A855F7 (purple)
   --primary-foreground: #FFFFFF;
3. Actualiza todos los botones en el dashboard
4. Listo en 5 minutos
```

---

### 8. Hacer dropdown interactivo

**Ejemplo:** Reaccionar cuando cambia el cultivo

```
✅ RÁPIDO:
1. Busca: setSelectedCrop(value)
2. Agrega función:

const handleCropChange = (cropId: string) => {
  setSelectedCrop(cropId);
  console.log("[v0] Crop changed to:", cropId);
  // Aquí va tu lógica
};

3. Usa: onValueChange={handleCropChange}
4. Listo en 3 minutos
```

---

### 9. Cambiar estilos de un componente

**Ejemplo:** Hacer el botón más grande

```
✅ RÁPIDO:
1. Busca el botón:
   <Button ... className="w-full bg-primary">
2. Cambia className a:
   className="w-full bg-primary py-3 text-lg"
3. Listo en 1 minuto
```

**Espaciado útil:**
```
p-2   = padding pequeño (8px)
p-4   = padding estándar (16px)
p-6   = padding grande (24px)
py-2  = padding vertical
px-4  = padding horizontal
```

---

### 10. Agregar acción al botón

**Ejemplo:** Mostrar alerta cuando clickea "Run Simulation"

```
✅ RÁPIDO:
1. Busca el botón:
   <Button ... onClick={handleRunSimulation}>
2. Crea la función:

const handleRunSimulation = () => {
  console.log("[v0] Running simulation...");
  // Aquí va tu lógica
  alert('Simulation started!');
};

3. Listo en 2 minutos
```

---

## 📋 LISTA DE VERIFICACIÓN RÁPIDA

Después de CUALQUIER cambio, verifica:

```
- [ ] El código compila (sin errores en consola)
- [ ] El cambio se ve en pantalla
- [ ] Funciona en mobile (375px)
- [ ] Funciona en tablet (768px)
- [ ] Funciona en desktop (1920px)
- [ ] Los colores son correctos
- [ ] No hay console.log("[v0]...") dejados
- [ ] Los imports están limpios
```

---

## 🔍 ESTRUCTURA RÁPIDA DEL CÓDIGO

```typescript
// En /components/radyield-dashboard.tsx

export default function RadYieldDashboard() {
  // === ESTADO ===
  const [selectedCrop, setSelectedCrop] = useState('potato');
  const [appliedDose, setAppliedDose] = useState(0.5);
  
  // === DATOS ===
  const CROPS = [/* array de cultivos */];
  const CHART_DATA = [/* datos de gráficos */];
  
  // === FUNCIONES ===
  const handleRunSimulation = () => {/* lógica */};
  
  // === RENDER ===
  return (
    <div className="flex min-h-screen bg-background">
      {/* SIDEBAR */}
      
      {/* MAIN CONTENT */}
      <main className="flex-1">
        {/* TOP BAR */}
        
        {/* GRID PRINCIPAL */}
        <div className="grid grid-cols-3">
          {/* LEFT PANEL */}
          {/* CENTER PANEL */}
          {/* RIGHT PANEL */}
        </div>
      </main>
    </div>
  );
}
```

---

## ⚠️ ERRORES COMUNES & SOLUCIONES

| Error | Causa | Solución |
|-------|-------|----------|
| `"Cannot find module '@/components/ui/button'"` | Componente no existe | Usa solo: Button, Card, Select, Slider, Alert |
| `"className not applying"` | Usaste valores arbitrarios | Usa p-4 en lugar de p-[16px] |
| `"Dropdown no muestra items"` | Falta SelectItem | Revisa que tengas `<SelectItem>` dentro |
| `"Gráfico en blanco"` | Datos incorrectos | Verifica structure de data en chart |
| `"Botón no responde"` | Falta onClick handler | Agrega `onClick={function}` |
| `"Estilos están feos"` | Colores hardcodeados | Usa tokens: bg-primary, text-foreground |
| `"No es responsive"` | Sin breakpoints | Agrega md:, lg: prefixes |

---

## 🚀 COMANDOS ÚTILES (En tu IDE)

```
Ctrl+Shift+F (o Cmd+Shift+F en Mac)
  Búsqueda global en proyecto
  Busca: "selectedCrop" → encuentra todas las referencias

Ctrl+H (o Cmd+H en Mac)
  Buscar y reemplazar
  Encuentra "bg-red-500" y reemplaza por "bg-blue-500"

Ctrl+/ (o Cmd+/ en Mac)
  Comentar/descomentar líneas
```

---

## 📞 CUANDO NECESITES AYUDA

**¿No sabes dónde está?**
- Busca en `/components/radyield-dashboard.tsx` línea ~50 (Sidebar)
- Busca en `/components/radyield-dashboard.tsx` línea ~150 (Left Panel)
- Busca en `/components/radyield-dashboard.tsx` línea ~250 (Center Panel)
- Busca en `/components/radyield-dashboard.tsx` línea ~350 (Right Panel)

**¿No sabes cómo hacerlo?**
- Mira MODULAR_EXAMPLES.md para código listo para copiar
- Mira README.md para patrones y convenciones
- Mira SUPER_PROMPT.md para arquitectura completa

---

## 📊 CAMBIOS MÁS COMUNES POR DIFICULTAD

### ⭐ MUY FÁCIL (1-2 minutos)
- ✅ Agregar cultivo
- ✅ Cambiar color
- ✅ Cambiar texto
- ✅ Cambiar números (min/max)

### ⭐⭐ FÁCIL (3-5 minutos)
- ✅ Agregar parámetro (Slider)
- ✅ Agregar alerta
- ✅ Cambiar layout
- ✅ Agregar acción a botón

### ⭐⭐⭐ MEDIO (5-15 minutos)
- ✅ Agregar gráfico
- ✅ Agregar tabla
- ✅ Agregar modal
- ✅ Validación de formulario

### ⭐⭐⭐⭐ COMPLEJO (15+ minutos)
- ✅ API integration
- ✅ Database connection
- ✅ Authentication
- ✅ Refactoring mayor

---

## 🎓 PLANTILLA PARA REPORTAR CAMBIOS

Cuando hagas un cambio, documenta así:

```markdown
## Cambio: [Nombre corto]
- **Dificultad:** ⭐⭐
- **Tiempo:** 5 minutos
- **Archivo:** /components/radyield-dashboard.tsx
- **Sección:** Left Panel
- **Cambios:**
  - Agregué parámetro "Humidity"
  - Rango: 0-100%
  - Slider interactivo
- **Impacto:** Ninguno adicional
- **Probado en:** Mobile, Tablet, Desktop ✓
```

---

**Versión:** 1.0  
**Estado:** Ready to Use  
**Última actualización:** 28/05/2026

¡Listo para cambios rápidos! 🚀

