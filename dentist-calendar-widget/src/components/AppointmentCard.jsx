import { useState } from 'react';
import person from '../assets/person.svg';
import notes from '../assets/notes.svg';
import time from '../assets/time.svg';
import dele from '../assets/dele.svg';
import edit from '../assets/edit.svg';


function AppointmentCard({appointment, deleteAppointment, editAppointment,}){
    return(
        <div className=" mt-10 ml-7 flex gap-2 flex-col border bg-white border-slate-200 rounded-xl shadow-md p-6 w-full max-w-md ">
            <div className="flex justify-between items-center gap-2 text-shadow-slate-700">
                <div className="flex items-center gap-2">
                    <img src={time} alt="Time Icon" className="w-4 h-4" />
                    <span className="font-semibold">{appointment.time}</span>
                </div>
                <div >
                    <span>{new Date(appointment.date).toLocaleDateString()}</span>
                </div>

            </div>
            <div className="flex justify-between items-center gap-2 text-shadow-slate-700">
                <div className="flex items-center gap-2">
                    <img src={person} alt="Person Icon" className="w-5 h-5" />
                    <span className="font-semibold">{appointment.patientName}</span>
                </div>
                <div>
                    <button onClick={()=> editAppointment(appointment)} className="cursor-pointer">
                        <img src={edit} alt="Edit Icon" className="w-4 h-4" />
                    </button>
                </div>
            </div>
            <div className="flex justify-between items-center gap-2 text-shadow-slate-700">
                <div className="flex items-center gap-2">
                    <img src={notes} alt="Reason Icon" className="w-5 h-5" />
                    <span className="font-semibold">{appointment.reason}</span>
                </div>
                <div>
                    <button onClick={()=> deleteAppointment(appointment.id)} className="cursor-pointer">
                        <img src={dele} alt="Delete Icon" className="w-4 h-4" />
                    </button>
                </div>
            </div>
            
        </div>
    );
}

export default AppointmentCard;