import { useNavigate } from "react-router-dom";

const JsComplex = () => {
  const nums = [2, 4, 7, 10, 9];

  const navigate = useNavigate();

  // find last odd number
  const oddnumber = nums.findLast((item) => item % 2 === 1);
  // console.log("🚀 ~ JsComplex ~ oddnumber:", oddnumber);

  // You have an array of users. Create a new array containing only their names in uppercase.
  const users = [
    { name: "Alice", age: 23 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 28 },
  ];

  const usersName = users.map((item) => item.name.toUpperCase());
  //   console.log("🚀 ~ JsComplex ~ usersName:", usersName)

  //   From the same array, get the names of users older than 25.

  const _25More = users.filter((item) => item.age > 25).map((w) => w.name);
  //   console.log("🚀 ~ JsComplex ~ _25More:", _25More)

  // Group the users by age decade (20s, 30s).

  const grouped = users.reduce((acc, cur) => {
    const decade = Math.floor(cur.age / 10) * 10 + "s";
    if (!acc[decade]) acc[decade] = [];
    acc[decade].push(cur.name);
    return acc;
  }, {});
  // console.log("🚀 ~ JsComplex ~ grouped:", grouped);

  const outer = () => {
    let count = 0;
    return () => {
      count++;
      console.log("🚀 ~ outer ~ count:", count);
      return count;
    };
  };
  const increment = outer();
  const increment1 = outer();

  // console.log('1',increment()); // 1
  // console.log('2',increment()); // 2
  // console.log('3',increment1()); // 1

  function hoistTest() {
    if (false) {
      var x = 5;
    }
    console.log("2222", x); // ?
  }
  hoistTest();

  try {
    console.log("11", msg); // ?
    let msg = "Error";
  } catch (e) {
    console.log("Caught:", e);
  }

  var obj = {
    bar: function () {
      return this.x;
    },
    x: 42,
  };
  var x = 10;
  var fn = obj.bar;

  // console.log(fn());       // ?
  // console.log(obj.bar());  // ?

  function hoistMe() {
    console.log(foo); // ?
    var foo = "bar";
    console.log(foo); // ?
    function foo() {}
    console.log(foo); // ?
  }
  // hoistMe();
  return (
    <>
      <div className="main">
        <div className="item">1</div>
        <div className="item">2</div>
        <div className="item">3</div>
        <div className="item">4</div>
        <div className="item">5</div>
      </div>

      <br />
      <br />
      <br />
      <div class="container">
        <div class="child">Child 1</div>
        <div class="child">Child 2</div>
        <div class="child">Child 3</div>
        <div class="child">Child 4</div>
      </div>
      <br />
      <br />
      <br />
      <div style={{display:'flex',justifyContent:"space-around"}}>
        <button onClick={() => navigate("/debounce")}>Debounce</button>
        <button onClick={() => navigate("/toggle")}>Toggle</button>
        <button onClick={() => navigate("/accordian")}>accordian</button>
        <button onClick={() => navigate("/timer")}>Timer</button>
        <button onClick={() => navigate("/pagination")}>Pagination</button>
        <button onClick={() => navigate("/child-parent-connection")}>Child Parent</button>
      </div>
    </>
  );
};

export default JsComplex;
