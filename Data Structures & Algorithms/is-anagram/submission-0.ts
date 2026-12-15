class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false;
        }

        // Map to contain what and how many characters are waiting to be matched
        const sMap = new Map<string, number>();

        // Populate map for the "s" string
        for (let i = 0; i < s.length; i++) {
            if (!sMap.has(s[i])) {
                sMap.set(s[i], 1);
            } else {
                sMap.set(s[i], sMap.get(s[i]) + 1);
            }
        }

        // Match characters in the "s" string with the characters in the "t" string
        for (let i = 0; i < t.length; i++) {
            // Check if the character is waiting to be matched
            if (sMap.get(t[i])) {
                // Decrement by 1 for the matched character
                sMap.set(t[i], sMap.get(t[i]) - 1);
            } else {
                return false;
            }
        }

        // Base case, return true if every item was matched
        return true;
    }
}
