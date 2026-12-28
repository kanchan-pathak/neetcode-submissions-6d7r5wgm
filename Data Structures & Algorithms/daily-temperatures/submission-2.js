class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let stack=[];
        let n=temperatures.length;
        let output=Array(n).fill(0);
        for(let i=n-1;i>=0;i--){
            while(stack.length && temperatures[stack.at(-1)]<=temperatures[i]){
                stack.pop();
            }
            if(stack.length){
                let res=stack.at(-1)-i;
                output[i]=res;
            }
            stack.push(i);
        }
        return output;
    }
}
