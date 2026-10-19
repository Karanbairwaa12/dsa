let printPermutation = function(str) {
    let rec = function(s, path) {
        if(s.length == 0) {
            console.log(path)
            return;
        }
        for(let i =0;i<s.length;i++) {
            let ch = s[i]
            let rem = s.slice(0, i) + s.slice(i + 1)

            rec(rem, path + ch)
        }
    }
    rec(str, "")
}

printPermutation("abc")