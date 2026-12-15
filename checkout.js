// Cole o link de pagamento de cada opção. Com link, o botão de compra liga sozinho.
var CHECKOUT={
  "tabua-inox-1": "", // Tábua de Corte em Inox Panka - Pequeno (29x20cm)
  "tabua-inox-2": "", // Tábua de Corte em Inox Panka - Médio (34x23cm)
  "tabua-inox-3": "", // Tábua de Corte em Inox Panka - Grande (46x30cm)
  "aparador-nariz-1": "", // Aparador de Pelos para Nariz e Orelha Panka - 1 aparador
  "aparador-nariz-2": "", // Aparador de Pelos para Nariz e Orelha Panka - 2 aparadores
  "luz-alarme-1": "", // Luz Simuladora de Alarme para Carro Panka - 1 unidade
  "luz-alarme-2": "", // Luz Simuladora de Alarme para Carro Panka - 2 unidades
  "porta-cartoes-1": "", // Porta-Cartões em Inox com Botão Panka - 1 unidade
  "porta-cartoes-2": "", // Porta-Cartões em Inox com Botão Panka - 2 unidades
  "luz-toque-1": "", // Luz de LED por Toque para Carro Panka - 2 luzes
  "luz-toque-2": "", // Luz de LED por Toque para Carro Panka - 4 luzes
  "cortina-led-1": "", // Cortina de LED 3x3m Panka - 1 cortina
  "cortina-led-2": "", // Cortina de LED 3x3m Panka - 2 cortinas
};
addEventListener('DOMContentLoaded',function(){var f=document.getElementById('pkForm'),b=document.querySelectorAll('.pk-buy');
function u(){return CHECKOUT[f.elements.id.value]||''}
function r(){b.forEach(function(x){x.disabled=!u();if(x.id)x.textContent=u()?'COMPRAR AGORA':'VENDAS EM BREVE';else x.firstChild.nodeValue=(u()?'COMPRAR AGORA':'VENDAS EM BREVE')+' · '})}
f.addEventListener('change',r);f.addEventListener('submit',function(e){e.preventDefault();if(u())location.href=u()});r()});
