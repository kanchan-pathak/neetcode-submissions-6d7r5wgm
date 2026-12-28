class MinStack {
    constructor() {
        this.stack=[];
        this.minVal=[];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.stack.push(val);
        if(this.minVal.length===0 || val<this.minVal.at(-1)){
            this.minVal.push(val);
        }
        else{
            this.minVal.push(this.minVal.at(-1));
        }
    }

    /**
     * @return {void}
     */
    pop() {
        if(this.stack.length!==0){
        this.stack.pop();
        this.minVal.pop();
        }
    }

    /**
     * @return {number}
     */
    top() {
        if(this.stack.length!==0){
            return this.stack.at(-1);
        }
        return -1;
    }

    /**
     * @return {number}
     */
    getMin() {
        if(this.stack.length!==0){
            return this.minVal.at(-1);
        }
        return -1;
    }
}
