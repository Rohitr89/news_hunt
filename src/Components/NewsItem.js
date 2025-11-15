import React from 'react'
import '../index.css';
const NewsItem = (props) => {
    const {title,description,imageUrl,newsUrl,author,date} = props;
    return (
        
      <div className=" container my-3 animated pulse infinite ">
        
        <div className="card newsItem cardView">
            <img src={!(imageUrl)? "https://img.huffingtonpost.com/asset/63d4eb282200006d0032a3c7.jpeg?cache=0mXMJFRvht&ops=1200_630" : imageUrl}
              className="card-img-top rounded-3" 
              alt={title.slice(0,40) + "..."}/>
            <div className="card-body">
              <a className = "aTag" rel="noreferrer" href={newsUrl} target = "_blank" >
                <h5 className="card-title ">{title}</h5>
              </a>
                <p className="card-text ">{description}</p>
                <p className="card-text"><small className="text-muted">{author} updated {new Date(date).toDateString()} ago</small></p>
            </div>
        </div>
        
    </div>
    )
}
export default NewsItem;
