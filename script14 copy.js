 /*Essa função vai ter dentro dele todo o funcionamento do botão*/
function contador(){
    
     /*Aqui estão as variáveis dos id dos input inicio, fim e passo*/ 
     let ini = document.getElementById('txti')
     let Fim = document.getElementById('txtf')
     let Pas = document.getElementById('txtp')
     let res = document.getElementById('res')
   
     /*Aqui começa as funções de condição e repetição*/
     if(ini.value.length == 0 || Fim.value.length == 0 || Pas.value.length == 0){
        res.innerHTML = "Invalido número não existente"
   
     } else{
          res.innerHTML = 'Contador: <br>'
          let i = Number(ini.value)
          let f = Number(Fim.value)
          let p = Number(Pas.value)
      
     //Contagem cresncente
     if ( i < f){ 
          for(let c = i; c <= f; c += p){
               res.innerHTML += ` ${c} \u{1f449}`
          }
     } else{
          //Contagem regressiva
         
               for( let c = i; c >= f; c -= p){
               res.innerHTML += ` ${c} \u{1f449}`
               }
          
     }
     res.innerHTML +=`\u{1f3c1}`
     }
}