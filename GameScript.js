let test_box=document.getElementById("test_box");    
let msg=document.createElement("span");
test_box.appendChild(msg);
let ready = document.createElement("h1");

let player2 = document.getElementById("player2")
player2.style.display="none"
let player1 = document.getElementById("player1")
let check_btn = document.getElementById("check_btn")
let start = document.getElementById("start")
start.style.display="none"


function test_nubmer(playerNumber,m) {
    if (playerNumber.length == 4) {
        for (let i = 0; i < playerNumber.length; i++) {
           let test = playerNumber[i];
           for (let j = i+1; j < playerNumber.length; j++) {
                if(test==playerNumber[j]){
                    m.innerHTML="لا يجب ان يكون الرقم متكرر"
                    return
                }
           }
        }
        return true
    }else{
        m.innerHTML="يجب ان يتكون الرقم من 4 ارقام"
    }
}

function check() {
    if (test_nubmer(player1.value,msg)) {
        player1.style.display="none"
        ready.innerHTML="player1 is ready"
        test_box.appendChild(ready)
        msg.innerHTML=""

        player2.style.display="inline"
        if (player2.value=="") {
            return
        }else if(test_nubmer(player2.value,msg)){
            check_btn.style.display="none"
            player2.style.display="none"
            ready.innerHTML="ALL GOOD"
            start.style.display="block"
            
        }else{
        player2.value="";
    }
    }else{
        player1.value="";
    }
}

// ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
// ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
// ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::



function game() {
document.body.innerHTML = '<div class="game"><div id="player1_zone"><input type="number" id="player1_gs" placeholder="PLAYER 1 ZONE" ><div id="player1_results"></div></div><div id="player2_zone"><input type="number" id="player2_gs" placeholder="PLAYER 2 ZONE" disabled ><div id="player2_results"></div></div></div><div id="test_box"></div><button id="check_gs" onclick="chech_gs()">check</button>'
let test_box=document.getElementById("test_box");  
let wmsg=document.createElement("span");
test_box.appendChild(wmsg); 
}


function chech_gs() {
    let player1_gs = document.getElementById("player1_gs");
    let player2_gs = document.getElementById("player2_gs");
    let wmsg = document.querySelector("span")

// PLAYR 1 ----------------------------------------------------------------------------------------
    if (player2_gs.value=="" && player1_gs.value!="") {

        if (test_nubmer(player1_gs.value , wmsg)) {
            let ul=document.createElement("ul")
            let player1_results = document.getElementById("player1_results")
            player1_results.appendChild(ul)

            if(player1_gs.value!=player2.value){
                for (let i = 0; i < 4; i++) {
                    let li=document.createElement("li")
                    ul.appendChild(li)
                    if (player2.value.includes(player1_gs.value[i])) {
                        if ( player2.value[i]==player1_gs.value[i]) {
                            li.innerHTML= player1_gs.value[i]
                            li.style.backgroundColor="lawngreen"
                        }else{
                            li.innerHTML= player1_gs.value[i]
                            li.style.backgroundColor="yellow"
                        }
                    }else{
                            li.innerHTML= player1_gs.value[i]
                            li.style.backgroundColor="grey"
                    }
                }
                player2_gs.style.border="2px solid lawngreen"
                player1_gs.style.border="2px solid black"
                wmsg.innerHTML=""
                player1_gs.value=""
                player2_gs.removeAttribute("disabled")
                player1_gs.setAttribute("disabled","true")
            }else{
                for (let i = 0; i < 4; i++){
                    let li=document.createElement("li")
                    li.innerHTML= player1_gs.value[i]
                    li.style.backgroundColor="lawngreen"
                    ul.appendChild(li)
                }
                player1_gs.setAttribute("disabled","true")
                wmsg.innerHTML="PLAYER 1 WIN"
                document.getElementById("check_gs").setAttribute("disabled","true")

            }

        }else{
            player1_gs.value=""
        }
        
// PLAYR 2 ----------------------------------------------------------------------------------------
    }else{
        if (test_nubmer(player2_gs.value , wmsg)) {


            let ul=document.createElement("ul")
            let player2_results = document.getElementById("player2_results")
            player2_results.appendChild(ul)

            if(player2_gs.value!=player1.value){
                for (let i = 0; i < 4; i++) {
                    let li=document.createElement("li")
                    ul.appendChild(li)
                    if (player1.value.includes(player2_gs.value[i])) {
                        if ( player1.value[i]==player2_gs.value[i]) {
                            li.innerHTML= player2_gs.value[i]
                            li.style.backgroundColor="lawngreen"
                        }else{
                            li.innerHTML= player2_gs.value[i]
                            li.style.backgroundColor="yellow"
                        }
                    }else{
                            li.innerHTML= player2_gs.value[i]
                            li.style.backgroundColor="grey"
                    }
                }
                player1_gs.style.border="2px solid lawngreen"
                player2_gs.style.border="2px solid black"
                wmsg.innerHTML=""
                player1_gs.removeAttribute("disabled")
                player2_gs.value=""
                player2_gs.setAttribute("disabled","true")
            }else{
                for (let i = 0; i < 4; i++){
                    let li=document.createElement("li")
                    li.innerHTML= player2_gs.value[i]
                    li.style.backgroundColor="lawngreen"
                    ul.appendChild(li)
                }
                player2_gs.setAttribute("disabled","true")
                wmsg.innerHTML="PLAYER 2 WIN"
                document.getElementById("check_gs").setAttribute("disabled","true")
            }    
        }else{
            player2_gs.value=""
        }
        
    }

}