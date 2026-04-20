import { create } from "zustand"

export const useUIStore = create((set) =>({
    modal: null,
    confirm: null,

    openModal: (tittle, message, onClose) =>
        set({
            modal: {tittle, message, onClose}
        }),

    closeModal: () =>({modal: null}),

    openConfirm: ({title, message, onConfirm, onCancel}) =>
        set({
            confirm: {title, message, onConfirm, onCancel}
        }),
    closeConfirm: () => set({confirm: null})
}))