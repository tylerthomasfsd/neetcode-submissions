class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const answer: string[][] = [];
        const indexToCharGroupingMap: Record<string, number> = {};
        
        for (let i = 0; i < strs.length; i++) {
            const currentCharCounts = Array(26).fill(0);

            for (let j = 0; j < strs[i].length; j++) {
                const currentChar = strs[i][j];

                const charIndex = currentChar.charCodeAt(0) - "a".charCodeAt(0);

                currentCharCounts[charIndex]++;
            }

            const stringifiedArray = currentCharCounts.join(",");
            
            const indexToInsert = indexToCharGroupingMap[stringifiedArray];

            if (indexToInsert !== undefined) {
                answer[indexToInsert].push(strs[i]);
            } else {
                answer.push([strs[i]]);
                indexToCharGroupingMap[stringifiedArray] = answer.length - 1;
            }
        }


        return answer;
    }
}
