arr = [40,6,8,9,37,99,0]
len = arr.length
console.log(arr);
console.log(len);
let i = 0;
let max = arr[0];
for(i;i < len;i++){
    if(max < arr[i]){
        max = arr[i];
    }
}
console.log("Max element is: "+max);

let sum = 0;
for(i = 0;i < len;i++){
    sum = sum + arr[i];
}
console.log("Sum of all Elements: "+sum);
let count = 0
for(i = 0;i < len;i++){
    if(arr[i] % 2 == 1){
        count++;
    }
}
console.log("No of Odd elements: " +count);

