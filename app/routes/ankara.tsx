

export default function Ankara(){
 const ankara = [
    {
        id:"1",
        image:"/Ankara1.webp",
        alt:"Record",
        title:"Ankara",
        description:"Floral Design",
        price:" ₦22,000 ",
         details:"Details →",

    }
 ]
    return(
        <main>
        <div className="flex flex-col lg:flex-row gap-x-5 p-4 items-center ">
            {ankara.map((items)=> (
                    <div className="bg-[#001DA0]/10 w-52 rounded-2xl border border-[#D28F31] flex-col gap-y-7">
                        <img src={items.image} className="w-52 rounded-t-2xl h-52"/> 
                    </div>
            ))}
        </div>
        </main>
    )
}