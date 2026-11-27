const statusPedido = "pago";

switch (statusPedido) {     
    case "pendente":         
        console.log("Aguardando confirmação do pagamento.");         
        break;

    case "pago":         
        console.log("Pagamento aprovado! Preparando para envio.");         
        break; 

    case "enviado":    
        console.log("O seu pedido já está a caminho com a transportadora."); 
         break;

    case "cancelado": 
        console.log("O pedido foi cancelado. O reembolso será processado."); 
        break; 

    default: 
        console.log("Status do pedido desconhecido. Por favor, contate o suporte.");
         break; 
}