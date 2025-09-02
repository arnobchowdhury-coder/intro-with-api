const loadData = () => {
  fetch('https://jsonplaceholder.typicode.com/todos/1')
    // promise of response
    .then((res) => (res.json()))
    // promise of json data
    .then((data) => console.log(data));
};

// const loadPost = () => {
//   const url = "https://jsonplaceholder.typicode.com/posts";

//   fetch(url)
//     .then(res => res.json())
//     .then(json => {
//       console.log(json);
//       displayPost(json);
//     });
// };

// const displayPost = (posts) => {
//   posts.forEach((post) => {
//     console.log(post);
//   })
//}
























// console.log('EXPLORE API');

// const person = {
//   name: "salim",
//   fruit: "dalim",
//   dish: "chotpoti",
//   friends: ["lima", "calim", "malim"],
//   isRich: false,
//   money: 34000
// };
// console.log(person, typeof person);

// //JSON --> JS OBJECT WITH NOTATION
// //JSON.stringify ---> JSON
// //JSON.parse --> object

// const personJSON = JSON.stringify(person);
// console.log(personJSON, typeof personJSON)

// const parseJSON = JSON.parse(personJSON);
// console.log(parseJSON, typeof parseJSON);

