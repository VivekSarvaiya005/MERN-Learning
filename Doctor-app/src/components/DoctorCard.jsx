import { useNavigate } from "react-router-dom";
import { facebookIcon, githubIcon, instagramIcon, linkedinIcon } from "../utility/imagePath";


function DoctorCad({ Data }) {
    const navigate = useNavigate();
    return (
        <div className="card-bg" onClick={() => navigate(`/doctor/${Data.id}`)}>
            <div className="left">
                <img src={Data.image} alt="Dr.Image" />
            </div>
            <div className="right">
                <h2 className="crad-heading">Name :- {Data.name}</h2>
                <h4>Post :- {Data.post}</h4>
                {/* <span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d={linkedinIcon} /></svg> :- </span> */}
                <p>Info :-  {Data.info} </p>
                <div className="sosialMidia">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d={facebookIcon} /></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d={instagramIcon} /></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d={githubIcon} /></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d={linkedinIcon} /></svg>
                </div>
            </div>

        </div>
    )
}

export default DoctorCad;