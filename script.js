function calcGST() {
  const amount = parseFloat(document.getElementById("amount").value);
  const gst = parseFloat(document.getElementById("gst").value);
  const type = document.getElementById("type").value;

  if (!amount || !gst) return;

  let actual = 0, gstAmt = 0, total = 0;

  if (type === "exclusive") {
    gstAmt = (amount * gst) / 100;
    total = amount + gstAmt;
    actual = amount;
  } else {
    actual = amount / (1 + gst / 100);
    gstAmt = amount - actual;
    total = amount;
  }

  document.getElementById("act").innerText = actual.toFixed(2);
  document.getElementById("gstAmt").innerText = gstAmt.toFixed(2);
  document.getElementById("total").innerText = total.toFixed(2);
}
