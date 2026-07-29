document.getElementById("registrationForm").addEventListener("submit", function(event){

event.preventDefault();

let password=document.getElementById("password").value;

let confirm=document.getElementById("confirmPassword").value;

if(password!==confirm){

document.getElementById("message").innerHTML="Passwords do not match.";

document.getElementById("message").style.color="red";

return;

}

document.getElementById("message").innerHTML="Registration Successful.";

document.getElementById("message").style.color="green";

});
