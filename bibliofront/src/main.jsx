import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import './index.css'; // Estilos globales

// --- Importa tus Layouts ---
import App from './App.jsx'; // Layout PÚBLICO
import AdminLayout from './layouts/AdminLayout.jsx'; // Layout de ADMIN

// --- Importa tus Páginas ---
import Login from './pages/users/Login.jsx';
import ListLibros from './pages/libros/ListLibros.jsx';
import AddArea from './pages/admin/AddArea.jsx';
import ListAreas from './pages/admin/ListAreas.jsx'; // <-- ¡IMPORTA LA NUEVA PÁGINA!
import AddTipoLiteratura from './pages/admin/AddTipoLiteratura.jsx';
import ListTiposLiteratura from './pages/admin/ListTiposLiteratura.jsx';
import AddEditorial from './pages/admin/AddEditorial.jsx';
import ListEditoriales from './pages/admin/ListEditoriales.jsx';
import ListAutores from './pages/admin/ListAutores.jsx';
import AddAutor from './pages/admin/AddAutor.jsx';
import AddDescriptor from './pages/admin/AddDescriptor.jsx';
import ListDescriptores from './pages/admin/ListDescriptores.jsx';
import AddRol from './pages/admin/AddRol.jsx';
import ListRoles from './pages/admin/ListRoles.jsx';

// Define las rutas
const router = createBrowserRouter([
  {
    // --- 1. RUTAS PÚBLICAS ---
    path: '/', 
    element: <App />, 
    children: [
      { path: 'login', element: <Login /> },
      { path: 'ListLibros', element: <ListLibros /> },
      { index: true, element: <Login /> },
    ],
  },
  {
    // --- 2. RUTAS DE ADMIN ---
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { 
        index: true, // La ruta /admin
        element: <ListAreas /> // <-- MUESTRA LA LISTA
      }, 
      { 
        path: 'areas', // La ruta /admin/areas
        element: <ListAreas /> // <-- MUESTRA LA LISTA
      },
      { 
        path: 'areas/add', // La ruta /admin/areas/add
        element: <AddArea /> // <-- MUESTRA EL FORMULARIO
      },
      { 
        path: 'tipos/add', // <-- ¡AÑADE ESTA NUEVA RUTA!
        element: <AddTipoLiteratura /> 
      },
      { 
        path: 'tipos', // <-- ¡AÑADE ESTA NUEVA RUTA!
        element: <ListTiposLiteratura /> 
      },
      { 
        path: 'editoriales/add', // <-- ¡AÑADE ESTA NUEVA RUTA!
        element: <AddEditorial /> 
      },
      { 
        path: 'editoriales', // <-- ¡AÑADE ESTA NUEVA RUTA!
        element: <ListEditoriales /> 
      },
      { 
        path: 'autores', // <-- ¡AÑADE ESTA NUEVA RUTA!
        element: <ListAutores /> 
      },
      { 
        path: 'autores/add', // <-- ¡AÑADE ESTA NUEVA RUTA!
        element: <AddAutor /> 
      },
      { 
        path: 'descriptores/add', // <-- ¡AÑADE ESTA NUEVA RUTA!
        element: <AddDescriptor /> 
      },
      { 
        path: 'descriptores', // <-- ¡AÑADE ESTA NUEVA RUTA!
        element: <ListDescriptores /> 
      },
      { 
        path: 'roles/add', // <-- ¡AÑADE ESTA NUEVA RUTA!
        element: <AddRol /> 
      },
      { 
        path: 'roles', // <-- ¡AÑADE ESTA NUEVA RUTA!
        element: <ListRoles /> 
      },
      
    ]
  }
]);

// Renderiza la aplicación
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);