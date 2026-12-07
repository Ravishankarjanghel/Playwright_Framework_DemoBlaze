import { commonUtils } from "../utility/commonUtil";

export class createBookingData{

    common:commonUtils;

    constructor(){
        this.common = new commonUtils();
    }

    getCreateBookingRequestBody(){
        const createBookingBody = {
            "firstname" : this.common.getFirstName(),
            "lastname" : this.common.getLastName(),
            "totalprice" : this.common.getRandomNumber(),
            "depositpaid" : this.common.getBoolean(),
            "bookingdates" :
                {
                    "checkin" : this.common.getCheckinDate(),
                    "checkout" : this.common.getCheckoutDate()
                },
            "additionalneeds" : this.common.getAdditionalNeed()
        }
        return createBookingBody;
    }
}

