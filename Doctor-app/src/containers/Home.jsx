import DoctorCad from "../components/DoctorCard";
import doctorData from "../doctorData";


export default function Home() {
    return (
        <div className="container">
            <h1>Doctors</h1>
           <div className="extra"> <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi odit blanditiis doloremque consequuntur quasi neque, magni dolore explicabo quas. Cumque, eligendi. Sint ullam odio velit!</p></div>
            <div className="card">
            {
                doctorData.map((doctor) => (
                    <DoctorCad  key={doctor.id} Data={doctor} />
                ))
            }
            </div>
            </div>
    )
}