 var btCalcular = document.getElementById("btCalcular");
        btCalcular.addEventListener("click", calcularValor);

        function calcularValor() {
            var inValor = document.getElementById("inValor");
            var inTempo = document.getElementById("inTempo");
            var outValor = document.getElementById("outValor");

            var valorPor15 = Number(inValor.value);
            var tempoDeUso = Number(inTempo.value);

         
            var blocos = Math.ceil(tempoDeUso / 15);

            var totalAPagar = blocos * valorPor15;

            outValor.textContent = "Valor a Pagar R$: " + totalAPagar.toFixed(2);
        }