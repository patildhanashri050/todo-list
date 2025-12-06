 let products = [
      {id:101,img:'../../applewatch.jpg',product:"Apple Watch", price:14000,qty:1},
      {id:102,img: '../../img/laptopasus.jpg',product:"Asus Vivobook",price:80000,qty:1},
      {id:103,img: '../../img/tv.jpg' ,product:"Sony TVs",price:99999,qty:1},
      {id:104,img: '../../img/iphoneimg.jpg' ,product:"iPhone",price:60000,qty:1},
    ];

    function displayProducts(items){

        let eachitem='';
        items.forEach(item => {
            eachitem  +=`
            <div class="container">
        <img src="${item.img}" alt="img is not found" >
       
        <div class="content">
            <h1>${item.product}</h1>
            <h3>&#8377; ${item.price}</h3>
      
        <div class="btn">
             <button onclick="decQty(${item.id})">➖</button>
             <span id="qty-ele"> ${item.qty} </span>&nbsp;
            <button onclick="incQty(${item.id})">➕</button>
              </div>
           </div>
        </div>`
            
        });
        document.getElementById('item-container').innerHTML=eachitem;
    }
    displayProducts(products);


    function incQty(id){
        let updatedArr =[];

        for(let item of products){
            if(item.id==id){
                let obj={...item,qty: ++item.qty};
                updatedArr.push(obj);
            }
            else updatedArr.push(item);
        }  
    displayProducts(updatedArr);
  }

  function decQty(id){
    let updatedArr=products.map((item)=>
    {
        if(item.id == id)
            return { ...item, qty: item.qty > 1 ? --item.qty : 1 };

        else return item;
    });

    displayProducts(updatedArr);
}
  