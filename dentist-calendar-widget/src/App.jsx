import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import Calender from './components/Calender.jsx'
import AppointmentForm from './components/AppointmentForm.jsx'
import AppointmentList from './components/AppointmentList.jsx'
// import Loader from "./components/Loader.jsx"


function App() {

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [loading, setLoading] = useState(true);

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem("appointments");

  if (!saved) return [];

  return JSON.parse(saved).map((appointment) => ({
    ...appointment,
    date: new Date(appointment.date),
  }));
});

useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 100);

  return () => clearTimeout(timer);
}, []);

  const [dateError, setDateError] = useState("");
  const [editingAppointment, setEditingAppointment] = useState(null);

  // useEffect(()=>{
  //   try{
  //   const savedAppointments = localStorage.getItem("appointments");

  //   if(savedAppointments){
  //     setAppointments(JSON.parse(savedAppointments));
  //   }}
  //   catch(error){
  //     console.error("Failed to load appointments", error);
  //     localStorage.removeItem("appointments");
  //   }
  // },[]);

  useEffect(()=>{
    localStorage.setItem("appointments", JSON.stringify(appointments));
  },[appointments]);

  function deleteAppointment(id){
    setAppointments((prev)=> 
    prev.filter((appointment)=> appointment.id !== id));
  }

  function editAppointment(appointment){
    setEditingAppointment(appointment);
  }


  return (
    <div className="App">
      <Header />
      <div className="flex gap-6 flex-col lg:flex-row p-6">
        <div>
          <Calender selectedDate={selectedDate} setSelectedDate={setSelectedDate} dateError={dateError} />
        </div>
      <AppointmentForm selectedDate={selectedDate} appointments={appointments} setAppointments={setAppointments} setDateError={setDateError} editingAppointment={editingAppointment} setEditingAppointment={setEditingAppointment} />
      <AppointmentList appointments={appointments} selectedDate={selectedDate} deleteAppointment={deleteAppointment} editAppointment={editAppointment} loading = {loading}/>
      {/* <Loader/> */}
      </div>
    </div>
  );
}

export default App;