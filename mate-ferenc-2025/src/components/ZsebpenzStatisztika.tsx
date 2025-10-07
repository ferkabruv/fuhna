export interface zsebpenz {
    honap: string,
    osszeg: number,
    hely: "számla" | "készpénz"
}

export function ZsebpenzStatisztika(props: { zsebpenz: zsebpenz[] }) {
    let keszpenzOssz = 0
    let szamlaOssz = 0
    for (let i = 0; i < props.zsebpenz.length; i++) {
        if (props.zsebpenz[i].hely === "készpénz") {
            keszpenzOssz += props.zsebpenz[i].osszeg
        }
        else if (props.zsebpenz[i].hely === "számla") {
            szamlaOssz += props.zsebpenz[i].osszeg
        }

    }

    return (
        <div>
            <p>Készpénz: {keszpenzOssz} fityo</p>
            <p>Számla: {szamlaOssz} fityo</p>
        </div>
    );
}