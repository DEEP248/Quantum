import { create } from 'zustand';

const useStore = create((set) => ({
    // Theme
    theme: 'dark',
    toggleTheme: () =>
        set((state) => {
            const next = state.theme === 'dark' ? 'light' : 'dark';
            document.documentElement.classList.toggle('dark', next === 'dark');
            document.documentElement.classList.toggle('light', next === 'light');
            return { theme: next };
        }),

    // Cursor
    cursorVariant: 'default',
    cursorText: '',
    setCursorVariant: (variant) => set({ cursorVariant: variant }),
    setCursorText: (text) => set({ cursorText: text }),

    // Loading
    isLoaded: false,
    setLoaded: () => set({ isLoaded: true }),

    // Command Palette
    commandPaletteOpen: false,
    toggleCommandPalette: () =>
        set((state) => ({ commandPaletteOpen: !state.commandPaletteOpen })),
    setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),

    // Modal
    modalOpen: false,
    modalContent: null,
    openModal: (content) => set({ modalOpen: true, modalContent: content }),
    closeModal: () => set({ modalOpen: false, modalContent: null }),

    // Scroll
    scrollProgress: 0,
    setScrollProgress: (progress) => set({ scrollProgress: progress }),
}));

export default useStore;
