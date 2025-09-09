import { test, expect } from "@playwright/test";

test.describe("Home Page with no auth", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://practicesoftwaretesting.com/");
  });

  test("visual test", async ({ page }) => {
    await page.waitForLoadState("networkidle"); //wait for page t fully load
    await expect(page).toHaveScreenshot("home-page-no-auth.png", {
      //take a screenshot to compare with baseline
      mask: [page.getByTitle("Practice Software Testing - Toolshop")], //mask dynamic element
    });
  });
  test("Check sign in", async ({ page }) => {
    await expect(page.getByTestId("nav-sign-in")).toHaveText("Sign in");
  });

  test("validate page title", async ({ page }) => {
    await expect(page).toHaveTitle(
      "Practice Software Testing - Toolshop - v5.0"
    );
  });

  test("grid loads with 9 items", async ({ page }) => {
    const productGrid = page.locator(".col-md-9");
    await expect(productGrid.getByRole("link")).toHaveCount(9); // Locator assertion
    expect(await productGrid.getByRole("link").count()).toBe(9); //non-locator assertion
  });

  test("search for Thor Hammer", async ({ page }) => {
    const productGrid = page.locator(".col-md-9"); //Find the product grid container
    await page.getByTestId("search-query").fill("Thor Hammer"); //
    await page.getByTestId("search-submit").click(); //
    await expect(productGrid.getByRole("link")).toHaveCount(1); //Check that only one product is displayed
    await expect(page.getByAltText("Thor Hammer")).toBeVisible(); //Check that the Thor Hammer image is visible
  });
});

test.describe("Home page customer 01 auth", () => {
  test.use({ storageState: ".auth/customer01.json" }); //Use the stored credentials for customer 01
  test.beforeEach(async ({ page }) => {
    await page.goto("http://practicesoftwaretesting.com/");
  })!;

  test("visual test authorised", async ({ page }) => {
    await page.waitForLoadState("networkidle"); //wait for page to fully load
    await expect(page).toHaveScreenshot("home-page-customer01.png", {
      //
      mask: [page.getByTitle("Practice Software Testing - Toolshop")], //
    });
  });

  test("check customer 01 is signed in", async ({ page }) => {
    await expect(page.getByTestId("nav'sign-in")).not.toBeVisible(); //
    await expect(page.getByTestId("nav-menu")).toContainText("Jane Doe"); //
  });
});
