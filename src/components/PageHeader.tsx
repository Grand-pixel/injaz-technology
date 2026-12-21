import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LaserLine } from "@/components/MotionPrimitives";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  badge?: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHeader({
  badge,
  title,
  subtitle,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-slate-soft border-b border-border-clinical">
      <div className="absolute inset-0 clinical-grid opacity-70 pointer-events-none" />
      <div
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-steel/8 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-charcoal mb-5"
        >
          <Link href="/" className="hover:text-navy transition-colors">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-charcoal/50" />
              {crumb.href && idx < breadcrumbs.length - 1 ? (
                <Link
                  href={crumb.href}
                  className="hover:text-navy transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-navy font-semibold">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {badge && (
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-border-clinical px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-steel mb-4 shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-laser" />
            <span>{badge}</span>
          </div>
        )}

        <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-navy max-w-3xl leading-[1.15]">
          {title}
        </h1>
        <LaserLine className="w-28 mt-5 mb-4" />
        <p className="text-base sm:text-lg text-charcoal max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
