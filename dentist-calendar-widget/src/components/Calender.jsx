import { useState } from "react";
import previous from "../assets/previous.svg";
import next from "../assets/next.svg";

function Calender({selectedDate, setSelectedDate, dateError,}){
    const[currentDate, setCurrentDate] = useState(new Date());

    const weekDays =["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();

    const monthName = currentDate.toLocaleString("default", {month: "long",});

    const firstDay = new Date (year, month, 1).getDay();
    const daysInMonth = new Date (year, month + 1, 0).getDate();

    function previousMonth(){
        setCurrentDate(new Date(year, month-1, 1));
        // setSelectedDate(null);
    }
    function nextMonth(){
        setCurrentDate(new Date(year, month + 1, 1));
        // setSelectedDate(null);
    }
    
    return(
        <div className="mt-10 ml-7 w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-md">
            <h1 className="text-xl font-bold">Calender</h1> 
            <div className="mt-6 flex items-center justify-between ">
                <button onClick={previousMonth} aria-label="Previous Month" className="p-2 rounded hover:bg-slate-200 cursor-pointer">
                    <img src={previous} alt="" className="w-5 h-5" />
                </button>
                <h2 className="text-lg font-semibold">{monthName} {year}</h2>
                <button onClick={nextMonth} aria-label="Next Month" className="p-2 rounded hover:bg-slate-200 cursor-pointer">
                    <img src={next} alt="" className="w-5 h-5" />
                </button>
            </div>
                <div className="grid grid-cols-7 mt-6 text-center text-slate-500 font-medium">
                    {weekDays.map((day)=>(
                        <div key={day}>{day}</div>
                    ))}
                </div>
                <div className="grid grid-cols-7 gap-2 mt-4">
                    {Array.from({length: firstDay}).map((_,index)=>(<div key={index}></div>))}

                    {Array.from({length: daysInMonth}).map((_, index)=>{
                        const day = index + 1;
                        const isSelected = selectedDate && selectedDate.getDate()=== day && selectedDate.getMonth()===month && selectedDate.getFullYear() ===year;
                        return(
                            <button key={day} onClick={()=>{
                                setSelectedDate(new Date(year, month, day));
                                console.log("[Analytics] User interacted with Calender");}}
                                className={`h-10 w-10 mx-auto rounded-full ${isSelected ? "bg-slate-800 text-white" : "hover:bg-slate-100"}`}>
                            {day}
                            </button>
                        );
                    })}

                </div>
            {(selectedDate || dateError)&& (
                <p className={`mt-6 text-center ${dateError?"text-red-500":"text-slate-500"}`}>
                    {dateError ? dateError:`Selected Date: ${selectedDate.toLocaleDateString()}`}
                </p>
            )}
        </div>

    );
    
}

export default Calender;