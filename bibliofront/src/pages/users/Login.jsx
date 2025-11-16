import React from 'react';

export default function Login() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden p-4">
      <div className="layout-container flex h-full grow flex-col items-center justify-center w-full">
        <div className="flex flex-col w-full max-w-md bg-white dark:bg-gray-800/20 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700/50">
          <div className="flex flex-col items-center p-8 sm:p-10">
            <div className="flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-5xl">
                local_library
              </span>
            </div>
            <h1 className="text-[#0d121b] dark:text-white tracking-light text-2xl sm:text-3xl font-bold leading-tight text-center pb-2">
              Inicia Session en tu Cuenta
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-center text-sm mb-8">
              ¡Bienvenido de nuevo! Por favor, introduzca sus datos.
            </p>
            <div className="w-full flex flex-col gap-5">
              <div className="w-full">
                <label className="flex flex-col w-full">
                  <p className="text-[#0d121b] dark:text-gray-200 text-sm font-medium leading-normal pb-2">
                    Nombre de Usuario
                  </p>
                  <div className="relative flex w-full flex-1 items-center">
                    <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 absolute left-4 pointer-events-none">
                      person
                    </span>
                    <input
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#0d121b] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#cfd7e7] dark:border-gray-600 bg-background-light dark:bg-background-dark/50 h-12 placeholder:text-[#4c669a] dark:placeholder:text-gray-500 pl-12 pr-4 text-base font-normal leading-normal"
                      placeholder="user@nur.edu.bo"
                    />
                  </div>
                </label>
              </div>
              <div className="w-full">
                <label className="flex flex-col w-full">
                  <p className="text-[#0d121b] dark:text-gray-200 text-sm font-medium leading-normal pb-2">
                    PIN / Contraseña
                  </p>
                  <div className="relative flex w-full flex-1 items-center">
                    <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 absolute left-4 pointer-events-none">
                      lock
                    </span>
                    <input
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#0d121b] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#cfd7e7] dark:border-gray-600 bg-background-light dark:bg-background-dark/50 h-12 placeholder:text-[#4c669a] dark:placeholder:text-gray-500 pl-12 pr-12 text-base font-normal leading-normal"
                      placeholder="Pon tu pin o contraseña"
                      type="password"
                    />
                    <button className="text-gray-400 dark:text-gray-500 absolute right-4 focus:outline-none">
                      <span className="material-symbols-outlined text-xl">
                        visibility
                      </span>
                    </button>
                  </div>
                </label>
              </div>
            </div>
            <div className="w-full pt-6">
              <button className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white dark:text-gray-100 text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:ring-offset-background-dark transition-colors duration-200">
                <span className="truncate">Iniciar Sesion</span>
              </button>
            </div>
            <a
              className="text-primary hover:text-primary/80 text-sm font-medium leading-normal pt-6 text-center underline"
              href="#"
            >
              ¿Olvidaste tu contraseña?
            </a>
          </div>
        </div>
        <div className="text-center mt-6">
          <a
            className="text-sm text-gray-500 dark:text-gray-400 hover:underline"
            href="#"
          >
           Volver a la página principal de la biblioteca
          </a>
        </div>
      </div>
    </div>
  );
}