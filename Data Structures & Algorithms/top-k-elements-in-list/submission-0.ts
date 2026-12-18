class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        // To answer:

        // How can we keep an easy list of the most frequent elements without checking each time?

        // Whats the best way to avoid loops?

        // Ideas:

        // Keep a map of the most frequent items (unsorted) and sort the list only at the very end
        // o(n) + o(n log(n))

        // We meed the keys and the values

        const numberDict: Record<string, number> = {};
        const answer: number[] = [];

        for (let i = 0; i < nums.length; i++) {
            // If the number is in the dict, increment, otherwise initialize
            if (numberDict[nums[i]]) {
                numberDict[nums[i]]++
            } else {
                numberDict[nums[i]] = 1;
            }
        }

        const sortedKeys = Object.keys(numberDict).sort((a, b) => {
            return numberDict[b] - numberDict[a]
        })

        for (let i = 0; i < k; i++) {
            answer.push(Number(sortedKeys[i]))
        }

        


        return answer;
    }
}
