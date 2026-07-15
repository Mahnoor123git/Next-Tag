
            var search = ["Home", "Mens", "Womens", "Login", "Register", "Feedback"];
            $('#inp').autocomplete ({
                source:search
            })
            function myfn()
            {
            var myinp =document.getElementById('inp').value;
            if(myinp == "HOME" || myinp == "home" || myinp == "Home")
            {
              window.location.href="index.html";
            }
            else if(myinp == "MENS" || myinp == "Mens" || myinp == "mens")
            {
              window.location.href="mens.html";
            }
            else if(myinp == "WOMENS" || myinp == "Womens" || myinp == "womens")
            {
              window.location.href="womens.html";
            }
            else if(myinp == "login" || myinp == "Login" || myinp == "LOGIN")
            {
              window.location.href="login form.html";
            }
            else if(myinp == "Register" || myinp =="register" || myinp == "REGISTER")
            {
              window.location.href="registration from.html";
            }
            else if(myinp == "FEEDBACK" || myinp == "Feedback" || myinp == "feedback")
            {
              window.location.href="feedback.html";
            }
            else
            {
                alert("Not Found");
            }
          
          }
  
  
