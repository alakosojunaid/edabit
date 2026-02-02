// *****************************************************
                    // 🟡 MEDIUM LEVEL
// *****************************************************/

/*
1️⃣ Count True Values
Create a function that returns the number
of true values in an array.
*/
function countTrue(arr) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === true) {
      count++;
    }
  }

  return count;
}


/*
2️⃣ Print Array (Fix Infinite Loop)
Return an array containing numbers from 1 up to n.
Example: printArray(3) ➞ [1, 2, 3]
*/
function printArray(n) {
  let arr = [];

  for (let i = 1; i <= n; i++) {
    arr.push(i);
  }

  return arr;
}


/*
3️⃣ Seven Boom
Return "Boom!" if the digit 7 appears in the array.
Otherwise return "there is no 7 in the array".
*/
function sevenBoom(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].toString().includes("7")) {
      return "Boom!";
    }
  }

  return "there is no 7 in the array";
}