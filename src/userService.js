const repo = require('./userRepository');

async function getFullName(id) {
    const user = await repo.getUserById(id);

    if(!user){
        return "User not found"
    }

    return `${user.firstName} ${user.lastName}`;
}

module.exports ={getFullName}