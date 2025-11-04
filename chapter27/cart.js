function addToCart(product,price){
    const newProduct = {
        name : product,
        productPrice : price
    };
    return newProduct;
}

function removeFromCart(productsArr,productName){
   if(Array.isArray(productsArr)&&productName){
    return productsArr.filter((productRemove)=> !(productRemove.name === productName))
   }else{
    console.log("مقدار وارد شده معتبر نیست!!")
   }
}

function getTotal(productsArr){
    let totalPrice = 0  
    if(Array.isArray(productsArr)){
        productsArr.forEach(item => {
            if(typeof item.productPrice === "number"){
            totalPrice += item.productPrice
            }else{
                console.log("قیمت محصول معتبر نیست")
            }
        });
        return totalPrice
    }else{
        console.log("ورودی  باید ارایه باشد")
    }
}

function showCart(productArr){
    if(Array.isArray(productArr)){
        console.log(productArr)
    }
}
export{addToCart,removeFromCart,getTotal,showCart}
