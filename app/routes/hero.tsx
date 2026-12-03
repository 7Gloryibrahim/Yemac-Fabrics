
import { LuMessageCircle } from "react-icons/lu";
import { IoLocationOutline } from "react-icons/io5";
import { Link } from "react-router";
export default function Hero(){
    return(
        <main>
            <div className="relative">
                <section className="-mt-44 lg:-mt-33 relative">
                    <img  src="/Floating Ankara Fabric in Motion.png" alt="Yemac-Fabric Hero background image"
                       className="w-full h-screen object-cover object-center lg:object-[0%_70%] "
                    />
                    <div className="bg-black/50 absolute inset-0"></div>
                    
                </section>
                 <div className="absolute top-6/12 items-center gap-y-3   flex flex-col w-full justify-center">
                        <p className="text-2xl rounded-tl-4xl milonga-regular rounded-br-4xl w-fit lg:text-5xl  p-3 lg:p-5 text-white ">Yemac-Fabrics</p>
                        <p className="text-2xl rounded-tl-4xl milonga-regular rounded-br-4xl w-fit lg:text-6xl   p-3 lg:p-5 text-white ">Where Elegance Meets Fabric...</p>
                        <div className="flex flex-row gap-5 items-center"> 
                        <button className="bg-[#D28F31] shadow shadow-[#001DA0] text-white milonga-regular p-3 rounded-2xl text-xl" >Explore Premium Fabrics</button>
                        <div  className="bg-green-600/50 text-white text-3xl p-3 rounded-full">
                          <Link to="https://wa.me/2348033040055"  target="_blank" rel="noopener noreferrer">  < LuMessageCircle/> </Link>
                            </div>
                             <div  className= "bg-[#D28F31] text-white text-3xl p-3 rounded-full">
                            <Link to="https://maps.app.goo.gl/p5Dzon3CQ9iVhD1XA"><IoLocationOutline/> </Link>
                          </div>
                        </div>
                    </div>
            </div>
        </main>
    )
}