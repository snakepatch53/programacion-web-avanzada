import { useForm } from '@inertiajs/react';

export default function FormTest() {
    const { data, setData, errors, post } = useForm({
        email: '',
        password: '',
    });

    return (
        <form
            className="flex flex-col items-center gap-5 p-10"
            onSubmit={(e) => {
                e.preventDefault();
                post('/login');
            }}
        >
            <Input label="Usuario" tipo="email" value={data.email} onChange={(e) => setData('email', e.target.value)} error={errors.email} />
            <Input
                label="Clave"
                tipo="password"
                value={data.password}
                onChange={(e) => setData('password', e.target.value)}
                error={errors.password}
            />
            <button className="rounded bg-blue-500 p-3 text-white">Enviar</button>
        </form>
    );
}

function Input({ label, tipo, value, onChange, error }) {
    return (
        <label className="grid max-w-44">
            <span>{label}:</span>
            <input type={tipo} placeholder={label} value={value} onChange={onChange} className="rounded border p-3" />
            <p className="text-red-500">{error}</p>
        </label>
    );
}
