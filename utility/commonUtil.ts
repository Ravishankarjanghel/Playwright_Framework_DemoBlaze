import { fa, Faker, faker } from "@faker-js/faker";

export class commonUtils{
    uniqueNumberThroughDate():string{
        const date = new Date();
        let uniqueDate = date.toISOString().replaceAll(/[-:.]/g,"_");
        return uniqueDate;
    }

    getUserName(){
        return faker.internet.username();
    }

    getPassword(){
        return faker.internet.password();
    }

    getFullName(){
        return faker.person.fullName();
    }

    getFirstName(){
        return faker.person.firstName();
    }

    getLastName(){
        return faker.person.lastName();
    }

    getRandomNumber(){
        return faker.number.int({
            min:1000,
            max:9999
        })
    }

    getAdditionalNeed(){
        return faker.food.adjective();
    }

    getCheckinDate(){
        return faker.date.between(
            {
                from: "2020-03-05",
                to: "2020-03-10"
            }).toISOString().split('T')[0];
    }

    getCheckoutDate(){
        return faker.date.between(
            {
                from: "2020-03-10",
                to: "2020-03-15"
            }).toISOString().split('T')[0];
    }

    getBoolean(){
        return faker.datatype.boolean();
    }
}