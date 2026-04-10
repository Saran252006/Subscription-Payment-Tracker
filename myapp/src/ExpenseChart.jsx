import React, { useMemo } from "react";
import { Pie, Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  ArcElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

ChartJS.register(
  ArcElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler
);

/* 🎨 Dynamic Colors */
const generateColors = (count) => {
  const colors = [
    "#6366f1","#3b82f6","#22c55e","#f59e0b",
    "#ef4444","#14b8a6","#8b5cf6","#ec4899"
  ];
  return Array.from({ length: count }, (_, i) => colors[i % colors.length]);
};

function ExpenseChart({ subscriptions = [], currency = "$" }) {

/* ⚡ Optimized data */
const prices = useMemo(() => 
  subscriptions.map(s => Number(s.price)), 
[subscriptions]);

const labels = useMemo(() => 
  subscriptions.map(s => s.name), 
[subscriptions]);

/* 🧠 Center Text Plugin (Improved) */
const centerText = {
  id: "centerText",
  beforeDraw(chart) {

    const { width, height, ctx } = chart;

    ctx.save();

    const total = chart.config.data.datasets[0].data
      .reduce((a,b)=>a+b,0);

    ctx.font = "bold 18px Inter";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText(
      `${currency}${total}`,
      width / 2,
      height / 2 - 10
    );

    ctx.font = "12px Inter";
    ctx.fillStyle = "#6b7280";

    ctx.fillText(
      "Total",
      width / 2,
      height / 2 + 15
    );

    ctx.restore();
  }
};

/* 🥧 PIE CHART */
const pieData = {
  labels,
  datasets:[
    {
      data:prices,
      backgroundColor: generateColors(prices.length),
      borderWidth:0,
      hoverOffset:18,
      borderRadius:6
    }
  ]
};

const pieOptions = {
  plugins:{
    legend:{
      position:"bottom"
    }
  },
  cutout:"65%",
  animation:{
    animateRotate:true,
    duration:1400
  }
};

/* 📈 LINE CHART (sorted for better UX) */
const sortedSubs = [...subscriptions].sort(
  (a,b)=> new Date(a.date) - new Date(b.date)
);

const lineData = {
  labels: sortedSubs.map(s => s.name),
  datasets:[
    {
      label:"Monthly Spending",
      data: sortedSubs.map(s => Number(s.price)),

      borderColor:"#6366f1",
      backgroundColor:"rgba(99,102,241,0.15)",

      tension:0.45,
      fill:true,

      pointBackgroundColor:"#6366f1",
      pointBorderColor:"#ffffff",
      pointBorderWidth:2,
      pointRadius:5,
      pointHoverRadius:8,

      borderWidth:3
    }
  ]
};

const lineOptions = {
  plugins:{
    legend:{ display:false }
  },
  scales:{
    x:{ grid:{ display:false } },
    y:{
      grid:{ color:"#e5e7eb" },
      ticks:{ stepSize:10 }
    }
  },
  interaction:{
    mode:"index",
    intersect:false
  },
  animation:{
    duration:1500
  }
};

return(

<div className="chart-grid">

  {/* 🥧 PIE */}
  <div className="chart-box">

    <h4>📊 Subscription Breakdown</h4>

    {subscriptions.length > 0 ? (

      <Pie
        data={pieData}
        options={pieOptions}
        plugins={[centerText]}
      />

    ) : (

      <p className="empty-chart">
        📊 No data yet. Add subscriptions to see insights!
      </p>

    )}

  </div>

  {/* 📈 LINE */}
  <div className="chart-box">

    <h4>📈 Spending Trend</h4>

    {subscriptions.length > 0 ? (

      <Line data={lineData} options={lineOptions}/>

    ) : (

      <p className="empty-chart">
        📊 No data to display
      </p>

    )}

  </div>

</div>

);

}

export default ExpenseChart;