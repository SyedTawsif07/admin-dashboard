import {
    Users,
    ShoppingCart,
    Package,
    Wallet
} from "lucide-react";

const Dashboard = () => {

    const stats = [
        {
            title: "Total Users",
            value: "2,450",
            growth: "+12.5% this month",
            icon: Users,
            color: "text-violet-600",
            bg: "bg-violet-500/10"
        },
        {
            title: "Total Orders",
            value: "1,280",
            growth: "+8.2% this month",
            icon: ShoppingCart,
            color: "text-blue-600",
            bg: "bg-blue-500/10"
        },
        {
            title: "Total Products",
            value: "850",
            growth: "+5.4% this month",
            icon: Package,
            color: "text-orange-600",
            bg: "bg-orange-500/10"
        },
        {
            title: "Total Revenue",
            value: "$24,500",
            growth: "+15.8% this month",
            icon: Wallet,
            color: "text-emerald-600",
            bg: "bg-emerald-500/10"
        }
    ];

    return (
        <div className="p-8">

            {/* Welcome Section */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold">
                    Dashboard Overview
                </h2>

                <p className="text-base-content/50 mt-1">
                    Here's what's happening with your business today.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                {stats.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.title}
                            className="bg-base-100 p-6 rounded-2xl border border-base-300 shadow-sm hover:shadow-lg transition-all duration-300"
                        >

                            <div className="flex items-center justify-between">

                                <div>
                                    <p className="text-sm text-base-content/50 font-medium">
                                        {item.title}
                                    </p>

                                    <h3 className="text-2xl font-bold mt-2">
                                        {item.value}
                                    </h3>
                                </div>

                                <div className={`${item.bg} ${item.color} p-4 rounded-xl`}>
                                    <Icon size={25} />
                                </div>

                            </div>

                            <p className="text-xs text-emerald-500 font-semibold mt-5">
                                {item.growth}
                            </p>

                        </div>
                    );
                })}

            </div>

        </div>
    );
};

export default Dashboard;
