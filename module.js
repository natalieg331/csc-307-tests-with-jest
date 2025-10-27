// module.js
function sum(a, b) {
  return a + b;
}

function div (a, b){
  return a / b;
}
//the bug in containsNumbers() is that it return true when enter '   ' (spaces)
//it should return false because there is no actual numbers, but the function
//treats spaces as numbers
function containsNumbers(text){
  for (let i = 0; i < text.length; i++) {
   if (!isNaN(text.charAt(i)))
    return true;
  }
  return false;
}
export default { sum, div, containsNumbers };
