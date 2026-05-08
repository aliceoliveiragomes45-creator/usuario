function login(){

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    const usuariovalido = "alice";
    const senhavalida = "senh4f@c!1";

    if (user === usuariovalido && pass ===senhavalida){
        localStorage.setItem('auth',true);
        window.location.href ="home.html"
    } else{
        document.getElementById('msgerror').style.display = 'block'
    }
}