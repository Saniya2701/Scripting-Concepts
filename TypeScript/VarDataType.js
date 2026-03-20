var age = 20;
var username = "John";
var isLoggedIn = true;
var marks = [80, 85, 90];
var person = ["Alice", 25];
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["User"] = 1] = "User";
    Role[Role["Guest"] = 2] = "Guest";
})(Role || (Role = {}));
var userRole = Role.Admin;
var randomValue = 10;
randomValue = "Hello";
var value = "Hi";
function logMessage() {
    console.log("This is a message");
}
var n = null;
var u = undefined;
console.log(age, username, isLoggedIn, marks, person, userRole);
