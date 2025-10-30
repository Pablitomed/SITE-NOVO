import { Link } from "wouter";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="py-4">
      <ol className="flex items-center gap-2 text-sm">
        <li>
          <Link href="/">
            <span className="flex items-center gap-1 text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
              <Home size={16} />
              <span>Início</span>
            </span>
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            <ChevronRight size={16} className="text-muted-foreground" />
            {item.href ? (
              <Link href={item.href}>
                <span className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
                  {item.label}
                </span>
              </Link>
            ) : (
              <span className="text-foreground font-medium">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
