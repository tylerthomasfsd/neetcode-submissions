class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        // Map to hold each number in the array for quick references later
        const numMap = new Map<number, number>();

        // Generate the map of each number in the array
        for (let i = 0; i < nums.length; i++) {
            numMap.set(nums[i], i);
        }

        // Try to find two addends that add up to the target
        for (let i = 0; i < nums.length; i++) {
            const storedIndex = numMap.get(target - nums[i]);

            if (storedIndex && storedIndex !== i) {
                return [i, storedIndex]
            }
        }
    }
}
