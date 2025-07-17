"use client";
import React, { useEffect } from 'react'
import {db} from '@/utils/db';
import { MockInterview } from '@/utils/schema';
import { eq } from 'drizzle-orm';
import { useState } from 'react';
import { use } from 'react';
import QuestionsSection from './_components/QuestionsSection';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const RecordAnsSection = dynamic(
  () => import('./_components/RecordAnsSection'),
  { ssr: false }
);

function StartInterview({params}) {
  const { interviewId } = use(params);
  const [interviewData, setInterviewData] = useState();
  const [mockInterviewQuestion,setMockInterviewQuestion] = useState([]);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  useEffect(() => {
    GetInteviewDetails();
  },[])
  // const GetInteviewDetails = async () => {
  //         const result = await db.select().from(MockInterview).where(eq(MockInterview.mockId, interviewId));
  //         const jsonMockResp = JSON.parse(result[0].jsonMockResp);
  //         console.log(jsonMockResp)
  //         setMockInterviewQuestion(jsonMockResp);
  //         setInterviewData(result[0]);
  //     }
  const GetInteviewDetails = async () => {
  const result = await db
    .select()
    .from(MockInterview)
    .where(eq(MockInterview.mockId, interviewId));

  const raw = result[0]?.jsonMockResp;

  let parsed;
  try {
    parsed = JSON.parse(raw); // First parse
    if (typeof parsed === "string") {
      parsed = JSON.parse(parsed); // Second parse
    }

    if (Array.isArray(parsed)) {
      setMockInterviewQuestion(parsed);
    } else {
      console.error("Parsed jsonMockResp is not an array", parsed);
      setMockInterviewQuestion([]);
    }

    setInterviewData(result[0]);
  } catch (error) {
    console.error("Failed to parse jsonMockResp:", error);
    setMockInterviewQuestion([]);
  }
};


  return (
    <div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
          {/*Questions*/}
          <QuestionsSection mockInterviewQuestion={mockInterviewQuestion}
          activeQuestionIndex={activeQuestionIndex}
          />
           {/*Video/Audio Recording*/}
           <RecordAnsSection mockInterviewQuestion={mockInterviewQuestion}
          activeQuestionIndex={activeQuestionIndex}
          interviewData={interviewData}/>
          
      </div>
      <div className='flex justify-end gap-6'>

        {activeQuestionIndex>0 &&  <Button onClick={()=>setActiveQuestionIndex(activeQuestionIndex-1)}>Previous Question</Button>}
        {activeQuestionIndex!=mockInterviewQuestion?.length-1 && <Button onClick={()=>setActiveQuestionIndex(activeQuestionIndex+1)}>Next Question</Button>}
        
        {activeQuestionIndex==mockInterviewQuestion?.length-1 &&
          <Link href={'/dashboard/interview/'+interviewData?.mockId+"/feedback"}><Button>End Interview</Button></Link>
         }
      </div>
    </div>
  )
}

export default StartInterview