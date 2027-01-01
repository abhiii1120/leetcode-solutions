/**
 * Definition for isBadVersion()
 * 
 * @param {integer} version number
 * @return {boolean} whether the version is bad
 * isBadVersion = function(version) {
 *     ...
 * };
 */

/**
 * @param {function} isBadVersion()
 * @return {function}
 */
var solution = function(isBadVersion) {
    /**
     * @param {integer} n Total versions
     * @return {integer} The first bad version
     */
    return function(n) {
        let st = 1 , end = n;
        let num = 0;
        while(st<=end){
            let mid = Math.floor((st+end)/2);
            let value = isBadVersion(mid);

            if(value === false){
                st = mid + 1;
            }
            else {
                end = mid -1;
                num = mid
            }
        }
        return num
    };
};