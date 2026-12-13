import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { TrendingUp, Users, Package, Globe } from "lucide-react";
import { reveal } from "@/lib/reveal";
import Waves from "./Waves";

const stats = [
  { value: 15, suffix: "+", label: "Năm kinh nghiệm", icon: TrendingUp },
  { value: 50, suffix: "+", label: "Khách hàng", icon: Users },
  { value: 50, suffix: " tấn", label: "Công suất mỗi tháng", icon: Package },
  { value: 100, suffix: "%", label: "Thị trường nội địa", icon: Globe },
];

export default function Statistics() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true });
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible || reducedMotion) return;
    const counter = animate(0, 1, { duration: 2.5, ease: "easeOut", onUpdate: setProgress });
    return () => counter.stop();
  }, [visible, reducedMotion]);

  return (
    <section ref={ref} id="home-statistics" className="stat-band" aria-label="Thùy Lam qua các con số">
      <Waves className="stat-waves" />
      <dl className="shell stat-grid">
        {stats.map(({ value, suffix, label, icon: Icon }, index) => (
          <motion.div key={label} {...reveal(index * 0.08)} className="stat-item scroll-reveal">
            <dt>{label}</dt>
            <dd>
              <span className="sr-only">{value}{suffix}</span>
              <span className="stat-value" aria-hidden="true">{reducedMotion ? value : Math.round(value * progress)}{suffix}</span>
            </dd>
            <Icon className="stat-icon" size={20} aria-hidden="true" />
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
