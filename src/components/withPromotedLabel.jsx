import RestaurantCard from "./RestaurantCard";
import React from "react";
function withPromotedLabel(RestaurantCard){
    return function PromotedCard(props){
        return(
            <div className="card-container">
                <span className="promotedLabel">
                    Promoted
                </span>
                <RestaurantCard {...props}/>
            </div>
        )
    }
}
export default withPromotedLabel;

