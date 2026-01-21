import React, { useState } from 'react'


export const Login = ({onSubmit}) => {

    const [username, setUsername] = useState('')

    return(
        <div>
            <h1>Welcome</h1>
            <div>What should people call you?</div>
            <form
                onSubmit={(e) => {
                    e.preventDefault()
                    onSubmit(username)
                }
            }>
            
                <input type="text"
                    value = {username}
                    placeholder="username"
                    onChange={(e)=> setUsername(e.target.value)}
                />
                <input type="submit" value="Submit" />
            </form>
        </div>
    )
}