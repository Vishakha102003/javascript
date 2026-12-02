const accountId = 14224
let accountEmail = "test@gmail.com"
var accountPassword = "12344"
accountCity = "Mumbai"
let accountState;
// If we do not add any value to the variabe then it shows undefined

//accountId = 2 // not allowed

accountEmail = "hchc.com"
accountPassword = "236"
accountCity = "pune"


// prefer not to use var
// because of issue in block and functional scope

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])