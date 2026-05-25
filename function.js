function numbers(val1,val2,...nums1){
          return nums1
}

console.log(numbers(1,2,3,4,5,6))

function userlogin(username){
    if(!username){
        console.log("Please enter username")
        return
    }

    console.log(`${username} logged in successful`)
}
userlogin("maheshwari")

function handle(anyobject){
     console.log(`Username ${anyobject.username} and password ${anyobject.password}`)
}
handle({
    username:"maheshwari",
    password:"mahi"
})