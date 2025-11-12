
class CalculadoraIMC {
  constructor(peso, altura) {
    this.peso = peso;
    this.altura = altura;
  }

  calcularIMC(){
    return (this.peso / (this.altura * this.altura)).toFixed(2);
  }

  obtenerCategoria(imc) {
    if (imc < 18.5) return "under";
    else if (imc < 25) return "normal";
    else if (imc < 30) return "sobrepeso";
    else return "obesidad";
  }

  generarMensaje() {
    const imc = this.calcularIMC();
    const categoria = this.obtenerCategoria(imc);

    const mensajes = {
      under: "Tienes bajo peso. Es importante consultar con un médico o nutricionista.",
      normal: "¡Tu peso es saludable! Sigue manteniendo buenos hábitos.",
      sobrepeso: "Tienes sobrepeso. Podrías considerar mejorar tu alimentación y actividad física.",
      obesidad: "Obesidad. Se recomienda visitar a un especialista para una valoración completa."
    }; //mostrar mensaje segun categoria

    const imagen = `<img src="images/${categoria}.png" width="120" alt="${categoria}">`; //segun la categoria + .png

    return `
      <p>Tu IMC es: <strong>${imc}</strong></p>
      <p>${mensajes[categoria]}</p>
      ${imagen}
    `;
  }
}

//---------------------------------------------------------------------------------------------------
document.getElementById('formIMC').addEventListener("submit", function(e) {
  e.preventDefault();

  const peso = parseFloat(document.getElementById('peso').value);  //float convierte a decimal
  const altura = parseFloat(document.getElementById('altura').value);

  const persona = new CalculadoraIMC(peso, altura);

  document.getElementById('info').innerHTML = persona.generarMensaje();
  document.querySelector('.resultado').style.display = 'block'; //aparece la caja de resultado
});
