import { CalculatorIcon, DiplomaIcon, MonitorIcon } from "@/components/ui/icons";
import type { CategoryIcon } from "@/content/courses";

/** Line icon for a course category. */
export function CourseIcon({ icon, size = 18 }: { icon: CategoryIcon; size?: number }) {
  if (icon === "diploma") return <DiplomaIcon size={size} />;
  if (icon === "computer") return <MonitorIcon size={size} />;
  return <CalculatorIcon size={size} />;
}
