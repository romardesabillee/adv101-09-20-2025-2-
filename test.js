
const person = {
    name: "John",
    age: 18,
    address: "Davao"
}
const user = {};

// Object.assign(user, person, { age: 21 }, { name: "test"});
// console.log(user);
const result = Object.keys(person);
const valueResult = Object.values(person);

// result.forEach((key) => {
//     console.log(key + ' : ' + person[key])
// })
// console.log(valueResult);

// const entryResult = Object.entries(person);
// entryResult.forEach((keyvalue) => {
//     const [a, b] = keyvalue;
//     console.log(a, b);
// });


// const promise = new Promise(function (resolve, reject) {
//     const random = Math.random();
//     if(random >= 0.5) {
//         resolve({ message: 'success!', value: random });
//     } else {
//         reject({ message: 'error!', value: random })
//     }
// });

// promise.then(function (data) {
//     console.log(data, ' THEN');
// }).catch(function (error) {
//     console.log(error, ' CATCH');
// })

// async function myFunction () {
//     try {
//         const result = await promise;
//         console.log(result, 'success!');
//     } catch (err) {
//         console.log(err, 'error!');
//     } finally {
//         console.log('done!')
//     }
// }

// myFunction();


import { sum, string, multiply } from './file.js';

console.log(sum(5, 5), string, multiply(2, 3));

