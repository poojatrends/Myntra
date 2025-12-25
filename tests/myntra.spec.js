import { test, expect } from '@playwright/test';

//Total Count
test('Tshirt Count', async ({ page }) => {
  await page.goto('https://www.myntra.com/');
  await page.locator("(//a[text()='Kids'])[1]").hover();
  await page.click("(//a[text()='T-Shirts'])[2]")
  const Product_Count= page.locator('//li[@class="product-base"]')
  const product= await Product_Count.count()
  await page.waitForTimeout(3000);
  console.log("total product",product)
  // const priceLocator = page.locator("//span[text()='Rs. ']")
  // const priceList = await priceLocator.allInnerTexts()
  // console.log("Prices Found:", priceList)
  const priceLocator = page.locator('//li[@class="product-base"]/descendant::div[@class="product-price"]//span[@class="product-discountedPrice" or(text() and not(@class))]')
  const priceList = await priceLocator.allInnerTexts()
 
  const cleanPrices = priceList.map(p => p.replace(/Rs\.?\s*/i, '').trim());
  console.log("Price count is :",cleanPrices)
  let numericPrices = cleanPrices.map(p => Number(p.replace(/,/g, '')));
  let lowest = numericPrices[0];
  let lowestIndex=0
  for(let i=1;i<numericPrices.length;i++){
    if(numericPrices[i]<lowest){
      lowest=numericPrices[i]
      const productname=page.locator('//li[@class="product-base"]/descendant::div[@class="product-price"]//span[@class="product-discountedPrice" ]/ancestor::div/child::h3[@class="product-brand"]')
      const product=await productname.allInnerTexts()
       
      const lowestProductName = product[lowestIndex];
      console.log("lowest price:",lowest)
      console.log("lowest Product name:",lowestProductName)

    }
  }
  // console.log("lowest price:",lowest)
  // console.log("lowest Product name:",lowestProductName)
})

