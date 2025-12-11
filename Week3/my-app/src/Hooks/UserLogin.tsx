// import type { ApiResponse } from "../Interfaces/LoginFormData"

// const UserLogin = () => {

//   async function apiFetch<T>(
//     url:string,
//     options?:RequestInit
//   ): Promise<ApiResponse<T>>{
//     try{
//       const response = await fetch(url, options);
//       if(!response.ok){
//         const message = await response.text();
//         return {success:false, error: message || "Request failed"};
//       }
//       const json = await response.json();
//       return {success:true, data: json as T};
//     }catch(error){
//       return {success:false, error: (error as Error).message};
//     }
//   }

  
//   return (
//     <></>
//   )
// }

// export {apiFetch};
