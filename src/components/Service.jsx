import React from 'react'
import { MdAirplaneTicket } from "react-icons/md";
const Service = () => {
const services = [
    { title: "Air Ticketing", live: true },
    { title: "Air Ticketing" },
    { title: "Air Ticketing" },
    { title: "Air Ticketing" },
    { title: "Air Ticketing" },
    { title: "Air Ticketing" },
];

return (
    <div>
        <div>
            <h1 className='text-5xl font-bold text-center mt-20 mb-6
            '>Our Services</h1>
            <p className='text-lg text-center font-medium '>We Boost Your Bottom Line</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-center items-center my-10 px-20">
            {services.map((service, idx) => (
                <div key={idx} className="flex items-center flex-col border-2 p-8 gap-8 bg-blue-500 text-white rounded-xl relative w-full">
                    {service.live && (
                        <div className="absolute bg-white text-black p-1 rounded-md right-2 top-2 w-20">
                            <p className='text-md text-center'>Live</p>
                        </div>
                    )}
                    <MdAirplaneTicket className='text-8xl mx-2' />
                    <h2 className='text-xl font-semibold'>{service.title}</h2>
                </div>
            ))}
        </div>
    </div>
);}

export default Service
