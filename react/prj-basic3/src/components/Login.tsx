import { useActionState } from "react";

function comprobarLogin(_mensajeAnterior: string, datos: FormData): string {
  const usuario = datos.get("usuario");
  const clave = datos.get("clave");

  if (usuario === "root" && clave === "1234") {
    return "Bienvenid@, " + usuario;
  }
  return "Usuario o contraseña incorrectos";
}

const input =
  "w-full rounded-lg border border-slate-700 bg-slate-900/50 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500";

const boton =
  "w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 active:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed";

function Login() {
  const [mensaje, enviar] = useActionState(comprobarLogin, "");
  const esExito = mensaje.startsWith("Bienvenid@");

  const estado = (msg: string, tipo: "exito" | "error") => {
    const cls =
      tipo === "exito"
        ? "rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
        : "rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300";
    return <p role={tipo === "exito" ? "status" : "alert"} className={cls}>{msg}</p>;
  };

  const ayuda = (msg: string) => (
    <p className="text-center text-xs text-slate-500">{msg}</p>
  );

  return (
    <form action={enviar} className="w-full max-w-sm">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-xl shadow-black/40 backdrop-blur-sm">
        <div className="mb-6 flex flex-col items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
            T
          </div>
          <h2 className="text-lg font-semibold text-white">Iniciar sesión</h2>
          <p className="text-sm text-slate-400">Introduce tus credenciales</p>
        </div>

        <div className="flex flex-col gap-5">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-slate-300">Usuario</span>
            <input
              type="text"
              name="usuario"
              required
              autoComplete="username"
              placeholder="root"
              className={input}
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-slate-300">Contraseña</span>
            <input
              type="password"
              name="clave"
              required
              autoComplete="current-password"
              placeholder="••••••"
              className={input}
            />
          </label>

          {mensaje && estado(mensaje, esExito ? "exito" : "error")}

          {!mensaje && ayuda("Pista: usuario root / clave 1234")}

          <button type="submit" className={boton}>Entrar</button>
        </div>
      </div>
    </form>
  );
}

export default Login;
