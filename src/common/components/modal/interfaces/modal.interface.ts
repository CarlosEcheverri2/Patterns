export type TModal = {
  className?: string;
  children: React.ReactNode;
  isOpen: boolean;
  onClose?: () => void;
};
