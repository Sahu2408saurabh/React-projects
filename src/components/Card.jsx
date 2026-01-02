import {Bookmark} from 'lucide-react';

const Card = (props) => {
    return (
        <div className="card">
            <div className="card-inner">
                <div className='top'>
                    <img src={props.brandLogo} alt={props.title} />
                    <button className="save-btn">Save<Bookmark size={10}/></button>
                </div>
                <div className='center'>
                    <h3>{props.company} <span>{props.datePosted}</span></h3>
                    <h2>{props.post}</h2>
                    <div className='tag'>
                        <h4>{props.tag1}</h4>
                        <h4>{props.tag2}</h4>
                    </div>
                 </div>
                <div className='bottom'>
                    <div className="job-info">
                        <h3>{props.pay}</h3>
                        <p>{props.address}</p>
                    </div>
                    <button className="apply-btn">Apply Now</button>
                </div>
            </div>
        </div>
    )
}

export default Card;