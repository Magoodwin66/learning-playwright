import { test, expect } from "@playwright/test";

test.describe("Checkout challenge", async () => {
  test.use({ storageState: ".auth/customer01.json" }); //persist logged in state

  test.beforeEach(async ({ page }) => {
    await page.goto("https://practicesoftwaretesting.com");
  });

  test("buy now pay later", async ({ page, headless }) => {
    await page.getByText("Claw Hammer with Shock Reduction Grip").click(); //navigate to product detail page
    await page.getByTestId("add-to-cart").click(); //add to cart
    await expect(page.getByTestId("cart-quantity")).toHaveText("1"); //assert cart quantity updated
    await page.getByTestId("nav-cart").click(); //navigate to cart
    await page.getByTestId("proceed-1").click(); //navigate to checkout step 1
    await page.getByTestId("proceed-2").click(); //navigate to checkout step 2
    await expect(
      page.locator(".step-indicator").filter({ hasText: "2" }) //current step highlight
    ).toHaveCSS("background-color", "rgb(51, 153, 51)"); //assert step 2 is highlighted
    await page.getByTestId("street").fill("123 Testing Way"); //fill address
    await page.getByTestId("city").fill("sacramento"); //fill city
    await page.getByTestId("state").fill("California"); //fill state
    await page.getByTestId("country").fill("USA"); //fill country
    await page.getByTestId("postal_code").fill("98765"); //
    await page.getByTestId("proceed-3").click(); //navigate to checkout step 3
    await expect(page.getByTestId("finish")).toBeDisabled(); //assert finish button disabled
    await page.getByTestId("payment-method").selectOption("Buy Now Pay Later"); //select payment method
    await page
      .getByTestId("monthly_installments")
      .selectOption("6 Monthly Installments");
    await page.getByTestId("finish").click(); //navigate to order complete
    await expect(page.locator(".help-block")).toHaveText(
      "Payment was successful"
    ); //assert payment success message
    headless //
      ? await test.step("visual test", async () => {
          await expect(page).toHaveScreenshot("checkout.png", {
            //
            mask: [page.getByTitle("Practice Software Testing - Toolshop")], //mask dynamic element
          });
        })
      : console.log("Running in Headed mode, no screenshot comparison");
  });
});

test.describe("Api challenge", () => {
  test("GET /products/{id}", async ({ request }) => {// get product by id
    const apiUrl = "https://api.practicesoftwaretesting.com";
    const getProductResponse = await request.get(
      apiUrl + "/products/search?q=thor%20hammer"
    );
    expect(getProductResponse.status()).toBe(200);// ensure search was successful
    const productBody = await getProductResponse.json();// parse response body
    const productId = productBody.data[0].id;// get first product id from search results

    const response = await request.get(apiUrl + "/products/" + productId);// get product details by id

    expect(response.status()).toBe(200);// ensure get product by id was successful
    const body = await response.json();// parse response body

    expect(body.in_stock).toBe(true);// assert product details
    expect(body.is_location_offer).toBe(false);// no location offer
    expect(body.is_rental).toBe(false);// not a rental
    expect(body.name).toBe("Thor Hammer");// product name
    expect(body.price).toBe(11.14);// product price
  });
});