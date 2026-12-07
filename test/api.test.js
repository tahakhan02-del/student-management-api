test("Invalid student data returns 400", async () => {
  const res = await request(app)
    .post("/students")
    .send({ name: "" });

  assert.equal(res.status, 400);
});

// Student API validation tests
