import apiService from "../api/apiService";


// saveResume - Called by userinput components when finish button clicked

export const saveResumeAPI=async(resumeDetails)=>{
    return await apiService('POST','/resumes',resumeDetails)
}

export const getResumeAPI=async(resumeId)=>{
    return await apiService('GET',`/resumes/${resumeId}`,{})
}

export const getAllResumeAPI=async()=>{
    return await apiService('GET',`/resumes`,{})
}

export const deleteResumeAPI=async(resumeId)=>{
    return await apiService('DELETE',`/resumes/${resumeId}`,{})
}

export const editResumeAPI=async(resumeId,resumeDetails)=>{
    return await apiService('PUT',`/resumes/${resumeId}`,resumeDetails)
}

export const downloadResumeAPI=async(resumeDetails)=>{
    return await apiService('POST',`/downloads`,resumeDetails)
}

export const getAllDownloadsResumeAPI=async()=>{
    return await apiService('GET',`/downloads`,{})
}