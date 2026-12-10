class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} newInterval
     * @return {number[][]}
     */
    insert(intervals, newInterval) {
        let n=intervals.length;
        let res=[];
        let i=0;
        while(i<n && intervals[i][1]<newInterval[0]){
            res.push(intervals[i]);
            i+=1;
        }
        
        while(i<n && intervals[i][0]<=newInterval[1]){
            newInterval[0]=Math.min(intervals[i][0],newInterval[0]);     
            newInterval[1]=Math.max(intervals[i][1],newInterval[1]); 
            i+=1;    
        }
        res.push(newInterval);
        while(i<n){
            res.push(intervals[i]);
            i+=1;
        }
        return res;
    }
}
