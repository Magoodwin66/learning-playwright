import { test, expect } from "@playwright/test";

test("GET /products", async ({ request }) => {
  const apiUrl = "http://api.practicesoftwaretesting.com";
  const response = await request.get(apiUrl + "/products");

  expect(response.status()).toBe(200); // Check if the response status is 200
  const responseBody = await response.json(); // Parse the response body as JSON
  //console. log(responseBody);// for debugging
  expect(responseBody.data.length).toBe(9); // Check if the number of products returned is 9
  expect(responseBody.total).toBe(50); // Check if the total number of products is 50
});

test("POST /users/login", async ({ request }) => {
  const apiUrl = "http://api.practicesoftwaretesting.com";
  const response = await request.post(apiUrl + "/users/login", {
    data: {
      email: "customer@practicesoftwaretesting.com",
      password: "welcome01",
    },
  });

  expect(response.status()).toBe(200); // Check if the response status is 200
  const responseBody = await response.json(); // Parse the response body as JSON
  console.log(responseBody); // for debugging
  expect(responseBody.access_token).toBeTruthy(); // Check if the access_token is present in the response
});
