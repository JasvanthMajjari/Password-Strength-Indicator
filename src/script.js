let password = document.getElementById("password");
let message = document.getElementById("message");
let strength = document.getElementById("strength");

password.addEventListener("input", ()=> {
      if(password.value.length > 0) {
            message.style.display = "block";
      } else {
            message.style.display = "none";
      }

      if(password.value.length < 4) {
            strength.innerHTML = "Weak...";
            password.style.borderColor = "red";
            message.style.color = "red";
      } else if(password.value.length >= 4 && password.value.length < 8){
            strength.innerHTML = "Medium...";
            password.style.borderColor = "yellow";
            message.style.color = "yellow";
      } else {
            strength.innerHTML = "Strong..."
            password.style.borderColor = "green";
            message.style.color = "green";
      }
})