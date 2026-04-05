import { Dashboard } from "@/components/dashboard";
import { DashboardExtreme } from "@/components/dashboard-extreme";
import { DashboardWithChart } from "@/components/dashboard-with-chart";
import { Final } from "@/components/final";
import { Mera } from "@/components/mera";
import Image from "next/image";

export default function Home() {
  return (
    /*<div>
      <Dashboard />
    </div>
    */
   /*<div>
    <DashboardExtreme />
   </div>*/
   <div>
    <DashboardWithChart />
   </div>
  
  );
}
