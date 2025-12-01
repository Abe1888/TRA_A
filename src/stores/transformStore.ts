import { create } from 'zustand';
import objectTransforms from '../config/objectTransforms.json';

export interface TransformData {
  telematicsDisplay: {
    position: [number, number, number];
    rotation: [number, number, number];
    scale: number;
  };
  infoDisplay: {
    position: [number, number, number];
    rotation: [number, number, number];
    scale: number;
  };
  fuelSensor: {
    position: [number, number, number];
    rotation: [number, number, number];
    scale: number;
    probeLength: number;
  };
  truck: {
    position: [number, number, number];
    rotation: [number, number, number];
    scale: number;
  };
  logo: {
    position: [number, number, number];
    rotation: [number, number, number];
    scale: number;
    offsetZ: number;
    visible: boolean;
  };
}

interface TransformStore {
  transforms: TransformData;
  hasChanges: boolean;
  setTransforms: (transforms: TransformData) => void;
  updateTransform: (componentKey: keyof TransformData, propertyKey: string, value: any) => void;
  resetTransforms: (initialData: TransformData) => void;
  markSaved: () => void;
}

export const useTransformStore = create<TransformStore>((set) => ({
  transforms: objectTransforms as TransformData,
  hasChanges: false,

  setTransforms: (transforms) => set({ transforms, hasChanges: false }),

  updateTransform: (componentKey, propertyKey, value) =>
    set((state) => ({
      transforms: {
        ...state.transforms,
        [componentKey]: {
          ...state.transforms[componentKey],
          [propertyKey]: value
        }
      },
      hasChanges: true
    })),

  resetTransforms: (initialData) => set({ transforms: initialData, hasChanges: true }),

  markSaved: () => set({ hasChanges: false })
}));
