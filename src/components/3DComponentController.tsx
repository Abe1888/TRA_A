import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronRight, Save, RotateCcw, Box, Eye, EyeOff, Move, Maximize, Ruler, FileJson, GripVertical, X, Download, Copy } from 'lucide-react';
import { useTransformStore, type TransformData } from '../stores/transformStore';
import objectTransforms from '../config/objectTransforms.json';

// --- Reusable Control Components ---

interface ControlLabelProps {
  icon?: any;
  label: string;
}

const ControlLabel = ({ icon: Icon, label }: ControlLabelProps) => (
  <div className="flex items-center gap-1.5 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
    {Icon && <Icon size={10} />}
    <span>{label}</span>
  </div>
);

interface NumberSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
}

const NumberSlider = ({ value, onChange, min = -20, max = 20, step = 0.01, label }: NumberSliderProps) => {
  const percentage = ((value - min) / (max - min)) * 100;
  
  return (
    <div className="flex items-center gap-2 mb-1">
      {label && <span className="w-4 text-[10px] font-bold text-slate-500">{label}</span>}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="flex-1 h-1.5 rounded-full cursor-pointer slider"
        style={{ 
          background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${percentage}%, #1e293b ${percentage}%, #1e293b 100%)`
        }}
      />
      <input
        type="number"
        step={step}
        value={value.toFixed(2)}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        className="w-14 bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-[10px] text-right text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
      />
    </div>
  );
};

interface VectorInputProps {
  label: string;
  values: number[];
  onChange: (values: number[]) => void;
  min?: number;
  max?: number;
  icon?: any;
}

const VectorInput = ({ label, values, onChange, min = -20, max = 20, icon }: VectorInputProps) => {
  const axes = ['X', 'Y', 'Z', 'W'].slice(0, values.length);
  
  const handleChange = (index: number, newValue: number) => {
    const newValues = [...values];
    newValues[index] = newValue;
    onChange(newValues);
  };

  return (
    <div className="mb-2 p-2 rounded-lg bg-slate-900/50 border border-slate-700/50">
      <ControlLabel icon={icon} label={label} />
      <div className="space-y-1">
        {axes.map((axis, i) => (
          <NumberSlider
            key={axis}
            label={axis}
            value={values[i]}
            onChange={(val) => handleChange(i, val)}
            min={min}
            max={max}
          />
        ))}
      </div>
    </div>
  );
};

interface BooleanInputProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}

const BooleanInput = ({ label, value, onChange }: BooleanInputProps) => (
  <div className="flex items-center justify-between mb-2 bg-slate-900/50 p-2 rounded-lg border border-slate-700/50">
    <div className="flex items-center gap-2">
      {value ? <Eye size={12} className="text-blue-400" /> : <EyeOff size={12} className="text-slate-500" />}
      <span className="text-xs text-slate-300 font-medium">{label}</span>
    </div>
    <button
      onClick={() => onChange(!value)}
      className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors focus:outline-none ${
        value ? 'bg-blue-600' : 'bg-slate-600'
      }`}
    >
      <span
        className={`inline-block h-2.5 w-2.5 transform rounded-full bg-white transition-transform ${
          value ? 'translate-x-3.5' : 'translate-x-0.5'
        }`}
      />
    </button>
  </div>
);

// --- Main Object Section ---

interface ComponentSectionProps {
  title: string;
  data: Record<string, any>;
  onUpdate: (key: string, value: any) => void;
}

const ComponentSection = ({ title, data, onUpdate }: ComponentSectionProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const renderControl = (key: string, value: any) => {
    if (key === 'visible' || key === 'followCamera') {
      return (
        <BooleanInput
          key={key}
          label={key}
          value={value}
          onChange={(newVal) => onUpdate(key, newVal)}
        />
      );
    }

    if (Array.isArray(value)) {
      let icon = Box;
      let min = -20;
      let max = 20;

      if (key.includes('rotation')) {
        icon = RotateCcw;
        min = -Math.PI * 2;
        max = Math.PI * 2;
      } else if (key.includes('scale') || key.includes('size')) {
        icon = Maximize;
        min = 0.1;
        max = 10;
      } else if (key.includes('position') || key.includes('offset')) {
        icon = Move;
      }

      return (
        <VectorInput
          key={key}
          label={key}
          icon={icon}
          values={value}
          min={min}
          max={max}
          onChange={(newVal) => onUpdate(key, newVal)}
        />
      );
    }

    if (typeof value === 'number') {
      let icon = Ruler;
      let min = -10;
      let max = 10;
      
      if (key === 'scale' || key === 'probeLength') {
        min = 0;
        max = 10;
      }

      return (
        <div key={key} className="mb-2 bg-slate-900/50 p-2 rounded-lg border border-slate-700/50">
          <ControlLabel icon={icon} label={key} />
          <NumberSlider
            value={value}
            min={min}
            max={max}
            onChange={(newVal) => onUpdate(key, newVal)}
          />
        </div>
      );
    }

    return null;
  };

  return (
    <div className="mb-2 rounded-lg overflow-hidden bg-slate-800/30 border border-slate-700/50 hover:border-slate-600/50 transition-colors">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-2.5 hover:bg-slate-800/50 transition-colors"
      >
        <span className="font-semibold flex items-center gap-2 text-sm text-slate-200">
          <Box className="text-blue-500" size={14} />
          {title}
        </span>
        {isOpen ? <ChevronDown size={14} className="text-slate-400" /> : <ChevronRight size={14} className="text-slate-400" />}
      </button>

      {isOpen && (
        <div className="p-2 bg-slate-900/30 border-t border-slate-700/50">
          {Object.entries(data).map(([key, value]) => renderControl(key, value))}
        </div>
      )}
    </div>
  );
};

// --- Main App Component ---

export default function ThreeDController() {
  const { transforms, hasChanges, setTransforms, updateTransform, resetTransforms, markSaved } = useTransformStore();
  const [isSaving, setIsSaving] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; initialX: number; initialY: number } | null>(null);

  // Store already initialized with objectTransforms.json via import
  // No need to fetch - values are already loaded from JSON file

  const handleUpdate = (componentKey: string, propertyKey: string, newValue: any) => {
    updateTransform(componentKey as any, propertyKey, newValue);
  };

  const handleReset = () => {
    if (window.confirm("Reset all values to default from objectTransforms.json?")) {
      resetTransforms(objectTransforms as TransformData);
    }
  };

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.drag-handle')) {
      setIsDragging(true);
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        initialX: position.x,
        initialY: position.y
      };
      e.preventDefault();
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && dragRef.current) {
      const deltaX = e.clientX - dragRef.current.startX;
      const deltaY = e.clientY - dragRef.current.startY;
      
      setPosition({
        x: Math.max(0, dragRef.current.initialX + deltaX),
        y: Math.max(0, dragRef.current.initialY + deltaY)
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    dragRef.current = null;
  };

  // Attach global mouse listeners for dragging
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  // Download JSON file
  const handleDownload = () => {
    const jsonString = JSON.stringify(transforms, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'objectTransforms.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Copy to clipboard
  const handleCopy = async () => {
    const jsonString = JSON.stringify(transforms, null, 2);
    try {
      await navigator.clipboard.writeText(jsonString);
      alert('✓ Copied to clipboard! Paste into src/config/objectTransforms.json');
    } catch (err) {
      console.error('Failed to copy:', err);
      alert('Failed to copy to clipboard');
    }
  };

  // Save with real-time update (downloads file)
  const handleSave = async () => {
    setIsSaving(true);
    
    console.log("Updated data:", JSON.stringify(transforms, null, 2));
    
    // Download the file
    handleDownload();
    
    await new Promise(resolve => setTimeout(resolve, 300));
    
    setIsSaving(false);
    markSaved();
  };

  if (!isVisible) return null;

  return (
    <div 
      className="fixed w-80 flex flex-col rounded-xl shadow-2xl backdrop-blur-sm z-50 select-none"
      style={{ 
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        borderColor: '#334155',
        borderWidth: '1px',
        left: `${position.x}px`,
        top: `${position.y}px`,
        maxHeight: 'calc(100vh - 40px)',
        cursor: isDragging ? 'grabbing' : 'default'
      }}
      onMouseDown={handleMouseDown}
    >
      
      {/* Header */}
      <div className="drag-handle p-3 flex justify-between items-center rounded-t-xl shrink-0 bg-slate-900/50 border-b border-slate-700/50 cursor-grab active:cursor-grabbing">
        <div className="flex items-center gap-2">
          <GripVertical size={16} className="text-slate-600" />
          <FileJson size={16} className="text-blue-500"/>
          <h1 className="text-sm font-bold text-white tracking-wide">3D CONTROLLER</h1>
          {hasChanges && (
            <span className="px-2 py-0.5 text-[9px] font-bold bg-orange-500/20 text-orange-400 rounded-full border border-orange-500/30">
              UNSAVED
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleReset}
            className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
            title="Reset Defaults"
          >
            <RotateCcw size={14} />
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-slate-200 transition-colors"
            title="Close"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Scrollable Content Area */}
      <div 
        className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar"
        style={{ 
          scrollbarWidth: 'thin',
          scrollbarColor: '#475569 transparent'
        }}
      >
        {Object.entries(transforms).map(([key, value]) => (
          <ComponentSection
            key={key}
            title={key}
            data={value}
            onUpdate={(prop, val) => handleUpdate(key, prop, val)}
          />
        ))}
      </div>

      {/* Footer Actions */}
      <div className="p-3 rounded-b-xl shrink-0 bg-slate-900/50 border-t border-slate-700/50">
        <div className="flex gap-2 mb-2">
          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-700 hover:bg-slate-600 text-slate-200 transition-all"
            title="Copy JSON to clipboard"
          >
            <Copy size={14} />
            COPY
          </button>
          <button
            onClick={handleDownload}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-700 hover:bg-slate-600 text-slate-200 transition-all"
            title="Download JSON file"
          >
            <Download size={14} />
            DOWNLOAD
          </button>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-all ${
            isSaving 
              ? 'bg-blue-800 text-blue-200 cursor-wait' 
              : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg hover:shadow-blue-500/20'
          }`}
        >
          <Save size={16} />
          {isSaving ? 'SAVING...' : 'SAVE & DOWNLOAD'}
        </button>
        <div className="mt-2 text-[9px] text-center text-slate-500 font-mono">
          Replace src/config/objectTransforms.json
        </div>
      </div>

      <style>{`
        .slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.3);
        }
        
        .slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.3);
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #475569;
          border-radius: 3px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #64748b;
        }
      `}</style>
    </div>
  );
}
