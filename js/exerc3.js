     var btCalcular = document.getElementById("btCalcular");
        btCalcular.addEventListener("click", calcularPreco);

        function calcularPreco() {
            var inQuilo = document.getElementById("inQuilo");
            var inConsumo = document.getElementById("inConsumo");
            var outValor = document.getElementById("outValor");

            var quilo = Number(inQuilo.value);
            var consumo = Number(inConsumo.value);

            var valor = (quilo / 1000) * consumo;

            // 5. Altera o conteúdo da resposta
            outValor.textContent = "Valor a pagar R$: " + valor.toFixed(2);
        }