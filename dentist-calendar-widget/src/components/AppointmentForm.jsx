import { useState, useEffect } from 'react';
import appointment from '../assets/appointment.svg';
import { validateform } from '../utils/validation';
import { sanitizeInput } from '../utils/sanitize';

function AppointmentForm({selectedDate, appointments, setAppointments, setDateError, editingAppointment, setEditingAppointment,}){

    const[patientName, setPatientName]= useState("");
    const [time, setTime]= useState("");
    const[reason, setReason]= useState("");
    const [errors, setErrors] = useState({});

    function clearError(field){
        if(errors[field]){
            setErrors((prev)=>{
                const update = {...prev};
                delete update[field];
                return update;
            });
        }
    }

    useEffect(()=>{
        if(editingAppointment){
            setPatientName(editingAppointment.patientName);
            setTime(editingAppointment.time);
            setReason(editingAppointment.reason);
        }
    }, [editingAppointment]);

    function handleSubmit(e){
        e.preventDefault();

        const errors = validateform(patientName, time, reason, selectedDate);
        if(errors.date){
            setDateError(errors.date);
        }else{
            setDateError("");
        }
        if(Object.keys(errors).length>0){
            setErrors(errors);
            return;

        }
        setErrors({});

        if(editingAppointment){
            const updatedAppointment = appointments.map((appointment)=>
            appointment.id === editingAppointment.id ? {
                ...appointment, patientName : sanitizeInput(patientName), time, reason : sanitizeInput(reason), date: selectedDate,
            }:appointment);

            setAppointments(updatedAppointment);
            setEditingAppointment(null);
        } else{
            const newAppointment = {
                id: Date.now(),
                patientName: sanitizeInput(patientName), time, reason:sanitizeInput(reason), date: selectedDate,};
                setAppointments([...appointments, newAppointment]);
                setPatientName("");
                setTime("");
                setReason("");
                setEditingAppointment(null);

        };
        setAppointments([...appointments, newAppointment]);
    }
    
    
    return (
        <form onSubmit={handleSubmit} className=" mt-10 ml-7 space-y-5 flex flex-col border bg-white border-slate-200 rounded-xl shadow-md p-6 w-100">
            <h2 className="font-bold text-xl">
            Book Appointment
            </h2>
            <div className="flex flex-col gap-2 ">
                <label>Patient Name*</label>
                    <input type="text" value={patientName} onChange={(e)=> {setPatientName(e.target.value); clearError("patientName");}} className={`border rounded-lg p-2 ${errors.patientName? "border-red-500" :"border-slate-300"}`} placeholder=" Enter Patient Name"></input>
                    {errors.patientName && (<p className="text-sm text-red-500">{errors.patientName}</p>)}
            </div>
            <div className="flex flex-col gap-2 ">
                <label>Appointment Time*</label>
                    <input type="time" value={time} onChange={(e)=> {setTime(e.target.value); clearError("time");}} className={`border rounded-lg p-2 ${errors.time? "border-red-500" :"border-slate-300"}`} placeholder=" --:-- --"></input>
                    {errors.time && (<p className="text-sm text-red-500">{errors.time}</p>)}
            </div>
            <div className="flex flex-col gap-2 ">
                <label>Reason for Visit*</label>
                    <textarea rows="4" type="text" value={reason} onChange={(e)=> {setReason(e.target.value); clearError("reason");}} className={`border resize-none rounded-lg p-2 ${errors.reason? "border-red-500" :"border-slate-300"}`} placeholder=" Enter Reason for Visit"></textarea>
                    {errors.reason && (<p className="text-sm text-red-500">{errors.reason}</p>)}
            </div>
            <button type="submit" className="bg-slate-900 flex items-center text-center justify-center gap-2 rounded-lg p-3 text-slate-100 cursor-pointer">
                <img src={appointment} alt="Appointment Icon" className="w-6 h-6" />
                {editingAppointment ? "Update Appointment" : "Book Appointment" }                
            </button>
            <span>*All fields are required</span>
        </form>

    );
}

export default AppointmentForm;