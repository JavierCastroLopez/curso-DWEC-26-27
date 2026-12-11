function FormBasico() {
  function clgForm(datos: FormData): void {
    //Declaro una variable por cada elemento a coger del formulario
    const texto = datos.get("texto");

    //Valido los datos obtenidos del formulario
    if (typeof texto === "string" && texto != "") {
      console.log(texto);
    } else {
      console.log("No has escrito nada o no se ha encontrado");
    }
  }

  return (
    <div>
      <form action={clgForm}>
        <input type="text" name="texto" aria-label="texto" />
        <button type="submit">Enviar</button>
        <p></p>
      </form>
    </div>
  );
}

export default FormBasico;
