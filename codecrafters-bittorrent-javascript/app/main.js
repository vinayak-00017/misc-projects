const process = require("process");
const util = require("util");

// Examples:
// - decodeBencode("5:hello") -> "hello"
// - decodeBencode("10:hello12345") -> "hello12345"
function decodeBencode(bencodedValue) {
  // Check if the first character is a digit
  if (!isNaN(bencodedValue[0])) {
    const firstColonIndex = bencodedValue.indexOf(":");
    if (firstColonIndex === -1) {
      throw new Error("Invalid encoded value");
    }
    return bencodedValue.substr(firstColonIndex + 1);

  }else if(bencodedValue[0] === "i" && bencodedValue[bencodedValue.length -1 ]=== "e"){
    try{
      return +bencodedValue.slice(1, -1 )
    }catch(err){
      console.error(err)
    }
  }else if(bencodedValue[0] === "l" ){
    try{
      if(bencodedValue.length == 2){
        return [];
      }
      let result = [];
      let data = bencodedValue.slice(1) 
  
      while(data[0] !== "e"){
        let item;
        [item, data] = decodeList(data);
        result.push(item);
      }
      return result
    
    }catch(err){
      console.error(err)
    }
  } else {
    throw new Error("Only strings and ints are supported at the moment");
  }
}

function decodeList(data){
  if (!isNaN(data[0])){
    const firstColonIndex = data.indexOf(":");
    if(firstColonIndex === -1 ){
      throw new Error("Invalid encoded value.... list");
    }
    let length = +data[0]
    return [data.substr(firstColonIndex + 1, length), data.substr(firstColonIndex+1+length)];
  }
  else if(data[0] === "i" ){
    const firstEIndex = data.indexOf("e");
    return [data.substr(1,firstEIndex - 1), data.substr(firstEIndex+1 )];
  }else{
    throw new Error("wht");
  }
}

function main() {
  const command = process.argv[2];

  if (command === "decode") {
    const bencodedValue = process.argv[3];
  
    // In JavaScript, there's no need to manually convert bytes to string for printing
    // because JS doesn't distinguish between bytes and strings in the same way Python does.
    console.log(JSON.stringify(decodeBencode(bencodedValue)));
  } else {
    throw new Error(`Unknown command ${command}`);
  }
}

main();
