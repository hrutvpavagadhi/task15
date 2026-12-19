arr = [40,6,8,9,37,99,0]
let i = 0
console.log(arr)
function maximum(a){
    max = arr[0];
    for(i;i < a.length;i++){
        if(arr[i] > max){
            max = arr[i]
        }
    }
    return max
}
console.log(maximum(arr));

let sum = function(a){
    
    let result = 0
    for(let i = 0;i < a.length;i++){
        result = result + a[i]
    }
    return result;
}
console.log(sum(arr));

let odd = (a) =>{
    let c = 0
    for(let i = 0;i < a.length;i++){
        if(a[i] % 2 == 1){
            c++;
        }
    }
    return c;
}
console.log(odd(arr));


