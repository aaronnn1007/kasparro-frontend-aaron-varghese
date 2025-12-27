import { create } from 'zustand';
import { AuditModule } from '@/types/audit';
import auditModules from '@/data/audit-modules.json';

interface AuditState {
  modules: AuditModule[];
  selectedModule: AuditModule | null;
  selectModule: (moduleId: string) => void;
}

export const useAuditStore = create<AuditState>((set) => ({
  modules: auditModules,
  selectedModule: auditModules[0] || null,
  selectModule: (moduleId) => {
    const module = auditModules.find((m) => m.id === moduleId);
    set({ selectedModule: module });
  },
}));
