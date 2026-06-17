async function salvar(){

    let nome =
    document.querySelector("#nome").value;

    let preco =
    document.querySelector("#preco").value;

    let quantidade =
    document.querySelector("#quantidade").value;

    await supabaseClient
    .from("produtos")
    .insert([
    {
        nome,
        preco,
        quantidade
    }
    ]);

    await supabaseClient
    .from("movimentacoes")
    .insert([
    {
     acao:"Cadastro",
     produto:nome
     }
     ]);

    Swal.fire({
        icon:"success",
        title:"Sucesso!",
        text:"Produto cadastrado com sucesso!",
        timer:1500,
        showConfirmButton:false
    });

    setTimeout(()=>{

        window.location="listar.html";

    },1500);

}