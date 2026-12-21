function encode() {
  const input = document.getElementById("inputText").value;
  let useFullMode = false;

  for (let i = 0; i < input.length;) {
    const codePoint = input.codePointAt(i);
    if (codePoint > 0xffff) {
      useFullMode = true;
      break;
    }
    i += codePoint > 0xffff ? 2 : 1;
  }

  let binaryStr = "";
  if (useFullMode) {
    binaryStr += "うお";
    for (let i = 0; i < input.length;) {
      const cp = input.codePointAt(i);
      const bin = cp.toString(2).padStart(21, "0");
      binaryStr += bin;
      i += cp > 0xffff ? 2 : 1;
    }
  } else {
    binaryStr += "おw";
    for (let i = 0; i < input.length; i++) {
      const cp = input.charCodeAt(i);
      const bin = cp.toString(2).padStart(16, "0");
      binaryStr += bin;
    }
  }

  const aiStr = binaryStr
    .slice(1)
    .replace(/0/g, "う")
    .replace(/1/g, "おw");
  document.getElementById("outputText").value = binaryStr[0] + aiStr;
}

function decode() {
  const input = document.getElementById("outputText").value.trim();
  if (input.length === 0) return;

  const modeFlag = input[0] + input[1];
  const binaryStr = input.slice(2).replace(/う/g, "0").replace(/おw/g, "1");

  let output = "";
  if (modeFlag === "おw") {
    for (let i = 0; i + 16 <= binaryStr.length; i += 16) {
      const chunk = binaryStr.slice(i, i + 16);
      const code = parseInt(chunk, 2);
      output += String.fromCharCode(code);
    }
  } else if (modeFlag === "うお") {
    for (let i = 0; i + 21 <= binaryStr.length; i += 21) {
      const chunk = binaryStr.slice(i, i + 21);
      const code = parseInt(chunk, 2);
      output += String.fromCodePoint(code);
    }
  } else {
    alert("不明なエンコード方式です。");
    return;
  }

  document.getElementById("inputText").value = output;
}
