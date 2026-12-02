class StockSpanner {
    constructor() {
        this.st = [];
        this.idx = [];
        this.arr = [];
    }

    /**
     * @param {number} price
     * @return {number}
     */
    next(price) {

        while(this.st.length && this.st[this.st.length - 1] <= price){
            this.st.pop();
            this.idx.pop();
        }

          this.arr.push(price);

          let val = !this.st.length ? this.arr.length : this.arr.length - 1 - this.idx[this.idx.length - 1];
          this.st.push(price);
          this.idx.push(this.arr.length - 1);
         
         
          return val;
    }
}

/**
 * Your StockSpanner object will be instantiated and called as such:
 * var obj = new StockSpanner()
 * var param_1 = obj.next(price)
 */
