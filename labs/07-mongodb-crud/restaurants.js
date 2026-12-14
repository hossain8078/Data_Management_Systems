// Run with mongosh against a disposable copy of the restaurants collection.
// Exercise 1
printjson(db.restaurants.find({}).toArray());

// Exercise 2
printjson(db.restaurants.find({}, { restaurant_id: 1, name: 1, borough: 1, cuisine: 1 }).toArray());

// Exercise 3
printjson(db.restaurants.find({ restaurant_id: "40383009" }).toArray());

// Exercise 4
printjson(db.restaurants.insertOne({ borough: "Westchester", cuisine: "Italian", name: "Like Mama Used to Make", restaurant_id: "41565445", address: { building: "210", coord: [45.665898, 13.4455], street: "7th Ave", zipcode: "95944" }, grades: null }));

// Exercise 5
printjson(db.restaurants.updateOne( { restaurant_id: "41565445" }, { $set: { "address.coord.1": 14.4455 } } ));

// Exercise 6
printjson(db.restaurants.deleteOne({ restaurant_id: "41565445" }));

// Exercise 7
printjson(db.restaurants.find({ cuisine: "American" }, { _id: 0, restaurant_id: 1, name: 1, borough: 1, "address.zipcode": 1 }).toArray());

// Exercise 8
printjson(db.restaurants.find({ borough: "Manhattan" }).toArray());

// Exercise 9
printjson(db.restaurants.find({ borough: "Bronx" }).limit(5).toArray());

// Exercise 10
printjson(db.restaurants.find({ borough: "Bronx" }).skip(5).limit(5).toArray());

// Exercise 11
printjson(db.restaurants.find({ "grades.score": { $gt: 90 } }).toArray());

// Exercise 12
printjson(db.restaurants.find({ "grades.score": { $gt: 80, $lt: 100 } }).toArray());

// Exercise 13
printjson(db.restaurants.find({ "address.coord.0": { $lt: -95.754168 } }).toArray());

// Exercise 14
printjson(db.restaurants.find({ borough: "Staten Island" }, { name: 1, cuisine: 1 }).sort({ name: 1 }).toArray());

// Exercise 15
printjson(db.restaurants.find({ cuisine: { $ne: "American" }, "grades.score": { $gt: 70 }, "address.coord.0": { $lt: -65.754168 } }).toArray());

// Exercise 16
printjson(db.restaurants.find({ cuisine: "Asian", or: [ { "grades.score": { gt: 70 } }, { borough: "Queens" } ] }).toArray());
