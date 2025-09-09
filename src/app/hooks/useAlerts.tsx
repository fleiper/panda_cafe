import Swal from "sweetalert2";

export default function useAlert() {
    function confirmAlert() {
        Swal.fire({
            title: "Good job!",
            text: "You clicked the button!",
            icon: "success"
        });

    }
    function doubleAlert(){
          Swal.fire({
            title: "AVISO!",
            text: "Confira seu email para mais informações",
            icon: "info"
        }).then((result) =>{
            Swal.fire({
                position:"top-end",
                toast:true,
                icon:'success',
                title: "Produto Adicionado",
                showConfirmButton:false,
                timer:2000,
                timerProgressBar:true,
            });
        });
    }
    return { confirmAlert, doubleAlert };
}
