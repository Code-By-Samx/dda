function mostrarMensagem(){

const mensagem = document.getElementById("mensagem-final")

mensagem.style.display = "block"

}


/* chuva de corações */

function criarCoracao(){

const heart = document.createElement("div")

heart.innerHTML="💖"

heart.style.position="fixed"
heart.style.left=Math.random()*100+"vw"
heart.style.top="-20px"
heart.style.fontSize="20px"

document.body.appendChild(heart)

let pos=0

const animacao=setInterval(()=>{

pos+=3
heart.style.top=pos+"px"

if(pos>window.innerHeight){

clearInterval(animacao)
heart.remove()

}

},20)

}

setInterval(criarCoracao,800)