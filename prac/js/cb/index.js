const crypto = require('crypto');
let input = 1;

while(true){
    input += 1;
    const hash = crypto.createHash('sha256').update(input.toString()).digest('hex');
    if(hash.startsWith("00000")){
        console.log(`hash: ${hash} input: ${input}`)
        break
    }
}
