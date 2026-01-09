//Chapter No 21
//1
// var firstName = prompt("Enter Your first Name");
// var secondName = prompt("Enter Your Last Name");

// var fullName = firstName + " " + secondName;
// document.write("Hello " + fullName + " Welcome");

//2
// var mobilename = prompt("Enter YOur Favourite Mobile Phone Model:");
// var length = mobilename.length;
// document.write("Your Favorite Mobile model is:" + mobilename + "<br>");
// document.write("Length of input: " + length);

//3
// var word = "Pakistani";
// var index = word.indexOf("n");
// document.write("Word: " + word + "<br>");
// document.write("Index of 'n' " + index);

//4
// var text = "Hello World";
// var lastIndex = text.lastIndexOf("l");

// document.write("Last index of 'l': " + lastIndex);

//5
// var word = "Pakistani";
// var char = word.charAt(3);

// document.write("Character at index 3: " + char);

//6
// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");

// var fullName = firstName.concat(" ", lastName);

// document.write("Hello " + fullName);

//7
// var city = "Hyderabad";
// var newCity = city.replace("Hyder", "Islam");

// document.write(newCity);

//8
// var message = "Ali and Sami are best friends. They play cricket and football together.";
// var result = message.replace(/and/g, "&");

// document.write(result);

//9
// var str = "472";
// var num = Number(str);

// document.write("Value: " + num + "<br>");
// document.write("Type: " + typeof num);

//10
// input = prompt("Enter text:");
// var upper = input.toUpperCase();

// document.write(upper);

//11
// var input = prompt("Enter text:");
// var words = input.toLowerCase().split(" ");

// for (var i = 0; i < words.length; i++) {
//     words[i] = words[i][0].toUpperCase() + words[i].slice(1);
// }

// document.write(words.join(" "));

//12
// var num = 35.36;
// var str = num.toString().replace(".", "");

// document.write(str);

//13
// var username = prompt("Enter username:");

// for (var i = 0; i < username.length; i++) {
//     var code = username.charCodeAt(i);

//     if (code === 33 || code === 44 || code === 46 || code === 64) {
//         alert("Please enter a valid username");
//         break;
//     }
// }

//14
// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var search = prompt("Enter item to search:").toLowerCase();

// var found = false;

// for (var i = 0; i < A.length; i++) {
//     if (A[i] === search) {
//         found = true;
//         document.write(search + " is available at index " + i);
//         break;
//     }
// }

// if (!found) {
//     document.write("Item not found");
// }

//15
// var password = prompt("Enter password:");

// if (password.length < 6) {
//     alert("Password must be at least 6 characters");
// }
// else if (!isNaN(password[0])) {
//     alert("Password should not start with a number");
// }
// else {
//     var hasAlpha = false;
//     var hasNum = false;

//     for (var i = 0; i < password.length; i++) {
//         var code = password.charCodeAt(i);

//         if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
//             hasAlpha = true;
//         }
//         else if (code >= 48 && code <= 57) {
//             hasNum = true;
//         }
//     }

//     if (hasAlpha && hasNum) {
//         document.write("Valid Password");
//     } else {
//         alert("Invalid Password");
//     }
// }

//16
// var university = "University of Karachi";
// var arr = university.split(" ");

// for (var i = 0; i < arr.length; i++) {
//     document.write(arr[i] + "<br>");
// }

//17
// var input = prompt("Enter text:");
// var lastChar = input.charAt(input.length - 1);

// document.write("Last character: " + lastChar);

//18
// var text = "The quick brown fox jumps over the lazy dog";
// var count = text.toLowerCase().split("the").length - 1;

// document.write("Occurrences of 'the': " + count);