const uniqueNames = (names) => {
    const unique = [];
    const seen = [];
    for(let i = 0; i < names.length; i++){
        const lower = names[i].toLowerCase();
        if(!seen.includes(lower)){
            seen.push(lower);
            unique.push(names[i]);
        } else if (seen.includes(lower)){
            continue;
        }
    }
    return unique;
}
console.log(uniqueNames(["Maya", "Carlos", "maya", "sarah", "CARLOS"]));
// ["Maya", "Carlos", "sarah"]