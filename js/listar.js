async function listar(){

const {data} = await supabaseClient
.from("produtos")
.select("*");

let html="";

data.forEach(produto=>{

html += `

<tr>

<td>${produto.nome}</td>

<td>${produto.preco}</td>

<td>${produto.quantidade}</td>

<td>

<a
class="btn btn-warning"
href="editar.html?id=${produto.id}">

Editar

</a>

</td>

<td>

<button
class="btn btn-danger"
onclick="excluir(${produto.id})">

Excluir

</button>

</td>

</tr>

`;

});

document.querySelector("#tabela")
.innerHTML=html;

}

listar();

async function excluir(id){

    const resposta = await Swal.fire({

        title:"Deseja excluir?",

        text:"Essa ação não poderá ser desfeita.",

        icon:"warning",

        showCancelButton:true,

        confirmButtonText:"Sim",

        cancelButtonText:"Cancelar"

    });

    if(resposta.isConfirmed){

        await supabaseClient
        .from("produtos")
        .delete()
        .eq("id",id);

        await supabaseClient
          .from("movimentacoes")
          .insert([
{
acao:"Exclusão",
produto:nomeProduto
}
]);

        Swal.fire(
            "Excluído!",
            "Produto removido com sucesso.",
            "success"
        );

        listar();
    }

}    