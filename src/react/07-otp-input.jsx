import { useRef, useState } from "react";

function OtpInput({ length = 4, onComplete }) {
  const [otp, setOtp] = useState(Array(length).fill(""));
  const boxes = useRef([]);

  const update = (next) => {
    setOtp(next);
    if (next.every(Boolean)) onComplete(next.join(""));
  };

  const onChange = (i, value) => {
    const digit = value.slice(-1);
    if (digit && !/\d/.test(digit)) return; // numbers only
    update(otp.map((d, index) => (index === i ? digit : d)));
    if (digit) boxes.current[i + 1]?.focus(); // next box
  };

  // Backspace on an empty box: go to the previous box
  const onKeyDown = (i, key) => {
    if (key === "Backspace" && !otp[i]) boxes.current[i - 1]?.focus();
  };

  const onPaste = (e) => {
    e.preventDefault();
    const digits = e.clipboardData.getData("text").replace(/\D/g, "");
    update(otp.map((_, i) => digits[i] || ""));
  };

  return otp.map((digit, i) => (
    <input
      key={i}
      className="otp"
      ref={(el) => { boxes.current[i] = el; }}
      value={digit}
      inputMode="numeric" // number keypad on mobile
      autoComplete="one-time-code" // phone suggests the code from the SMS
      aria-label={`Digit ${i + 1}`}
      onChange={(e) => onChange(i, e.target.value)}
      onKeyDown={(e) => onKeyDown(i, e.key)}
      onPaste={onPaste}
    />
  ));
}

export default function Demo() {
  const [code, setCode] = useState("");
  return (
    <>
      <OtpInput onComplete={setCode} />
      {code && <p className="success">Code entered: {code}</p>}
    </>
  );
}
