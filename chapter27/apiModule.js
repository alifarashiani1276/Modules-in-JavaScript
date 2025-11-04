async function fetchUser() {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/comments")
        if(!response.ok){
            throw new Error ("response was not ok!!")
        }

        const data = await response.json();
        console.log("لیست کاربران:",data)
    }catch(err){
        console.log(err,"خطا:")
    }
}

async function fetchPosts(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        if(!response.ok){
            throw new Error ("response was not ok")
        }

        const data = await response.json()
        console.log("لیست پست ها:",data)
    }catch(err){
        console.log("خطا:",err)
    }
}

async function fetchComments(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/comments")
        if(!response.ok){
            throw new Error ("response was not ok")
        }

        const data = await response.json()
        console.log("لیست کامنت ها:",data)
    }catch(err){
        console.log("خطا:",err)
    }
}

export {fetchUser,fetchPosts,fetchComments}