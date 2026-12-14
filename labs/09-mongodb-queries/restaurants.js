// Run with mongosh against a disposable copy of the restaurants collection.
// Exercise 1
printjson(db.restaurants.find({name: /^Wil/}, {restaurant_id: 1, name: 1, borough: 1, cuisine: 1}).toArray());

// Exercise 2
printjson(db.restaurants.find({name: /ces$/}, {restaurant_id: 1, name: 1, borough: 1, cuisine: 1}).toArray());

// Exercise 3
printjson(db.restaurants.find({name: /Reg/}, {restaurant_id: 1, name: 1, borough: 1, cuisine: 1}).toArray());

// Exercise 4
printjson(db.restaurants.find({borough: "Bronx", $or: [{cuisine: "American "}, {cuisine: "Chinese"}]}).toArray());

// Exercise 5
printjson(db.restaurants.find({borough: {$in: ["Staten Island", "Queens", "Bronx", "Brooklyn"]}}, {restaurant_id: 1, name: 1, borough: 1, cuisine: 1}).toArray());

// Exercise 6
printjson(db.restaurants.find({borough: {$nin: ["Staten Island", "Queens", "Bronx", "Brooklyn"]}}, {restaurant_id: 1, name: 1, borough: 1, cuisine: 1}).toArray());

// Exercise 7
printjson(db.restaurants.find({"grades.score": {$lte: 10}}, {restaurant_id: 1, name: 1, borough: 1, cuisine: 1}).toArray());

// Exercise 8
printjson(db.restaurants.find({$or: [{cuisine: {$nin: ["American ", "Chinese"]}}, {name: /^Wil/}]}, {restaurant_id: 1, name: 1, borough: 1, cuisine: 1}).toArray());

// Exercise 9
printjson(db.restaurants.find({grades: {$elemMatch: {grade: "A", score: 11, date: ISODate("2014-08-11T00:00:00Z")}}}, {restaurant_id: 1, name: 1, grades: 1}).toArray());

// Exercise 10
printjson(db.restaurants.find({"grades.1.grade": "A", "grades.1.score": 9, "grades.1.date": ISODate("2014-08-11T00:00:00Z")}, {restaurant_id: 1, name: 1, grades: 1}).toArray());

// Exercise 11
printjson(db.restaurants.find({"address.coord.1": {$gt: 42, $lte: 52}}, {restaurant_id: 1, name: 1, address: 1}).toArray());

// Exercise 12
printjson(db.restaurants.find().sort({name: 1}).toArray());

// Exercise 13
printjson(db.restaurants.find().sort({name: -1}).toArray());

// Exercise 14
printjson(db.restaurants.find().sort({cuisine: 1, borough: -1}).toArray());

// Exercise 15
printjson(db.restaurants.find({"address.street": {$exists: true}}).toArray());

// Exercise 16
printjson(db.restaurants.find({"address.coord": {$type: "double"}}).toArray());

// Exercise 17
printjson(db.restaurants.find({"grades.score": {$mod: [7, 0]}}, {restaurant_id: 1, name: 1, grades: 1}).toArray());

// Exercise 18
printjson(db.restaurants.find({name: /mon/}, {name: 1, borough: 1, "address.coord": 1, cuisine: 1}).toArray());

// Exercise 19
printjson(db.restaurants.find({name: /^Mad/}, {name: 1, borough: 1, "address.coord": 1, cuisine: 1}).toArray());
