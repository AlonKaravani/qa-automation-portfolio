// QA automation portfolio — login scenarios (Arrange / Act / Assert)
// The login() helper is wired to the system under test.

describe("login", () => {

    test("Wrong password is rejected with 401", async () =>{

        //Arrange: Existing User, Wrong password//
        const body = {username: "alon", password :"wrong-password"};

        //Act: Sent Login request//
        const response = await login(body);

        //Assert: Unauthorized//
        expect(response.status).toBe(401);
    });

    test("Correct password on a locked account is rejected, With no token", async () => {

        //Arrange: Dana's account is locked, Password is correct//
        const body = {username: "Dana", password: "correct-password"};

        //Act: Send login request//
        const response = await login(body)

        //Assert: Locked-account code, With no token//
        expect(response.status).toBe(403) // (403/423, depending on the system)//
        expect(response.token).toBe(null)
    });


})