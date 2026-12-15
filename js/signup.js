// Pixel Connect registration prototype. Profile details are saved locally; passwords are never stored.
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signup-form");
  if (!form) return;
  const byId = (id) => document.getElementById(id);
  const fields = ["full-name","student-email","campus","study-area","study-year","interests","bio","password","confirm-password"];
  const clean = (value) => value.trim();
  const setError = (id, message) => {
    const field = byId(id);
    const error = byId(id + "-error");
    if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) error.textContent = message;
  };
  const interests = () => clean(byId("interests").value).split(",").map((item) => item.trim()).filter(Boolean);
  const updatePreview = () => {
    const name = clean(byId("full-name").value) || "Your name";
    byId("preview-name").textContent = name;
    byId("preview-avatar").textContent = name.split(/\s+/).slice(0,2).map((part) => part[0]).join("").toUpperCase();
    byId("preview-campus").textContent = byId("campus").value || "Campus / learning mode";
    byId("preview-bio").textContent = clean(byId("bio").value) || "Your short introduction will appear here.";
    const tagBox = byId("preview-interests");
    tagBox.replaceChildren();
    const tags = interests();
    (tags.length ? tags.slice(0,5) : ["Interests will appear here"]).forEach((tag) => {
      const chip = document.createElement("span");
      chip.textContent = tag;
      tagBox.append(chip);
    });
  };
  const updateStrength = () => {
    const value = byId("password").value;
    let score = 0;
    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;
    const bar = byId("password-strength");
    const label = byId("password-strength-label");
    bar.style.width = value ? (score * 25) + "%" : "0%";
    bar.dataset.level = score < 2 ? "weak" : score < 4 ? "medium" : "strong";
    label.textContent = value ? ["Very weak","Weak","Fair","Good","Strong"][score] : "Use at least 8 characters.";
  };
  fields.forEach((id) => {
    byId(id).addEventListener("input", () => {
      setError(id, "");
      updatePreview();
      if (id === "bio") byId("bio-count").textContent = byId("bio").value.length;
      if (id === "password") {
        updateStrength();
        if (byId("confirm-password").value) validatePasswordMatch();
      }
      if (id === "confirm-password") validatePasswordMatch();
    });
    byId(id).addEventListener("change", updatePreview);
  });
  const validatePasswordMatch = () => {
    setError("confirm-password", byId("confirm-password").value === byId("password").value ? "" : "Passwords do not match.");
  };
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = {
      fullName: clean(byId("full-name").value),
      email: clean(byId("student-email").value).toLowerCase(),
      campus: byId("campus").value,
      studyArea: clean(byId("study-area").value),
      studyYear: byId("study-year").value,
      interests: interests(),
      bio: clean(byId("bio").value)
    };
    let valid = true;
    const checks = [
      ["full-name", values.fullName.length >= 2 ? "" : "Enter your full name."],
      ["student-email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ? "" : "Enter a valid email address."],
      ["campus", values.campus ? "" : "Choose your campus or study mode."],
      ["study-area", values.studyArea ? "" : "Enter your field of study."],
      ["study-year", values.studyYear ? "" : "Select your study year."],
      ["interests", values.interests.length ? "" : "Add at least one interest."],
      ["bio", values.bio.length >= 10 ? "" : "Write at least 10 characters about yourself."],
      ["password", byId("password").value.length >= 8 ? "" : "Use at least 8 characters."],
      ["confirm-password", byId("confirm-password").value === byId("password").value ? "" : "Passwords do not match."]
    ];
    checks.forEach(([id,message]) => { setError(id,message); if(message) valid=false; });
    const consent = byId("terms-accepted").checked;
    byId("terms-error").textContent = consent ? "" : "Please confirm you understand this demo.";
    if (!consent) valid = false;
    const status = byId("signup-status");
    if (!valid) {
      status.textContent = "Please review the highlighted fields.";
      status.dataset.state = "error";
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    try {
      const existing = JSON.parse(localStorage.getItem("pixelConnectProfiles") || "[]");
      if (existing.some((profile) => profile.email === values.email)) {
        setError("student-email", "A profile with this email already exists on this device.");
        status.textContent = "This email already has a local demo profile. Open the profile page instead.";
        status.dataset.state = "error";
        return;
      }
      values.createdAt = new Date().toISOString();
      localStorage.setItem("pixelConnectProfiles", JSON.stringify([...existing, values]));
      localStorage.setItem("pixelConnectUser", JSON.stringify(values));
      status.textContent = "Your profile has been created on this device. Opening your profile…";
      status.dataset.state = "success";
      form.querySelector("button[type='submit']").disabled = true;
      window.setTimeout(() => { window.location.href = "profile.html"; }, 900);
    } catch (error) {
      status.textContent = "Your browser could not save this profile. Check your storage settings and try again.";
      status.dataset.state = "error";
    }
  });
  updatePreview();
  updateStrength();
});