import { motion } from "framer-motion";
import { Card, CardBody } from "@heroui/react";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  iconColor: string;
  title: string;
  description: string;
  delay: number;
}

export default function FeatureCard({
  icon: Icon,
  iconColor,
  title,
  description,
  delay,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
    >
      <Card className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm border border-gray-200 dark:border-slate-700 rounded-2xl h-full shadow-lg hover:shadow-xl transition-all duration-300">
        <CardBody className="p-6 text-center">
          <Icon className={`w-8 h-8 ${iconColor} mx-auto mb-4`} />
          <h3 className="text-lg font-bold mb-2">{title}</h3>
          <p className="text-gray-600 dark:text-slate-400 text-sm">
            {description}
          </p>
        </CardBody>
      </Card>
    </motion.div>
  );
}
