// // Ques-1 ************************************
// // Difference between Map & forEach
// //let arr = [2, 3, 5, 4, 1];
// // Map
// const map = arr.map((arr) => {
//   return arr * 2
// }).find((arr)=>arr==10);
// //console.log(map);
// // map will return array when i console variable and on map we can also perform any operations
// // ForEach
// arr.forEach((arr) => {
//   return arr + 2
// })
// // for each return undefined when i console the variable of for each






// Ques-2 ************************************
// Call Apply and Bind
// let obj = {
//   name: "Moawiya ",
//   hello: function cll(things) {
//     console.log(this.name + "say hello " + things);
//   },
// // };
// // Call---------------------------------------------------
// let call = {
//   name: "Morkal ",
// };
// obj.hello.call(call, " To You all");
// // apply-----------------------------------------
// obj.hello.apply(call, ["Tumko"]);
// //bind --------------------------------------------
// let newHello = obj.hello.bind(call);
// newHello("Tum Sabko");



// Ques-3 ************************************
// Flatten the Array
let arr = [
  [1, 2],
  [3, 4],
  [5, 6, [7, 8], 9],
  [10,11,12]
]
// function customFlat(arr, depth=1) {
//   let result = []
//   arr.forEach(arr => {
//     if (Array.isArray(arr) && depth>0) {
//       result.push(...customFlat(arr,depth-1))
//     }
//     else {
//       result.push(arr)
//     }
//   });
//   return result;
// }
// const flatten = (arr) => {
//   return arr.reduce((acc, val) => {
//     if (Array.isArray(val)) {
//       return acc.concat(flatten(val));
//     }
//     return acc.concat(val)
//   },[])
// }
// console.log(flatten(arr))



// Ques-4 ************************************
//Composition Polyfill
function addFive(a) {
  return a + 5;
}
function substractTwo(a) {
  return a-2
}
function multiplyTwo(a) {
  return a*2
}
// const compose = (...functions) => {
//   return (args) => {
//     return functions.reduceRight((arg, fn) => fn(arg), args);
//   };
// }

function compose(...functions) {
  return (args) => {
    return functions.reduceRight((arg, fn) => fn(arg), args);
  }
}
const evaluate = compose(addFive, substractTwo, multiplyTwo);
//console.log(evaluate(5))



// Ques-5 ************************************
// Implement Promise.all
async function showText(text,delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(text)
    }, delay);
  })
}
async function showMsg(text,delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(text)
    }, delay);
  })
}
//Promise.all([showText("Hello",4000), showMsg("Kya haal chal hai",2000)]).then((res)=> console.log(res))



// Ques-6 ************************************
// Hoisting
function hoist() {
  console.log(a, b, c)  // with let const both will go in temperal deadzone;
                        // var will be undefined
  var a = 5;
  let b = 3;
  const c = 4;
}
//hoist();



// Ques-7 ************************************
// Implicit Explicit Binding(.bind())
let obj = {
  name: "Morkal",
  display: function() {   // yaha yaad rakh arrow function rha to output kuchh nhii aayega arrow function ke pass this nhii hota wo global matlab window console kr dega agar this console kraya to regular function ke saath this kaam krta hai agar global me name h tab print kr dega arrow function wo name
   console.log(this.name)
  }
}
let obj2 = {
  name:"Sahil bhaiii"
}
let output = obj.display.bind(obj2);
//output();



// Ques-8 ************************************
// Event loop output based
// console.log("a");
// setTimeout(() => { console.log("Set") }, 0)
// new Promise((res, rej) => { res("Pro") }).then((res) => console.log(res))
// console.log("b")



// Ques-9 ************************************
// Implement  cache/memoize
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      console.log("Memoized return")
      return cache.get(key)
    }
    const result = fn(...args);
    cache.set(key, result);
    return result
  }
}

function add(a, b) {
  return a + b;
}
const memoized = memoize(add);
//console.log(memoized(3,4));




// Ques-10 ************************************
//Infinite Currying
function add(a) {
  return function (b) {
    if (b) return add(a + b);
    return a
  };
}
//console.log(add(5)(4)(3)(2)(1)());


// Ques-11 ************************************
// Implement this code;
const calc = {
  total:0,
  add(val) {
    this.total = this.total + val;
    return this
  },
  subtract(val) {
    this.target = this.target - val;
    return this
  },
  multiply(val) {
    this.target = this.target * val;
    return this
  }
}
const objRes = calc.add(10).multiply(5).subtract(30).add(10);
//console.log(objRes.total);



// Ques-11 ************************************
// check if string is pangram or not




// Ques-12 ************************************
// convert 12hr format time to 24hr format
function convert(time12h) {
  const [time, modifier] = time12h.split(" ");
  
  let [hours, minutes] = time.split(":");

  hours = parseInt(hours)

  if (modifier == "AM" && hours === 12) {
    hours = 0;
  } else if (modifier == "PM" && hours !== 12){
    hours += 12
  }
  const formatTime = hours.toString().padStart(2, "0");

  return `${formatTime}:${minutes}`
}
//console.log(convert("12:11 AM"));


// Ques-13 ************************************
// LRU Cache Implement
class LRU {
  constructor(max = 5) {
    this.max = max;
    this.cache = new Map();
  }

  get(key) {
    let item = this.cache.get(key);

    if (item) {
      this.cache.delete(key)
      this.cache.set(key,item)
    }

    return item
  }

  set(key,value) {
    if (this.cache.has(key)) this.cache.delete(key)
    else if (this.cache.size === this.max) {
      this.cache.delete(this.first())
    }
    this.cache.set(key,value)
  }

  first() {
    return this.cache.keys().next().value;
  }
}

function throttling(cb, delay) {
  let lastCall = 0;
  return function (...args) {
    let now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now; 
      cb(...args)
    }
  }
}
