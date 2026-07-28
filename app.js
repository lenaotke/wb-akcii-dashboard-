let products=[];

document.getElementById('fileInput').addEventListener('change', async(e)=>{
 products = await readExcel(e.target.files[0]);
 document.getElementById('productsCount').innerText=products.length;
});

function calculatePlan(){
 const result = calculateProducts(products);
 renderTable(result);
}

function renderTable(data){
 let html='';
 let join=0,skip=0;
 data.forEach(x=>{
 if(x.decision==='Участвовать') join++; else skip++;
 html+=`<tr>
 <td>${x.article||''}</td>
 <td>${x.name||''}</td>
 <td>${x.campaign||''}</td>
 <td>${x.discount||''}</td>
 <td>${x.price||''}</td>
 <td>${x.minPrice||''}</td>
 <td>${x.decision}</td>
 </tr>`;
 });
 document.getElementById('tableBody').innerHTML=html;
 document.getElementById('joinCount').innerText=join;
 document.getElementById('skipCount').innerText=skip;
}
