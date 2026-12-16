class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const answer: string[][] = [];

        // Dict that contains the character count string and what index
        // to place matches in
        const indexToCharGroupingDict: Record<string, number> = {};
        
        // Loop through each string
        for (let i = 0; i < strs.length; i++) {
            // Create an array to hold each character count
            const currentCharCounts = Array(26).fill(0);

            // Loops through each character in each string
            for (let j = 0; j < strs[i].length; j++) {
                const currentChar = strs[i][j];

                // Calculate the index of the character count we want to update
                const charIndex = currentChar.charCodeAt(0) - "a".charCodeAt(0);

                // Increment the character count by 1
                currentCharCounts[charIndex]++;
            }

            // Convert the array into a string for easier comparisons
            const stringifiedArray = currentCharCounts.join(",");
            
            // Find the index of the matching character count string
            const indexToInsert = indexToCharGroupingDict[stringifiedArray];

            // If the character count string exists, push the string to the mapped index
            // If it does not exist, insert a new array into the answer and map the index
            // of that array in the dict
            if (indexToInsert !== undefined) {
                answer[indexToInsert].push(strs[i]);
            } else {
                answer.push([strs[i]]);
                indexToCharGroupingDict[stringifiedArray] = answer.length - 1;
            }
        }


        return answer;
    }
}
