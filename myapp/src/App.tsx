//ramdenad sworad gavige ar vici. gamocda maqvs xval da tu shevdzeli shemoval da dagisvam kitxvebs. ragaceebi movidzie, 
// ragaceebi tviton visualis fixidan gadavedi da vnaxe da mere errorebi chats vkitxe ras nishnavda.

import { useRef, useEffect } from "react";

export default function CardForm() {
  const nameRef = useRef<any>(null);
  const numberRef = useRef<any>(null);
  const cvcRef = useRef<any>(null);
  const mmRef = useRef<any>(null);
  const yyRef = useRef<any>(null);
  const saveTimer = useRef<any>(null);

  const STORAGE_KEY = "cardData";

  const getValues = () => ({
    name: nameRef.current?.value || "",
    number: numberRef.current?.value || "",
    cvc: cvcRef.current?.value || "",
    mm: mmRef.current?.value || "",
    yy: yyRef.current?.value || "",
  });

  const saveData = () => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(getValues()));
    }, 200);
  };

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (nameRef.current) nameRef.current.value = data.name || "";
        if (numberRef.current) numberRef.current.value = data.number || "";
        if (cvcRef.current) cvcRef.current.value = data.cvc || "";
        if (mmRef.current) mmRef.current.value = data.mm || "";
        if (yyRef.current) yyRef.current.value = data.yy || "";
      } catch {}
    }
  }, []);

  const handleInput = (ref: any, maxLength: number, e: any) => {
    if (ref.current) {
      ref.current.value = e.target.value.slice(0, maxLength);
      saveData();
    }
  };

  return (
    <form>
      <input
        ref={nameRef}
        onInput={(e: any) => handleInput(nameRef, 50, e)}
        placeholder="Cardholder Name"
      />
      <input
        ref={numberRef}
        onInput={(e: any) => handleInput(numberRef, 16, e)}
        placeholder="Card Number"
      />
      <input
        ref={cvcRef}
        onInput={(e: any) => handleInput(cvcRef, 3, e)}
        placeholder="CVC"
      />
      <input
        ref={mmRef}
        onInput={(e: any) => handleInput(mmRef, 2, e)}
        placeholder="MM"
      />
      <input
        ref={yyRef}
        onInput={(e: any) => handleInput(yyRef, 2, e)}
        placeholder="YY"
      />
    </form>
  );
}