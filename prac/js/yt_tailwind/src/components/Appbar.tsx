import { Searchbar } from "./Searchbar"

export const Appbar = () => {
    return <div className="flex justify-between m-2 px-2 ">
        <div className="flex">
            <div className="mx-5 ">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
            </div>
            <img src="Youtube.png" className="h-8"></img>
        </div>
        <div>
            <Searchbar></Searchbar>
        </div>
        <div>
            sign in
        </div>
    </div>
}
