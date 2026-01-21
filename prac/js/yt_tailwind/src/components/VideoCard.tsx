

export const VideoCard = ({title, image, thumbImage, channel, views, timestamp,videoLength}: 
    {title: string, image: string, thumbImage: string, channel: string, videoLength:string, views: string, timestamp: string}) => {
    
    return <div className="m-3 cursor-pointer">
        <div className="relative">
            <img src={image} alt="" className="rounded-md"/>
            <span className="absolute bottom-1 right-1 bg-black rounded-md p-1">
                {videoLength}
            </span>
        </div>
        <div className="flex mt-2">
            <div >
                <img src={thumbImage} alt="" className="w-12 h-12 rounded-full "/>
            </div>
            <div className="mx-2">
                <h2>
                  {title}
                </h2>
                <div>
                    <h6 className="text-gray-400">
                        {channel}
                    </h6>
                </div>
                <div className="flex">
                    <span className="text-gray-400">
                        {views} | 
                    </span>
                    <span className="text-gray-400">
                        {timestamp} ago
                    </span>
                </div>
            </div>
        </div>
    </div>
}