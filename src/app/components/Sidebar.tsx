 "use client";

import React from "react";
import Link from "next/link";
import {const handleLogout = () => {
  // Si usas tokens, bórralos aquí: localStorage.removeItem(" usePathname, useRouter } from "next/navigation";
import "./../styles/sidebar.css";

import {
LayoutDashboard,
Users,
MessageSquare,
BarChart3,
Wtoken");
  router.push("/"); 
};

return (
  <aside className="sidebar">
    <div className="sidebar-header">
      <LayoutDashboard className="icon" />
      <span className="title">Dashboard</span>
    </div>

    <nav className="sidebar-nav">
      <Link href="/rench,
Plug,
LogOut,
} from "lucide-react";

export default functioninicio" className={`sidebar-item ${isActive("/inicio") ? "active" : ""}`}>
        <LayoutDashboard Sidebar() {
const pathname = usePathname();
const router = useRouter();

const isActive = (path className="icon" />
        <span>Inicio</span>
      </Link>
      <Link href="/crm" className={`sidebar-item ${isActive("/crm") ? "active" : ""}`}>
        <Users className="icon": string) => pathname === path;

const handleLogout = () => {
  // Si usas tokens />
        <span>CRM & Clientes</span>
      </Link>
      <Link href="/conversaciones" className, elimínalos aquí (ej: localStorage.clear())
  router.push("/"); 
};

={`sidebar-item ${isActive("/conversaciones") ? "active" : ""}`}>
        <MessageSquare className="icon" />
        <span>Conversaciones</span>
      </Link>
      <Link href="/taller" className  return (
  <aside className="sidebar">
    {/* HEADER */}
    <div className="sidebar-header">
      <LayoutDashboard className="icon" />
      <span className="title">Dashboard</span>
={`sidebar-item ${isActive("/taller") ? "active" : ""}`}>
        <Wrench className="      </div>

    {/* MENU */}
    <nav className="sidebar-nav">
      <Link
        icon" />
        <span>Taller y PostVenta</span>
      </Link>
      <Link href="/href="/inicio"
        className={`sidebar-item ${isActive("/inicio") ? "active" : ""}`}
rendimiento" className={`sidebar-item ${isActive("/rendimiento") ? "active" : ""}`}>
        <        >
        <LayoutDashboard className="icon" />
        <span>Inicio</span>
      </Link>

      BarChart3 className="icon" />
        <span>Rendimiento</span>
      </Link>
      <Link<Link
        href="/crm"
        className={`sidebar-item ${isActive("/crm") ? "active" href="/integraciones" className={`sidebar-item ${isActive("/integraciones") ? "active" : ""}`}>
: ""}`}
      >
        <Users className="icon" />
        <span>CRM & Clientes</span>
        <Plug className="icon" />
        <span>Integraciones</span>
      </Link>
    </nav>        </Link>

      <Link
        href="/conversaciones"
        className={`sidebar-item ${isActive

    <div className="sidebar-footer">
      <button className="logout-btn" onClick={handleLogout("/conversaciones") ? "active" : ""}`}
      >
        <MessageSquare className="icon" />}>
        <LogOut className="icon" />
        <span>Cerrar sesión</span>
      </button>
        <span>Conversaciones</span>
      </Link>

      <Link
        href="/taller"
        
    </div>
  </aside>
);
}
