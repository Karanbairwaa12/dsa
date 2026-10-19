let printEncoding = function (str) {
  let letters = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ];

  let rec = function (s, path) {
    // console.log(s)
    if (s.length === 0) {
      console.log(path);
      return;
    }
    for (let i = 1; i <= s.length; i++) {
      let part = s.slice(0, i);
      let num = Number(part);
      if (num === 0) {
        break;
      }
      if (num > 26) {
        break;
      }
      rec(s.slice(i), path + letters[num - 1]);
    }
  };
  rec(str, "");
};

printEncoding("303");
