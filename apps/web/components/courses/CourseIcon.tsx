import {
  ChipIcon,
  CodeIcon,
  LedgerIcon,
  MegaphoneIcon,
  MonitorIcon,
  PenIcon,
  UsersIcon,
} from "@/components/ui/icons";
import type { AreaIcon } from "@/content/courses";

const icons: Record<AreaIcon, typeof CodeIcon> = {
  code: CodeIcon,
  ai: ChipIcon,
  marketing: MegaphoneIcon,
  steno: PenIcon,
  accounting: LedgerIcon,
  computer: MonitorIcon,
  corporate: UsersIcon,
};

/** Line icon for a course category / area of learning. */
export function CourseIcon({ icon, size = 18 }: { icon: AreaIcon; size?: number }) {
  const Icon = icons[icon];
  return <Icon size={size} />;
}
