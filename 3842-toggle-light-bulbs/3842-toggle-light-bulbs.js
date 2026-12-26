/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    let arr = new Array(101).fill(0);

    for(let i = 0; i < bulbs.length ; i++){
        if(arr[bulbs[i]] === bulbs[i]) arr[bulbs[i]] = 0
    else{
        arr[bulbs[i]] = bulbs[i]
    }
    }
    return (arr.filter(num => num !== 0))
};