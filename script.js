/*sing up form*/

function submitForm() {
    var email = document.getElementById("email").value;
    var pass = document.getElementById("password").value;
    var confirmPass = document.getElementById("confirmPassword").value;

    if (email === "" || pass === "" || confirmPass === "") {
        alert("complete your information!"); 
    } 
    else {
        alert("Your information submitted successfully");
        document.getElementById("displayArea").style.display = "block";
        document.getElementById("showEmail").innerHTML = email ;
        document.getElementById("showPass").innerHTML = pass ;
        console.log("Email" +email +"password"+ pass + "confirm Password"+ confirmPass);
    }
}




/*login form*/

function handleLogin() {
    var emailValue = document.getElementById("emailInput").value;
    var passValue = document.getElementById("passInput").value;

    if (emailValue === "" || passValue === "") {
        alert("Please complete your information");
    } 
    else {
        alert("Your information submitted successfully");

        document.getElementById("displayArea").style.display = "block";
        document.getElementById("showEmail").innerHTML = emailValue;
        document.getElementById("showPass").innerHTML = passValue;
        console.log("Username" + emailValue + "password"+ passValue);
    }
}

