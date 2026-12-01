// solution 1 time o(n) and space o(n)

export default function countUniaueValueSpaceOfn(arr: number[]): number {
    if(arr.length === 0) return 0;
    const arrSet = new Set(arr);
    return arrSet.size;
}

// solution 2 time: O(n) and space: O(1)
export function countUniaueValueSpaceOf1(arr: number[]): number {
    if(arr.length === 0) return 0;
    let uniqueValues: number = 1;
    for(let i = 0; i < arr.length - 1; i++) if(arr[i] !== arr[i + 1]) uniqueValues++;
    return uniqueValues;
}