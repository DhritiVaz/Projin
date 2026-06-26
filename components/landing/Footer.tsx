import { Logo } from "./Logo";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Get started", href: "/login" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Report history", href: "/projects" },
      { label: "Log in", href: "/login" },
    ],
  },
  {
    title: "Company",
    links: [{ label: "Get started", href: "/login" }],
  },
  {
    title: "Legal",
    links: [{ label: "Privacy", href: "#" }, { label: "Terms", href: "#" }],
  },
];

export function Footer() {
  return (
    <footer>
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 sm:grid-cols-6 gap-8">
        <div className="col-span-2 sm:col-span-2">
          <Logo />
          <p className="text-text-secondary text-sm leading-relaxed max-w-xs mt-3">
            AI-powered project research and planning for makers and builders.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="text-xs font-medium text-text-secondary mb-3">
              {col.title}
            </p>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-text-secondary hover:text-text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <p className="text-xs text-text-secondary">
          © {new Date().getFullYear()} Projin
        </p>
      </div>
    </footer>
  );
}
