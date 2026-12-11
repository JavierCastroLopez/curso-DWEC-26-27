import "./App.css";
import Header from "./components/Header";
import MovieList from "./components/MovieList";
import { movies } from "./data/movies";

// tsx -> La x es porque en react, usamos JSX, que es distinto de javascript
//REGLAS
// 1- Solo puede haber un padre
// 2- class se escribe como className
// 3- Las {} meten una expresion de TypeScript dentro del JSX
// 4- Todas las etiquetas se cierran, sin excepcion
// 5- Los componentes siempre van en mayuscula <Header />. No se pueden poner en minuscula
// 6- Todos los atributos de los componenes van en camelCase: onClick, htmlFor, tabIndex

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        title="Cartelera de Películas DAW"
        subtitle="Pelis de la semana"
      />
      <main className="min-h-screen bg-slate-50">
        <MovieList movies={movies} />
      </main>
    </div>
  );
}

export default App;
