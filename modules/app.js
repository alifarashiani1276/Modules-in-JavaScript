

import { celsiusToFahrenheit, fahrenheitToCelsius, kmToMiles, milesTokm} from "./unitConverter.js";
import changeMoney from "./unitConverter.js";
import {addToCart,removeFromCart,getTotal,showCart} from "./cart.js"
import { fetchUser,fetchPosts,fetchComments } from "./apiModule.js";


//!1 
//این تمرین رو با اجازتون توی dom  نشون دادم
const celsiusInput = document.querySelector("#celsiusInput");
const convertButton = document.querySelector("#convertButton");
const fahrenheitResult = document.querySelector("#fahrenheitResult");

convertButton.addEventListener("click", () => {
    const celsiusValue = parseFloat(celsiusInput.value);

    if (isNaN(celsiusValue)) {
        fahrenheitResult.textContent = "لطفاً یک عدد معتبر وارد کنید.";
        fahrenheitResult.style.color = "red";
    } else {
        const fahrenheitValue = celsiusToFahrenheit(celsiusValue);
        fahrenheitResult.textContent = fahrenheitValue.toFixed(2) + " °F";
        fahrenheitResult.style.color = "#007bff"; // بازگرداندن رنگ به حالت عادی
    }
});

console.log(`${changeMoney(50,95000)}:تومان`)

//!2
let products=[]

function enterNewcart(product,price){
    let addproduct = addToCart(product,price)
   if(addproduct&&addproduct.name&&!isNaN(addproduct.productPrice)&& typeof addproduct.productPrice === 'number' ){
    products.push(addproduct)
   }else{
    console.log("ویژگی محصول وجود ندارد یا معتبر نیست.")
   }

}
enterNewcart("cart1",9000)//افزودن چند محصول
enterNewcart("cart2",6000)
enterNewcart("cart3",3000)

function removeProducts(productArr,productName){
products=  removeFromCart(productArr,productName)
}
removeProducts(products,"cart2")//حذف یک محصول

function totalPrice(products){
    console.log(`قیمت کل : ${getTotal(products)}`)
}
totalPrice(products)//قیمت کل

showCart(products)//نشان دادن کارت های خریداری شده

//!3
fetchUser();
fetchPosts();
fetchComments();
