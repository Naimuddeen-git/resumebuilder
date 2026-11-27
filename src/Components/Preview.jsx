import { Button, Divider } from '@mui/material'
import React from 'react'
function Preview({resumeDetails}) {
  console.log(resumeDetails);
  
  return (
    <div>
      <div className='w-100'>
   <h2>{resumeDetails?.fullName}</h2>
   <p className='fs-6 lh-1'>Phone:{resumeDetails?.phone}</p>
   <p className='fs-6 lh-1'>Email:{resumeDetails?.email}</p>
   <p className='fs-6 lh-1'>Linkedin:{resumeDetails?.linkedin}</p>
   <p className='fs-6 lh-1'>Github:{resumeDetails?.github}</p>
   <p className='fs-6 lh-1'>Location:{resumeDetails?.location}</p>
   <Divider className='bg-dark my-3'/>
   <h4>Professinal Summary</h4>
   <p>{resumeDetails?.summary}</p>
   <Divider className='bg-dark my-3'/>
   <h4>Technical Skills</h4>

{resumeDetails?.skills?.map(skill=>(
  <span><Button key={skill} varient="text" className='text-dark'>{skill}</Button> </span>
))}
   

   <Divider className='bg-dark my-3'/>
   <h4>Education</h4>
   <p className='fs-6 lh-1'>Bachelor's Degree in {resumeDetails?.degree}</p>
   <p className='fs-6 lh-1'>University/College Name :{resumeDetails?.college}</p>
   <p className='fs-6 lh-1'>Year of Graducation :{resumeDetails?.year}</p>
      </div>
    </div>
  )
}

export default Preview
