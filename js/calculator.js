function calculateProducts(products){
return products.map(p=>{
let price=Number(p.price||p['Цена']||0);
let min=Number(p.minPrice||p['Минимальная цена']||0);
let discount=Number(p.discount||40);
let actionPrice=Math.round(price*(1-discount/100));
let ok=actionPrice>=min && discount<=46.5;
return {
article:p.article||p['Артикул'],
name:p.name||p['Название'],
campaign:p.campaign||'Акция WB',
discount:discount+'%',
price:actionPrice,
minPrice:min,
decision:ok?'Участвовать':'Не участвовать'
}
});
}
