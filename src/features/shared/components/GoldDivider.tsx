export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="h-px flex-1 gold-gradient" />
      <div className="w-2 h-2 rounded-full gold-gradient" />
      <div className="h-px flex-1 gold-gradient" />
    </div>
  );
}



