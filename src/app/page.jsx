"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import { BubbleChart, BarLineChart, MISMultiLineChart } from "../components/Charts";
import FilterBar from "../components/FilterBar";

export default function Home() {
  const [data, setData] = useState(null);
  const [days, setDays] = useState("30");

  useEffect(() => {
    setData(null);
    fetch(`/api/data?days=${days}`)
      .then(res => res.json())
      .then(setData);
  }, [days]);

  if (!data) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="p-6 grid gap-6">
        <FilterBar selected={days} onChange={setDays} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <StatCard title="AUM" value={data.aum.value} change={data.aum.change} />
          <StatCard title="SIP" value={data.sip.value} change={data.sip.change} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {data.stats.map(stat => (
            <StatCard key={stat.title} title={stat.title} value={stat.value} change={0} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
            <h3 className="font-semibold mb-2">Clients</h3>
            <BubbleChart />
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
            <h3 className="font-semibold mb-2">SIP Business</h3>
            <BarLineChart />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h3 className="font-semibold mb-2">Monthly MIS</h3>
          <MISMultiLineChart data={data.mis} />
        </div>
      </main>
    </div>
  );
}