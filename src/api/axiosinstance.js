import axios from 'axios'

const axiosinstance =axios.create({
    baseURL: "https://rbserver-n08s.onrender.com",
    timeout:10000,
})


//Global Error Handling

axiosinstance.interceptors.response.use(
    (response)=>{
        console.log("Response Received");
        return response
        
    },
    (error)=>{
        if(error.response){
            const status =error.response.status
            if(status==401){
                console.log("Unauthorized Access - Redirect to Login Page");
            }else if(status==404){
              console.log("API not found");
            }else if(status==500){
              console.log("Something went wrong... Try again later!!!");
        }else if(error.request){
              console.log("No response from server");
    }else{
        console.log("Error"+error.message);
    }
    return Promise.reject(error)
}
    }

)

export default axiosinstance