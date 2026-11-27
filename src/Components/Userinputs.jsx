import React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import {FormControl,InputLabel,MenuItem,Select,TextField} from '@mui/material';
import jobRole from '../assets/jobRole.json'
import jobSkills from '../assets/jobSkills.json'
import summaries from '../assets/summaries.json'
import { toast } from 'react-toastify';
import {saveResumeAPI} from '../services/allAPI'
import { useNavigate } from 'react-router-dom';


const steps = ['Basic Information','Contact Details','Educational Details','Review & Submit'];

function Userinputs({setResumeDetails,resumeDetails}) {
console.log(resumeDetails);


  const [activeStep, setActiveStep] = React.useState(0);
 const navigate=useNavigate()

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };



  const saveResume=async () =>{
   const {fullName,location,job,email,phone,linkedin,github,degree,year,college,skills,summary}=resumeDetails
   if(fullName && location && job && email && phone && linkedin && github && degree && year && college && skills && summary){
    const response=await saveResumeAPI(resumeDetails)
    // console.log(response);
    const resumeId=response.data.id
    if(response.status ==201){
      toast.success("Resume Created")
      setTimeout(()=>{
        navigate(`/view/${resumeId}`)
      },2000)
    }else{
      toast.warning(response.error)
    }
   }else{
    toast.info("Please fill missing Fields")
   }
  }

  // Render step content
  const renderStepContent = (stepCount) => {

    switch (stepCount) {

      case 0:
        return (
          <div>
            <h3>Personal Details</h3>

            <div className="p-3 row">
              <TextField id="standard-basic-name" label="Full Name"variant="standard" value={resumeDetails.fullName} onChange={e=>setResumeDetails({...resumeDetails,fullName:e.target.value})} />
              <TextField id="standard-basic-loc" label="Location"variant="standard" value={resumeDetails.location} onChange={e=>setResumeDetails({...resumeDetails,location:e.target.value})}/>
              <FormControl variant="standard">
                <InputLabel id="demo-simple-select-label">Choose Job Title</InputLabel>
                <Select labelId="demo-simple-select-label" id="demo-simple-select" label="Job" onChange={e=>setResumeDetails({...resumeDetails,job:e.target.value})}>
                  {jobRole.jobRoles.map(job=>(
                    <MenuItem key={job} value={job}>{job}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>
          </div>
        );

      case 1:
        return (
          <div>
            <h3>Contact Details</h3>

            <div className="p-3 row">
              <TextField id="standard-basic-email" label="Email" variant="standard"value={resumeDetails.email} onChange={e=>setResumeDetails({...resumeDetails,email:e.target.value})} />
              <TextField id='standard-basic-num' label="Contact Number" variant="standard" value={resumeDetails.phone} onChange={e=>setResumeDetails({...resumeDetails,phone:e.target.value})}/>
              <TextField id='standard-basic-linkedin' label="LinkedIn Link" variant="standard" value={resumeDetails.linkedin} onChange={e=>setResumeDetails({...resumeDetails,linkedin:e.target.value})}/>
              <TextField id='standard-basic-github' label="GitHub Link" variant="standard" value={resumeDetails.github} onChange={e=>setResumeDetails({...resumeDetails,github:e.target.value})}/>
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <h3>Educational Details</h3>

            <div className="p-3 row">
              <TextField id='standard-basic-degree' label="Bachelor's Degree"variant="standard" value={resumeDetails.degree} onChange={e=>setResumeDetails({...resumeDetails,degree:e.target.value})}/>

              <TextField id='standard-basic-college' label="College/University Name"  variant="standard" value={resumeDetails.college} onChange={e=>setResumeDetails({...resumeDetails,college:e.target.value})}/>

              <TextField id='standard-basic-year' label="Year of Graduation"variant="standard"value={resumeDetails.year} onChange={e=>setResumeDetails({...resumeDetails,year:e.target.value})} />
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <p>
              Our AI will generate Skills & Summary according to
              your job role. Once the form gets submitted, you
              won't get the chance to update your resume details.
              If you want to proceed, please click the
              Generate AI Skills & Summary button to submit.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  //Generate Skills&Summary

  const generateSkillsandSummary=()=>{
    setResumeDetails({...resumeDetails,skills:jobSkills[resumeDetails.job],summary:summaries[resumeDetails.job]})
  handleNext()
  }

  return (
    <div>
      <Box sx={{ width: '100%' }}>

        <Stepper activeStep={activeStep}>
          {steps.map((label,index) => {
            const stepProps={};
            const labelProps={};

            return(
              <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}> All steps completed</Typography>
            <Box sx={{  display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={saveResume}>
                Finish
              </Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}> Step {activeStep + 1} </Typography>
            <Box>
              {renderStepContent(activeStep)}
            </Box>

            <Box sx={{ display: 'flex',flexDirection: 'row',pt: 2}}>

              <Button color="inherit"disabled={activeStep === 0} onClick={handleBack}sx={{ mr: 1 }}>
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {activeStep === steps.length - 1 ? 
                <Button onClick={generateSkillsandSummary}>
                  Generate AI Skills & Summary</Button> : <Button onClick={handleNext}>Next</Button> } </Box>
          </React.Fragment>
        )}
      </Box>
    </div>
  );
}

export default Userinputs;