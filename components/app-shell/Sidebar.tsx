"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useParams, useRouter } from "next/navigation";
import {
  Home,
  LayoutDashboard,
  Users,
  TrendingUp,
  Layers,
  FileText,
  PenTool,
  GitBranch,
  MessageCircleQuestion,
  Plus,
  ChevronDown,
  Menu,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Logo } from "@/components/landing/Logo";

const PROJECT_SCOPED_NAV = [
  { key: "overview",        label: "Dashboard",       icon: LayoutDashboard, path: "" },
  { key: "competitors",     label: "Competitors",     icon: Users,           path: "/competitors" },
  { key: "market-insights", label: "Market Insights", icon: TrendingUp,      path: "/market-insights" },
  { key: "tech-stack",      label: "Tech Stack",      icon: Layers,          path: "/tech-stack" },
  { key: "prd",             label: "PRD & Prompts",   icon: FileText,        path: "/prd" },
  { key: "excalidraw",      label: "Excalidraw",      icon: PenTool,         path: "/excalidraw" },
  { key: "github",          label: "GitHub Analysis", icon: GitBranch,       path: "/github" },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams<{ reportId?: string }>();
  const [email, setEmail] = useState<string | null>(null);
  const [plan, setPlan] = useState("free");
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("sb-collapsed");
    if (stored === "1") setCollapsed(true);

    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
    supabase.from("profiles").select("plan").single().then(({ data }) => {
      if (data?.plan) setPlan(data.plan);
    });
  }, []);

  function toggle() {
    setCollapsed((o) => {
      localStorage.setItem("sb-collapsed", !o ? "1" : "0");
      return !o;
    });
  }

  const activeProjectId = params?.reportId ?? null;

  async function handleLogout() {
    await createClient().auth.signOut();
    router.push("/login");
  }

  return (
    <aside
      className={`${
        collapsed ? "w-[56px]" : "w-[220px]"
      } shrink-0 h-screen sticky top-0 flex flex-col bg-bg border-r border-border transition-[width] duration-200 overflow-hidden`}
    >
      {/* Header: logo + collapse toggle */}
      <div className="flex items-center justify-between px-3 h-14 shrink-0">
        {!collapsed && (
          <Link href="/dashboard" className="min-w-0">
            <Logo />
          </Link>
        )}
        <button
          onClick={toggle}
          className="p-1.5 rounded-md text-text-secondary hover:text-text-primary hover:bg-surface shrink-0"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <Menu className="w-4 h-4" />
        </button>
      </div>

      {/* New Project */}
      <div className="px-2 pb-3 shrink-0">
        <Link
          href="/dashboard/new"
          title={collapsed ? "New Project" : undefined}
          className={`flex items-center ${
            collapsed ? "justify-center px-0" : "gap-2 px-3"
          } w-full bg-text-primary text-bg rounded-md py-2 text-sm font-medium hover:opacity-85`}
        >
          <Plus className="w-4 h-4 shrink-0" />
          {!collapsed && <span>New Project</span>}
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2">
        {/* Home — back to project list */}
        <SidebarLink
          href="/dashboard"
          icon={Home}
          label="Home"
          active={pathname === "/dashboard"}
          collapsed={collapsed}
        />

        <div className="my-2 border-t border-border" />

        {/* Project-scoped pages */}
        {PROJECT_SCOPED_NAV.map((item) => {
          const href = activeProjectId
            ? `/dashboard/${activeProjectId}${item.path}`
            : "/dashboard/new";
          const active = activeProjectId
            ? pathname === `/dashboard/${activeProjectId}${item.path}`
            : false;
          return (
            <SidebarLink
              key={item.key}
              href={href}
              icon={item.icon}
              label={item.label}
              active={active}
              collapsed={collapsed}
            />
          );
        })}

        <div className="my-2 border-t border-border" />

        <SidebarLink
          href="/interview"
          icon={MessageCircleQuestion}
          label="AI Coach"
          active={pathname === "/interview"}
          collapsed={collapsed}
        />
      </nav>

      {/* User footer */}
      <div className="relative px-2 py-2 shrink-0 border-t border-border">
        <button
          onClick={() => setMenuOpen((o) => !o)}
          title={collapsed ? (email ?? "Account") : undefined}
          className={`flex items-center ${
            collapsed ? "justify-center" : "gap-2"
          } w-full px-2 py-1.5 rounded-md hover:bg-surface text-left`}
        >
          <span className="w-7 h-7 rounded-full bg-surface text-text-secondary border border-border flex items-center justify-center text-xs font-semibold shrink-0">
            {email?.[0]?.toUpperCase() ?? "?"}
          </span>
          {!collapsed && (
            <>
              <span className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate text-text-primary">{email ?? "Account"}</p>
                <p className="text-[11px] text-text-secondary capitalize">{plan} plan</p>
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-text-secondary shrink-0" />
            </>
          )}
        </button>
        {menuOpen && (
          <div className="absolute bottom-full left-2 right-2 mb-1 bg-bg border border-border rounded-md shadow-[0_4px_16px_rgba(0,0,0,0.08)] overflow-hidden z-50">
            <button
              onClick={handleLogout}
              className="w-full text-left px-3 py-2 text-sm hover:bg-surface text-text-primary"
            >
              Log out
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

function SidebarLink({
  href,
  icon: Icon,
  label,
  active,
  collapsed,
}: {
  href: string;
  icon: typeof LayoutDashboard;
  label: string;
  active: boolean;
  collapsed: boolean;
}) {
  return (
    <Link
      href={href}
      title={collapsed ? label : undefined}
      className={`flex items-center ${
        collapsed ? "justify-center px-0 py-2" : "gap-2.5 px-2 py-1.5"
      } rounded-md text-sm mb-0.5 ${
        active
          ? "bg-surface font-medium text-text-primary"
          : "text-text-secondary hover:bg-surface hover:text-text-primary"
      }`}
    >
      <Icon className="w-4 h-4 shrink-0" />
      {!collapsed && <span className="truncate">{label}</span>}
    </Link>
  );
}
