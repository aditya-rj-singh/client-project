import AppointmentCard from "./AppointmentCard.jsx";
import Loader from "./Loader.jsx";

function AppointmentList({appointments, loading, selectedDate, deleteAppointment, editAppointment}){
    return(
        <div className=" mt-10 ml-7 flex flex-col border bg-white border-slate-200 rounded-xl shadow-md p-6 w-full max-w-lvh ">
            <h2 className="text-xl font-bold text-slate-800">
                Today's Appointments
            </h2>
            <div className=" mt-5 ml-3 flex flex-col  overflow-y-auto max-h-[400px] scrollbar-thin bg-white rounded-xl p-2  max-w-lvh ">
                {loading ? (<div className="mt-50 flex justify-center"> <Loader/> </div>):
                 appointments.length === 0 ? 
                 (<p className="mt-50 flex justify-center text-slate-500">
                    No Appointments found</p>) : 
                 (<div className="mt-5 space-y-4">
                {appointments.map((appointment)=>(
                    <AppointmentCard key={appointment.id} appointment={appointment} deleteAppointment={deleteAppointment} editAppointment={editAppointment}/>))}
            </div>)
            }
            </div>
        </div>

    );
}

export default AppointmentList;