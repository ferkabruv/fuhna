import { useState } from "react";

export function Gomb() {
    const [bg, setBg] = useState<string>("#8080ff");
    const [fg, setFg] = useState<string>("black");

    return (
        <body style={{ backgroundColor: bg, color: fg }}>
            <button onClick={() => { setBg("#8080ff"); setFg("black"); }}>Világos</button>
            <button onClick={() => { setBg("#404040"); setFg("white"); }}>Sötét</button>
        </body>
    );
}
