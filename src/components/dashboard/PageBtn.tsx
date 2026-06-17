interface PageBtnProps {
  onClick: () => void;
  disabled: boolean;
  children: React.ReactNode;
}

export default function PageBtn({ onClick, disabled, children }: PageBtnProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="px-3 py-1.5 text-[10px] tracking-widest border border-border text-muted-foreground hover:text-white hover:border-foreground disabled:opacity-30 disabled:cursor-not-allowed rounded-lg transition-all font-medium"
    >
      {children}
    </button>
  );
}
