class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const numberDict: Record<string, number> = {};
        const answer: number[] = [];

        // Populate the number dict
        for (let i = 0; i < nums.length; i++) {
            // If the number is in the dict, increment, otherwise initialize
            if (numberDict[nums[i]]) {
                numberDict[nums[i]]++
            } else {
                numberDict[nums[i]] = 1;
            }
        }

        // Sort each key by the number of times they occur in the nums array
        const sortedKeys = Object.keys(numberDict).sort((a, b) => {
            return numberDict[b] - numberDict[a]
        })

        // Push the k most frequent elements into the answer
        for (let i = 0; i < k; i++) {
            answer.push(Number(sortedKeys[i]))
        }

        return answer;
    }
}
