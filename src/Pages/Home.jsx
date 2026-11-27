import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      {/*landing*/}

      <div style={{ height: '100vh', backgroundImage: 'url("/landing.png")', backgroundSize: 'cover', backgroundAttachment: 'fixed' }} className='d-flex justify-content-center align-items-center'>
        <div style={{ backgroundColor: '(0,0,0,0.4)' }} className='w-50 p-5 rounded text-light text-center'>
          <h1>Designed To Get Hired. Your Skills,Your Story,Your Next Job-All In One.</h1>
          <Link to={'/steps'} style={{ backgroundColor: '#755846' }} className='btn text-light mt-3'>Make Your Resume with AI</Link>
        </div>
      </div>

      {/*about Us*/}
      <div className="container my-5">
        <h1 className='text-center mb-5'>Whats AI Builder</h1>
        <div className='row align-items-center'>
          <div className='col-lg-1'></div>
          <div className='col-lg-5'>
            <p style={{ textAlign: 'justify' }}>An AI rBuilder is a web application that helps users create professional resumes quickly and efficiently using artificial intelligence. Traditional resume creation can be time-consuming and difficult, especially for freshers who may not know the correct format or keywords required for modern recruitment systems.</p>
            <p style={{ textAlign: 'justify' }}>The system can suggest job-specific keywords, professional summaries, and skill recommendations to make the resume more effective and ATS (Applicant Tracking System) friendly.</p>
            <p style={{ textAlign: 'justify' }}>The main goal of the AI rBuilder is to simplify the resume creation process and help job seekers build professional, well-structured resumes in a few minutes. Users can edit content, preview their resume, and download it in formats such as PDF.</p>
            <p style={{ textAlign: 'justify' }}>This type of system is especially useful for students & fresh graduates, who want to create high-quality resumes that increase their chances of getting shortlisted for job interviews</p>
          </div>
          <div className='col-lg-1'></div>
          <div className='col-lg-5'>
            <img width={'100%'} height={'550px'} src="/resume.png" alt="resume" />
          </div>
        </div>

      </div>


      {/*banner*/}

      <div style={{ height: '80vh', backgroundImage: 'url("/team.png")', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
      </div>

      {/* */}
      <div className="container my-5">
        <h1 className='text-center mb-5'>Testimony</h1>
        <div className='row align-items-center'>
          <div className='col-lg-1'></div>
          <div className='col-lg-5'>
            <p style={{ textAlign: 'justify' }}>Trusted by professionals worldwide.</p>
            <p style={{ textAlign: 'justify' }}>At rBuilder, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
            <p style={{ textAlign: 'justify' }}>In fact, users who used rBuilder reported getting hired an average of 48 days faster.</p>
            <p style={{ textAlign: 'justify' }}>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out</p>
          </div>
          <div className='col-lg-1'></div>
          <div className='col-lg-5'>
            <div className='row'>
              <div className='col-md-3'>
                <img className='img-fluid p-2' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" />
              </div>
              <div className='col-md-3'>
                <img className='img-fluid p-2' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png" alt="" />
              </div>
              <div className='col-md-3'>
                <img className='img-fluid p-2' src="https://resufit.com/_astro/cover.RGrT-5dN_Z1AqgSg.webp" alt="" />
              </div>
              <div className='col-md-3'>
                <img className='img-fluid p-2' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFN_tzXzQoUKQjuBty8jUqq5QB0T9aHMbF5OfRVekCJFpebuwpFbELnJE&s=10" alt="" />
              </div>
              <div className='col-md-3'>
                <img className='img-fluid p-2' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMJ9hkM4W-xaPSbxPuHjDNdkrG-SMK4oKfEtIJRcatC3Yejd4TQzQ5Fjo&s=10" alt="" />
              </div>
              <div className='col-md-3'>
                <img className='img-fluid p-2' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk2xZbB7bYsY7YMY4MCSBTZX5dLCWpP0K86tGYbYI_xJwaSIAG3aEURnc&s=10" alt="" />
              </div>
              <div className='col-md-3'>
                <img className='img-fluid p-2' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwb7Kguv3zAUnN1mTgAJPpFfa_VKZutBHcXLpVA8VlK_nBs-odSE2iUfLF&s=10" alt="" />
              </div>
              <div className='col-md-3'>
                <img className='img-fluid p-2' src="https://static.vecteezy.com/system/resources/thumbnails/071/733/706/small/smiling-businessman-in-suit-with-arms-crossed-isolated-on-white-background-photo.jpeg" alt="" />
              </div>
              <div className='col-md-3'>
                <img className='img-fluid p-2' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA8oAIn0rw6DPqdg3JWCjznECQGnjI6wb9GVon7wG9Wh6E00y0_d_ljU0&s=10" alt="" />
              </div>
              <div className='col-md-3'>
                <img className='img-fluid p-2' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuVWWtlzxdOyR0KPBqOoQpUH6DJB6xGEd5ft4gqocXDOIN0b2UgnwXE-8&s=10" alt="" />
              </div>
              <div className='col-md-3'>
                <img className='img-fluid p-2' src="https://www.fotoria.com/_next/image?url=https%3A%2F%2Fwww.fotoria.com%2Ffotoria-ai-professional-headshots-hero3.jpg&w=828&q=75" alt="" />
              </div>
              <div className='col-md-3'>
                <img className='img-fluid p-2' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgUiTTtoY9GcKjYIc4e_vgctoeMVezFH2K2RSRxnEisQ&s=10" alt="" />
              </div>
            </div>
          </div>



        </div>
      </div>
    </>
  )
}

export default Home
