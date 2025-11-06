function distanceBetween(x1,y1,x2,y2) {
  return checkHypothenis(y2 - y1, x2 - x1);
}

function checkHypothenis(v1Distance , h1Distance) {
  return ( ( (v1Distance ** 2) + (h1Distance ** 2) ) ** 0.5); 
}

const distance = distanceBetween(1,1,3,3);
console.log(distance);
