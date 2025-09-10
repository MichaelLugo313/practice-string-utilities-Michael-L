const stringutils = require("./stringUtils.js");

console.log(stringutils.capitalize("fish"));
console.log(stringutils.capitalize("wisH"));
console.log(stringutils.capitalize("DISH"));

console.log(stringutils.reverse("LaunchCode"));
console.log(stringutils.reverse("Computer"));
console.log(stringutils.reverse("entity"));

console.log(stringutils.contains("cornbread", "bread"));
console.log(stringutils.contains("basket", "bask"));
console.log(stringutils.contains("cabinet", "folder"));