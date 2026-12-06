// Printing hello world 
print('hello world');

// Variable creation and printing 
var num = 450;
var city ='Townsville';
var population = 874575367;

print (num);
print(city);
print(population);

// Lists and Dictionaries 
var cities = ['Chennai', 'Coimbatore', 'Trichy','Puducherry'];
var citydata = { 
  'city': 'Coimbatore',
  'coordinates': [11.0056, 76.9661],
  'population': 109890090
};

print(cities);
print(citydata);

// Functions and printing it 

var hello_function = function(string) {
  return 'hello'+string+'!' ;
}
var greet = function (name) {
  return 'hello' + name; 
}

print(hello_function('world'));
print(greet('world'));
print(greet('readers'));
