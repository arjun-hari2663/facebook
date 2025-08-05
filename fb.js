function fb(event) {
    event.preventDefault();
    let isValid=true;

    let first=document.getElementById("rst").value.trim();
    let email=document.getElementById("ema").value.trim();
    let pass=document.getElementById("word").value.trim();

    document.getElementById("last").textContent="";
    document.getElementById("mail").textContent="";
    document.getElementById("password").textContent="";

    if(!first.match(/^[a-zA-Z0-9_]{3,16}$/)){
        document.getElementById("Last").textContent="Name not valid";
        isValid=false;
    }
    if(!email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)){
        document.getElementById("mail").textContent="Email not valid";
        isValid=false;
    }
    if(!pass.match(/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=])(?=\S+$).{8,20}$/)){
        document.getElementById("password").textContent="Password not valid";
        isValid=false;
    }
}