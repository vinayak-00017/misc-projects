const crypto = require('crypto');

const findHashWithPrefix = (prefix) => {
    let input = 0;
    while(true){
        inputStr = "100xdevs" + input.toString()
        const hash = crypto.createHash('sha256').update(inputStr).digest('hex');
        if (hash.startsWith(prefix)){
            return {input: inputStr, hash: hash}
        }
        input += 1
    }
}



const result = findHashWithPrefix('00000');
console.log(`Input: ${result.input}`);
console.log(`Hash: ${result.hash}`) 