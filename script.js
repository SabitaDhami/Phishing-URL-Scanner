function scanURL() {
  const url = document.getElementById("urlInput").value.trim();
  const resultDiv = document.getElementById("result");
  let warnings = [];

  if (!url) {
    resultDiv.innerHTML = "Please enter a URL first.";
    return;
  }

  // Check 1: Missing HTTPS
  if (!url.startsWith("https://")) {
    warnings.push("Does not use secure HTTPS.");
  }

  // Check 2: Suspicious '@' symbol (used to hide real domains)
  if (url.includes("@")) {
    warnings.push("Contains '@' symbol, often used in phishing redirects.");
  }

  // Check 3: Unusually long URL
  if (url.length > 75) {
    warnings.push("URL is unusually long.");
  }

  // Show results
  if (warnings.length === 0) {
    resultDiv.style.color = "green";
    resultDiv.innerHTML = "✅ Looks Safe (No basic red flags found)";
  } else {
    resultDiv.style.color = "red";
    resultDiv.innerHTML = "⚠️ Suspicious:<br>" + warnings.join("<br>");
  }
}
