"use client"

import { signIn, signOut, useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import React from 'react'

const Appbar = () => {
    // const router = useRouter()
    const session = useSession()
  return (
    <div>
        <button onClick={() => {
            signIn()
        }}> Signin </button>

        <button onClick={() => {
            signOut()
        }}> Signout </button>
        {JSON.stringify(session)}

    </div>
  )
}

export default Appbar