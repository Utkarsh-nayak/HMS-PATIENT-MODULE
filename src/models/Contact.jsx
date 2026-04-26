import React, { useState } from "react";
import axios from 'axios';

const Contact = ({ setShowForm }) => {
  const [appointment, setAppointment] = useState({
    patient_id: "",
    patient_name: "",
    gender: "",
    age: "",
    mobile_no: "",
    blood_group: "",
    symptoms: "",
    city: "",
  });

  const handleChange = (e) => {
    setAppointment({
      ...appointment,
      [e.target.name]: e.target.value,
    });
  };

  const closeForm = () => {
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:4000/patientpost",
        appointment
      );
      closeForm()
      console.log("Appointment added:", response.data);
    } catch (error) {
      console.log("Error adding appointment:", error);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="popup-form absolute mt-12 text-black">
        <form
          className="w-80 md:w-96 space-y-5 bg-white p-5 rounded-xl z-50"
          onSubmit={handleSubmit}
        >
          <h1 className="text-4xl font-semibold text-center">Book Now</h1>

          <div className="flex flex-col">
            <label htmlFor="patient_id" className="sr-only">Patient Id</label>
            <input
              type="text"
              name="patient_id"
              id="patient_id"
              placeholder="Patient Id"
              className="py-3 px-2 bg-[#d5f2ec] rounded-lg"
              value={appointment.patient_id}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="patient_name" className="sr-only">Patient Name</label>
            <input
              type="text"
              name="patient_name"
              id="patient_name"
              placeholder="Patient Name"
              className="py-3 px-2 bg-[#d5f2ec] rounded-lg"
              value={appointment.patient_name}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="gender" className="sr-only">Gender</label>
            <input
              type="text"
              name="gender"
              id="gender"
              placeholder="Gender"
              className="py-3 px-2 bg-[#d5f2ec] rounded-lg"
              value={appointment.gender}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="age" className="sr-only">Age</label>
            <input
              type="number"
              name="age"
              id="age"
              placeholder="Age"
              className="py-3 px-2 bg-[#d5f2ec] rounded-lg"
              value={appointment.age}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="mobile_no" className="sr-only">Mobile No</label>
            <input
              type="number"
              name="mobile_no"
              id="mobile_no"
              placeholder="Mobile No"
              className="py-3 px-2 bg-[#d5f2ec] rounded-lg"
              value={appointment.mobile_no}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="blood_group" className="sr-only">Blood Group</label>
            <input
              type="text"
              name="blood_group"
              id="blood_group"
              placeholder="Blood Group"
              className="py-3 px-2 bg-[#d5f2ec] rounded-lg"
              value={appointment.blood_group}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="symptoms" className="sr-only">Symptoms</label>
            <input
              type="text"
              name="symptoms"
              id="symptoms"
              placeholder="Symptoms"
              className="py-3 px-2 bg-[#d5f2ec] rounded-lg"
              value={appointment.symptoms}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="city" className="sr-only">City</label>
            <input
              type="text"
              name="city"
              id="city"
              placeholder="City"
              className="py-3 px-2 bg-[#d5f2ec] rounded-lg"
              value={appointment.city}
              onChange={handleChange}
            />
          </div>
          <div className="flex gap-5">
            <button
              type="submit"
              className="bg-teal-500 text-white px-10 rounded-md active:bg-red-500"
            >
              Submit
            </button>
            <button
              type="button"
              className="bg-teal-500 text-white px-10 rounded-md active:bg-red-500"
              onClick={closeForm}
            >
              Close
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
