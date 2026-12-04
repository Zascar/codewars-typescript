function oddest(a: number[]): null | number {
    // your code here
    let arr: number[] = [];
    let from: number = 0;

    if(from === a.length) {return null};

    function oddness(n: number): number{
        if(n === -1){return Infinity};
        if(n % 2 === 0){return 0};
        return 1 + oddness((n-1) / 2);
    }
    for (; from < a.length; from++){
        let score: number = oddness(a[from]!);
        arr.push(score);
        //console.log(score);
    }
    function max(array: number[]){  
        let max_number: number = Math.max(...array);
        let count: number = 0;
        for(let i: number = 0; i < array.length; i++){
            if(max_number === array[i]){
                count++;
            }
            if(count == 2){
                return null;
            }

        }
        return max_number;
    }
    const maxScore = max(arr);
    if (maxScore === null) return null;

    const winnerIndex = arr.indexOf(maxScore);
    return a[winnerIndex]!;
}