function signupUser(){

let user=document.getElementById("newuser").value;
let pass=document.getElementById("newpass").value;

localStorage.setItem("username",user);
localStorage.setItem("password",pass);

alert("Signup Successful");

window.location="login.html";

}

function loginUser(){

let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;

let storedUser=localStorage.getItem("username");
let storedPass=localStorage.getItem("password");

if(user===storedUser && pass===storedPass){

alert("Login Successful");

window.location="dashboard.html";

}

else{

alert("Invalid Login");

}

}

function logout(){

window.location="login.html";

}