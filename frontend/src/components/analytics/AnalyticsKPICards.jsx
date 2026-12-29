import { motion } from "framer-motion";
import {
    Shield,
    ShieldCheck,
    ShieldAlert,
    Activity,
} from "lucide-react";

const cards = [
    {
        key: "total_scans",
        title: "Total Scans",
        icon: Shield,
        color: "cyan",
    },
    {
        key: "safe",
        title: "Safe",
        icon: ShieldCheck,
        color: "green",
    },
    {
        key: "phishing",
        title: "Threats",
        icon: ShieldAlert,
        color: "red",
    },
    {
        key: "avg_risk_score",
        title: "Average Risk",
        icon: Activity,
        color: "orange",
    },
];

const colorMap = {
    cyan: "text-cyan-400 border-cyan-500/30",
    green: "text-green-400 border-green-500/30",
    red: "text-red-400 border-red-500/30",
    orange: "text-orange-400 border-orange-500/30",
};

export default function AnalyticsKPICards({ summary }) {
    return (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 mb-8">
            {cards.map((card, index) => {
                const Icon = card.icon;

                return (
                    <motion.div
                        key={card.key}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: index * 0.08,
                        }}
                        className={`rounded-2xl border bg-slate-900 p-6 ${colorMap[card.color]}`}
                    >
                        <div className="flex justify-between items-center mb-5">
                            <span className="text-slate-300 text-sm">
                                {card.title}
                            </span>

                            <Icon size={24} />
                        </div>

                        <h2 className="text-4xl font-bold text-white">
                            {Math.round(summary?.[card.key] ?? 0)}
                        </h2>
                    </motion.div>
                );
            })}
        </div>
    );
}