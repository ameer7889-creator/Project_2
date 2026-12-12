//Install faker-js library for generating random dynamic data
//install using -> npm install @faker-js/faker

import {faker} from '@faker-js/faker'
import { DateTime } from 'luxon'

console.log(faker.person.bio());
console.log(faker.person.firstName());

console.log(faker.internet.email());
console.log(faker.location.city());

console.log(DateTime.now());
console.log(DateTime.now().toFormat('yyyy-mm-dd'));