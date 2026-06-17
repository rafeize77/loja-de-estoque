async function listarMovimentacoes(){

    const {data} = await supabaseClient
    .from("movimentacoes")
    .select("*")
    .order("id",{ascending:false});

    let html = "";

    data.forEach(item=>{

        html += `

        <tr>

        <td>${item.acao}</td>

        <td>${item.produto}</td>

        <td>${new Date(item.data_movimentacao).toLocaleString()}</td>

        </tr>

        `;

    });

    document.querySelector("#tabela").innerHTML = html;

}

listarMovimentacoes();

