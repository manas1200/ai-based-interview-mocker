"use client"
import Webcam from 'react-webcam';
import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button';
import useSpeechToText from 'react-hook-speech-to-text';
import { Mic } from 'lucide-react';
import { useEffect } from 'react';
import { useState } from 'react';


import { toast } from 'sonner';
import { chatSession } from '@/utils/GeminiAIModal';
import { UserAnswer } from '@/utils/schema';
import { db } from '@/utils/db';
import moment from 'moment';
import { useUser } from '@clerk/nextjs';
function RecordAnsSection({ mockInterviewQuestion, activeQuestionIndex, interviewData }) {
    const [userAnswer, setUserAnswer] = useState('');
    const { user } = useUser();
    const [loading, setLoading] = useState(false);
    const {
        error,
        interimResult,
        isRecording,
        results,
        startSpeechToText,
        stopSpeechToText,
        setResults
    } = useSpeechToText({
        continuous: true,
        useLegacyResults: false
    });
    useEffect(() => {
        results.map((result) => (
            setUserAnswer(prevAns => prevAns + result?.transcript)
        ))
    }, [results]);
    useEffect(() => {
        if(!isRecording && userAnswer.length>10) {
            UpdatUserAnswer();
        }
    },[userAnswer])
    const StartStopRecording = async () => {
        if (isRecording) {

            stopSpeechToText();
            
        }
        else {
            startSpeechToText();
        }
    }

    const UpdatUserAnswer = async () => {
        console.log(userAnswer);
        setLoading(true);
        const feedbackPrompt = "Question" + mockInterviewQuestion[activeQuestionIndex]?.question + ",User Answer:" + userAnswer + ",Depends on question and user answer for given interview question " + "Please give us rating for answer and feedback as area of improvement if any" + "in just 3 to 5 lines to improve in json format with rating field ans feedback field";
        const result = await chatSession.sendMessage(feedbackPrompt);
        const mockJsonResp = (result.response.text()).replace('```json', '').replace('```', '')
        console.log(mockJsonResp);
        const JsonFeedbackResp = JSON.parse(mockJsonResp);
        const resp = await db.insert(UserAnswer).values({
            mockIdRef: interviewData.mockId,
            question: mockInterviewQuestion[activeQuestionIndex]?.question,
            correctAns: mockInterviewQuestion[activeQuestionIndex]?.correctAns|| mockInterviewQuestion[activeQuestionIndex]?.answer || null,
            userAns: userAnswer,
            feedback: JsonFeedbackResp?.feedback,
            rating: JsonFeedbackResp?.rating,
            userEmail: user?.primaryEmailAddress?.emailAddress,
            createdAt: moment().format('DD-MM-YYYY'),
        })
        if (resp) {
            toast('User answer saved successfully');
            setUserAnswer('');
            setResults([]); 
        }
        setResults([]); 
        setLoading(false);

    }
    return (
        <div className='flex flex-col items-center justify-center'>
            <div className='flex flex-col mt-20 items-center justify-center bg-black rounded-lg p-5'>
                <Image src="/webcam.jpg" alt="" width={200} height={200} className='absolute' />
                <Webcam mirrored={true} style={{
                    height: 300,
                    width: "100%",
                    zIndex: 10,

                }} />

            </div>
            <Button disabled={loading} variant="outline" className="my-10" onClick={StartStopRecording}>
                {isRecording ? <h2 className='text-red-600 flex gap-2 items-center animate-pulse'>
                    <Mic /> Stop Recording
                </h2> :
                    'Record Answer'}
            </Button>
            

        </div>

    )
}

export default RecordAnsSection