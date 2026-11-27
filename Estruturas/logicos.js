const possuiCupomValido = true; 
const valorCarrinho = 150.00; 
const clientePremium = true;

const aplicarDesconto = (valorCarrinho > 100) && possuiCupomValido; 
console.log(aplicarDesconto);  

const ganhouFreteGratis = (valorCarrinho > 200) || clientePremium; 
console.log(ganhouFreteGratis);  

const sistemaEmManutencao = false; 
console.log(!sistemaEmManutencao);  