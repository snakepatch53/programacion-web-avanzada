export default function Test({
    personas,
}: {
    personas: {
        nombre: string;
        edad: number;
    }[];
}) {
    return (
        <div>
            <h1>Hola</h1>
            {personas.map((persona) => (
                <div>
                    <br />
                    <p>Nombre: {persona.nombre}</p>
                    <p>Edad: {persona.edad}</p>
                </div>
            ))}
        </div>
    );
}
