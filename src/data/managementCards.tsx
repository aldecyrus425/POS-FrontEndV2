import { FaCashRegister, FaClipboardList, FaTag, FaChartLine, FaChartPie, FaUsersCog, FaCog } from "react-icons/fa";

export const management = [
    {
      title: "POS",
      icon: <FaCashRegister />,
      color: "bg-[#209ddc]",
      large: true,
    },
    {
      title: "View Orders",
      icon: <FaClipboardList />,
      color: "bg-[#209ddc]",
    },
    {
      title: "Product List",
      icon: <FaTag />,
      color: "bg-[#209ddc]",
    },
    {
      title: "Analytics",
      icon: <FaChartLine />,
      color: "bg-[#18a844]",
    },
    {
      title: "Finance",
      icon: <FaChartPie />,
      color: "bg-[#4f46e5]",
    },
    {
      title: "Cashiers",
      icon: <FaUsersCog />,
      color: "bg-[#e22222]",
    },
    {
      title: "Settings",
      icon: <FaCog />,
      color: "bg-[#747b89]",
    },
  ];