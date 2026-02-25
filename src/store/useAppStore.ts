import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { EnrichedData, List, SavedSearch } from '@/types';

interface AppState {
    lists: List[];
    savedSearches: SavedSearch[];
    notes: Record<string, string>;
    enrichedCache: Record<string, EnrichedData>;

    // Actions
    addList: (name: string) => void;
    removeList: (id: string) => void;
    addCompanyToList: (listId: string, companyId: string) => void;
    removeCompanyFromList: (listId: string, companyId: string) => void;

    saveSearch: (name: string, filters: any) => void;
    removeSavedSearch: (id: string) => void;

    saveNote: (companyId: string, text: string) => void;

    cacheEnrichedData: (companyId: string, data: EnrichedData) => void;
}

const generateId = () => Date.now().toString(36) + Math.random().toString(36).substring(2);

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            lists: [],
            savedSearches: [],
            notes: {},
            enrichedCache: {},

            addList: (name) => set((state) => ({
                lists: [...state.lists, { id: generateId(), name, companyIds: [], createdAt: Date.now() }]
            })),

            removeList: (id) => set((state) => ({
                lists: state.lists.filter(l => l.id !== id)
            })),

            addCompanyToList: (listId, companyId) => set((state) => ({
                lists: state.lists.map(l =>
                    l.id === listId ? { ...l, companyIds: [...new Set([...l.companyIds, companyId])] } : l
                )
            })),

            removeCompanyFromList: (listId, companyId) => set((state) => ({
                lists: state.lists.map(l =>
                    l.id === listId ? { ...l, companyIds: l.companyIds.filter(cid => cid !== companyId) } : l
                )
            })),

            saveSearch: (name, filters) => set((state) => ({
                savedSearches: [...state.savedSearches, { id: generateId(), name, filters, createdAt: Date.now() }]
            })),

            removeSavedSearch: (id) => set((state) => ({
                savedSearches: state.savedSearches.filter(s => s.id !== id)
            })),

            saveNote: (companyId, text) => set((state) => ({
                notes: { ...state.notes, [companyId]: text }
            })),

            cacheEnrichedData: (companyId, data) => set((state) => ({
                enrichedCache: { ...state.enrichedCache, [companyId]: data }
            }))
        }),
        {
            name: 'vc-scout-storage',
        }
    )
);
