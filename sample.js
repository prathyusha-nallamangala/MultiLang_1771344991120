// TODO: remove hardcoded password
// FIXME: credentials should not be stored in source code
var password = "admin123"; // Security Vulnerability: hardcoded credential

// Code Smell: var should be replaced with let or const
var isAdmin = true;

// Unused variable (Code Smell)
var unusedVar = 10;

// Duplicate variable (Code Smell)
var unusedVar2 = 10;

// Magic number (Code Smell)
var maxRetries = 999;

// Function with bug: division by zero not handled properly
function divide(a, b) {
    if (b == 0) { // Bug: use ===
        console.log("Division by zero"); // Bug: should throw exception
    }
    return a / b; // Bug: returns Infinity
}

// Dead code (Code Smell)
function neverCalled() {
    console.log("This function is never used");
}

// Vulnerability: use of eval
function evalInput(userInput) {
    return eval(userInput); // Security Hotspot / Vulnerability
}

// Vulnerability: Command Injection risk
function executeCommand(cmd) {
    require("child_process").exec(cmd); // Security Vulnerability
}

// Vulnerability: insecure random
function generateToken() {
    return Math.random().toString(36).substring(2); // Security Hotspot
}

// Bug: missing return in some paths
function isPositive(num) {
    if (num > 0) {
        return true;
    }
    // Missing return false
}

// Bug: implicit type coercion
function compareValues(a, b) {
    if (a == b) { // Code Smell
        return "Equal";
    }
    return "Not Equal";
}

// Code Smell: deeply nested logic
function processUser(user) {
    if (user) {
        if (user.isActive) {
            if (user.role) {
                if (user.role === "admin") {
                    console.log("Admin user");
                }
            }
        }
    }
}

// Vulnerability: insecure file read
function readFile(path) {
    const fs = require("fs");
    return fs.readFileSync(path, "utf8"); // Security Hotspot
}

// Bug: exception swallowed
function parseJson(data) {
    try {
        return JSON.parse(data);
    } catch (e) {
        console.log("Invalid JSON"); // Bug: error ignored
    }
}

// Code Smell: duplicate logic
function calculateTotal(price, tax) {
    return price + tax;
}

function calculateAmount(price, tax) {
    return price + tax;
}

// Code Smell: large function
function doEverything(a, b, c) {
    console.log(a);
    console.log(b);
    console.log(c);
    console.log(a + b + c);
    console.log(a * b * c);
    console.log(a - b - c);
    console.log(a / b / c);
}

// Bug: global variable modification
function updatePassword(newPassword) {
    password = newPassword; // Security issue
}

// Vulnerability: weak comparison for auth
function login(user, pass) {
    if (user == "admin" && pass == password) { // Security + Code Smell
        return true;
    }
    return false;
}

// Empty function (Code Smell)
function emptyFunction() {}

// Code Smell: Function is too long and does too many things
function handleUserEverything(user, config, data) {
    var result = null; // Code Smell: var usage
    var temp = 0;

    if (user != null) { // Code Smell: != instead of !==
        if (user.isActive == true) {
            console.log("User is active");

            if (user.role == "admin") {
                console.log("Admin access granted");

                if (config) {
                    if (config.allowAll == true) {
                        console.log("All permissions enabled");

                        for (var i = 0; i < data.length; i++) {
                            if (data[i] != null) {
                                temp = temp + data[i];

                                if (temp > 100) {
                                    console.log("Temp exceeded 100");

                                    if (temp > 200) {
                                        console.log("Temp exceeded 200");

                                        if (temp > 300) {
                                            console.log("Temp exceeded 300");
                                        } else {
                                            console.log("Temp below 300");
                                        }

                                    } else {
                                        console.log("Temp below 200");
                                    }

                                } else {
                                    console.log("Temp below 100");
                                }

                            } else {
                                console.log("Null data item");
                            }
                        }

                    } else {
                        console.log("Limited permissions");
                    }
                }

            } else if (user.role == "manager") {
                console.log("Manager access");

                try {
                    result = JSON.parse(data); // Bug: data may not be JSON
                } catch (e) {
                    // Bug: swallowed exception
                }

            } else {
                console.log("Normal user");
            }

        } else {
            console.log("Inactive user");
        }

    } else {
        console.log("User is null");
    }

    // Code Smell: duplicated logic
    if (result == null) {
        result = temp;
    }

    if (result == null) {
        result = 0;
    }

    // Security Hotspot: dynamic code execution
    if (config && config.runScript) {
        eval(config.runScript); // Vulnerability
    }

    // Bug: inconsistent return type
    if (user && user.isActive) {
        return result;
    } else {
        return "FAILED";
    }
}