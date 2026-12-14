class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums) {
        let maxProd=nums[0];
        let minProd=nums[0];
        let result=nums[0];
        for(let i=1;i<nums.length;i++){
            let curr=nums[i];
            let oldMaxProd=maxProd;
            maxProd=Math.max(curr,maxProd*curr,minProd*curr);
            minProd=Math.min(curr,oldMaxProd*curr,minProd*curr);
            result=Math.max(result,maxProd);
        }
        return result;
    }
}
