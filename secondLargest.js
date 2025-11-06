
function smallest(x, y) {
  return x < y ? x : y;
}

function largest(x, y) {
  return x > y ? x : y;
}

function secondLargest(x, y, z) {
  let small = smallest(smallest(x, y), z);
  let large = largest(largest(x, y), z);
  return (x + y + z) - (small + large);
}

const firstNumber = 2;
const secondNumber = 2;
const thirdNumber = 1;
console.log(secondLargest(firstNumber, secondNumber, thirdNumber));

