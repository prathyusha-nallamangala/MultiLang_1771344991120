let user: any = { name: "Admin", role: "admin" }; // any usage

function getLength(str?: string): number {
    return str!.length; // Bug: non-null assertion
}

function insecure(input: string) {
    return eval(input); // Security issue
}

// Commented code smell
// console.log("Debug");

