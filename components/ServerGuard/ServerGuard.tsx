'use client'

import { useEffect,useState } from "react"

export default function ServerGuard(){
    const [isServerAwake,setIsServerAwake] = useState<boolean | null>(null)

    useEffect(()=>{
        const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
        let stopped = false
        let retry: ReturnType<typeof setTimeout>

        // Only show the banner if the server has not answered within 2 seconds
        const slow = setTimeout(()=>setIsServerAwake(false),2000)

        // Keep asking until the server answers, then hide the banner
        const checkServerHealth = async()=>{
            const awake = await fetch(`${BACKEND_URL}/api/health`).then(res=>res.ok,()=>false)
            if(stopped) return
            if(awake){
                clearTimeout(slow)
                setIsServerAwake(true)
            }else{
                retry = setTimeout(checkServerHealth,3000)
            }
        }
        checkServerHealth()

        return ()=>{
            stopped = true
            clearTimeout(slow)
            clearTimeout(retry)
        }
    },[])

    if(isServerAwake === null || isServerAwake === true) return null

    return(
        // Floats below the top bar, so it never pushes the chat box off the screen
        <div role="status" className="fixed top-16 left-1/2 -translate-x-1/2 w-max max-w-[90vw] bg-blue-50 border border-blue-200 rounded-lg px-4 py-2 text-sm text-blue-800 text-center font-medium z-50 pointer-events-none">
      Starting the server. This can take up to a minute.
    </div>
    )


}
