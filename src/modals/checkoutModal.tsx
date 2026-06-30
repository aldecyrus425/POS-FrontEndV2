import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { FaPesoSign } from "react-icons/fa6";

export default function CheckoutModal() {
  const [paymentType, setPaymentType] = useState("Cash");

  const paymentMethods = ["Cash", "E-Wallet", "Bank", "Card"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-[390px] rounded-3xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6">
          <h2 className="text-[40px] font-bold text-slate-900">
            Checkout
          </h2>

          <button className="text-slate-400 transition hover:text-slate-700">
            <IoClose size={36} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 pb-6">

          {/* Grey Card */}
          <div className="mt-4 rounded-xl bg-[#edf2f8] p-4">

            {/* Search */}
            <input
              placeholder="Search or enter name..."
              className="h-11 w-full rounded-lg border border-[#1b9df0] bg-white px-4 text-center outline-none focus:ring-2 focus:ring-[#1b9df0]"
            />

            {/* Discount */}
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-slate-600">Subtotal</span>

              <span className="font-semibold text-slate-700">
                ₱72.00
              </span>
            </div>

            <div className="mt-2 flex gap-2">
              <input
                defaultValue={0}
                className="flex-1 rounded-lg border bg-white px-4 py-2 text-right outline-none"
              />

              <button className="flex h-10 w-10 items-center justify-center rounded-md bg-white border">
                <FaPesoSign className="text-[#0b84d7]" />
              </button>

              <button className="flex h-10 w-10 items-center justify-center rounded-md bg-[#dfe7f0] font-semibold text-slate-700">
                %
              </button>
            </div>

            <hr className="my-4" />

            {/* Total */}
            <div className="text-center">
              <p className="text-[18px] text-slate-700">
                Total Amount Due
              </p>

              <h1 className="text-[58px] font-bold text-[#0b84d7]">
                ₱72.00
              </h1>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-4 flex border-b">
            <button className="flex-1 border-b-2 border-transparent py-3 text-slate-700">
              Cash
            </button>

            <button className="flex-1 border-b-2 border-[#0b84d7] py-3 font-semibold text-[#0b84d7]">
              E-Cash/Split
            </button>
          </div>

          {/* Payment */}
          <div className="mt-5">
            <h3 className="font-semibold text-slate-800">
              Add a Payment
            </h3>

            <div className="mt-3 flex gap-2">
              <input
                defaultValue="72.00"
                className="flex-1 rounded-lg border px-4 py-3 text-[28px] outline-none"
              />

              <button className="rounded-lg bg-[#1696e6] px-7 text-xl font-semibold text-white hover:bg-[#0d85d1]">
                Add
              </button>
            </div>

            {/* Methods */}
            <div className="mt-4 flex gap-2">
              {paymentMethods.map((item) => (
                <button
                  key={item}
                  onClick={() => setPaymentType(item)}
                  className={`flex-1 rounded-lg border py-3 font-medium transition ${
                    paymentType === item
                      ? "bg-[#0b84d7] text-white border-[#0b84d7]"
                      : "bg-white hover:bg-slate-50"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="mt-8 space-y-3 text-[17px]">
            <div className="flex justify-between">
              <span>Total Paid</span>

              <span className="font-bold">₱0.00</span>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold text-red-600">
                Remaining
              </span>

              <span className="font-bold text-red-600">
                ₱72.00
              </span>
            </div>
          </div>

          {/* Button */}
          <button className="mt-8 h-14 w-full rounded-xl bg-[#cfd5de] text-xl font-semibold text-white">
            Confirm Payment
          </button>
        </div>
      </div>
    </div>
  );
}