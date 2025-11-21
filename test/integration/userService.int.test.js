const mongoose = require("mongoose");
const connectDB = require("../../src/db");
const User = require("../../src/userModel");
const { getFullName } = require("../../src/userService");

describe('UserService - INTEGRATION (Real MongoDB)', () => {

    beforeAll(async () => {
        await connectDB();
    });

    beforeEach(async () => {
        // comment to retain data
         await User.deleteMany({});
    });

    afterAll(async () => {
        // flush all writes to disk
        await mongoose.connection.db.admin().command({ fsync: 1 });

        // THEN close the connection
        await mongoose.disconnect();
    });

    test('returns full name from real Mongo DB', async () => {
        const user = await User.create({
            firstName: "Ganu1",
            lastName: "S1",
        });

        console.log("Collections:", await mongoose.connection.db.listCollections().toArray());

        console.log("Saved user:", user);

        const result = await getFullName(user._id);
        expect(result).toBe("Ganu1 S1");
    });
});
