/* Toggle between adding and removing the "responsive" class to topnav when the user clicks on the icon */
function myFunction()
{
    var x = document.getElementById("myTopnav");
    if (x.className === "topnav") {
         x.className += " responsive";
    } else {
         x.className = "topnav";
    }
}

// Below function Executes on click of login button.
function validate(){
	//Gets value of input field of id username and password and stores it in a vaiables username and password respectively
	var username = document.getElementById("username").value;
	var password = document.getElementById("password").value;

	//Returns true if username is equal to Formget and password is equal to formget#123
	if ( username === "Kiki" && password === "1234"){
		//alert()- Displays message as an alert box on the browser window
		alert ("You have successfully logged In");
		// Redirecting to other page.
		window.location = "index.html";
		//return statement ends function execution and specifies the value to be returned to the function caller
		return false;
	}
	else
  {
		//Displays the message on the browser window
		alert("User or Password invalid!");
	}
}

//Reset Input field code.
function clear()
{
    document.getElementById("username").value="";
    document.getElementById("password").value="";
}

function testConfirmDialog()  {

	var result = confirm("Do you want to add squishy to cart?");

	if(result)  {
		alert("1 Squishy has been Add.");
	}
}
