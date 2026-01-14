import React, { useState } from "react";
import {
  LayoutGrid,
  Share2,
  Box,
  ArrowRightLeft,
  Server,
  Shield,
  Activity,
  Network,
  Bell,
  Settings,
  ChevronDown,
  MoreHorizontal,
  Search,
  Download,
  Clock,
  Heart,
  Zap,
  AlertCircle,
  Menu,
  X,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import Sidebar from "./components/Sidebar";
import { motion } from "framer-motion";

import Badge from "./components/Badge";
import MetricCard from "./components/Card";
import { TRAFFIC_DATA } from "./data/data";
import { SERVICES_DATA } from "./data/data";
import { GATEWAYS_DATA } from "./data/data";

export default function ServiceMeshDashboard() {
  const [timeRange, setTimeRange] = useState("1W");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-black text-zinc-300 font-sans overflow-hidden selection:bg-emerald-500/30">
      <Sidebar
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative w-full">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-0 h-full w-full opacity-10 pointer-events-none"></div>

        <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-4 lg:px-8 bg-zinc-950/30 backdrop-blur-md z-10 shrink-0">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden text-zinc-400 hover:text-white"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div className="hidden sm:flex items-center gap-4">
              <span className="text-zinc-500">Platform</span>
              <span className="text-zinc-700">/</span>
              <span className="text-white font-medium">Overview</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full text-sm hover:border-zinc-700 transition-colors max-w-[150px] sm:max-w-none">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] shrink-0"></div>
              <span className="text-zinc-300 truncate">
                production-us-east-1
              </span>
              <ChevronDown size={14} className="text-zinc-500 shrink-0" />
            </button>
            <div className="h-6 w-px bg-zinc-800 hidden sm:block"></div>
            <button className="text-zinc-400 hover:text-white transition-colors p-1">
              <Bell size={20} />
            </button>
            <button className="text-zinc-400 hover:text-white transition-colors p-1">
              <Settings size={20} />
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 z-0 scrollbar-hide">
          <div className="max-w-7xl mx-auto space-y-6 pb-6">
            <motion.div
              initial={{ translateY: "-100%" }}
              animate={{ translateY: 0 }}
              transition={{
                duration: 0.5,
                ease: "circOut",
                staggerChildren: 0.08,
                delayChildren: 0.1,
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 "
            >
              <MetricCard
                value="12.4k"
                badgeValue="+12.3%"
                badgeColor="green"
                icon={<Activity size={12} />}
              />
              <MetricCard
                value="99.98%"
                badgeValue="24h Avg"
                badgeColor="gray"
                icon={<Clock size={12} />}
              />
              <MetricCard
                value="42ms"
                badgeValue="+12.3%"
                badgeColor="red"
                icon={<Zap size={12} />}
              />
              <MetricCard
                value="142/145"
                badgeValue="Healthy"
                badgeColor="green"
                icon={<Heart size={12} />}
              />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-min lg:h-[400px]">
              {/* Traffic Chart */}
              <div className="col-span-1 lg:col-span-2 bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-4 sm:p-6 flex flex-col relative h-[350px] lg:h-full">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-4">
                  <div>
                    <h2 className="text-lg font-medium text-white mb-1">
                      Ingress Traffic Volume
                    </h2>
                    <p className="text-sm text-zinc-500">
                      Requests per second (5m window)
                    </p>
                  </div>
                  <div className="flex bg-zinc-900 p-0.5 rounded-lg border border-zinc-800 w-full sm:w-auto overflow-x-auto">
                    {["1H", "6H", "24H", "1W", "Custom"].map((t) => (
                      <button
                        key={t}
                        onClick={() => setTimeRange(t)}
                        className={`flex-1 sm:flex-none px-3 py-1 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                          timeRange === t
                            ? "bg-zinc-800 text-white shadow-sm"
                            : "text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <motion.div  initial={{ translateY: "-100%"  }}
              animate={{ translateY: 0 }}
              transition={{
                duration: 0.4,
                ease: "circOut",
               
              }} className="flex-1 w-full min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={TRAFFIC_DATA}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#27272a"
                      />
                      <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#71717a", fontSize: 12 }}
                        dy={10}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#18181b",
                          borderColor: "#27272a",
                          borderRadius: "8px",
                          border: "1px solid #27272a",
                        }}
                        itemStyle={{
                          color: "#fff",
                        }}
                        labelStyle={{
                          color: "#fff",
                        }}
                        cursor={{ fill: "rgba(255,255,255,0.05)" }}
                      />
                      <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                        {TRAFFIC_DATA.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={
                              index === TRAFFIC_DATA.length - 1
                                ? "#e4e4e7"
                                : "#52525b"
                            }
                            fillOpacity={
                              index === TRAFFIC_DATA.length - 1 ? 0.9 : 0.5
                            }
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>
              </div>

              {/* Gateways Panel */}
              <div className="col-span-1 bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-4 sm:p-6 flex flex-col h-[350px] lg:h-full">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-medium text-white">Gateways</h2>
                  <button className="text-xs text-zinc-500 hover:text-white">
                    View All
                  </button>
                </div>

                <div className="flex-1 space-y-5 overflow-y-auto custom-scrollbar pr-2">
                  {GATEWAYS_DATA.map((gw, i) => (
                    <motion.div
                      key={i}
                      initial={{
                        opacity: 0,

                        filter: "blur(60px)",
                      }}
                      animate={{
                        opacity: 1,

                        filter: "blur(0px)",
                      }}
                      transition={{
                        duration: 0.5,
                        ease: "circIn",
                        delay: i * 0.05,
                      }}
                      className="flex justify-between items-start  group cursor-default"
                    >
                      <div className="flex gap-3">
                        <div
                          className={`mt-1.5 w-2 h-2 rounded-full animate-pulse ${
                            gw.status === "green"
                              ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]"
                              : "bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.4)]"
                          }`}
                        />
                        <div>
                          <div className="text-sm text-zinc-200 font-medium transition-colors">
                            {gw.name}
                          </div>
                          <div className="text-xs text-zinc-600 font-mono mt-0.5">
                            {gw.cluster}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-mono font-medium ${
                          gw.value.includes("Latency")
                            ? "text-orange-400"
                            : "text-zinc-500"
                        }`}
                      >
                        {gw.value}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Table */}
            <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-zinc-800/60 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                  <h2 className="text-lg font-medium text-white mb-1">
                    Active Services
                  </h2>
                  <p className="text-sm text-zinc-500">
                    Real-time metrics for service mesh workloads.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <div className="relative w-full sm:w-auto">
                    <Search
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
                      size={14}
                    />
                    <input
                      type="text"
                      placeholder="Filter services..."
                      className="bg-zinc-900 border border-zinc-800 rounded-lg pl-9 pr-3 py-1.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-700 w-full sm:w-64"
                    />
                  </div>
                  <button className="flex items-center justify-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors">
                    <Download size={14} />
                    Export
                  </button>
                </div>
              </div>

              <div className="w-full overflow-x-auto">
                <table className="w-full text-left  min-w-[800px]">
                  <thead>
                    <tr className="border-b border-zinc-800/60 text-xs uppercase tracking-wider text-zinc-500 font-medium">
                      <th className="p-4 w-12 text-center">
                        <input
                          type="checkbox"
                          className="rounded bg-zinc-800 border-zinc-700"
                        />
                      </th>
                      <th className="p-4 font-semibold">Service Name</th>
                      <th className="p-4 font-semibold">Namespace</th>
                      <th className="p-4 font-semibold">Status</th>
                      <th className="p-4 font-semibold text-right">
                        Success Rate
                      </th>
                      <th className="p-4 font-semibold text-right">
                        Latency (P95)
                      </th>
                      <th className="p-4 font-semibold text-right">REQ/S</th>
                      <th className="p-4 w-12"></th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {SERVICES_DATA.map((service) => (
                      <motion.tr
                        key={service.id}
                        initial={{
                          opacity: 0,

                          filter: "blur(60px)",
                        }}
                        whileInView={{
                          opacity: 1,

                          filter: "blur(0px)",
                        }}
                        transition={{
                          duration: 0.7,
                          ease: "circIn",
                        }}
                        className="border-b border-zinc-800/40 hover:bg-zinc-800/20 transition-colors group"
                      >
                        <td className="p-4 text-center">
                          <input type="checkbox" className="rounded " />
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="p-1.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                              <Box size={14} />
                            </div>
                            <span className="font-medium text-zinc-200 group-hover:text-white">
                              {service.name}
                            </span>
                          </div>
                        </td>
                        <td className="p-4 text-zinc-500 font-mono text-xs">
                          {service.namespace}
                        </td>
                        <td className="p-4">
                          <Badge
                            type={
                              service.status === "Healthy" ? "green" : "red"
                            }
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                service.status === "Healthy"
                                  ? "bg-emerald-500"
                                  : "bg-rose-500"
                              }`}
                            ></span>
                            {service.status}
                          </Badge>
                        </td>
                        <td className="p-4 text-right font-mono text-zinc-300">
                          {service.successRate}
                        </td>
                        <td className="p-4 text-right font-mono text-zinc-300">
                          {service.latency}
                        </td>
                        <td className="p-4 text-right font-mono text-zinc-300">
                          {service.reqs}
                        </td>
                        <td className="p-4 text-zinc-600 hover:text-zinc-300 cursor-pointer text-center">
                          <MoreHorizontal size={16} />
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
