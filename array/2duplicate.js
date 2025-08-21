// wap to find duplicate in two array  



let p = [10, 11, 12, 20, 30];
let q = [11, 20, 25, 30, 33];

let i = 0;
let j = 0;

while (i < p.length && j < q.length) {
    if (p[i] === q[j]) {
        console.log(p[i]); // Found duplicate
        i++;
        j++;
    } 
    else if (p[i] > q[j]) {
        j++;
    } 
    else {
        i++;
    }
}
