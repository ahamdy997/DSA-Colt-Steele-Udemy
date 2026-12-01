// Time: O(n)
// Space: O(n)
export default function constructNote(message: string , letters: string): boolean{
    const frequencyCounter: Record<string , number> = {};
    for(const char of letters) frequencyCounter[char] = (frequencyCounter[char] ?? 0) + 1;
    for(const ch of message) {
        if(!frequencyCounter[ch]) return false;
        frequencyCounter[ch]--;
    }
    return true;
}