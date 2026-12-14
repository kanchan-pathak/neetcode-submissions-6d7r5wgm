class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        let n=position.length;
        let cars=[];
        for(let i=0;i<n;i++){
            cars.push([position[i],speed[i]]);
        }
        cars.sort((a,b)=>b[0]-a[0]);
        let stack=[];
        for(let i=0;i<n;i++){
            let time=((target-cars[i][0])/cars[i][1]);
            if(!stack.length || time>stack.at(-1)){
                stack.push(time);
            }
        }
        return stack.length;
    }
}
