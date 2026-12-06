function validISBN10(isbn: number | string): boolean{
    isbn = isbn.toString();
    let arrisbn: string[] = isbn.split("")
    if(arrisbn[arrisbn.length-1] === "X"){arrisbn[arrisbn.length-1] = "10"};
    let sum: number = 0;
    let from: number = 0;
    
    function isbn_AUX(sum: number, arrisbn: string[], from: number): boolean{
        //console.log(sum, arrisbn[from], from); //debug
        if(from < arrisbn.length){
            return isbn_AUX(sum += (Number(arrisbn[from]!) * (from+1)), arrisbn, from + 1);
        }
        if(from === arrisbn.length){
            if(sum % 11 === 0){
                console.log("siamo nel true");
                console.log(sum, sum % 11);
                return true;
            } else{
                console.log("siamo nel false");
                console.log(sum, sum % 11);
                return false
            }
        } else{return true};
    }
    return isbn_AUX(sum, arrisbn, from);


    
}

console.log(validISBN10("1293"));