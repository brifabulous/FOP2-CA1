//install the node-fetch library     - npm install node-fetch@2
// install the readline-sync library - npm install readline-sync

const readline = require("readline-sync");
const fetch    = require("node-fetch");

const API_URL  = "http://localhost:8081";

// --------------------------------
// fetch function for PaymentMethod
// --------------------------------
async function getPaymentMethod () {
    const response    = await fetch(`${API_URL}/paymentMethod`);
    const paymentData = await response.json();

    const paymentMap  = new Map(paymentData);
    return paymentMap;
}

// --------------------------------
// Main function
// --------------------------------
async function myApp() {
    let paymentMethodMap = await getPaymentMethod();

    console.log(paymentMethodMap);
}

// --------------------------------
// start Application
// --------------------------------
console.clear();
myApp();
