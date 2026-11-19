import { useState } from 'react';
import type { FormEvent } from 'react';
import { Arrow } from './ui';
import { needs } from '../content';

export function Contact({ initial }: { initial: string }) {
  const [done, setDone] = useState(false);
  const [name, setName] = useState('');
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDone(true);
  }
  return done ? (
    <div role="status" className="confirmation">
      <span className="confirmation-mark">✓</span>
      <h3>Su primer paso está claro, {name}.</h3>
      <p>Esta es una demostración. Sus datos no se han enviado ni almacenado. En la versión final, BJG recibirá la solicitud por el canal que se autorice.</p>
      <button className="button dark" onClick={() => setDone(false)}>Revisar solicitud <Arrow /></button>
    </div>
  ) : (
    <>
      <p>Empecemos por lo esencial. El equipo podrá valorar su situación y definir el siguiente paso.</p>
      <p className="notice">Prototipo: no se envían ni almacenan datos. Utilice información de ejemplo.</p>
      <form onSubmit={submit}>
        <label>Nombre<input required autoComplete="name" maxLength={100} value={name} onChange={e => setName(e.target.value)} placeholder="Su nombre" /></label>
        <label>Correo electrónico<input type="email" required autoComplete="email" placeholder="nombre@ejemplo.com" /></label>
        <label>Teléfono<input type="tel" required autoComplete="tel" minLength={7} maxLength={25} placeholder="Su número de contacto" /></label>
        <label>¿Qué necesita?
          <select defaultValue={initial || ''} required>
            <option value="" disabled>Seleccione una opción</option>
            {needs.map(n => <option key={n.title}>{n.title}</option>)}
            <option>Necesito orientación</option>
          </select>
        </label>
        <label className="check"><input type="checkbox" required /> Entiendo que es una demostración y que no inicia una relación abogado-cliente.</label>
        <button className="button dark" type="submit">Probar solicitud <Arrow /></button>
      </form>
    </>
  );
}
