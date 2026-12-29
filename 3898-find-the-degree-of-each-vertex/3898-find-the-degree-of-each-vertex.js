/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var findDegrees = function(matrix) {
    let output = [];

    for(let i = 0 ; i < matrix.length ; i++){
        let temp = 0;
        for(let j = 0 ; j < matrix.length ; j++){
            temp += matrix[i][j];
        }
        output.push(temp)
    }
    return output;
};