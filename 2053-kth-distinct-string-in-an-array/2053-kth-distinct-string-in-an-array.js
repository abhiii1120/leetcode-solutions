/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    let map = new Map();
    let counter = 0;
    
    for(let str of arr){
        map.set(str,(map.get(str) || 0)+1);
    }

    for(let [key,value] of map){
        if(value === 1){
            counter++;

            if(counter === k) return key;
        }
    }

    return ""
};