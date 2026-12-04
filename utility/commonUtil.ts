import { Faker, faker } from "@faker-js/faker";

export class commonUtils{
    uniqueNumberThroughDate():string{
        const date = new Date();
        let uniqueDate = date.toISOString().replaceAll(/[-:.]/g,"_");
        return uniqueDate;
    }

    getUserName(){
        return faker.internet.username();
    }

    getFullName(){
        return faker.person.fullName();
    }

    getPassword(){
        return faker.internet.password();
    }

    getRandomNumber(){
        return faker.number.int({
            min:1000,
            max:9999
        })
    }
}