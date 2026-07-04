

export function validateform(patientName, time, reason, selectedDate){
    const errors = {};

    if(!patientName.trim()){
        errors.patientName = "Patient name is required";
    }
    if(!time){
        errors.time = "Appointment time is required";
    }
    if(!reason.trim()){
        errors.reason = "Reason is required";
    }
    const today = new Date();
    const bookingDate=new Date(selectedDate);

    const [hours, minutes] = time.split(":");

    bookingDate.setHours(hours);
    bookingDate.setMinutes(minutes);
    bookingDate.setSeconds(0);
    bookingDate.setMilliseconds(0);

    if(bookingDate<today){
        errors.date="Enter a valid Date & Time";
    }

    return errors;
}