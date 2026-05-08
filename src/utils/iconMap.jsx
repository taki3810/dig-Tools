import {
  PenTool,
  LayoutTemplate,
  Image,
  Bot,
  FileText,
  Share2,
  Sparkles,
} from "lucide-react";

const iconMap = {
  PenTool,
  LayoutTemplate,
  Image,
  Bot,
  FileText,
  Share2,
};

export function ProductIcon({ name, size = 22, className = "" }) {
  const Icon = iconMap[name] || Sparkles;
  return <Icon size={size} className={className} />;
}
