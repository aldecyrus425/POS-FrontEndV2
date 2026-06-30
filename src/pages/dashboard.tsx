import React from "react";
import {
  FaSignOutAlt,
} from "react-icons/fa";
import { stats } from "../data/dashboardStats";
import { management } from "../data/managementCards";
import { StatCard } from "../components/statCard";
import { ManagementCard } from "../components/managementProp";

const Dashboard = () => {

  return (
    <div className="min-h-screen bg-[#eef2f7] font-sans">
      {/* Header */}
      <header className="h-[58px] bg-[#0d87c8] shadow-sm flex items-center justify-between px-8">
        <h1 className="text-white font-semibold text-[18px] tracking-[0.2px]">
          Admin Dashboard
        </h1>

        <div className="flex items-center gap-6 text-white text-[14px]">
          <span>0</span>

          <button className="flex items-center gap-2 uppercase font-medium hover:opacity-80 transition">
            ADMIN
          </button>

          <button className="hover:opacity-80 transition">
            <FaSignOutAlt className="text-[18px]" />
          </button>
        </div>
      </header>

      <main className="px-8 pt-5 pb-10">
        <section>
          <h2 className="text-[#243b5a] text-[15px] font-semibold mb-4">
            Today's Snapshot
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-[1390px]">
            {stats.map((item) => (
              <StatCard key={item.title} {...item} />
            ))}
          </div>
        </section>

        {/* Management */}
        <section className="mt-6">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-8">
            <div>
              <h2 className="text-[#243b5a] text-[15px] font-semibold mb-4">
                Management
              </h2>

              <div className="hidden md:grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <ManagementCard
                    {...management[0]}
                    className="h-[214px] text-[38px]"
                  />
                  <ManagementCard
                    {...management[3]}
                    className="h-[100px] text-[34px]"
                  />
                  <ManagementCard
                    {...management[5]}
                    className="h-[100px] text-[34px]"
                  />
                </div>

                <div className="space-y-4">
                  <ManagementCard
                    {...management[1]}
                    className="h-[99px] text-[34px]"
                  />
                  <ManagementCard
                    {...management[2]}
                    className="h-[99px] text-[34px]"
                  />
                  <ManagementCard
                    {...management[4]}
                    className="h-[100px] text-[34px]"
                  />
                  <ManagementCard
                    {...management[6]}
                    className="h-[100px] text-[34px]"
                  />
                </div>
              </div>

              <div className="grid md:hidden gap-4">
                {management.map((item) => (
                  <ManagementCard
                    key={item.title}
                    {...item}
                    className="h-[110px] text-[34px]"
                  />
                ))}
              </div>
            </div>

            <aside>
              <h2 className="text-[#243b5a] text-[15px] font-semibold mb-8">
                Recent Orders
              </h2>

              <div className="flex justify-center items-center h-[320px] text-[#68758a] text-[15px]">
                No recent orders.
              </div>
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
};





export default Dashboard;