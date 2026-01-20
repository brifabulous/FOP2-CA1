// Name : Brian Oskar
// Class: DIT/1B/05
// Admin No: 2522821
const readline = require("readline-sync");
// const fetch    = require("node-fetch");
const API_URL  = "http://localhost:8081";

//---------------------------------
//fetch function for retailData5
//---------------------------------
async function getF1 () {
    const url = `${API_URL}/retailData5`;
    const res = await fetch(url);
    const data = await res.json(); //promise
    data.sort((a, b) => parseInt(a.customerID) - parseInt(b.customerID));
    return data; //promise returns
}

//---------------------------------
//fetch function for byProductCatogory/:productcategory
//---------------------------------
async function getF2 (category) {
    const url = `${API_URL}/byProductCategory/${category}`;
    const res = await fetch(url);
    const data = await res.json(); //promise
    return data; //promise returns
}

// --------------------------------
// fetch function for PaymentMethod
// --------------------------------
async function getF3 () {
    const url = `${API_URL}/paymentMethod`;
    const res    = await fetch(url);
    const data = await res.json();
    const paymentMap  = new Map(data);
    return paymentMap;
}

//---------------------------------
//fetch function for byPaymentMethod/:paymentMethod
//---------------------------------
async function getF4 (method) {
    const url = `${API_URL}/byPaymentMethod/${method}`;
    const res = await fetch(url);
    const data = await res.json(); //promise
    data.sort((a, b) => b.totalAmount - a.totalAmount);
    return data;
}

//---------------------------------
//fetch function for productCategory
//---------------------------------
async function getF5 () {
    const url = `${API_URL}/productCategory`;
    const res = await fetch(url);
    const data = await res.json(); //promise
    const productCategoryMap  = new Map(data);
    return productCategoryMap;
}

//----------------------------------
//function for requirement 1
//----------------------------------
function helper1(str) {
    if (typeof str !== 'string') str = String(str);
    return str + ' '.repeat(20 - str.length);
}

function retailDataFormatter(retailData) {
   return helper1(retailData.customerID)
        + helper1(retailData.price.toFixed(2))
        + helper1(retailData.paymentMethod)
        + helper1(retailData.totalAmount.toFixed(2));
}


async function f1() {
    let header = ['Customer ID', 'Price', 'Payment Method', 'Total Amount'];
    const headerStr = header
                        .reduce((acc, s) => acc + helper1(s), '') + '\n';

    const data = await getF1(); //promise
    const str = data
                .map(retailDataFormatter)
                .reduce((acc, s) => acc + s + '\n', '');
    return headerStr + str; //promise returns
}

//----------------------------------
//function for requirement 2
//----------------------------------
function calcAverage(data) {
    if (!data || data.length === 0) return 0;

    const totalSum = data.reduce(
        (acc, item) => acc + item.totalAmount,
        0
    );
    return totalSum / data.length;
}

async function f2() {
    const categories = ['books', 'clothing', 'home-decor', 'electronics'];

    for (const category of categories) {
        const data = await getF2(category);
        const avg = calcAverage(data);
        const displayName = category.split('-').map(s => s[0].toUpperCase() + s.slice(1)).join (' ');

        console.log(`${displayName} Average Amount: $ ${avg.toFixed(2)}`)
    }
}

//----------------------------------
//function for requirement 3
//----------------------------------
async function f3() {
    const paymentMap = await getF3();
    const extractedData = Array.from(paymentMap.keys()).sort();

    console.log("Available payment methods:");
    extractedData.forEach(line => {
        console.log(`- ${line}`);
    });
}

//----------------------------------
//function for requirement 4
//----------------------------------
function printHeader() {
    const header = [
        "Customer ID",
        "Price",
        "Payment Method",
        "Total Amount"
    ];
    console.log(
        header.reduce((acc, s) => acc + helper1(s), "")
    );
}

async function f4() {
    const paymentMethods = ["cash", "credit-card", "debit-card", "paypal"];

    console.log("Available payment methods:");
    paymentMethods.forEach((method, index) => {
        console.log(`\t${index + 1}. ${method[0].toUpperCase() + method.slice(1).toUpperCase()}`);
    });

    const choice = readline.question("Enter payment method (1 to 4): ");
    const index = parseInt(choice) - 1;

    if (index < 0 || index >= paymentMethods.length) {
        console.log("Invalid selection.");
        return;
    }

    const selectedMethod = paymentMethods[index];

    const data = await getF4(selectedMethod);

    if (data.length === 0) {
        console.log("No records found.");
        return;
    }

    const top5 = data.slice(0, 5);

    printHeader();
    top5.forEach(item =>
        console.log(retailDataFormatter(item))
    );
}

// --------------------------------
// function for requirement 5
// --------------------------------
async function f5() {
    const categoryMap = await getF5();

    let highestRecord = null;

    for (const [, toFind] of categoryMap.entries()) {
        const data = await getF2(toFind);

        for (const item of data) {
            if (
                !highestRecord ||
                item.totalAmount > highestRecord.totalAmount
            ) {
                highestRecord = item;
            }
        }
    }

    if (!highestRecord) {
        console.log("No data found.");
        return;
    }

    console.log(
        `Product Category with Highest Total Amount:\n` +
        `${highestRecord.productCategory}: $ ${highestRecord.totalAmount.toFixed(2)}`
    );
}

// --------------------------------
// Main function
// --------------------------------
function showMenu() {
    console.log(`
================================
Retail Data CLI Application
================================
1. First five records of the Retail Transaction Data (sorted in ascending order of the Customer ID).
2. Display the average of the total amount (totalAmount) for each Product Category.
3. Display the payment method (paymentMethod) in the Retail Transaction Data sorted in ascending order.
4. User can query and view the Retail Transaction Data by payment method.
5. Display the product category that have the highest total amount.
6. Exit
================================
`);
}

function pause () {
    readline.question("\nPress enter to continue");
}

async function myApp() {
    let running = true;

    while (running) {
        try {
            console.clear();
            showMenu();
            const choice = readline.question("Select an option (1-6): ");

            switch (choice) {
                case "1":
                    console.clear();
                    console.log(await f1());
                    pause();
                    break;
                case "2":
                    console.clear();
                    await f2();
                    pause();
                    break;
                case "3":
                    console.clear();
                    await f3();
                    pause();
                    break;
                case "4":
                    console.clear();
                    await f4();
                    pause();
                    break;
                case "5":
                    console.clear();
                    await f5();
                    pause();
                    break;
                case "6":
                    console.clear();
                    console.log("You have exited the app.. You have to start the app again.");
                    running = false;
                    break;
                default:
                    console.log("Invalid option. Please input 1 - 6.");
                    pause();
            }
        } catch (error) {
            console.log("Client Application error:", error.message);
            pause();
        }
    }
}

// --------------------------------
// start Application
// --------------------------------
console.clear();
myApp();
