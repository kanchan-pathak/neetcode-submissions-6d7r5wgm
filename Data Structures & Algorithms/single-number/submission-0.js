class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    singleNumber(nums) {
        let n=nums.length;
        let res=nums[0];
        for(let i=1;i<n;i++){
            res^=nums[i];
        }
        return res;
    }
}
