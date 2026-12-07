import { test, expect } from "@playwright/test";
import {createBookingData} from "../../testData/createBookingData"

test("Create Booking Test",{tag:'@api @regression @all'}, async ({ request }) => {
    const createBooking = new createBookingData();
    const dataBody = await createBooking.getCreateBookingRequestBody();
    const response = await request.post("https://restful-booker.herokuapp.com/booking",
        {
            data: dataBody,
            headers:{
                "Content-Type": "application/json"
            }
        }
    )
    let responseBody = await response.json();
    console.log(dataBody)
    console.log(responseBody);
    console.log(response.status());
    console.log(response.statusText());
    console.log(responseBody.bookingid);
    console.log(responseBody.booking.totalprice);
    expect(dataBody.firstname).toEqual(responseBody.booking.firstname)
})