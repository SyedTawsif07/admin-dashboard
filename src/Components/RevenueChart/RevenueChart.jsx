
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

const revenueData = [
    { month: "Jan", revenue: 4000 },
    { month: "Feb", revenue: 5500 },
    { month: "Mar", revenue: 4800 },
    { month: "Apr", revenue: 7000 },
    { month: "May", revenue: 6200 },
    { month: "Jun", revenue: 8500 },
    { month: "Jul", revenue: 7500 },
    { month: "Aug", revenue: 9500 },
    { month: "Sep", revenue: 8200 },
    { month: "Oct", revenue: 11000 },
    { month: "Nov", revenue: 10000 },
    { month: "Dec", revenue: 12500 },
];

const RevenueChart = () => {
    return (
        <div className="bg-base-100 p-6 rounded-2xl shadow-sm border border-base-300">
            <div className="mb-6">
                <h2 className="text-xl font-bold">Revenue Analytics</h2>
                <p className="text-sm text-base-content/60">
                    Monthly revenue overview
                </p>
            </div>

            <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                        <defs>
                            <linearGradient id="revenueColor" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid strokeDasharray="3 3" vertical={false} />

                        <XAxis dataKey="month" />
                        <YAxis />

                        <Tooltip />

                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#8b5cf6"
                            strokeWidth={3}
                            fill="url(#revenueColor)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default RevenueChart;
