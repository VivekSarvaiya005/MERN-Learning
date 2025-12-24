import { useParams } from "react-router-dom"
import doctorData from "../doctorData";
import { emailIcon } from "../utility/imagePath";

function DoctorDetails() {
    const { id } = useParams();
    console.log({ id });

    const Data = doctorData.find((d) => d.id === parseInt(id));



    if (!Data) return <h2>Doctor not found</h2>;
    return (
        <div className="container">
            <div className="doctor-details">
                <h1>Doctor full Details</h1>
                <section className="doctor">
                    <div className="images">
                        <img src={Data.image} alt="dr.images" />
                    </div>
                    <div className="details">
                        <h2>{Data.name}</h2>
                        <h3> {Data.post}</h3>
                        <p> <strong>Expiriance :- </strong> {Data.experience}</p>
                        <p><strong> Email :-</strong>{Data.contact}</p>
                        <p><strong>Info :-</strong> {Data.info}</p>
                        <p>{Data.description}</p>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default DoctorDetails;