import { create } from 'zustand';

export interface Props {
  isLoading: boolean;
  porcent: number;
  text: string;
  messages: string;
}

const useProgressBar = create<Props>((set) => ({
  isLoading: false,
  porcent: 0,
  text: '',
  messages: '', // success | warning | error
  setIsLoading: () => set({ isLoading: true }),
  /*increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  updateText: (newText) => set({ text: newText }),*/
}));

export default useProgressBar;
