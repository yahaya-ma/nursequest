"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type ActivePage = "dashboard" | "worlds" | "revision" | "progress" | "profile";
type Props = {
  active: ActivePage;
  isStaff: boolean;
  signOutAction: () => void;
};

const links: { href: string; label: string; key: ActivePage; icon: string }[] = [
  { href: "/dashboard", label: "Dashboard", key: "dashboard", icon: "⌂" },
  { href: "/worlds", label: "Learning worlds", key: "worlds", icon: "◇" },
  { href: "/review", label: "Revision practice", key: "revision", icon: "↻" },
  { href: "/progress", label: "Progress", key: "progress", icon: "▥" },
  { href: "/profile", label: "Profile", key: "profile", icon: "○" },
];

export default function LearnerNavMenu({ active, isStaff, signOutAction }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function closeMenu() {
    setOpen(false);
  }

  return (
    <>
      <header className="dashboard-header">
        <div className="dashboard-header-brand">
          <button
            type="button"
            className="dashboard-menu-toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="learner-navigation-drawer"
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
          <Link href="/dashboard" className="brand-mark" aria-label="NurseQuest home" onClick={closeMenu}>
            NQ <span>NurseQuest</span>
          </Link>
        </div>
      </header>

      {open ? (
        <div className="learner-nav-layer">
          <button
            type="button"
            className="learner-nav-backdrop"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          />
          <aside id="learner-navigation-drawer" className="learner-nav-drawer" aria-label="Main navigation">
            <div className="learner-nav-drawer-heading">
              <span>MENU</span>
              <button type="button" onClick={closeMenu} aria-label="Close navigation menu">×</button>
            </div>
            <nav className="learner-nav-links">
              {links.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  aria-current={active === link.key ? "page" : undefined}
                  onClick={closeMenu}
                >
                  <span className="learner-nav-icon" aria-hidden="true">{link.icon}</span>
                  <span>{link.label}</span>
                  {active === link.key ? <span className="learner-nav-current" aria-hidden="true">●</span> : null}
                </Link>
              ))}
              {isStaff ? (
                <Link href="/staff" className={pathname.startsWith("/staff") ? "learner-nav-staff active" : "learner-nav-staff"} onClick={closeMenu}>
                  <span className="learner-nav-icon" aria-hidden="true">▣</span>
                  <span>Staff workbench</span>
                </Link>
              ) : null}
            </nav>
            <div className="learner-nav-drawer-footer">
              <form action={signOutAction}>
                <button type="submit"><span aria-hidden="true">↪</span> Sign out</button>
              </form>
              <p>Every challenge makes you a better nurse.</p>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
