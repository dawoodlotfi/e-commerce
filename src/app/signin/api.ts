export async function apiSigin(values){
    const reps=await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signup`,{
                    method:'POST',
                    body:JSON.stringify(values),
                    headers:{
                        'Content-Type': 'application/json'
                    }
})
const data =await reps.json()
return data
}