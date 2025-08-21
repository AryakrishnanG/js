

// Algorithm 
// 1 Start 
// 2 The given array should be sorted in ascending order 
// 3 Find the mid of the given array by using the formula mid=math.floor(low+high)/2 
// 4 Compare the value sorted in mid with the search value 
// a)mid value==search value 
// b)midvalue<searchvalue 
// c)midvalue>searchvalue 
// 5 repeat step 3 until row is less than or equal to up (coincides)
// 6 end

let a = [11, 10, 12, 3, 2, 4];

// Sort the array in ascending order
a.sort((x, y) => x - y);

let searchItem = 2;
let low = 0;
let up = a.length - 1;
let isPresent = false;

while (low <= up) {
    let mid = Math.floor((low + up) / 2);

    if (a[mid] === searchItem) {
        isPresent = true;
        break;
    } else if (a[mid] < searchItem) {
        low = mid + 1;
    } else {
        up = mid - 1;
    }
}

console.log(isPresent ? "Found" : "Not found");
