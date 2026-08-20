const input = document.querySelector("#screen");

const buttons = document.querySelectorAll("button")



let no_1 = "";
let operator = "";
let arr = Array.from(buttons)


arr.forEach(button => {
    button.addEventListener("click", (e) =>{
        if(e.target.innerHTML == '=')
        {
            no_1 = eval(no_1)
            input.value = no_1;
        }

        else if(e.target.innerHTML == 'AC')
        {
            no_1 = ""
            input.value = no_1;
        }
        else if(e.target.innerHTML == 'DEL')
        {
            no_1 = no_1.substring(0, no_1.length-1) 
            input.value = no_1;

        }

        else{
            no_1 += e.target.innerHTML;
            input.value = no_1;
        }
    })
})