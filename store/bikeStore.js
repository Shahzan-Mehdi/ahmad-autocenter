import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useBikeStore = create(
    persist(
        (set) => ({
            selectedBike: {
                brand: '',
                model: '',
                year: '',
            },
            setBike: (bike) => set({ selectedBike: bike }),
            clearBike: () => set({ selectedBike: { brand: '', model: '', year: '' } }),
        }),
        {
            name: 'bike-storage', // unique name
            storage: createJSONStorage(() => localStorage),
        }
    )
);

export default useBikeStore;
