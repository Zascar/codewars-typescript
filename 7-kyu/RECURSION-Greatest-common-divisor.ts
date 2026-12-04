function mygcd(x: number, y: number): number {
    let temp: number = x % y;
    if(temp === 0){
        console.log("siamo qua");
        return y;
    }
    return mygcd(y, temp);
}