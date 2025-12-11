 var btMostrar = document.getElementById("btMostrar");
        btMostrar.addEventListener("click", mostrarPromocao);

        function mostrarPromocao() {
            var inMedicamento = document.getElementById("inMedicamento");
            var inPreco = document.getElementById("inPreco");
            var outMedicamento = document.getElementById("outMedicamento");
            var outPromocao = document.getElementById("outPromocao");

            var nome = inMedicamento.value;
            var preco = Number(inPreco.value);

            var total = preco * 2;
            
            var valorPromo = Math.floor(total);
            outMedicamento.textContent = "Promoção de " + nome;
            outPromocao.textContent = "Leve 2 por apenas R$: " + valorPromo.toFixed(2);
        }