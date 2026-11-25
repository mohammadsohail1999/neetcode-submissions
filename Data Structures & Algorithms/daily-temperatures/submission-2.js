class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
       let st = [];
       let idx = [];
       let arr = [];
       for(let i = temperatures.length - 1; i >= 0; i--){
        while(st.length && st[st.length - 1] <=  temperatures[i]){
            st.pop();
            idx.pop();
        }
         arr[i] = st.length ? Math.abs(idx[idx.length - 1] - i) : 0;
         st.push(temperatures[i]);
         idx.push(i);
       }

       return arr;

    }
}
