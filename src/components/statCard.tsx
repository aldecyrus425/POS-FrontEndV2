interface StatProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  valueColor: string;
}

export const StatCard = ({ title, value, icon, valueColor }: StatProps) => (
  <article className="bg-white rounded-[14px] shadow-md h-[88px] flex items-center px-4 hover:shadow-lg transition">
    <div className="w-[50px] h-[56px] rounded-[10px] bg-[#dff0fb] flex items-center justify-center text-[#0d87c8]">
      {icon}
    </div>

    <div className="ml-4 leading-tight">
      <p className="text-[14px] text-[#5c6778]">{title}</p>
      <p className={`font-bold text-[18px] mt-1 ${valueColor}`}>{value}</p>
    </div>
  </article>
);