import { FaCoins, FaMoneyCheckAlt, FaShoppingCart} from "react-icons/fa";

export const stats = [
    {
      title: "Sales Today",
      value: "₱0.00",
      icon: <FaCoins className="text-[26px]" />,
      valueColor: "text-[#1f2937]",
    },
    {
      title: "Debt Paid Today",
      value: "₱0.00",
      icon: <FaMoneyCheckAlt className="text-[24px]" />,
      valueColor: "text-[#00a83d]",
    },
    {
      title: "Orders Today",
      value: "0",
      icon: <FaShoppingCart className="text-[24px]" />,
      valueColor: "text-[#1f2937]",
    },
  ];