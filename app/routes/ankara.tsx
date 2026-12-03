

export default function Ankara(){
 const ankara = [
    {
        id:"1",
        image:"/Ankara1"
    }
 ]
    return(
        <main>
        <div className="flex flex-row gap-x-5 p-4">
            {ankara.map((items)=> (
                    <div></div>
            ))}
        </div>
        </main>
    )
}