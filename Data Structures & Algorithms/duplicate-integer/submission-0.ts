class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        // Set containing each unique number
        const numSet = new Set<number>();

        // Loop through the entire array
        for (let i = 0; i < nums.length; i++) {
            if (numSet.has(nums[i])) {
                return true;
            }

            numSet.add(nums[i]);
        }

        // Nothing is found more than once, return false
        return false;
    }
}
