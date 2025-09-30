submit = document.getElementById("submit_but");


submit.addEventListener("click", function () {


    a = document.getElementById("message").value;


    document.getElementById("message").value = "";


    if (a == "")
        document.getElementById("ans").value = `please enter your massege about  any solution `;



    else if (a == "hello")
        document.getElementById("ans").value = `hi!  how can i help you?`;



    else if (a == "who are you")
        document.getElementById("ans").value = `i am a chatbox for your help in any topic!`;
    
    

    else if (a == "how are you")
        document.getElementById("ans").value = `Alhamdulila! and say you abount youir health?`;



    else
        document.getElementById("ans").value = `I am working like these massege. i will responce you soon!`;



});
