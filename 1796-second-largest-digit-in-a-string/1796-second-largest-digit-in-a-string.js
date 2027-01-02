/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let arr = new Array(10).fill(-1)
    for(let i = 0;i<s.length;i++){
        if(s[i].charCodeAt() >=48 && s[i] <= 57){
            arr[s[i]] = Number(s[i])
        }
    }
    arr = arr.filter(num => num !== -1)
    return arr.length < 2 ? -1 : arr[arr.length-2]
};