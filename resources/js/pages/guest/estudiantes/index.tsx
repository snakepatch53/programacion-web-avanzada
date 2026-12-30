import { Link } from '@inertiajs/react';

export default function CrudStudents({ estudiantes }) {
    return (
        <div className="flex flex-col gap-5 p-5">
            <Link className="rounded border bg-blue-500 p-3 text-center" href={route('guest.estudiantes.create')}>
                Nuevo
            </Link>
            <table className="border">
                <thead>
                    <tr>
                        <Columna>
                            <b>Nombre</b>
                        </Columna>
                        <Columna>
                            <b>Cedula</b>
                        </Columna>
                        <Columna>
                            <b>Correo</b>
                        </Columna>
                        <Columna>
                            <b>Acciones</b>
                        </Columna>
                    </tr>
                </thead>
                <tbody>
                    {estudiantes.map((estudiante) => (
                        <tr key={estudiante.id} className="mt-5">
                            <Columna>{estudiante.nombres}</Columna>
                            <Columna>{estudiante.cedula}</Columna>
                            <Columna>{estudiante.email}</Columna>
                            <Columna>
                                <div className="flex gap-3">
                                    <button className="rounded border p-3">Editar</button>
                                    <button className="rounded border p-3">Eliminar</button>
                                </div>
                            </Columna>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function Columna({ children }) {
    return <td className="border p-5">{children}</td>;
}
