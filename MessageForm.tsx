// import React, { useState } from 'react'
// import { Textarea } from './ui/textarea'
// import { Input } from './ui/input'
// import { Button } from './ui/button'

// const MessageForm = () => {

//     //StateMent To Declare;
//     const [message, setMessage] = useState<string>("");
//     const [delay, setDelay] = useState<number>(10);
//     const [isSending, setIsSending] = useState<boolean>(false);
//     const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
//     const [sentMessage, setSendMessage] = useState<string>("");

//     const handleSend = () => {
//         setIsSending(true)
//         const id = setTimeout(() => {
//             setSendMessage(message)
//             sentMessag("");
//             setIsSending(false);
//         }, delay * 1000)

//         setTimerId(id)
//     }

//     const handleCancel = () => {
//         if (timerId) clearTimeout(timerId)
//         setIsSending(false);
//     }


//     return (
//         <div className='max-w-md mx-auto mt-20 p-6 border rounded-lg shadow-sm bg-white space-y-4'>
//             <h2 className='text-2xl font-bold text-gray-800 '>Dm Delay Button</h2>

//             <Textarea
//                 placeholder='Type your message...'
//                 value={message}
//                 onChange={(e) => setMessage(e.target.value)}

//             />
//             <Input type='number'
//                 placeholder='Delay in seconds'
//                 value={delay}
//                 onChange={(e) => setDelay(Number(e.target.value))}
//                 disabled={isSending}
//             />

//             {!isSending ? (
//                 <Button className='w-full' onClick={handleSend}>
//                     Sent with delay
//                 </Button>
//             ) : (<Button className='w-full' variant="destructive" onClick={handleCancel}>
//                 Cancle Sending
//             </Button>)}


//             {sentMessage && (
//                 <div className='bg-green-100 border rounded p-3 text-green-900'>
//                     <p className='font-semibold'>Message Sent</p>
//                     <p>{sentMessage}</p>
//                 </div>
//             )}
//         </div >
//     )
// }

// export default MessageForm


// import React, { useState } from 'react'
// import { Textarea } from './ui/textarea'
// import { Input } from './ui/input'
// import { Button } from './ui/button'

// const MessageForm = () => {
//   const [message, setMessage] = useState<string>("")
//   const [delay, setDelay] = useState<number>(10)
//   const [isSending, setIsSending] = useState<boolean>(false)
//   const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null)
//   const [sentMessage, setSentMessage] = useState<string>("")

//   const handleSend = () => {
//     setIsSending(true)
//     const id = setTimeout(() => {
//       setSentMessage(message)
//       setMessage("") // Fix typo here
//       setIsSending(false)
//     }, delay * 1000)
//     setTimerId(id)
//   }

//   const handleCancel = () => {
//     if (timerId) clearTimeout(timerId)
//     setIsSending(false)
//   }

//   return (
//     <div className='max-w-xl mx-auto mt-20 p-8 border rounded-xl shadow-md bg-white space-y-6'>
//       <div className="text-center">
//         <h1 className='text-3xl font-extrabold text-gray-800 mb-2'>🕒 DM Delay Sender</h1>
//         <p className='text-gray-600 text-sm font-bold' >
//           Send a message after a custom delay. Enter your message, set the delay time, and click "Send with delay".
//         </p>
//       </div>

//       <Textarea
//         placeholder='Type your message...'
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//         disabled={isSending}
//       />

//       <Input
//         type='number'
//         placeholder='Delay in seconds'
//         value={delay}
//         onChange={(e) => setDelay(Number(e.target.value))}
//         disabled={isSending}
//       />

//       {!isSending ? (
//         <Button className='w-full' onClick={handleSend}>
//           Send with Delay
//         </Button>
//       ) : (
//         <Button className='w-full' variant="destructive" onClick={handleCancel}>
//           Cancel Sending
//         </Button>
//       )}

//       {sentMessage && (
//         <div className='bg-green-100 border border-green-300 rounded p-4 text-green-900'>
//           <p className='font-semibold'>✅ Message Sent</p>
//           <p>{sentMessage}</p>
//         </div>
//       )}
//     </div>
//   )
// }

// export default MessageForm
import React, { useState } from 'react'
import { Textarea } from './ui/textarea'
import { Input } from './ui/input'
import { Button } from './ui/button'

const MessageForm = () => {
    const [message, setMessage] = useState<string>("")
    const [delay, setDelay] = useState<number>(10)
    const [isSending, setIsSending] = useState<boolean>(false)
    const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null)
    const [sentMessage, setSentMessage] = useState<string>("")

    const handleSend = () => {
        setIsSending(true)
        const id = setTimeout(() => {
            setSentMessage(message)
            setMessage("")
            setIsSending(false)
        }, delay * 1000)
        setTimerId(id)
    }

    const handleCancel = () => {
        if (timerId) clearTimeout(timerId)
        setIsSending(false)
    }

    return (
        <div className='min-h-screen text-white flex items-center justify-center px-4'>
            <div className='max-w-xl w-full p-8 border border-gray-700 rounded-xl shadow-lg bg-[#121212] space-y-6 animate-fade-in bg-white'>
                <div className="text-center">
                    <h1 className='text-3xl font-extrabold text-black mb-2'>🕒 DM Delay Sender</h1>
                    <p className='text-gray-900 text-sm '>
                        Send a message after a custom delay. Enter your message, set the delay time, and click "Send with delay".
                    </p>
                </div>

                <Textarea 
                    placeholder='Type your message...'
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={isSending}
                    className="bg-white text-black border-gray-600 placeholder-gray-500 "
                />

                <Input
                    type='number'
                    placeholder='Delay in seconds'
                    value={delay}
                    onChange={(e) => setDelay(Number(e.target.value))}
                    disabled={isSending}
                    className="bg-white text-black border-gray-600 placeholder-gray-500"
                />

                {!isSending ? (
                    <Button className='w-full hover:scale-105 transition-transform' onClick={handleSend}>
                        Send with Delay
                    </Button>
                ) : (
                    <Button className='w-full hover:scale-105 transition-transform' variant="destructive" onClick={handleCancel}>
                        Cancel Sending
                    </Button>
                )}

                {sentMessage && (
                    <div className='bg-green-900 border border-green-600 rounded p-4 text-green-300 animate-fade-in'>
                        <p className='font-semibold'>✅ Message Sent</p>
                        <p>{sentMessage}</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default MessageForm
