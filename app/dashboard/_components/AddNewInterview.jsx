"use client"
import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { chatSession } from '@/utils/GeminiAIModal'
import { LoaderCircle } from 'lucide-react'
import { db } from '@/utils/db'
import { v4 as uuidv4 } from 'uuid'
import { useUser } from '@clerk/nextjs'
import { MockInterview } from '@/utils/schema'
import { useRouter } from 'next/navigation'
function AddNewInterview() {
  const [openDialog, setOpenDialog] = useState(false);
  const [jobPosition, setJobPosition] = useState();
  const [jobDesc, setJobDesc] = useState();
  const [yearsOfExperience, setYearsOfExperience] = useState();
  const [loading, setLoading] = useState(false);
  const [jsonResponse, setJsonResponse] = useState([]);
  const { user } = useUser();
  const router= useRouter();
  const onSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();
    console.log(jobPosition, jobDesc, yearsOfExperience);
    const InputPrompt = "Job position:" + jobPosition + ", Job Description: " + jobDesc + ", Years of Experience: " + yearsOfExperience + ",Depends on  Job position, Job Description and Years of Experience give us " + process.env.NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT + " interview questions along with answers in Json format,Give us question and answer field on Json"
    const result = await chatSession.sendMessage(InputPrompt);
    const MockJsonResp = (result.response.text()).replace('```json', '').replace('```', '');

    console.log(JSON.parse(MockJsonResp));
    setJsonResponse(MockJsonResp);
    if (MockJsonResp) {
      const resp = await db.insert(MockInterview).values({
        mockId: uuidv4(),
        jsonMockResp:MockJsonResp,
        jobDesc: jobDesc,
        jobPosition: jobPosition,
        jobExperience: yearsOfExperience,
        createdBy: user?.primaryEmailAddress?.emailAddress ?? 'anonymous',
        createdAt: new Date().toISOString(),
        
      }).returning({ mockId: MockInterview.mockId })
      console.log("Inserted Id:", resp);
      if(resp)
      {
        setOpenDialog(false);
        router.push('/dashboard/interview/'+resp[0]?.mockId);
      }
    }
    else 
    {
      console.log("error");
    }
    setLoading(false);
  }

  return (
    <div>
      <div className='p-10 border rounded-lg bg-secondary hover:scale-105 hover:shadow-md cursor-pointer transition-all'
        onClick={() => setOpenDialog(true)}>
        <h2 className='font-bold text-lg text-center '>+ Add New </h2>
      </div>
      <Dialog open={openDialog}>

        <DialogContent className='max-w-2xl'>
          <DialogHeader>
            <DialogTitle className='font-bold text-2xl'>
              Tell us more about Job you are interviewing
            </DialogTitle>
            <DialogDescription>add details about the job position/role, description, and years of experience.</DialogDescription>
            <form onSubmit={onSubmit}>
              <div>
                <h2 className='text-2xl'>Add details about your Job position/role,Job description and years of experience</h2>
                <div className='mt-7 my-3' >
                  <label >Job role/Job position</label>
                  <Input placeholder='Ex.Full Stack Developer' required onChange={(event) => setJobPosition(event.target.value)}></Input>

                </div>
                <div className="my-3">
                  <label >Job Description/ Teck Stack in Short</label>
                  <Textarea placeholder='Ex. React, Angular,NodeJS,MySql,etc' required onChange={(event) => setJobDesc(event.target.value)}></Textarea>

                </div>
                <div className='mt-7 my-3'>
                  <label >Years of experience</label>
                  <Input placeholder='Ex.5' type='number' max="100" required onChange={(event) => setYearsOfExperience(event.target.value)}></Input>

                </div>
              </div>
              <div className='flex gap-5 justify-end'>
                <Button type="button" variant="ghost" onClick={() => setOpenDialog(false)}>Cancel</Button>
                <Button type="submit" disabled={loading}>
                  {loading ? <><LoaderCircle className='animate-spin' />'Generating from AI'</> : 'Start interview'}
                </Button>
              </div>
            </form>

          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>

  )
}

export default AddNewInterview
