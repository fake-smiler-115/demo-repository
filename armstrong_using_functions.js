function countPower(palindromeNumber) {
  let powerToUse = 0;
  while (palindromeNumber !== 0) {
  let lastDigit = palindromeNumber % 10;
  palindromeNumber = palindromeNumber - lastDigit;
  palindromeNumber = palindromeNumber / 10;
  powerToUse = powerToUse + 1;
  }
  return powerToUse;
}

function addingDigits(number) {
  let convertedNumber = 0;
  while (number !== 0) {
  let lastDigit = number % 10;
  convertedNumber = convertedNumber + (lastDigit ** powerToUse);
  number = number - lastDigit;
  number = number / 10;
}
return convertedNumber;
}

function name(params) {
  
}
