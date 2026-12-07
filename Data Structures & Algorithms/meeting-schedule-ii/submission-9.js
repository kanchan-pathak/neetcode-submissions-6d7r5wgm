/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {number}
     */
    minMeetingRooms(intervals) {
        //using Line sweep technique from mik's video
        let n=intervals.length;
        let events=[];
        let rooms=0;
        let maxRooms=0;
        for(let i=0;i<n;i++){
            events.push([intervals[i].start,1]);
            events.push([intervals[i].end,-1]);
        }
        //sort on basis of first element, but if time is tied then keep the event with end before the event with start.
        events.sort((a,b)=>a[0]-b[0] || a[1]-b[1]);
        console.log(events);
        for(let i=0;i<(2*n);i++){
            rooms+=events[i][1];
            maxRooms=(rooms>maxRooms?rooms:maxRooms);
        }
        return maxRooms;
    }
}
