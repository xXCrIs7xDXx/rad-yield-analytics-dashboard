# 📚 EJEMPLOS MODULARES - RadYield Analytics

Colección de componentes y patrones reutilizables listos para agregar al dashboard.

---

## 1️⃣ NUEVO PARÁMETRO CIENTÍFICO (Slider Custom)

**Ubicación:** En `Scientific Parameters` section  
**Dificultad:** ⭐ Fácil

### Código Listo Para Copiar

```tsx
// Agregar al estado principal (cerca de appliedDose)
const [pH, setPH] = useState(7.0);

// Agregar en Scientific Parameters panel
<div className="space-y-4">
  {/* Existing Applied Dose Slider */}
  
  {/* Nuevo parámetro */}
  <div>
    <div className="flex items-center justify-between">
      <label className="text-sm font-medium text-foreground">
        pH Level
      </label>
      <span className="text-xs text-muted-foreground font-mono bg-muted px-2 py-1 rounded">
        {pH.toFixed(1)}
      </span>
    </div>
    <Slider
      value={[pH]}
      onValueChange={(value) => setPH(value[0])}
      min={4.0}
      max={9.0}
      step={0.1}
      className="mt-2"
    />
    <div className="flex justify-between text-xs text-muted-foreground mt-1">
      <span>Acidic (4.0)</span>
      <span>Neutral (7.0)</span>
      <span>Basic (9.0)</span>
    </div>
  </div>
</div>
```

**Paleta:** ✅ Usa colores de tokens  
**Responsive:** ✅ Automático  
**Modular:** ✅ Fácil de extender a más parámetros

---

## 2️⃣ ALERTA INFORMATIVA (Info Card)

**Ubicación:** Right Panel, debajo de compliance alerts  
**Dificultad:** ⭐ Fácil

### Código Listo Para Copiar

```tsx
import { InfoIcon } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

// Agregar en Right Panel
<Alert className="border-blue-200 bg-blue-50 dark:bg-blue-950">
  <InfoIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
  <AlertDescription className="text-sm text-blue-800 dark:text-blue-200">
    <strong>Tip:</strong> Dosis de 1.5 kGy es óptima para patógenos en papas.
    <a href="#" className="underline hover:text-blue-700 ml-1">
      Ver documentación
    </a>
  </AlertDescription>
</Alert>
```

**Variantes de color:**
- `blue` (info)
- `green` (success)
- `amber` (warning)
- `red` (error)

---

## 3️⃣ MÉTRICA DE ESTADO (Stat Card)

**Ubicación:** Top bar o nuevo panel  
**Dificultad:** ⭐⭐ Medio

### Código Listo Para Copiar

```tsx
import { TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon?: React.ReactNode;
  trend?: number; // porcentaje, positivo = up
  className?: string;
}

export function StatCard({ 
  label, 
  value, 
  unit = '', 
  icon,
  trend,
  className 
}: StatCardProps) {
  return (
    <Card className={cn("", className)}>
      <CardContent className="pt-4 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">
            {label}
          </span>
          {icon && <div className="text-muted-foreground">{icon}</div>}
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-foreground">
            {value}
          </span>
          {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
        </div>
        {trend !== undefined && (
          <div className={cn(
            "text-xs font-medium flex items-center gap-1",
            trend > 0 ? "text-green-600" : "text-red-600"
          )}>
            <TrendingUp className="h-3 w-3" />
            {trend > 0 ? '+' : ''}{trend}% vs. anterior
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Uso en componente
<StatCard 
  label="Pathogen Reduction"
  value={95.2}
  unit="%"
  icon={<BarChart3 className="h-5 w-5" />}
  trend={12.5}
/>
```

**Reutilizable:** ✅ Perfecta para múltiples métricas

---

## 4️⃣ SELECTOR CON BÚSQUEDA (Enhanced Select)

**Ubicación:** Para cultivos o reemplazar Select simple  
**Dificultad:** ⭐⭐ Medio

### Código Listo Para Copiar

```tsx
import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';

export function SearchableSelect({ 
  items, 
  value, 
  onValueChange,
  placeholder = "Search..." 
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = items.filter(item =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-2">
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <div className="p-2 border-b">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                placeholder="Search..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2 top-2.5"
                >
                  <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                </button>
              )}
            </div>
          </div>
          {filteredItems.map((item) => (
            <SelectItem key={item.id} value={item.id}>
              <span>{item.icon} {item.label}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

// Uso
<SearchableSelect
  items={CROPS}
  value={selectedCrop}
  onValueChange={setSelectedCrop}
  placeholder="Find a crop..."
/>
```

---

## 5️⃣ BOTÓN CON ESTADO DE CARGA (Loading Button)

**Ubicación:** Reemplazar botón "Run Simulation"  
**Dificultad:** ⭐ Fácil

### Código Listo Para Copiar

```tsx
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  loadingText?: string;
}

export function LoadingButton({
  isLoading,
  loadingText = 'Loading...',
  children,
  disabled,
  ...props
}: LoadingButtonProps) {
  return (
    <Button
      disabled={isLoading || disabled}
      className={cn(
        "relative",
        isLoading && "pointer-events-none opacity-70"
      )}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {loadingText}
        </>
      ) : (
        children
      )}
    </Button>
  );
}

// Uso
const [isSimulating, setIsSimulating] = useState(false);

const handleRunSimulation = async () => {
  setIsSimulating(true);
  try {
    // Simular API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log("[v0] Simulation completed");
  } finally {
    setIsSimulating(false);
  }
};

<LoadingButton
  isLoading={isSimulating}
  loadingText="Running..."
  onClick={handleRunSimulation}
  className="w-full bg-primary hover:bg-primary/90"
>
  Run Simulation
</LoadingButton>
```

---

## 6️⃣ TAB SWITCHER (Tabs Component)

**Ubicación:** Reemplazar o complementar Center Panel  
**Dificultad:** ⭐⭐ Medio

### Código Listo Para Copiar

```tsx
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  children: React.ReactNode;
}

export function Tabs({ tabs, activeTab, onTabChange, children }: TabsProps) {
  return (
    <div className="w-full space-y-4">
      <div className="flex gap-2 border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "px-4 py-2 text-sm font-medium transition-colors relative",
              "text-muted-foreground hover:text-foreground",
              activeTab === tab.id && "text-primary",
              activeTab === tab.id && "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
            )}
          >
            {tab.icon && <span className="mr-2">{tab.icon}</span>}
            {tab.label}
          </button>
        ))}
      </div>
      <div>
        {children}
      </div>
    </div>
  );
}

// Uso
const [activeChart, setActiveChart] = useState('dose-effect');

const chartTabs = [
  { id: 'dose-effect', label: 'Dose-Effect' },
  { id: 'microbial', label: 'Microbial Reduction' },
  { id: 'temperature', label: 'Temperature Effect' },
];

<Tabs 
  tabs={chartTabs} 
  activeTab={activeChart}
  onTabChange={setActiveChart}
>
  {activeChart === 'dose-effect' && <DoseEffectChart />}
  {activeChart === 'microbial' && <MicrobialChart />}
  {activeChart === 'temperature' && <TemperatureChart />}
</Tabs>
```

---

## 7️⃣ MODAL / DIALOG (Settings Modal)

**Ubicación:** Popup para Settings o Configuración avanzada  
**Dificultad:** ⭐⭐ Medio

### Código Listo Para Copiar

```tsx
import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function Dialog({ isOpen, onClose, title, children, footer }: DialogProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md">
        <div className="bg-background rounded-lg shadow-lg border border-border">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">
              {title}
            </h2>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-4 space-y-4">
            {children}
          </div>

          {/* Footer */}
          {footer && (
            <div className="px-4 py-3 border-t border-border flex gap-2 justify-end">
              {footer}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// Uso
const [isSettingsOpen, setIsSettingsOpen] = useState(false);

<Dialog
  isOpen={isSettingsOpen}
  onClose={() => setIsSettingsOpen(false)}
  title="Advanced Settings"
  footer={
    <>
      <Button variant="outline" onClick={() => setIsSettingsOpen(false)}>
        Cancel
      </Button>
      <Button onClick={() => setIsSettingsOpen(false)}>
        Save
      </Button>
    </>
  }
>
  <div className="space-y-4">
    {/* Settings content */}
  </div>
</Dialog>
```

---

## 8️⃣ BADGE / TAG (Status Badge)

**Ubicación:** En tablas, listas o cards para estado  
**Dificultad:** ⭐ Fácil

### Código Listo Para Copiar

```tsx
import { cn } from '@/lib/utils';

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'destructive' | 'secondary';
  className?: string;
  children: React.ReactNode;
}

export function Badge({ variant = 'default', className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        {
          'bg-primary text-primary-foreground': variant === 'default',
          'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200': variant === 'success',
          'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200': variant === 'warning',
          'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200': variant === 'destructive',
          'bg-muted text-muted-foreground': variant === 'secondary',
        },
        className
      )}
    >
      {children}
    </span>
  );
}

// Uso
<Badge variant="success">Passed</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="destructive">Failed</Badge>
<Badge variant="secondary">Info</Badge>
```

---

## 9️⃣ FORMULARIO CON VALIDACIÓN (Input Form)

**Ubicación:** Para agregar nuevo cultivo o parámetro  
**Dificultad:** ⭐⭐⭐ Avanzado

### Código Listo Para Copiar

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface FormState {
  name: string;
  ph: number;
  temperature: number;
  errors: Record<string, string>;
}

export function AdvancedForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    ph: 7,
    temperature: 20,
    errors: {},
  });

  const handleChange = (field: keyof Omit<FormState, 'errors'>, value: any) => {
    setForm(prev => ({
      ...prev,
      [field]: value,
      errors: { ...prev.errors, [field]: '' } // Clear error
    }));
  };

  const validate = () => {
    const errors: Record<string, string> = {};

    if (!form.name.trim()) {
      errors.name = 'Name is required';
    }
    if (form.ph < 4 || form.ph > 9) {
      errors.ph = 'pH must be between 4 and 9';
    }
    if (form.temperature < 0 || form.temperature > 50) {
      errors.temperature = 'Temperature must be between 0 and 50°C';
    }

    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate();

    if (Object.keys(errors).length > 0) {
      setForm(prev => ({ ...prev, errors }));
      return;
    }

    console.log("[v0] Form submitted:", form);
    // Handle submission
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name Field */}
      <div>
        <label className="text-sm font-medium block mb-1">
          Name
        </label>
        <div className="relative">
          <Input
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Enter name"
            className={cn(
              form.errors.name && 'border-red-500 focus:ring-red-500'
            )}
          />
          {form.errors.name && (
            <AlertCircle className="absolute right-2 top-2.5 h-4 w-4 text-red-500" />
          )}
        </div>
        {form.errors.name && (
          <p className="text-sm text-red-500 mt-1">{form.errors.name}</p>
        )}
      </div>

      {/* pH Field */}
      <div>
        <label className="text-sm font-medium block mb-1">
          pH Level
        </label>
        <Input
          type="number"
          min="4"
          max="9"
          step="0.1"
          value={form.ph}
          onChange={(e) => handleChange('ph', parseFloat(e.target.value))}
          className={cn(
            form.errors.ph && 'border-red-500 focus:ring-red-500'
          )}
        />
        {form.errors.ph && (
          <p className="text-sm text-red-500 mt-1">{form.errors.ph}</p>
        )}
      </div>

      {/* Temperature Field */}
      <div>
        <label className="text-sm font-medium block mb-1">
          Temperature (°C)
        </label>
        <Input
          type="number"
          min="0"
          max="50"
          value={form.temperature}
          onChange={(e) => handleChange('temperature', parseFloat(e.target.value))}
          className={cn(
            form.errors.temperature && 'border-red-500 focus:ring-red-500'
          )}
        />
        {form.errors.temperature && (
          <p className="text-sm text-red-500 mt-1">{form.errors.temperature}</p>
        )}
      </div>

      <Button type="submit" className="w-full">
        Submit
      </Button>
    </form>
  );
}
```

---

## 🔟 TABLA DATOS (Data Table)

**Ubicación:** Para mostrar simulaciones o resultados históricos  
**Dificultad:** ⭐⭐ Medio

### Código Listo Para Copiar

```tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronUp, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface TableData {
  id: string;
  crop: string;
  dose: number;
  reduction: number;
  date: string;
  status: 'success' | 'pending' | 'failed';
}

export function DataTable({ data }: { data: TableData[] }) {
  const [sortBy, setSortBy] = useState<keyof TableData>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const sorted = [...data].sort((a, b) => {
    const aVal = a[sortBy];
    const bVal = b[sortBy];
    const order = sortOrder === 'asc' ? 1 : -1;
    return aVal > bVal ? order : -order;
  });

  const toggleSort = (key: keyof TableData) => {
    if (sortBy === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(key);
      setSortOrder('asc');
    }
  };

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <Table>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead 
              onClick={() => toggleSort('crop')}
              className="cursor-pointer hover:bg-muted/80"
            >
              <div className="flex items-center gap-1">
                Crop
                {sortBy === 'crop' && (
                  sortOrder === 'asc' ? 
                    <ChevronUp className="h-4 w-4" /> : 
                    <ChevronDown className="h-4 w-4" />
                )}
              </div>
            </TableHead>
            <TableHead 
              onClick={() => toggleSort('dose')}
              className="cursor-pointer hover:bg-muted/80 text-right"
            >
              <div className="flex items-center justify-end gap-1">
                Dose (kGy)
                {sortBy === 'dose' && (
                  sortOrder === 'asc' ? 
                    <ChevronUp className="h-4 w-4" /> : 
                    <ChevronDown className="h-4 w-4" />
                )}
              </div>
            </TableHead>
            <TableHead className="text-right">Reduction (%)</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((row) => (
            <TableRow key={row.id} className="hover:bg-muted/50 transition-colors">
              <TableCell className="font-medium">{row.crop}</TableCell>
              <TableCell className="text-right font-mono">{row.dose}</TableCell>
              <TableCell className="text-right font-mono">{row.reduction}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{row.date}</TableCell>
              <TableCell>
                <Badge variant={row.status === 'success' ? 'success' : row.status === 'pending' ? 'warning' : 'destructive'}>
                  {row.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
```

---

## 🎯 CÓMO USAR ESTOS EJEMPLOS

1. **Copia el código completo** del ejemplo que necesites
2. **Reemplaza los componentes correspondientes** en `radyield-dashboard.tsx`
3. **Ajusta nombres y valores** según tu caso
4. **Verifica en 3 tamaños de pantalla** (mobile, tablet, desktop)
5. **Testea la funcionalidad** completamente

---

## 📦 IMPORTACIONES NECESARIAS POR EJEMPLO

```tsx
// Siempre necesitas
import { useState } from 'react';
import { cn } from '@/lib/utils';

// Según el ejemplo
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

// Icons (Lucide)
import { Loader2, TrendingUp, BarChart3, InfoIcon, X, CheckCircle, AlertCircle, ChevronUp, ChevronDown } from 'lucide-react';
```

---

**Última actualización:** 28/05/2026  
**Ejemplos:** 10 componentes modulares listos

