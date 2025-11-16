import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function AdminLayout() {
  return (
    // Clases de fondo y texto actualizadas del HTML "Lista de Autores"
    <div className="bg-background-light dark:bg-background-dark font-display text-dark-charcoal dark:text-background-light">
      <div className="relative flex min-h-screen w-full">
        
        {/* --- SideNavBar (ACTUALIZADO AL DISEÑO DE "AUTORES") --- */}
        <aside className="flex h-screen min-h-full w-64 flex-col justify-between border-r border-border-light bg-white p-4 dark:border-border-dark dark:bg-background-dark">
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-3 px-2">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                alt="Library logo"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAe61i4_6D2IFCUKaxNmLis9vjP3xV2Ig7FJGtKhbR16fPjX3xtyM0CTYwtzsrY9YSow3in4LZLnx3oPN1r7q1s0v3JLhU3GlmqaRVym_qDLNZjUJm16rv8V9JPX9II0TzCiM0JSVw19fErR8jFMUbk_PGnzHwZMdqdp9DXayBmmgHsoa1eebh58n_V0G25mIakh5RKai_nTNMDlYzwv8u2W0_DvXDpMJIq0MpLowbXksb9X9nYPJUafUx5mE1_EFPQ1tgfN5wPSIKv")' }}
              ></div>
              <div className="flex flex-col">
                <h1 className="text-dark-charcoal dark:text-white text-base font-bold leading-normal">Admin Panel</h1>
                <p className="text-neutral-gray text-sm font-normal leading-normal">Library Manager</p>
              </div>
            </div>
            <nav className="flex flex-col gap-2">
              <Link className="flex items-center gap-3 rounded-lg px-3 py-2 text-neutral-gray hover:bg-primary/10 hover:text-primary" to="#">
                <span className="material-symbols-outlined text-2xl">grid_view</span>
                <p className="text-sm font-medium leading-normal">Dashboard</p>
              </Link>
              
              {/* Este es el enlace "activo" en tu nuevo diseño */}
              <Link className="flex items-center gap-3 rounded-lg bg-primary/10 px-3 py-2 text-primary" to="/admin/autores">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>menu_book</span>
                <p className="text-sm font-bold leading-normal">Autores</p>
              </Link>
              
              <Link className="flex items-center gap-3 rounded-lg px-3 py-2 text-neutral-gray hover:bg-primary/10 hover:text-primary" to="#">
                <span className="material-symbols-outlined text-2xl">group</span>
                <p className="text-sm font-medium leading-normal">Members</p>
              </Link>

              <Link className="flex items-center gap-3 rounded-lg bg-primary/10 px-3 py-2 text-primary" to="/admin/roles">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>admin_panel_settings</span>
                <p className="text-sm font-bold leading-normal">Roles</p>
              </Link>
              
              <Link className="flex items-center gap-3 rounded-lg px-3 py-2 text-neutral-gray hover:bg-primary/10 hover:text-primary" to="/admin/areas">
                <span className="material-symbols-outlined text-2xl">pin_drop</span>
                <p className="text-sm font-medium leading-normal">Areas de Libros</p>
              </Link>
              
              <Link className="flex items-center gap-3 rounded-lg px-3 py-2 text-neutral-gray hover:bg-primary/10 hover:text-primary" to="#">
                <span className="material-symbols-outlined text-2xl">settings</span>
                <p className="text-sm font-medium leading-normal">Settings</p>
              </Link>
              
              {/* He mantenido los enlaces que ya habías creado */}
              <Link className="flex items-center gap-3 rounded-lg px-3 py-2 text-neutral-gray hover:bg-primary/10 hover:text-primary" to="/admin/tipos">
                <span className="material-symbols-outlined text-2xl">collections_bookmark</span>
                <p className="text-sm font-medium leading-normal">Tipos de Literatura</p>
              </Link>
              <Link className="flex items-center gap-3 rounded-lg px-3 py-2 text-neutral-gray hover:bg-primary/10 hover:text-primary" to="/admin/descriptores">
                <span className="material-symbols-outlined text-2xl">label</span>
                <p className="text-sm font-medium leading-normal">Descriptores</p>
              </Link>
              
              
              <Link className="flex items-center gap-3 rounded-lg px-3 py-2 text-neutral-gray hover:bg-primary/10 hover:text-primary" to="/admin/editoriales">
                <span className="material-symbols-outlined text-2xl">corporate_fare</span>
                <p className="text-sm font-medium leading-normal">Editoriales</p>
              </Link>
            </nav>
          </div>
          <div className="flex flex-col gap-1">
            <Link className="flex items-center gap-3 rounded-lg px-3 py-2 text-neutral-gray hover:bg-primary/10 hover:text-primary" to="#">
              <span className="material-symbols-outlined text-2xl">help_outline</span>
              <p className="text-sm font-medium leading-normal">Help</p>
            </Link>
            <Link className="flex items-center gap-3 rounded-lg px-3 py-2 text-neutral-gray hover:bg-primary/10 hover:text-primary" to="#">
              <span className="material-symbols-outlined text-2xl">logout</span>
              <p className="text-sm font-medium leading-normal">Logout</p>
            </Link>
          </div>
        </aside>

        {/* --- Main Content (Aquí se renderizarán tus páginas de admin) --- */}
        <main className="flex-1 p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}