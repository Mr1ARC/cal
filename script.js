
function cal(){
    let userInput = document.getElementById("expression").value;

    console.log(userInput)
    result = (eval(userInput))
    console.log(result)
    document.getElementById(`result`).innerText = `result : ${result}`

}
