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

async function copyOutput() {
  const output = document.getElementById("outputText");
  const button = document.getElementById("copyButton");
  const status = document.getElementById("copyStatus");
  const label = button.querySelector(".copy-label");

  if (!output.value) {
    status.textContent = "コピーする結果がありません。";
    status.dataset.state = "error";
    return;
  }

  let copied = false;
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(output.value);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (!copied) {
    try {
      copied = copyWithFallback(output.value);
    } catch {
      copied = false;
    }
  }

  if (!copied) {
    status.textContent = "コピーできませんでした。ブラウザーの権限を確認してください。";
    status.dataset.state = "error";
    return;
  }

  status.textContent = "テキストをコピーしました。";
  status.dataset.state = "success";
  label.textContent = "コピー済み";
  window.setTimeout(() => {
    label.textContent = "コピー";
  }, 1600);
}

async function copyInput() {
  const input = document.getElementById("inputText");
  const button = document.getElementById("copyButton");
  const status = document.getElementById("copyStatus");
  const label = button.querySelector(".copy-label");

  if (!input.value) {
    status.textContent = "コピーするテキストがありません。";
    status.dataset.state = "error";
    return;
  }

  let copied = false;
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(input.value);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (!copied) {
    try {
      copied = copyWithFallback(input.value);
    } catch {
      copied = false;
    }
  }

  if (!copied) {
    status.textContent = "コピーできませんでした。ブラウザーの権限を確認してください。";
    status.dataset.state = "error";
    return;
  }

  status.textContent = "テキストをコピーしました。";
  status.dataset.state = "success";
  label.textContent = "コピー済み";
  window.setTimeout(() => {
    label.textContent = "コピー";
  }, 1600);
}

function copyWithFallback(text) {
  const temporaryInput = document.createElement("textarea");
  temporaryInput.value = text;
  temporaryInput.setAttribute("readonly", "");
  temporaryInput.style.position = "fixed";
  temporaryInput.style.opacity = "0";
  document.body.appendChild(temporaryInput);
  temporaryInput.select();

  try {
    return document.execCommand("copy");
  } finally {
    temporaryInput.remove();
  }
}
