/*const buttom = document.querySelector("#button");
*/
const form = document.querySelector("#user-form");
const resoult = document.querySelector("#resoult");

document.querySelector("#button").addEventListener("click",
    function price(e){
        e.preventDefault()
        const km = Number(document.querySelector("#km").value);
        const age = Number(document.querySelector("#age").value);
        const pricekm = 0.21;
        let pricetot = km*pricekm;
        console.log(pricetot);
        if(age<18){
            pricetot = pricetot*0.80;
            console.log(pricetot);
        }else{
            if(age>65){
                pricetot = pricetot*0.60;
                console.log(pricetot);
            }
        }
        resoult.textContent = pricetot.toFixed(2);
    }

)