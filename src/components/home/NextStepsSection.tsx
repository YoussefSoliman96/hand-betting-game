import { motion } from "framer-motion";
import { NEXT_STEPS } from "./constants";

interface NextStepItem {
  text: string;
  code?: string;
  suffix?: string;
}

interface NextStepListProps {
  title: string;
  color: string;
  items: NextStepItem[];
}

function NextStepList({ title, color, items }: NextStepListProps) {
  return (
    <div>
      <h3 className={`font-semibold mb-2 ${color}`}>{title}</h3>
      <ul className="text-sm text-gray-600 dark:text-slate-400 space-y-1">
        {items.map((item, index) => (
          <li key={index}>
            • {item.text}
            {item.code && (
              <code className="bg-gray-200 dark:bg-slate-700 px-1 rounded">
                {item.code}
              </code>
            )}
            {item.suffix}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function NextStepsSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl p-8 border border-cyan-500/20"
    >
      <h2 className="text-2xl font-bold mb-4">What's Next?</h2>
      <div className="grid md:grid-cols-2 gap-6 text-left">
        <NextStepList
          title={NEXT_STEPS.quickSetup.title}
          color={NEXT_STEPS.quickSetup.color}
          items={NEXT_STEPS.quickSetup.items}
        />
        <NextStepList
          title={NEXT_STEPS.documentation.title}
          color={NEXT_STEPS.documentation.color}
          items={NEXT_STEPS.documentation.items}
        />
      </div>
    </motion.div>
  );
}
