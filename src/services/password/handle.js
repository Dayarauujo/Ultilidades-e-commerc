async function permittedCharachters(){
    let permitted = [];
    if(process.env.UPPERCASE_LETTERS === "true")
        permitted.push(..."ABCDEFGHIJKLMNOPRSTUVWXYZ");
    
    if(process.env.LOWERCASE_LETTERS === "true")
        permitted.push(..."abcdefghijklmnopqrstuvwxyz")
    

    if(process.env.NUMBERS === "true")
        permitted.push(..."0123456789")
    

    if(process.env.SPECIAL_CHARACTERS === "true")
        permitted.push(..."!@#$%^&*()-=")
    
    return permitted

}



async function handle(params) {
    let characters = []
    let password = ""
    
    const passwordlenght = process.env.PASSWORD_LENGHT
    characters = await permittedCharachters();

    for(let i =0; i< passwordlenght; i++){
        const index = Math.floor(Math.random() * characters.length)
        password += characters[index];
    }

    return password;
}

export default handle