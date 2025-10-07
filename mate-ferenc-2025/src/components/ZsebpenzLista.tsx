import { useState } from "react";

export interface zsebpenz {
    honap: string,
    osszeg: number,
    hely: "számla" | "készpénz"
}

type ZsebpenzListaProps = {
    zsebpenz: zsebpenz[];
    megjelenes: "rendezettLista" | "rendezetlenLista";
};






export function ZsebpenzLista(props: ZsebpenzListaProps) {
    const [honap, setHonap] = useState("");
    const [osszeg, setOsszeg] = useState("");
    const [hely, setHely] = useState<"számla" | "készpénz">("számla");
    const [adatok, setAdatok] = useState<zsebpenz[]>(props.zsebpenz);

    const handleAdd = () => {
        if (!honap || !osszeg || !hely) return;
        setAdatok([
            ...adatok,
            {
                honap,
                osszeg: Number(osszeg),
                hely,
            },
        ]);
        setHonap("");
        setOsszeg("");
        setHely("számla");
    };

    const lista = props.megjelenes === "rendezettLista" ? (
        <ol>
            {adatok.map((item, index) => (
                <li key={index}>{item.honap}: {item.osszeg} fityo ({item.hely})</li>
            ))}
        </ol>
    ) : (
        <ul>
            {adatok.map((item, index) => (
                <li key={index}>{item.honap}: {item.osszeg} fityo ({item.hely})</li>
            ))}
        </ul>
    );

    return (
        <div>
            <div>
                <input
                    type="text"
                    placeholder="Hónap"
                    value={honap}
                    onChange={e => setHonap(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Összeg"
                    value={osszeg}
                    onChange={e => setOsszeg(e.target.value)}
                />
                <select value={hely} onChange={e => setHely(e.target.value as "számla" | "készpénz") }>
                    <option value="számla">számla</option>
                    <option value="készpénz">készpénz</option>
                </select>
                <button onClick={handleAdd}>Felvétel</button>
            </div>
            {lista}
        </div>
    );
}
