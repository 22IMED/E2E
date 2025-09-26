import { test, expect, request } from "@playwright/test";

test.describe("API Users", () => {
  let apiContext;

  test.beforeAll(async () => {
    apiContext = await request.newContext({
      baseURL: "http://localhost:4000",
    });
  });

  test("should create a new user", async () => {
    const response = await apiContext.post("/users", {
      data: { username: "testuser", email: "test@example.com", password: "123456" }
    });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.username).toBe("testuser");
  });

  test("should fail with missing fields", async () => {
    const response = await apiContext.post("/users", { data: { username: "testuser" } });
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.error).toBe("Missing fields");
  });

  test("should list users", async () => {
    const response = await apiContext.get("/users");
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
  });

  test("should delete a user", async () => {
    const response = await apiContext.delete("/users/1");
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.message).toBe("User deleted");
  });
});
