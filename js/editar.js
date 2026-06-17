let parametros =
new URLSearchParams(window.location.search);

let id =
parametros.get("id");

async function carregar(){

const {data} = await supabaseClient
.from("produtos")
.select("*")
.eq("id",id);

document.querySelector("#nome").value =
data[0].nome;

document.querySelector("#preco").value =
data[0].preco;

document.querySelector("#quantidade").value =
data[0].quantidade;

}

async function atualizar() {

    let nome = document.querySelector("#nome").value;
    let preco = document.querySelector("#preco").value;
    let quantidade = document.querySelector("#quantidade").value;

    await supabaseClient
    .from("produtos")
    .update({
        nome,
        preco,
        quantidade
    })
    .eq("id", id);

    await supabaseClient
.from("movimentacoes")
.insert([
{
acao:"Edição",
produto:nome
}
]);

    Swal.fire({
        icon: "success",
        title: "Sucesso!",
        text: "Produto atualizado com sucesso!",
        timer: 1500,
        showConfirmButton: false
    });

    setTimeout(() => {

        window.location = "listar.html";

    }, 1500);

}

carregar();