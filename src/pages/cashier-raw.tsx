import React from "react";
import {
  FiArrowLeft,
  FiSearch,
  FiX,
  FiGrid,
  FiShoppingBag,
  FiList,
  FiPrinter,
  FiLogOut,
  FiMinus,
  FiPlus,
} from "react-icons/fi";
import { FaRegImage } from "react-icons/fa6";
import { BsLayersFill } from "react-icons/bs";

const products = [
  { id: 1, name: "Product 1", price: "₱12.00" },
  { id: 2, name: "Product 2", price: "₱12.00" },
  { id: 3, name: "Product 3", price: "₱12.00" },
];

const orderItems = [
  {
    id: 1,
    name: "Product 99",
    qty: 3,
    subtotal: "₱36.00",
    formula: "3 x ₱12.00 =",
    image: false,
  },
  {
    id: 2,
    name: "Product 3",
    qty: 14,
    subtotal: "₱168.00",
    formula: "14 x ₱12.00 =",
    image: true,
  },
];

const HeaderButton = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label?: string;
}) => (
  <button className="flex items-center gap-2 rounded-md bg-[#0d87c9] px-3 py-2 text-[13px] font-semibold text-white transition hover:bg-[#0a75af] active:scale-[0.98]">
    {icon}
    {label && <span>{label}</span>}
  </button>
);

const ProductCard = ({
  name,
  price,
}: {
  name: string;
  price: string;
}) => (
  <article className="w-[200px] overflow-hidden rounded-xl border border-[#e8edf3] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
    <div className="flex h-[118px] items-center justify-center bg-[#c8d0da]">
      <FaRegImage className="text-[88px] text-white/90" />
    </div>

    <div className="px-3 pt-3 pb-3">
      <h3 className="text-[16px] font-semibold leading-none text-[#1f2937]">
        {name}
      </h3>

      <p className="mt-1 text-[15px] text-[#475569]">{price}</p>

      <button className="mt-3 flex h-9 w-full items-center justify-center rounded-md bg-[#d7ecfb] font-semibold text-[#0668a8] transition hover:bg-[#c6e4fa]">
        <FiPlus className="mr-1" />
        Add
      </button>
    </div>
  </article>
);

const OrderItem = ({
  name,
  qty,
  subtotal,
  formula,
  image,
}: {
  name: string;
  qty: number;
  subtotal: string;
  formula: string;
  image: boolean;
}) => (
  <div className="flex items-center gap-4 rounded-xl border border-[#eceff3] bg-white p-3 shadow-sm">
    <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-md bg-[#d7dde4]">
      {image ? (
        <FaRegImage className="text-[34px] text-white" />
      ) : (
        <span className="text-[11px] font-medium text-[#475569]">Custom</span>
      )}
    </div>

    <div className="flex-1">
      <h4 className="text-[15px] font-semibold text-[#111827]">{name}</h4>

      <div className="mt-3 flex items-center gap-4">
        <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eef2f7] text-[#475569] transition hover:bg-[#dde6ef]">
          <FiMinus />
        </button>

        <span className="w-5 text-center text-[18px] font-bold">{qty}</span>

        <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eef2f7] text-[#475569] transition hover:bg-[#dde6ef]">
          <FiPlus />
        </button>
      </div>
    </div>

    <div className="text-right">
      <p className="text-[13px] text-[#7c8797]">{formula}</p>
      <p className="text-[18px] font-bold text-[#0075cf]">{subtotal}</p>
    </div>
  </div>
);

export default function Cash() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f5f7fb] font-sans text-[#1f2937]">
      {/* LEFT SIDE */}
      <main className="flex flex-1 flex-col">
        {/* HEADER */}
        <header className="flex h-[56px] items-center justify-between bg-[#0b86c9] px-6 shadow-sm">
          <div className="flex items-center gap-4">
            <button className="rounded border border-white/60 p-1 text-white transition hover:bg-white/10">
              <FiArrowLeft className="text-[22px]" />
            </button>

            <h1 className="text-[34px] font-bold tracking-tight text-white">
              POS
            </h1>
          </div>

          <nav className="flex items-center gap-3">
            <span className="px-2 text-lg font-medium text-white">ADMIN</span>
            <button className="text-white transition hover:opacity-80">
              <FiLogOut className="text-[22px]" />
            </button>
          </nav>
        </header>

        {/* SEARCH */}
        <section className="px-5 pt-4">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-[#64748b]" />

            <input
              defaultValue="pr"
              className="h-12 w-full rounded-lg border border-[#d9e0e8] bg-[#f7f9fc] pl-10 pr-10 text-[18px] outline-none focus:border-[#0b86c9]"
            />

            <button className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#b6bec9] p-[2px] text-white transition hover:bg-[#9ca7b5]">
              <FiX size={12} />
            </button>
          </div>

          {/* FILTERS */}
          <div className="mt-4 flex gap-2">
            <button className="rounded-lg bg-[#0b86c9] px-4 py-3 text-[15px] font-semibold text-white shadow">
              All
            </button>

            <button className="rounded-lg border border-[#e4e7ec] bg-white px-5 py-3 text-[15px] font-semibold text-[#374151] transition hover:bg-gray-50">
              P
            </button>
          </div>

          {/* PRODUCT GRID */}
          <div className="mt-5 flex flex-wrap gap-4">
            {products.map((item) => (
              <ProductCard
                key={item.id}
                name={item.name}
                price={item.price}
              />
            ))}
          </div>
        </section>
      </main>

      {/* RIGHT PANEL */}
      <aside className="flex w-[420px] flex-col border-l border-[#dfe5eb] bg-white">
        <div className="flex items-center justify-between border-b border-[#eceff3] px-6 py-5">
          <h2 className="text-[24px] font-bold text-[#14213d]">
            Current Order
          </h2>

          <button className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-[#64748b] shadow-md transition hover:bg-gray-50">
            <BsLayersFill />
            Layout 2
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-auto px-6 py-5">
          {orderItems.map((item) => (
            <OrderItem key={item.id} {...item} />
          ))}
        </div>

        <div className="border-t border-[#eceff3] px-6 py-6">
          <div className="flex items-end justify-between">
            <span className="text-[18px] text-[#475569]">Total</span>

            <span className="text-[44px] font-bold text-[#14213d]">
              ₱204.00
            </span>
          </div>

          <button className="mt-6 h-14 w-full rounded-xl bg-[#2bc45a] text-[24px] font-bold text-white transition hover:bg-[#25b450] active:scale-[0.99]">
            Checkout
          </button>

          <div className="mt-4 flex gap-3">
            <button className="flex h-14 flex-1 items-center justify-center gap-2 rounded-xl bg-[#6466f1] text-[20px] font-semibold text-white transition hover:bg-[#5658e8]">
              <FiPlus className="rounded-full bg-white text-[#6466f1]" />
              Custom
            </button>

            <button className="flex h-14 flex-1 items-center justify-center gap-2 rounded-xl bg-[#f3b600] text-[20px] font-semibold text-white transition hover:bg-[#dea500]">
              <FiPrinter />
              Save
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}