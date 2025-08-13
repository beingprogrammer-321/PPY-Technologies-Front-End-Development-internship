export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const days = searchParams.get("days") || "30";

  const aumChange = {
    "3": { value: "₹5,10,000", change: 1.5 },
    "7": { value: "₹5,20,000", change: 2.0 },
    "10": { value: "₹5,25,000", change: 2.3 },
    "30": { value: "₹5,00,000", change: 2.5 }
  };

  const sipChange = {
    "3": { value: "₹1,22,000", change: -0.5 },
    "7": { value: "₹1,24,000", change: 0.2 },
    "10": { value: "₹1,26,000", change: 0.5 },
    "30": { value: "₹1,20,000", change: -1.2 }
  };

  const stats = [
    { title: "Purchases", value: Math.floor(Math.random() * 200) },
    { title: "Redemptions", value: Math.floor(Math.random() * 200) },
    { title: "Rejected Transactions", value: Math.floor(Math.random() * 10) },
    { title: "SIP Rejections", value: Math.floor(Math.random() * 10) },
    { title: "New SIP", value: Math.floor(Math.random() * 60) }
  ];

  return Response.json({
    aum: aumChange[days],
    sip: sipChange[days],
    stats,
    mis: generateMISData()
  });
}

function generateMISData() {
  return {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      { label: "Revenue", data: Array.from({ length: 6 }, () => Math.floor(Math.random() * 100)), borderColor: "rgb(75, 192, 192)", fill: false },
      { label: "Expenses", data: Array.from({ length: 6 }, () => Math.floor(Math.random() * 100)), borderColor: "rgb(255, 99, 132)", fill: false },
      { label: "Profit", data: Array.from({ length: 6 }, () => Math.floor(Math.random() * 100)), borderColor: "rgb(54, 162, 235)", fill: false }
    ]
  };
}