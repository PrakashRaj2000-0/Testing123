import {test, expect} from "@playwright/test";
import {Login} from "../pages/Login";
import {CartProducts} from "../pages/CartProducts";
import {checkout} from "../pages/checkout"; 
import {ExcelUtilis} from "../utilis/ExcelUtilis";
/*test('login to application', async ({ page }) => {
    const data = ExcelUtilis.readexcelData("Saucedemo.xlsx", "Sheet1");
    for (const user of data) {
    const login = new Login(page);
    await login.Loginapp(user);}
    //await login.Loginapp("standard_user", "secret_sauce");}
})*/

test('Buy Products', async ({ page }) => {
     const data = ExcelUtilis.readexcelData("Saucedemo.xlsx", "Sheet1");
    for (const user of data) {const login = new Login(page);
        await login.Loginapp(user);
    }

//await login.Loginapp("standard_user","secret_sauce");
    const cartProducts = new CartProducts(page);
    await cartProducts.AddProductsToCart();
    const Checkout = new checkout(page);
    await Checkout.checkoutproducts();
})