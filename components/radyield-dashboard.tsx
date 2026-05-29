'use client';

import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Hexagon,
  LayoutDashboard,
  Beaker,
  BarChart3,
  FileText,
  Settings,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';

// Data for Dose-Effect Interpolation
const doseEffectData = [
  { dose: 0, ecoliBaseline: 4, salmonellaBaseline: 4, ecoliTest1: 4, salmonellaTest1: 4 },
  { dose: 2, ecoliBaseline: 3.5, salmonellaBaseline: 3.6, ecoliTest1: 3.2, salmonellaTest1: 3.5 },
  { dose: 4, ecoliBaseline: 2.8, salmonellaBaseline: 2.9, ecoliTest1: 2.1, salmonellaTest1: 2.3 },
  { dose: 6, ecoliBaseline: 1.5, salmonellaBaseline: 1.8, ecoliTest1: 0.8, salmonellaTest1: 1.2 },
  { dose: 8, ecoliBaseline: 0.5, salmonellaBaseline: 0.9, ecoliTest1: 0.1, salmonellaTest1: 0.4 },
  { dose: 10, ecoliBaseline: 0.1, salmonellaBaseline: 0.3, ecoliTest1: 0.05, salmonellaTest1: 0.1 },
];

// Data for Microbial Reduction over Time
const microbialReductionData = [
  { day: 0, baselineReduction: 0, ecoliReduction: 0, salmonellaReduction: 0 },
  { day: 2, baselineReduction: 20, ecoliReduction: 35, salmonellaReduction: 28 },
  { day: 4, baselineReduction: 45, ecoliReduction: 65, salmonellaReduction: 58 },
  { day: 6, baselineReduction: 68, ecoliReduction: 82, salmonellaReduction: 78 },
  { day: 8, baselineReduction: 85, ecoliReduction: 92, salmonellaReduction: 89 },
  { day: 10, baselineReduction: 95, ecoliReduction: 98, salmonellaReduction: 96 },
];

export default function RadYieldDashboard() {
  const [selectedCrop, setSelectedCrop] = useState('Potato');
  const [appliedDose, setAppliedDose] = useState([0.5]);

  const crops = ['Potato', 'Strawberry', 'Wheat', 'Avocado'];

  return (
    <div className="flex h-screen bg-white">
      {/* SIDEBAR */}
      <aside className="w-64 bg-slate-950 text-white flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <Hexagon className="w-6 h-6 text-emerald-500" />
          <div className="flex flex-col">
            <span className="font-bold text-sm">RadYield</span>
            <span className="text-xs text-slate-400">Analytics</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <div className="px-4 py-3 rounded-lg bg-emerald-500 text-slate-950 flex items-center gap-3 font-medium">
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </div>

          <button className="w-full px-4 py-3 rounded-lg hover:bg-slate-800 flex items-center gap-3 text-slate-300 transition">
            <Beaker className="w-5 h-5" />
            <span>Simulation Lab</span>
          </button>

          <button className="w-full px-4 py-3 rounded-lg hover:bg-slate-800 flex items-center gap-3 text-slate-300 transition">
            <BarChart3 className="w-5 h-5" />
            <span>Analytics</span>
          </button>

          <button className="w-full px-4 py-3 rounded-lg hover:bg-slate-800 flex items-center gap-3 text-slate-300 transition">
            <FileText className="w-5 h-5" />
            <span>Reports</span>
          </button>

          <button className="w-full px-4 py-3 rounded-lg hover:bg-slate-800 flex items-center gap-3 text-slate-300 transition">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-800 flex items-center gap-3 cursor-pointer hover:bg-slate-800 rounded-lg">
          <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-slate-950 font-bold">
            U
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">User</p>
            <p className="text-xs text-slate-400">Profile</p>
          </div>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-slate-100 px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-slate-950">Dashboard</h1>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                <span className="w-2 h-2 rounded-full bg-slate-400 mr-2"></span>
                Simulation Status: Idle
              </Badge>
              <Badge className="bg-emerald-500 text-white">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Recent Compliance Check: PASSED (7 mins ago)
              </Badge>
            </div>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="p-8 grid grid-cols-12 gap-6">
          {/* CARD 1: Scientific Parameters */}
          <Card className="col-span-3 bg-white border-slate-200 shadow-sm rounded-lg">
            <CardHeader className="pb-4">
              <CardTitle className="text-slate-950">Scientific Parameters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Target Crop Selector */}
              <div className="space-y-2">
                <Label htmlFor="crop-select" className="text-slate-950 font-medium">
                  Target Crop
                </Label>
                <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                  <SelectTrigger id="crop-select" className="border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {crops.map((crop) => (
                      <SelectItem key={crop} value={crop}>
                        {crop}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Applied Dose */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="dose-slider" className="text-slate-950 font-medium">
                    Applied Dose
                  </Label>
                  <span className="text-sm font-semibold text-emerald-600">
                    {appliedDose[0].toFixed(1)} kGy
                  </span>
                </div>
                <Slider
                  id="dose-slider"
                  value={appliedDose}
                  onValueChange={setAppliedDose}
                  min={0.5}
                  max={10}
                  step={0.1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 px-1">
                  <span>0.5</span>
                  <span>10</span>
                </div>
              </div>

              {/* Run Simulation Button */}
              <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg h-10">
                Run Simulation
              </Button>
            </CardContent>
          </Card>

          {/* CARD 2: Data Visualization Center */}
          <Card className="col-span-6 bg-white border-slate-200 shadow-sm rounded-lg">
            <CardHeader className="pb-4">
              <CardTitle className="text-slate-950">Innovative Data Visualization Center</CardTitle>
              <p className="text-sm text-slate-500 mt-1">Innovative data des visualization center</p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Dose-Effect Interpolation Chart */}
              <div>
                <h3 className="text-sm font-semibold text-slate-950 mb-3 flex items-center justify-between">
                  <span>Dose-Effect Interpolation</span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={doseEffectData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="dose" label={{ value: 'Applied Dose', position: 'insideBottomRight', offset: -5 }} />
                    <YAxis label={{ value: 'Pathogen Log Reduction (log)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '6px',
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="ecoliTest1"
                      stroke="#10b981"
                      dot={{ fill: '#10b981', r: 4 }}
                      name="E. coli O157:H7"
                    />
                    <Line
                      type="monotone"
                      dataKey="salmonellaTest1"
                      stroke="#059669"
                      dot={{ fill: '#059669', r: 4 }}
                      name="Salmonella spp."
                    />
                    <Line
                      type="monotone"
                      dataKey="ecoliBaseline"
                      stroke="#cbd5e1"
                      strokeDasharray="5 5"
                      name="E. coli O157:H7"
                    />
                    <Line
                      type="monotone"
                      dataKey="salmonellaBaseline"
                      stroke="#94a3b8"
                      strokeDasharray="5 5"
                      name="Salmonella spp."
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Microbial Reduction over Time Chart */}
              <div>
                <h3 className="text-sm font-semibold text-slate-950 mb-3">Microbial Reduction over Time</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={microbialReductionData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                    <defs>
                      <linearGradient id="colorBaseline" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorEcoli" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorSalmonella" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#047857" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#047857" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="day" label={{ value: 'Microbial Reduction', position: 'insideBottomRight', offset: -5 }} />
                    <YAxis label={{ value: 'Microbial Isolation (log)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '6px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="baselineReduction"
                      stroke="#10b981"
                      fillOpacity={1}
                      fill="url(#colorBaseline)"
                      name="Baseline Data"
                    />
                    <Area
                      type="monotone"
                      dataKey="ecoliReduction"
                      stroke="#059669"
                      fillOpacity={1}
                      fill="url(#colorEcoli)"
                      name="E. coli Reduction"
                    />
                    <Area
                      type="monotone"
                      dataKey="salmonellaReduction"
                      stroke="#047857"
                      fillOpacity={1}
                      fill="url(#colorSalmonella)"
                      name="Salmonella Reduction"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* CARD 3: Compliance & Regulatory Alerts */}
          <Card className="col-span-3 bg-white border-slate-200 shadow-sm rounded-lg flex flex-col">
            <CardHeader className="pb-4">
              <CardTitle className="text-slate-950">Compliance & Regulatory Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 flex-1 flex flex-col">
              {/* FDA Safety Limits */}
              <div className="p-4 rounded-lg border border-emerald-200 bg-emerald-50">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-950 text-sm">FDA Safety Limits</p>
                    <p className="text-xs text-slate-600 mt-1">
                      Applied Dose (2.1 kGy) for Potatoes <span className="text-emerald-600 font-semibold">EXCEEDS</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Critical Constraint Alert */}
              <Alert className="border-red-300 bg-red-50 flex-1 flex flex-col">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <AlertTitle className="text-red-700 font-bold text-sm">CRITICAL CONSTRAINT</AlertTitle>
                    <AlertDescription className="text-red-600 text-xs mt-2 space-y-2">
                      <p>
                        Applied Dose (2.1 kGy) for Potatoes <span className="font-bold">EXCEEDS</span> Codex Alimentarius
                        limit (1.0 kGy) for fit-for-purpose treatment.
                      </p>
                      <div className="mt-3 pt-3 border-t border-red-300">
                        <p className="font-semibold mb-1">Details</p>
                        <p>
                          Applied dose of 2.1 kGy for Potatoes EXCEEDS overanned for limit compliance reserves FDA
                          Project imme constraints this site. Implications this site and is can remute an impilcation panel
                          treatment.
                        </p>
                      </div>
                      <div className="mt-3 pt-3 border-t border-red-300">
                        <p className="font-semibold">Implications</p>
                        <p>
                          The limit source used for complayace limit reserves FDA Project imme constraints this site.
                          Implications this site and is can remute an impilcation panel treatment.
                        </p>
                      </div>
                    </AlertDescription>
                  </div>
                </div>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
