import Login from "./components/Login";

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 py-12">
      <header className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ejemplo de Formularios en React 19
        </h1>
        <p className="mt-3 text-base text-slate-400">
          Inicia sesión para continuar
        </p>
      </header>

      <Login />

      <footer className="text-xs text-slate-500">
        © {new Date().getFullYear()} prj-tareas
      </footer>
    </main>
  );
}

export default App;
