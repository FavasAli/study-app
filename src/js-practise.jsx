import React from "react";

const JsPractise = () => {
  /* Doubles the value of an array using map */
  const a = [1, 2.3, 4, 5, 6, 7, 8, 9, 10];
  const doubled = a.map((item) => item * 2);
  // console.log("🚀 ~ JsPractise ~ doubled:", doubled)

  // console.log("🚀 ~ JsPractise ~ a:", a)
  /*end */

  /* find odd number */
  const b = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const even = b.filter((item) => item % 2 === 0);
  // console.log("🚀 ~ JsPractise ~ odd:", even)
  /*end */

  const c = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const findNumner = c.filter((item) => item > 3 && item < 7);
  // console.log("🚀 ~ JsPractise ~ findNumner:", findNumner)
  /*end */

  /* reduce => its a an array method that is used to reduce an array to a single value the element can be number string object etc */

//   The reduce() method starts with an accumulator (either the initialValue or the first array element).
// It then iterates through each element of the array (or starting from the second element if no initialValue is provided).
// For each element, it calls the callback function, passing the accumulator, currentValue, currentIndex, and the original array.
// The return value of the callback function becomes the new accumulator for the next iteration.
// After processing all elements, reduce() returns the final accumulator value.


  // pop(): This method removes the last element from an array and returns that removed element
  // shift(): This method removes the first element from an array and returns that removed element
  // unshift(): This method adds one or more elements to the beginning of an array and returns the new length of the array

  const d = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const sum = d.reduce((acc, cur) => acc + cur, 0);
  //  console.log("🚀 ~ JsPractise ~ sum:", sum)
  /*end */

  /* foreach */
  const e = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  // e.forEach((num) => console.log(num * 2));

  /*end */

  /* some */
  const f = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  console.log(f.some((item) => item % 2 === 0));
  /*end */

  /* every */
  const g = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  console.log(g.every((item) => item % 2 === 0));
  /*end */

  /* sort */
  const h = [
    {
      id: 1,
      name: "Leanne Graham",
      username: "Bret",
      email: "Sincere@april.biz",
      address: {
        street: "Kulas Light",
        suite: "Apt. 556",
        city: "Gwenborough",
        zipcode: "92998-3874",
        geo: {
          lat: "-37.3159",
          lng: "81.1496",
        },
      },
      phone: "1-770-736-8031 x56442",
      website: "hildegard.org",
      company: {
        name: "Romaguera-Crona",
        catchPhrase: "Multi-layered client-server neural-net",
        bs: "harness real-time e-markets",
      },
    },
    {
      id: 2,
      name: "Ervin Howell",
      username: "Antonette",
      email: "Shanna@melissa.tv",
      address: {
        street: "Victor Plains",
        suite: "Suite 879",
        city: "Wisokyburgh",
        zipcode: "90566-7771",
        geo: {
          lat: "-43.9509",
          lng: "-34.4618",
        },
      },
      phone: "010-692-6593 x09125",
      website: "anastasia.net",
      company: {
        name: "Deckow-Crist",
        catchPhrase: "Proactive didactic contingency",
        bs: "synergize scalable supply-chains",
      },
    },
    {
      id: 3,
      name: "Clementine Bauch",
      username: "Samantha",
      email: "Nathan@yesenia.net",
      address: {
        street: "Douglas Extension",
        suite: "Suite 847",
        city: "McKenziehaven",
        zipcode: "59590-4157",
        geo: {
          lat: "-68.6102",
          lng: "-47.0653",
        },
      },
      phone: "1-463-123-4447",
      website: "ramiro.info",
      company: {
        name: "Romaguera-Jacobson",
        catchPhrase: "Face to face bifurcated interface",
        bs: "e-enable strategic applications",
      },
    },
    // {
    //   "id": 4,
    //   "name": "Patricia Lebsack",
    //   "username": "Karianne",
    //   "email": "Julianne.OConner@kory.org",
    //   "address": {
    //     "street": "Hoeger Mall",
    //     "suite": "Apt. 692",
    //     "city": "South Elvis",
    //     "zipcode": "53919-4257",
    //     "geo": {
    //       "lat": "29.4572",
    //       "lng": "-164.2990"
    //     }
    //   },
    //   "phone": "493-170-9623 x156",
    //   "website": "kale.biz",
    //   "company": {
    //     "name": "Robel-Corkery",
    //     "catchPhrase": "Multi-tiered zero tolerance productivity",
    //     "bs": "transition cutting-edge web services"
    //   }
    // },
    // {
    //   "id": 5,
    //   "name": "Chelsey Dietrich",
    //   "username": "Kamren",
    //   "email": "Lucio_Hettinger@annie.ca",
    //   "address": {
    //     "street": "Skiles Walks",
    //     "suite": "Suite 351",
    //     "city": "Roscoeview",
    //     "zipcode": "33263",
    //     "geo": {
    //       "lat": "-31.8129",
    //       "lng": "62.5342"
    //     }
    //   },
    //   "phone": "(254)954-1289",
    //   "website": "demarco.info",
    //   "company": {
    //     "name": "Keebler LLC",
    //     "catchPhrase": "User-centric fault-tolerant solution",
    //     "bs": "revolutionize end-to-end systems"
    //   }
    // },
    // {
    //   "id": 6,
    //   "name": "Mrs. Dennis Schulist",
    //   "username": "Leopoldo_Corkery",
    //   "email": "Karley_Dach@jasper.info",
    //   "address": {
    //     "street": "Norberto Crossing",
    //     "suite": "Apt. 950",
    //     "city": "South Christy",
    //     "zipcode": "23505-1337",
    //     "geo": {
    //       "lat": "-71.4197",
    //       "lng": "71.7478"
    //     }
    //   },
    //   "phone": "1-477-935-8478 x6430",
    //   "website": "ola.org",
    //   "company": {
    //     "name": "Considine-Lockman",
    //     "catchPhrase": "Synchronised bottom-line interface",
    //     "bs": "e-enable innovative applications"
    //   }
    // },
    // {
    //   "id": 7,
    //   "name": "Kurtis Weissnat",
    //   "username": "Elwyn.Skiles",
    //   "email": "Telly.Hoeger@billy.biz",
    //   "address": {
    //     "street": "Rex Trail",
    //     "suite": "Suite 280",
    //     "city": "Howemouth",
    //     "zipcode": "58804-1099",
    //     "geo": {
    //       "lat": "24.8918",
    //       "lng": "21.8984"
    //     }
    //   },
    //   "phone": "210.067.6132",
    //   "website": "elvis.io",
    //   "company": {
    //     "name": "Johns Group",
    //     "catchPhrase": "Configurable multimedia task-force",
    //     "bs": "generate enterprise e-tailers"
    //   }
    // },
    // {
    //   "id": 8,
    //   "name": "Nicholas Runolfsdottir V",
    //   "username": "Maxime_Nienow",
    //   "email": "Sherwood@rosamond.me",
    //   "address": {
    //     "street": "Ellsworth Summit",
    //     "suite": "Suite 729",
    //     "city": "Aliyaview",
    //     "zipcode": "45169",
    //     "geo": {
    //       "lat": "-14.3990",
    //       "lng": "-120.7677"
    //     }
    //   },
    //   "phone": "586.493.6943 x140",
    //   "website": "jacynthe.com",
    //   "company": {
    //     "name": "Abernathy Group",
    //     "catchPhrase": "Implemented secondary concept",
    //     "bs": "e-enable extensible e-tailers"
    //   }
    // },
    // {
    //   "id": 9,
    //   "name": "Glenna Reichert",
    //   "username": "Delphine",
    //   "email": "Chaim_McDermott@dana.io",
    //   "address": {
    //     "street": "Dayna Park",
    //     "suite": "Suite 449",
    //     "city": "Bartholomebury",
    //     "zipcode": "76495-3109",
    //     "geo": {
    //       "lat": "24.6463",
    //       "lng": "-168.8889"
    //     }
    //   },
    //   "phone": "(775)976-6794 x41206",
    //   "website": "conrad.com",
    //   "company": {
    //     "name": "Yost and Sons",
    //     "catchPhrase": "Switchable contextually-based project",
    //     "bs": "aggregate real-time technologies"
    //   }
    // },
    // {
    //   "id": 10,
    //   "name": "Clementina DuBuque",
    //   "username": "Moriah.Stanton",
    //   "email": "Rey.Padberg@karina.biz",
    //   "address": {
    //     "street": "Kattie Turnpike",
    //     "suite": "Suite 198",
    //     "city": "Lebsackbury",
    //     "zipcode": "31428-2261",
    //     "geo": {
    //       "lat": "-38.2386",
    //       "lng": "57.2232"
    //     }
    //   },
    //   "phone": "024-648-3804",
    //   "website": "ambrose.net",
    //   "company": {
    //     "name": "Hoeger LLC",
    //     "catchPhrase": "Centralized empowering task-force",
    //     "bs": "target end-to-end models"
    //   }
    // }
  ];
  h.sort((a, b) => b.id - a.id);
  console.log("🚀 ~ JsPractise ~ h:", h);
  /*end */

  /*includes*/

  const i = [1, 2, 3, 4, 5];
  console.log(i.includes(1));

  /*flat*/
  const arr1 = [1, [2, [3, 4]], 5];
  console.log(arr1.flat());

  /*slice is used to extract an portion of an array and will create another array*/
  const arr2 = [1, 2, 3, 4, 5];
  const gg = arr2.slice(0, 3);
  // console.log("🚀 ~ JsPractise ~ gg:", gg)

  /*splice is used to adding removing or replacing the elements of the array, its directly modifies the original array */
  const arr = [1, 2, 3, 4, 5];
  arr.splice(1, 2, 99);
  // console.log("🚀 ~ JsPractise ~ arr:", arr)

  /*concat*/

  const aa = [1, 2];
  const bb = [3, 4];
  console.log(bb.concat(aa));

  /*join */
  const arr3 = [1, 2, 3, 4, 5];
  console.log("🚀 ~ JsPractise ~ arr3:", arr3.join("+"));

  /*reverse */
  const arr4 = [1, 2, 3, 4, 5];
  console.log("find positon", arr4.at(-5)); // 1 and (-1)=> 5
  console.log("🚀 ~ JsPractise ~ arr4:", arr4.reverse());

  console.log("create array from itrable", Array.from("hlooowww"));

  console.log("create array from values", Array.of(5, 6, 7));

  //keys, values and entities

  const array = [12, 23, 34, 4, 5, 5];
  for (let [index, value] of array.entries()) {
    // console.log("index:", index,'=>' ,"Value",value)
  }

  // create new array and will certain values

  const arr5 = new Array(5).fill("Favas");
  // console.log("🚀 ~ JsPractise ~ arr5:", arr5)

  // shift usage => will remove the first index element and return the removed element
  const ar1 = [1, 2, 3, 4];
  // const ddd = ar1.shift();
  // console.log("🚀 ~ JsPractise ~ ddd:", ddd);

  const function1 = (arr, pos) => {
    for (let i = 0; i < pos; i++) {
      const firstEle = arr.shift();
      arr.push(firstEle);
    }
    return arr;
  };

  function1(ar1, 2);
  // console.log("🚀 ~ JsPractise ~ ar1:", ar1);

  // unshift => using to insert element or elements at first position of the array
  const ar2 = [1, 2, 3, 4, 9];
  // ar2.unshift(20,30);
  // console.log("🚀 ~ JsPractise ~ new1:", ar2);
  const fnn = (arr, pos) => {
    for (let i = 0; i < pos; i++) {
      const lastele = ar2.pop();
      ar2.unshift(lastele);
    }
    return ar2;
  };
  fnn(ar2, 2);
  // console.log("🚀 ~ JsPractise ~ ar2:", ar2)

  return <div>JsPractise</div>;
};



export default JsPractise;
