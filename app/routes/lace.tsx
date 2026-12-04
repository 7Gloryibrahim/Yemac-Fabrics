


export default function Lace(){

    const lace = [
        {
            id:"1",
            image: "lace2.PNG",
            alt:"Flower Applique Tulle Lace",
            title: "Lace",
            description:"Flower Applique Tulle Lace",
            price:"30,000",
            details:"Details →",
        },

        {
            id:"2",
            image: "lace3.PNG",
            alt:" luxury embroidered beaded tulle lace fabric",
            title: "Lace",
            description:" luxury embroidered beaded tulle lace fabric",
            price:"50,000",
            details:"Details →",
        },

         {
            id:"3",
            image: "lace4.PNG",
            alt:"3D floral embroidered tulle lace fabric",
            title: "Lace",
            description:"3D floral embroidered tulle lace fabric",
            price:"260,000",
            details:"Details →",
        },

        {
            id:"4",
            image: "lace5.PNG",
            alt:" Butterfly & Floral Lace",
            title: "Lace",
            description:" Butterfly & Floral Lace",
            price:"260,000",
            details:"Details →",
        },

        {
            id:"5",
            image: "lace6.PNG",
            alt:"3D Layered Petal / Orchid Lace",
            title: "Lace",
            description:"Features 3D Layered Petal Florals (violet blooms).",
            price:"260,000",
            details:"Details →",
        },

        {
            id:"6",
            image: "lace7.PNG",
            alt:"3D Hydrangea Pearl-Core Lace",
            title: "Lace",
            description:"Features Multi-layered Hydrangea or Rosebud Blooms.",
            price:"260,000",
            details:"Details →",
        }
    ]
    return(
        <main className="mt-33">
            <div className="flex flex-row w-full justify-around milonga-regular gap-x-66 lg:gap-x-96 text-center mb-10 items-center border-b border-b-amber-500">
                <p>LACE</p>
                <p>SHOP  ALL</p>
            </div>
            <div className="flex flex-col items-center gap-y-5 lg:flex-row gap-x-5 p-4  ">
                {lace.map((item)=>(
            <div className="bg-[#001DA0]/10 w-52 rounded-2xl border border-[#D28F31] flex-col gap-y-7">
             <img src={item.image} alt={item.alt} className="w-52 rounded-t-2xl h-52"/>  

             <div className="p-3">
                <p className="text-red-700">{item.title}</p>
                <p className="text-[#3875FD] font-bold">{item.description}</p>
                
                 <div className="flex flex-row gap-x-4 items-center">
                <p className="bg-green-500/20 text-green-700 w-fit p-3 items-center rounded-2xl mt-3 font-bold">#{item.price}</p>
                <p className="text-[#D28F31]">{item.details}</p>
                </div>
                </div> 
            </div>

            ))}
            </div>
        </main>
    )
}