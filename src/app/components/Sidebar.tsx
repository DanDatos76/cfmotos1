  "use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import "./../styles/sidebar.css";

import {
  LayoutDashboard,
  Users,
  MessageSquare,
  BarChart3,
  Wrench,
  Plug,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (path: string) => pathname === path;

  const handleLogout = () => {
    // Si usas tokens o sesión, bórralos aquí (ej: localStorage.clear())
    router.push("/");
  };

  return (
    <aside className="sidebar">
      {/* HEADER */}
      <div className="sidebar-header">
        <LayoutDashboard className="icon" />
        <span className="title">Dashboard</span>
      </div>

      {/* MENU */}
      <nav className="sidebar-nav">
        <Link
          href="/inicio"
          className={`sidebar-item ${isActive("/inicio") ? "active" : ""}`}
        >
          <LayoutDashboard className="icon" />
          <span>Inicio</span>
        </Link>

        <Link
          href="/crm"
          className={`sidebar-item ${isActive("/crm") ? "active" : ""}`}
        >
          <Users className="icon" />
          <span>CRM & Clientes</span>
        </Link>

        <Link
          href="/conversaciones"
          className={`sidebar-item ${isActive("/conversaciones") ? "active" : ""}`}
        >
          <MessageSquare className="icon" />
          <span>Conversaciones</span>
        </Link>

        <Link
          href="/taller"
          className={`sidebar-item ${isActive("/taller") ? "active" : ""}`}
        >
          <Wrench className="icon" />
          <span>Taller y PostVenta</span>
        </Link>

        <Link
          href="/rendimiento"
          className={`sidebar-item ${isActive("/rendimiento") ? "active" : ""}`}
        >
          <BarChart3 className="icon" />
          <span>Rendimiento</span>
        </Link>

        <Link
          href="/integraciones"
          className={`sidebar-item ${isActive("/integraciones") ? "active" : ""}`}
        >
          <Plug className="icon" />
          <span>Integraciones</span>
        </Link>
      </nav>

      {/* FOOTER */}
      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut className="icon" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );
}
