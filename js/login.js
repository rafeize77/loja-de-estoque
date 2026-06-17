async function entrar(){

let email =
document.querySelector("#email").value;

let senha =
document.querySelector("#senha").value;

const {data} = await supabaseClient
.from("usuarios")
.select("*")
.eq("email",email)
.eq("senha",senha);

if(data.length>0){

localStorage.setItem(
"logado",
true
);

Swal.fire({
    icon:"success",
    title:"Login realizado!",
    text:"Bem-vindo ao sistema",
    timer:1500,
    showConfirmButton:false
});

setTimeout(()=>{
    window.location="index.html";
},1500);

}

else{

Swal.fire({
    icon:"error",
    title:"Login inválido!",
    text:"Por favor, verifique suas credenciais",
    timer:1500,
    showConfirmButton:false
});

}


}

function mostrarCadastro(){

document.querySelector("#login").style.display="none";

document.querySelector("#cadastro").style.display="block";

}

function mostrarLogin(){

document.querySelector("#cadastro").style.display="none";

document.querySelector("#login").style.display="block";

}

async function cadastrar(){

    let nome =
    document.querySelector("#nomeCadastro").value;

    let email =
    document.querySelector("#emailCadastro").value;

    let senha =
    document.querySelector("#senhaCadastro").value;

    await supabaseClient
    .from("usuarios")
    .insert([
        {
            nome,
            email,
            senha
        }
    ]);

    await Swal.fire({

        icon:"success",

        title:"Conta criada!",

        text:"Agora faça login para continuar."

    });

    document.querySelector("#nomeCadastro").value = "";
    document.querySelector("#emailCadastro").value = "";
    document.querySelector("#senhaCadastro").value = "";

    mostrarLogin();

}