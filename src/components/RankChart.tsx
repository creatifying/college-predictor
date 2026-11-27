"use client";
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

export default function RankChart({ programs, mobile = false }: { programs: { programName: string; closingRank: number }[]; mobile?: boolean }) {
  return <ResponsiveContainer width="100%" height="100%"><BarChart data={programs.map(p => ({ name: p.programName.length > (mobile ? 20 : 40) ? p.programName.slice(0, mobile ? 18 : 38) + "…" : p.programName, closingRank: p.closingRank }))} layout="vertical" margin={{ top: 10, right: 20, left: 0, bottom: 10 }}><CartesianGrid strokeDasharray="3 3" horizontal vertical={false}/><XAxis type="number" fontSize={12}/><YAxis dataKey="name" type="category" width={mobile ? 100 : 180} fontSize={12}/><Tooltip formatter={value => [Number(value).toLocaleString(), "Closing rank"]}/><Bar dataKey="closingRank" fill="#087d75" radius={[0,4,4,0]} barSize={16}/></BarChart></ResponsiveContainer>;
}
