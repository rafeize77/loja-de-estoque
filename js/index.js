function sair(){

    Swal.fire({

        title:"Deseja sair?",

        icon:"question",

        showCancelButton:true,

        confirmButtonText:"Sim",

        cancelButtonText:"Cancelar"

    }).then((resultado)=>{

        if(resultado.isConfirmed){

            window.location = "login.html";

        }
    });
}
