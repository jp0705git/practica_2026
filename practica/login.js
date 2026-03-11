

//pedir credenciales que va a poner
let user = prompt("instert a new user")
let password = prompt("insert a password")
let password2 = prompt("repeat password")


//verificar credenciales 

if( password == password2 ){
    alert("user created")
}else {
    alert("the password doesnt match")
}
if(password length < 6 || password length > 10){
    alert("The password need to have ")
}