/**
 * LC 238 Product of Array Except Self
 * https://leetcode.com/problems/product-of-array-except-self/
 *
 * Pattern: prefix / suffix products — answer[i] = (product left of i) × (product right of i),
 *   each running product starts at 1 ("multiply by nothing"). No division.
 * Time: O(n) — three passes
 * Space: O(n) extra — leftProduct + rightProduct (follow-up: O(1) extra using result as left array)
 */
var productExceptSelf = function(nums) {
    
    const leftProduct = []
    const rightProduct = []
    const result = []

    let acc = 1;

    for (let i=0; i<nums.length; i++) {
        if (i==0) {
            // first position
            leftProduct[0] = 1
        } else {
            acc *= nums[i-1]
            leftProduct[i] = acc
        }
    }

    acc = 1

     for (let i=nums.length-1; i>=0; i--) {
        if (i==nums.length-1) { // 2
            // last position
            rightProduct[nums.length-1] = 1;
        } else {
            acc *= nums[i+1]
            rightProduct[i] = acc
        }
    }

    for (let i=0; i<nums.length; i++) {
        result[i] = rightProduct[i] * leftProduct[i]
    }

    return result;
};

module.exports = { productExceptSelf };
