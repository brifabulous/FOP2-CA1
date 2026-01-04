const API_URL  = "http://localhost:8081";

async function getF1() {
    const url = `${API_URL}/retailData5`;
    const res = await fetch(url);
    const data = await res.json();
    data.sort((a, b) => parseInt(a.customerID) - parseInt(b.customerID));
    return data;
}

function helper(str) {
    if (typeof str !== 'string') str = String(str);
    return str + ' '.repeat(20 - str.length);
}

function retailDataFormatter(retailData) {
   return helper(retailData.customerID) + helper(retailData.price) + helper(retailData.paymentMethod) + helper(retailData.totalAmount);
}

async function f1() {
    let header = ['Customer ID', 'Price', 'Payment Method', 'Total Amount'];
    const headerStr = header.reduce((acc, s) => acc + helper(s), '') + '\n';

    const data = await getF1();
    const str = data.map(retailDataFormatter).reduce((acc, s) => acc + s + '\n', '');

    return headerStr + str;
}

let p = f1().then(console.log);

const f = (x, y) => x + y;
console.log(f(1, 2));


