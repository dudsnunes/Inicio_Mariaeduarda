const usuarioAutenticado = true; 
const nivelPermissao = "admin";

if (usuarioAutenticado) {     
    console.log("Acesso ao sistema confirmado."); 
    if (nivelPermissao === "admin") {         
        console.log("Painel de Controle Administrativo Liberado.");    
    } else { 
        console.log("Painel Restrito: Visão de Cliente Comum.");    
    }
} else {     
    console.log("Acesso Negado. Por favor, faça o login."); 
} 