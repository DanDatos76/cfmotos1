 "use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Header from "../components/Header";
import "../styles/crm.css";

import {
  Plus,
  Filter,
  Search,
  Calendar,
  Clock,
  CheckCircle,
  Video
} from "lucide-react";

const NuevoCliente = dynamic(
  () => import("../components/NuevoCliente"),
  { ssr: false }
);

export default function CRM() {
  const [openNuevoCliente, setOpenNuevoCliente] = useState(false);

  return (
    <div className="dashboard-layout">
      <section className="main-content">
        <Header />

        <div className="content-wrapper">

          {/* ===== STATS ===== */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue">
                <Calendar size={18} />
              </div>
              <div>
                <span className="stat-title">Turnos Hoy</span>
                <strong>3</strong> programados
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon yellow">
                <Clock size={18} />
              </div>
              <div>
                <span className="stat-title">En Proceso</span>
                <strong>2</strong> servicios
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <CheckCircle size={18} />
              </div>
              <div>
                <span className="stat-title">Completados</span>
                <strong>1</strong> esta semana
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">
                <Video size={18} />
              </div>
              <div>
                <span className="stat-title">Con Video</span>
                <strong>1</strong> registros
              </div>
            </div>
          </div>

          {/* ===== TOOLBAR ===== */}
          <div className="crm-toolbar">
            <div className="search-box">
              <Search size={16} />
              <input placeholder="Buscar por nombre o teléfono" />
            </div>

            <input className="input-small" />
            <input className="input-small" />

            <button className="filter-btn">
              <Filter size={16} />
              Más filtros
            </button>

            <button
              className="new-btn"
              onClick={() => setOpenNuevoCliente(true)}
            >
              <Plus size={16} />
              Nuevo Cliente
            </button>

            <NuevoCliente
              open={openNuevoCliente}
              onClose={() => setOpenNuevoCliente(false)}
            />
          </div>

          {/* ===== TABLE ===== */}
          <div className="crm-table">
            <div className="table-header">
              <span>Nombre</span>
              <span>Teléfono</span>
              <span>Marca</span>
              <span>Origen</span>
              <span>Estado</span>
              <span>Vendedor</span>
              <span>Etiquetas</span>
            </div>

            <div className="table-row">
              <span>Jeronimo Díaz</span>
              <span>+54 38372889</span>
              <span className="brand cf">CF</span>
              <span>Instagram</span>
              <span className="badge lead">Lead</span>
              <span>Juan P.</span>
              <div className="tags">
                <span className="tag yellow">Interesado CF</span>
                <span className="tag green">Alta intención</span>
              </div>
            </div>

            <div className="table-row">
              <span>Jeronimo Díaz</span>
              <span>+54 38372889</span>
              <span className="brand zontes">ZONTES</span>
              <span>Instagram</span>
              <span className="badge client">Cliente</span>
              <span>Juan P.</span>
              <div className="tags">
                <span className="tag blue">Cliente Zontes</span>
              </div>
            </div>

            <div className="table-row">
              <span>Jeronimo Díaz</span>
              <span>+54 38372889</span>
              <span className="brand usados">Usados</span>
              <span>Instagram</span>
              <span className="badge lead">Lead</span>
              <span>Juan P.</span>
              <div className="tags">
                <span className="tag yellow">Interesado CF</span>
                <span className="tag green">Alta intención</span>
              </div>
            </div>

            <div className="table-row">
              <span>Jeronimo Díaz</span>
              <span>+54 38372889</span>
              <span className="brand usados">Usados</span>
              <span>Instagram</span>
              <span className="badge workshop">Taller</span>
              <span>Juan P.</span>
              <div className="tags">
                <span className="tag purple">Servicio 100 km</span>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
