// flatten a array

function addFive(a) {
  return a+5
}

function subsTwo(a) {
  return a-2
}

function multiplyTwo(a) {
  return a*2
}

function compose(...functions) {
  return (args) => {
    return functions.reduceRight((acc,val)=> val(acc),args)
  }
}

const evaluate = compose(addFive, subsTwo, multiplyTwo);
console.log(evaluate(5))