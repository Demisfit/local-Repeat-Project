function divideByThree(num) {
   let dB3 = num / 3; /* Returns the passed in number argument divided by three. */
    return dB3; // Your code here
};

function averageOfTwo(num1, num2) {
  let aOT = (num1 + num2)/ 2;  /* Returns the average of two numbers, num1 and num2. */
   return aOT;// Your code here
};

function averageOfFour(num1, num2, num3, num4) {
    let aOF = (num1 + num2 + num3 + num4) /4; /* Takes in four numbers. The function should return the average of all of the numbers. */
    return aOF;// Your code here
};

function doubler(nums) {
    let i=0   /* Takes an array of numbers and returns a new array where every element of the original array is multiplied by 2. */
    while (i < nums.length) {
        nums[i] = nums[i] * 2;
        i++;
    }
    return nums;   // Your code here
};

function combineArrays(arr1, arr2) {
   let coArr = arr1.concat(arr2);
    return coArr;      /* Takes in two arrays of numbers and returns the two arrays combined into
 a single array. **Hint**: Use the `Array.concat` method but be aware that
calling this method won't permanently change, also known as **mutate**,
 either array. */
// Your code here
};

function wordWithinArray(word, arr) {
    if (arr.indexOf(word) !==-1) {
        return true;  /* Takes in both a word and an array of words as arguments and returns a boolean that returns true if that string is located inside of the array, or false if it does not. Use 'Array.indexOf`. */
    } else {
        return false;
    }
    // Your code here
};

function echo(str) {
    let echostr = str.toUpperCase() + " ... " + str + " ... " + str.toLowerCase();
    return echostr; /* Takes in a string and returns that string "echo-ized". E.g.
    echo("Mom!"); // => returns "MOM! ... Mom! ... mom!"
    echo("hey"); // => returns "HEY ... hey ... hey"
    echo("JUMp"); // => returns "JUMP ... JUMp ... jump" */
    // Your code here
};

function fizzBuzz(max) {
    let result =[];
     for (let i = 0; i < max; i++) {
     if (i % 3 === 0 && i % 5 !== 0) {
       result.push(i);
     } else if (i % 3 !== 0 && i % 5 === 0) {
       result.push(i);
    }
   } return result;
 };
      /* Takes a number, max and returns an array that contains every number from
       0 to max (not inclusive) that is divisible by either 3 or 5, **but not both**. */
       // Your code here


function hello(name) {
   let helna = "Hello, " + name ; /* Takes in a string name and returns a string saying "Hello, " to that name. */
   return helna; // Your code here
};

function goodbye(name) {
  let gBn = "Bye, " + name; /* Takes in a string name and returns a string saying "Bye, " to that name. */
  return gBn;  // Your code here
};

function isFive(num) {
    if (num === 5) {
        return true;
    } else if (num !== 5) {
        return false;
    }   /* Takes in a number, num, and returns `true` if a number is equal to 5 and
    `false` if it is not. */
    // Your code here
};

function isOdd(num) {      /* Takes in a number and returns `true` if the number is odd and returns false` otherwise. Try writing this with and without `if` statements */
   if (num % 2 !==0) {
    return true;
   } else if (num % 2 ===0) {
    return false;
   }
    // Your code here
};

function isSubString(searchString, subString) {
    let caseSensitive1 = searchString.toLowerCase();
    let caseSensitive2 = subString.toLowerCase();
    if (caseSensitive1.indexOf(caseSensitive2) !==-1) {
        return true;}
        else if (caseSensitive1.indexOf(caseSensitive2) ===-1) {
            return false;
        }   /* Takes in two strings, `searchString` and `subString`. Should return
    `true` if `subString` is a part of the`searchString`, regardless of upper
    or lower case, and `false` if otherwise. */
    // Your code here
};

function aCounter(word) {
    /* Takes in a word and returns the number of a's within that word. Counts
    both lowercase (a) and uppercase (A). Your job is to translate the following
    function to use a `for` loop instead of the `while` loop it is currently
    using. */
    let count = 0;
   for (let index = 0; index < word.length; index++) {
    let char = word[index];
    if ( char === "a" || char === "A") {
        count += 1;
    }
 }  return count; /*
    let index = 0;
    let count = 0;
    while (index < word.length) {
        let char = word[index];
        if (char === "a" || char === "A") {
        count += 1;
        }
        index++;
    }
    return count;
    */
    // Your code here
};

module.exports = {
    divideByThree,
    averageOfTwo,
    averageOfFour,
    doubler,
    combineArrays,
    wordWithinArray,
    echo,
    fizzBuzz,
    hello,
    goodbye,
    isFive,
    isOdd,
    isSubString,
    aCounter
}
