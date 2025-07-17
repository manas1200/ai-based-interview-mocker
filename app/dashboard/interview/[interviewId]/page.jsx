"use client"
import { MockInterview } from '@/utils/schema';
import React from 'react'
import { useEffect } from 'react'
import { db } from '@/utils/db';
import { eq } from 'drizzle-orm';
import { use } from 'react';
import { useState } from 'react';
import Webcam from "react-webcam";
import { Lightbulb, WebcamIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
function Interview({ params }) {
    const { interviewId } = use(params);
    const [interviewData, setInterviewData] = useState();
    const [webCamEnabled, setWebCamEnabled] = useState(false);
    useEffect(() => {
        console.log(interviewId);
        GetInteviewDetails();
    }, []);
    /*use to get interview details by mockId ,interviewId*/
    const GetInteviewDetails = async () => {
        const result = await db.select().from(MockInterview).where(eq(MockInterview.mockId, interviewId));
        setInterviewData(result[0]);
    }
    return (
        <div className='my-10 '>
            <h2 className='font-bold text-2xl'>Let's Get Started</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className='flex flex-col my-5 gap-5 '>
                    <div className=' flex flex-col p-5 rounded-lg border-2 gap-5'>
                        {interviewData ? (
                        <>
                            <h2 className='text-lg'><strong>Job Role / Job Position: </strong>{interviewData.jobPosition}</h2>
                            <h2 className='text-lg'><strong>Job Description/Tech Stack: </strong>{interviewData.jobDesc}</h2>
                            <h2 className='text-lg'><strong>Years Of Experience: </strong>{interviewData.jobExperience}</h2>
                        </>

                    ) : (
                        <p className="text-gray-500">Loading interview details...</p>
                    )}
                    </div>
                    <div className='p-5 border rounded-lg border-yellow-300 bg-amber-300'>
                        <h2 className='flex gap-2 items-center text-amber-600'><Lightbulb/><strong>Information</strong></h2>
                        <h2 className='mt-3 '>{process.env.NEXT_PUBLIC_INFORMATION}</h2>
                    </div>
                    
                </div>
                <div >
                    {webCamEnabled ? <Webcam
                        onUserMedia={() => setWebCamEnabled(true)}
                        onUserMediaError={() => setWebCamEnabled(false)}
                        mirrored={true}
                        style={{
                            height: 300,
                            width: 300

                        }} /> :
                        <>
                            <WebcamIcon className='h-72 w-full my-7 p-20 bg-secondary rounded-lg border' />
                            <Button  className='w-full' onClick={() => setWebCamEnabled(true)}>Enable Webcam and Microphone</Button>
                        </>


                    }

                </div>

                
            </div>
            <div className='flex justify-end items-end'>
                <Link href={'/dashboard/interview/'+interviewId+'/start'}>
                <Button >Start Interview</Button>
                </Link>
                
            </div>
            

        </div>


    )
}

export default Interview