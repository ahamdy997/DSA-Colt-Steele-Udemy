// Time: O(n)
// Space: O(n)
export default function findAllDuplicates(arr: number[]): number[]{
    const seen = new Set<number>();
    const returnedArr: number[] = []
    for(const n of arr) {
        if(seen.has(n)) returnedArr.push(n);
        else seen.add(n);
    }
    return returnedArr;
}