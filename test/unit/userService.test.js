// Mock out the real DB calls
jest.mock("../../src/userRepository")

const repo = require("../../src/userRepository");
const { getFullName } = require("../../src/userService");

describe("UserService - UNIT (Mock Mongo Test)", () => {
    test('retuen full name of user', async () => {

        repo.getUserById.mockResolvedValue({
            firstName: "Ganu",
            lastName: "S"
        });

        const result = await getFullName("1");
        console.log("result ",result);
        expect(result).toBe("Ganu S");
    });


    ///2

    test('return user not found id user not present', async () => {

        repo.getUserById.mockResolvedValue(null);

        const result =  await getFullName("444");

        expect(result).toBe("User not found");
    })
});