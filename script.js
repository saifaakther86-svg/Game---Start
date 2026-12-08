let playerOneNamelnput = document.getElementByld("playerOneNamelnput" )
let playerOneNameBtn = document.getElementByld("playerOneNameBtn")
let playerOneNameError = document.getElementByld("playerOneNameError")


  playerOneNameBtn.addEventListener("click", ()=>{
    let inputValue = playerOneNamelnput.value;
    if(inputValue ===""){
     playerOneNameError.removeAttribute("hidden");
      
    }
    else{

      playerOneNameError.setAttribute("hidden",true);
      playerOneName.setAttribute("hidden",true)
      playerOneNumber.removeAttribute("hidden")
      playerOneNumberHeading.innerText = playerOneNamelnput.value;
    }

    

});