

const names = ["Ahmed", "Aamino", "Ali"]

// push 
names.push("Isse")

// change existng array value 
names[0] = "Omar"

// display
console.log(names);
console.log(names[0])
console.log(names[1])
console.log(names[2])

// length of arrray 
console.log(names.length)


// filter 
const scores = [45, 80, 90, 60, 30]
const passedScores = scores.filter(score => score >= 60);
console.log(passedScores)

const passedscores2= scores.filter(scOre => scOre <= 60);
console.log(passedscores2)

// map 
const prices = [10, 20, 30]
const douplePrice = prices.map(price => price *2)
console.log(douplePrice)




    //   =====================================================
            //    More on Arrays
    //   =====================================================
    // 1. foreach
    // 2. map 
    // 3. filter
    // 4. find
    // 5. Reduce 
    // 6. Include 




  
const countries = [
    {
        name: "Somalia",
        population: 18600000,
        content: "Country in East Africa",
        language: "Somali, Arabic",
        gdp: 11500000000,
        cities: ["Mogadishu", "Hargeisa", "Kismayo"]
    },
    {
        name: "Kenya",
        population: 55100000,
        content: "Country in East Africa",
        language: "English, Swahili",
        gdp: 108000000000,
        cities: ["Nairobi", "Mombasa", "Kisumu"]
    },
    {
        name: "Ethiopia",
        population: 128700000,
        content: "Country in East Africa",
        language: "Amharic, Oromo",
        gdp: 160000000000,
        cities: ["Addis Ababa", "Dire Dawa", "Mekelle"]
    },
    {
        name: "Nigeria",
        population: 230000000,
        content: "Country in West Africa",
        language: "English",
        gdp: 510000000000,
        cities: ["Lagos", "Abuja", "Kano"]
    },
    {
        name: "Egypt",
        population: 112000000,
        content: "Country in North Africa",
        language: "Arabic",
        gdp: 507000000000,
        cities: ["Cairo", "Alexandria", "Giza"]
    },
    {
        name: "South Africa",
        population: 61000000,
        content: "Country in Southern Africa",
        language: "English, Zulu, Xhosa",
        gdp: 426000000000,
        cities: ["Cape Town", "Johannesburg", "Durban"]
    },
    {
        name: "Ghana",
        population: 34100000,
        content: "Country in West Africa",
        language: "English",
        gdp: 79000000000,
        cities: ["Accra", "Kumasi", "Tamale"]
    },
    {
        name: "Tanzania",
        population: 67000000,
        content: "Country in East Africa",
        language: "Swahili, English",
        gdp: 85000000000,
        cities: ["Dodoma", "Dar es Salaam", "Arusha"]
    },
    {
        name: "Uganda",
        population: 50000000,
        content: "Country in East Africa",
        language: "English, Swahili",
        gdp: 53000000000,
        cities: ["Kampala", "Entebbe", "Jinja"]
    },
    {
        name: "Rwanda",
        population: 14400000,
        content: "Country in East Africa",
        language: "Kinyarwanda, English, French",
        gdp: 14000000000,
        cities: ["Kigali", "Huye", "Musanze"]
    },
    {
        name: "Morocco",
        population: 38000000,
        content: "Country in North Africa",
        language: "Arabic, Amazigh",
        gdp: 147000000000,
        cities: ["Rabat", "Casablanca", "Marrakech"]
    },
    {
        name: "Algeria",
        population: 46700000,
        content: "Country in North Africa",
        language: "Arabic, Tamazight",
        gdp: 206000000000,
        cities: ["Algiers", "Oran", "Constantine"]
    },
    {
        name: "Senegal",
        population: 18300000,
        content: "Country in West Africa",
        language: "French, Wolof",
        gdp: 30000000000,
        cities: ["Dakar", "Touba", "Thiès"]
    },
    {
        name: "Cameroon",
        population: 29300000,
        content: "Country in Central Africa",
        language: "French, English",
        gdp: 48000000000,
        cities: ["Yaounde", "Douala", "Bamenda"]
    },
    {
        name: "Sudan",
        population: 48700000,
        content: "Country in Northeast Africa",
        language: "Arabic, English",
        gdp: 35000000000,
        cities: ["Khartoum", "Omdurman", "Port Sudan"]
    },
    {
        name: "Angola",
        population: 37000000,
        content: "Country in Southern Africa",
        language: "Portuguese",
        gdp: 118000000000,
        cities: ["Luanda", "Huambo", "Lobito"]
    },
    {
        name: "Libya",
        population: 7200000,
        content: "Country in North Africa",
        language: "Arabic",
        gdp: 45000000000,
        cities: ["Tripoli", "Benghazi", "Misrata"]
    },
    {
        name: "Zimbabwe",
        population: 16700000,
        content: "Country in Southern Africa",
        language: "English, Shona, Ndebele",
        gdp: 28000000000,
        cities: ["Harare", "Bulawayo", "Mutare"]
    },
    {
        name: "Zambia",
        population: 20600000,
        content: "Country in Southern Africa",
        language: "English",
        gdp: 31000000000,
        cities: ["Lusaka", "Kitwe", "Ndola"]
    },
    {
        name: "Mozambique",
        population: 34600000,
        content: "Country in Southeast Africa",
        language: "Portuguese",
        gdp: 19000000000,
        cities: ["Maputo", "Beira", "Nampula"]
    }
];

 
    // 1. foreach
    // find the names of each countries and population 
    countries.forEach(country => {
        console.log(`this is ${country.name} it has ${country.population}`)
    })


    // 2. Map 
    // make the country names uppercase 
    const countryNmaes = countries.map(
        country => country.name.toUpperCase())
        console.log(countryNmaes)
    

    // 3. filter 
    // find the countries in africa with population > 100000
    const AfricaCoutryGreaterThanTenMilyan = countries.filter(countryPopulation => countryPopulation.population >= 37000000);
    console.log(AfricaCoutryGreaterThanTenMilyan)


    // 4. find 
    // find the countries that speak Somali 
    const speakingSomali = countries.find(c => c.language.includes ===("Somali"));
    console.log(speakingSomali)
  
    // 5. Reduce 
    // get add all population in africa 20 country 
    const TotalPopulation = countries.reduce((sum,country) => sum + country.population, (0));
    console.log(`the population of 20 country in africa is : ${TotalPopulation}`);


    // 6. include





    // more on arrays 
    // forEach ------> Do . 
    // map ---------> change 
    // filter -------> select 
    // find ------------> first 
    // reduce -------------> combine 
    // includes --------------> checks 
