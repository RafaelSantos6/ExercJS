 var btVerPromocao = document.getElementById("btVerPromocao");
        btVerPromocao.addEventListener("click", calcularPromocao);

        function calcularPromocao() {
            var inProduto = document.getElementById("inProduto");
            var inPreco = document.getElementById("inPreco");
            var outPromocao = document.getElementById("outPromocao");
            var outTerceiro = document.getElementById("outTerceiro");

            var produto = inProduto.value;
            var preco = Number(inPreco.value);

            var terceiroItem = preco / 2;


            var total = (preco * 2) + terceiroItem;

            outPromocao.textContent = produto + " - Promoção: Leve 3 por R$: " + total.toFixed(2);
            outTerceiro.textContent = "O 3º produto custa apenas R$: " + terceiroItem.toFixed(2);
        }