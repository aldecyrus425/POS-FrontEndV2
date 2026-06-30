interface ManagementProps {
  title: string;
  icon: React.ReactNode;
  color: string;
  className?: string;
}

export const ManagementCard = ({ title, icon, color, className = "", }: ManagementProps) => (
  <button className={`${color} ${className}
      rounded-[14px]
      shadow-md
      text-white
      w-full
      flex
      flex-col
      items-center
      justify-center
      gap-4
      transition-all
      duration-200
      hover:brightness-105
      hover:-translate-y-0.5
      active:translate-y-0
      focus:outline-none
      focus:ring-4
      focus:ring-white/30`}
  >
    <div className="text-[1em]">{icon}</div>
    <span className="font-semibold text-[16px]">{title}</span>
  </button>
);